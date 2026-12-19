begin;
create schema uj_market;
revoke all on schema uj_market from public, anon, authenticated;
set local search_path = uj_market, pg_catalog;
create table accounts(
 uid uuid primary key references public.profiles(id),
 kind text not null check(kind in ('worker','advertiser')),
 funds numeric(16,2) not null default 0 check(funds>=0)
);
create table deposits(
 id uuid primary key default gen_random_uuid(),
 advertiser uuid not null references accounts,
 amount integer not null check(amount between 1 and 1000000),
 receipt text unique, created timestamptz default now()
);
create table jobs(
 id uuid primary key default gen_random_uuid(),
 owner_id uuid not null references accounts,
 title text not null check(length(title) between 3 and 100),
 brief text not null check(length(brief) between 10 and 2000),
 price integer not null check(price between 1 and 10000),
 slots integer not null check(slots between 1 and 10000),
 closed boolean default false not null, created timestamptz default now()
);
create table proofs(
 id uuid primary key default gen_random_uuid(),
 job uuid not null references jobs,
 worker uuid not null references accounts,
 evidence text not null check(length(evidence) between 3 and 2000),
 state text default 'pending' check(state in ('pending','approved','rejected')),
 reason text, created timestamptz default now(), unique(job,worker)
);
create index on proofs(worker);
create index on jobs(owner_id);
create index on deposits(advertiser);
-- Only a trusted operator may confirm an independently verified payment.
create function uj_market.confirm_payment(request_id uuid, verified_amount integer, reference_code text)
returns void language plpgsql set search_path=pg_catalog,uj_market as $$
declare who uuid;
begin
 if nullif(trim(reference_code),'') is null then raise exception 'Receipt required'; end if;
 update deposits set receipt=upper(trim(reference_code))
 where id=request_id and receipt is null and amount=verified_amount returning advertiser into who;
 if not found then raise exception 'Check request, amount or prior confirmation'; end if;
 update accounts set funds=funds+verified_amount where uid=who;
end $$;
revoke all on function uj_market.confirm_payment(uuid,integer,text) from public,anon,authenticated;

create function public.uj_market_action(op text, payload jsonb default '{}')
returns jsonb language plpgsql security definer set search_path=pg_catalog,uj_market as $$
declare
 me uuid := auth.uid();
 a accounts;
 j jobs;
 p proofs;
 n integer;
 cost integer;
 target_id uuid := (payload->>'id')::uuid;
begin
 if me is null then raise exception 'লগইন করুন'; end if;
 if op='join' then
   insert into accounts(uid,kind) values(me,payload->>'kind') on conflict do nothing;
 end if;
 select * into a from accounts where uid=me for update;
 if not found then
   if op='read' then return '{}'::jsonb; end if;
   raise exception 'আগে অ্যাকাউন্টের ধরন বাছুন';
 end if;
 if op='deposit' and a.kind='advertiser' then
   if exists(select from deposits where advertiser=me and receipt is null) then raise exception 'আগের অনুরোধ যাচাই চলছে'; end if;
   insert into deposits(advertiser,amount) values(me,(payload->>'amount')::integer);
 elsif op='publish' and a.kind='advertiser' then
   n := (payload->>'slots')::integer;
   cost := (payload->>'price')::integer;
   insert into jobs(owner_id,title,brief,price,slots)
   values(me,trim(payload->>'title'),trim(payload->>'brief'),cost,n);
   if a.funds<n*cost then raise exception 'পর্যাপ্ত বাজেট নেই'; end if;
   update accounts set funds=funds-n*cost where uid=me;
 elsif op in ('submit','approve','reject','close') then
   select * into j from jobs where id=target_id for update;
   if not found or j.closed then raise exception 'কাজটি বন্ধ'; end if;
   if op='submit' and a.kind='worker' then
     if (select count(*) from proofs where job=j.id and state<>'rejected')>=j.slots
     then raise exception 'সব স্থান পূর্ণ'; end if;
     insert into proofs(job,worker,evidence) values(j.id,me,trim(payload->>'evidence'));
   elsif j.owner_id=me and op='close' then
     if exists(select from proofs where job=j.id and state='pending') then raise exception 'আগে সব প্রমাণ যাচাই করুন'; end if;
     select count(*) into n from proofs where job=j.id and state='approved';
     update accounts set funds=funds+(j.slots-n)*j.price where uid=me;
     update jobs set closed=true where id=j.id;
   elsif j.owner_id=me and op in ('approve','reject') then
     select * into p from proofs where id=(payload->>'proof')::uuid and job=j.id and state='pending' for update;
     if not found then raise exception 'ইতিমধ্যে যাচাই হয়েছে'; end if;
     if op='approve' then
       update public.profiles set balance=coalesce(balance,0)+j.price*0.75 where id=p.worker;
       if not found then raise exception 'Worker profile missing'; end if;
       update proofs set state='approved' where id=p.id;
     else
       if coalesce(length(trim(payload->>'reason')),0) not between 3 and 400 then raise exception 'কারণ লিখুন'; end if;
       update proofs set state='rejected',reason=trim(payload->>'reason') where id=p.id;
     end if;
   else raise exception 'অনুমতি নেই';
   end if;
 elsif op not in ('read','join') then raise exception 'অনুমতি নেই';
 end if;
 return jsonb_build_object('kind',a.kind,'funds',(select funds from accounts where uid=me),
 'balance',(select balance from public.profiles where id=me),
 'deposits',(select jsonb_agg(jsonb_build_object('id',id,'amount',amount,'paid',receipt is not null) order by created desc) from deposits where advertiser=me),
 'jobs',(select jsonb_agg((to_jsonb(b)-'owner_id')||jsonb_build_object(
 'left',b.slots-(select count(*) from proofs where job=b.id and state<>'rejected'),
 'proofs',(select jsonb_agg(to_jsonb(q)-'worker' order by q.created desc) from proofs q where q.job=b.id and (b.owner_id=me or q.worker=me))) order by b.created desc)
 from jobs b where b.owner_id=me or (a.kind='worker' and
 (exists(select from proofs where job=b.id and worker=me) or
 (not b.closed and b.slots>(select count(*) from proofs where job=b.id and state<>'rejected'))))));
end $$;
revoke all on function public.uj_market_action(text,jsonb) from public,anon;
grant execute on function public.uj_market_action(text,jsonb) to authenticated;
alter table uj_market.accounts enable row level security;
alter table uj_market.deposits enable row level security;
alter table uj_market.jobs enable row level security;
alter table uj_market.proofs enable row level security;
commit;
