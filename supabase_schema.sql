-- ==============================================================================
-- UjrahTask - Supabase PostgreSQL Database Schema
-- Run this script in the Supabase SQL Editor (https://app.supabase.com)
-- ==============================================================================

-- 1. Enable UUID Extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Create Users Profile Table (linked to Supabase Auth)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  phone TEXT,
  balance NUMERIC(12, 2) DEFAULT 0.00 NOT NULL,
  pending_balance NUMERIC(12, 2) DEFAULT 0.00 NOT NULL,
  withdrawn_balance NUMERIC(12, 2) DEFAULT 0.00 NOT NULL,
  created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 3. Create Offerwall & Survey Transactions Table
CREATE TABLE IF NOT EXISTS public.transactions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id TEXT NOT NULL,
  trans_id TEXT UNIQUE NOT NULL,
  provider TEXT NOT NULL DEFAULT 'CPX Research',
  points NUMERIC(12, 2) DEFAULT 0.00 NOT NULL,
  amount_usd NUMERIC(12, 4) DEFAULT 0.0000 NOT NULL,
  amount_bdt NUMERIC(12, 2) DEFAULT 0.00 NOT NULL,
  status TEXT DEFAULT 'pending' NOT NULL, -- 'pending', 'completed', 'chargeback'
  ip_click TEXT,
  hold_until TIMESTAMPTZ DEFAULT (NOW() + INTERVAL '14 days') NOT NULL,
  created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_transactions_user_id ON public.transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_transactions_trans_id ON public.transactions(trans_id);

-- 4. Enable Row Level Security (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;

-- 5. RLS Policies for Profiles
CREATE POLICY "Users can view their own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile basic info"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- 6. RLS Policies for Transactions
CREATE POLICY "Users can view their own transactions"
  ON public.transactions FOR SELECT
  USING (auth.uid()::text = user_id);

-- 7. Trigger to automatically create a profile entry when a new user signs up in Supabase Auth
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, phone)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    COALESCE(NEW.raw_user_meta_data->>'phone', '')
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 8. Optional: Function for serverless function to securely credit user balance with hold period
CREATE OR REPLACE FUNCTION public.credit_user_cpx_survey(
  p_user_id UUID,
  p_trans_id TEXT,
  p_points NUMERIC,
  p_amount_usd NUMERIC,
  p_amount_bdt NUMERIC,
  p_ip_click TEXT,
  p_hold_days INT DEFAULT 14
)
RETURNS JSON AS $$
DECLARE
  v_existing_trans_id TEXT;
  v_transaction_id UUID;
BEGIN
  -- Check for duplicate transaction
  SELECT trans_id INTO v_existing_trans_id
  FROM public.transactions
  WHERE trans_id = p_trans_id;

  IF FOUND THEN
    RETURN json_build_object('success', true, 'duplicate', true, 'message', 'Duplicate trans_id ignored');
  END IF;

  -- Insert transaction record
  INSERT INTO public.transactions (
    user_id,
    trans_id,
    provider,
    points,
    amount_usd,
    amount_bdt,
    status,
    ip_click,
    hold_until
  ) VALUES (
    p_user_id,
    p_trans_id,
    'CPX Research',
    p_points,
    p_amount_usd,
    p_amount_bdt,
    'pending',
    p_ip_click,
    NOW() + (p_hold_days || ' days')::INTERVAL
  ) RETURNING id INTO v_transaction_id;

  -- Increment user's pending balance
  UPDATE public.profiles
  SET pending_balance = pending_balance + p_amount_bdt,
      updated_at = NOW()
  WHERE id = p_user_id;

  RETURN json_build_object(
    'success', true,
    'duplicate', false,
    'transaction_id', v_transaction_id,
    'amount_bdt', p_amount_bdt
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 9. Security Hardening: Prevent client-side balance tampering on profiles
CREATE OR REPLACE FUNCTION public.protect_profile_balances()
RETURNS TRIGGER AS $$
BEGIN
  IF COALESCE(current_setting('request.jwt.claim.role', true), '') <> 'service_role' THEN
    IF NEW.balance IS DISTINCT FROM OLD.balance
       OR NEW.pending_balance IS DISTINCT FROM OLD.pending_balance
       OR NEW.withdrawn_balance IS DISTINCT FROM OLD.withdrawn_balance THEN
      RAISE EXCEPTION 'Unauthorized: balance fields can only be modified by the server.';
    END IF;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_protect_profile_balances ON public.profiles;
CREATE TRIGGER trg_protect_profile_balances
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.protect_profile_balances();

-- 10. Withdrawals Table & Atomic Server-Side Withdrawal RPC
CREATE TABLE IF NOT EXISTS public.withdrawals (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  method TEXT NOT NULL CHECK (method IN ('bKash', 'Nagad', 'Rocket')),
  phone TEXT NOT NULL,
  amount_bdt NUMERIC(12, 2) NOT NULL CHECK (amount_bdt >= 50.00),
  status TEXT DEFAULT 'pending' NOT NULL CHECK (status IN ('pending', 'paid', 'rejected')),
  created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_withdrawals_user_id ON public.withdrawals(user_id);
ALTER TABLE public.withdrawals ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view their own withdrawals" ON public.withdrawals;
CREATE POLICY "Users can view their own withdrawals"
  ON public.withdrawals FOR SELECT
  USING (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION public.request_withdrawal(
  p_method TEXT,
  p_phone TEXT,
  p_amount NUMERIC
)
RETURNS JSON AS $$
DECLARE
  v_user_id UUID := auth.uid();
  v_balance NUMERIC(12, 2);
  v_withdrawal_id UUID;
BEGIN
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;

  IF p_method NOT IN ('bKash', 'Nagad', 'Rocket') THEN
    RAISE EXCEPTION 'Invalid payment method';
  END IF;

  IF p_amount IS NULL OR p_amount < 50.00 THEN
    RAISE EXCEPTION 'Minimum withdrawal amount is 50.00 BDT';
  END IF;

  SELECT balance INTO v_balance
  FROM public.profiles
  WHERE id = v_user_id
  FOR UPDATE;

  IF NOT FOUND OR v_balance < p_amount THEN
    RAISE EXCEPTION 'Insufficient available balance';
  END IF;

  UPDATE public.profiles
  SET balance = balance - p_amount,
      withdrawn_balance = withdrawn_balance + p_amount,
      updated_at = NOW()
  WHERE id = v_user_id;

  INSERT INTO public.withdrawals (user_id, method, phone, amount_bdt, status)
  VALUES (v_user_id, p_method, p_phone, p_amount, 'pending')
  RETURNING id INTO v_withdrawal_id;

  RETURN json_build_object(
    'success', true,
    'withdrawal_id', v_withdrawal_id,
    'new_balance', v_balance - p_amount
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
