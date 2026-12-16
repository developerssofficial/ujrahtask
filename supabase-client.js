// UjrahTask - Supabase Auth & Real Database Client
// Connects frontend to Supabase PostgreSQL & Auth with fallback protection

(function() {
  // Config: Supabase project credentials for client-side Auth and queries
  const CONFIG = window.UJRAH_SUPABASE_CONFIG || {
    url: 'https://zywtxgshbmkjgrkzribf.supabase.co',
    anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp5d3R4Z3NoYm1ramdya3pyaWJmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTI5MzYxOTUsImV4cCI6MjEwODUxMjE5NX0.D3N_UlTJsb1qNX_rbSfK6Wgu2_lD4HoSdAOXD45ggHM'
  };

  let supabase = null;

  // Initialize Supabase client if keys are present and library loaded
  function initSupabase() {
    if (CONFIG.url && CONFIG.anonKey && window.supabase && window.supabase.createClient) {
      try {
        supabase = window.supabase.createClient(CONFIG.url, CONFIG.anonKey);
        console.log('[UjrahTask Auth]: Supabase Real Database Client initialized.');
      } catch (e) {
        console.error('[UjrahTask Auth]: Failed to initialize Supabase client:', e);
      }
    }
  }

  // Attempt initial init
  initSupabase();

  window.ujrahAuth = {
    isConfigured: function() {
      return !!(supabase && CONFIG.url && CONFIG.anonKey);
    },

    getClient: function() {
      return supabase;
    },

    // Get current logged-in user (from Supabase or local session fallback)
    getCurrentUser: async function() {
      if (supabase) {
        try {
          const { data: { session }, error } = await supabase.auth.getSession();
          if (session && session.user) {
            // Fetch profile data from PostgreSQL
            const { data: profile } = await supabase
              .from('profiles')
              .select('*')
              .eq('id', session.user.id)
              .single();

            return {
              id: session.user.id, // Real permanent server-verified UUID
              email: session.user.email,
              name: (profile && profile.full_name) || session.user.user_metadata?.full_name || session.user.email.split('@')[0],
              phone: (profile && profile.phone) || session.user.user_metadata?.phone || '',
              balance: profile ? Number(profile.balance) : 0.0,
              pending: profile ? Number(profile.pending_balance) : 0.0,
              withdrawn: profile ? Number(profile.withdrawn_balance) : 0.0,
              isRealAuth: true
            };
          }
        } catch (err) {
          console.error('[UjrahTask Auth]: Error fetching Supabase user session:', err);
        }
      }

      // Fallback to local session
      return JSON.parse(localStorage.getItem('ujrah_user') || 'null');
    },

    // Sign up with real Supabase Auth
    signUp: async function(email, password, fullName, phone) {
      if (supabase) {
        const { data, error } = await supabase.auth.signUp({
          email: email,
          password: password,
          options: {
            data: {
              full_name: fullName,
              phone: phone
            }
          }
        });

        if (error) {
          throw error;
        }

        const user = data.user;
        const hasSession = !!data.session;
        const sessionData = {
          id: user.id, // Permanent UUID
          email: user.email,
          name: fullName || user.email.split('@')[0],
          phone: phone,
          balance: 0.0,
          pending: 0.0,
          withdrawn: 0.0,
          isRealAuth: true,
          needsEmailConfirmation: !hasSession
        };
        if (hasSession) {
          localStorage.setItem('ujrah_user', JSON.stringify(sessionData));
        }
        return sessionData;
      }

      // Fallback mock signup if Supabase is not yet configured
      const localId = 'usr_' + Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
      const newUser = {
        id: localId,
        email: email,
        name: fullName,
        phone: phone,
        balance: 0.0,
        pending: 0.0,
        withdrawn: 0.0,
        isRealAuth: false
      };
      let existingUsers = JSON.parse(localStorage.getItem('ujrah_users_db') || '[]');
      existingUsers.push(newUser);
      localStorage.setItem('ujrah_users_db', JSON.stringify(existingUsers));
      localStorage.setItem('ujrah_user', JSON.stringify(newUser));
      return newUser;
    },

    // Sign in with real Supabase Auth
    signIn: async function(email, password) {
      if (supabase) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: email,
          password: password
        });

        if (error) {
          throw error;
        }

        const user = data.user;
        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single();

        const sessionData = {
          id: user.id,
          email: user.email,
          name: (profile && profile.full_name) || user.user_metadata?.full_name || user.email.split('@')[0],
          phone: (profile && profile.phone) || user.user_metadata?.phone || '',
          balance: profile ? Number(profile.balance) : 0.0,
          pending: profile ? Number(profile.pending_balance) : 0.0,
          withdrawn: profile ? Number(profile.withdrawn_balance) : 0.0,
          isRealAuth: true
        };
        localStorage.setItem('ujrah_user', JSON.stringify(sessionData));
        return sessionData;
      }

      // Fallback local sign in
      let existingUsers = JSON.parse(localStorage.getItem('ujrah_users_db') || '[]');
      let matched = existingUsers.find(u => u.email === email || u.phone === email);
      const sessionData = matched || {
        id: 'usr_' + Date.now().toString(36),
        name: email.split('@')[0],
        email: email,
        phone: '01700000000',
        balance: 0.0,
        pending: 0.0,
        withdrawn: 0.0,
        isRealAuth: false
      };
      localStorage.setItem('ujrah_user', JSON.stringify(sessionData));
      return sessionData;
    },

    // Sign out
    signOut: async function() {
      if (supabase) {
        try {
          await supabase.auth.signOut();
        } catch (e) {
          console.error('[UjrahTask Auth]: Error signing out of Supabase:', e);
        }
      }
      localStorage.removeItem('ujrah_user');
    },

    // Securely retrieve the CPX Wall URL from server using verified Supabase JWT
    getCPXWallUrl: async function(userId) {
      if (!userId || !supabase) {
        throw new Error('User must be logged in to access CPX survey wall.');
      }

      const { data: { session } } = await supabase.auth.getSession();
      if (!session || !session.access_token) {
        throw new Error('Active session expired. Please log in again.');
      }

      const res = await fetch('/api/cpx/wall-url', {
        headers: {
          'Authorization': `Bearer ${session.access_token}`
        }
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to generate survey wall session.');
      }
      return data.url;
    },

    // Atomic server-side withdrawal request via Supabase RPC
    requestWithdrawal: async function(method, phone, amount) {
      if (!supabase) {
        throw new Error('Database connection unavailable.');
      }
      const { data, error } = await supabase.rpc('request_withdrawal', {
        p_method: method,
        p_phone: phone,
        p_amount: amount
      });
      if (error) {
        throw new Error(error.message || 'Withdrawal request failed.');
      }
      return data;
    },

    // Fetch user's real completed/pending/chargeback transactions from Supabase
    getTransactions: async function() {
      if (!supabase) return [];
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (!session || !session.user) return [];

        const { data, error } = await supabase
          .from('transactions')
          .select('id, trans_id, provider, points, amount_bdt, status, hold_until, created_at')
          .eq('user_id', session.user.id)
          .order('created_at', { ascending: false })
          .limit(25);

        if (error) {
          console.error('[UjrahTask Transactions]: Error fetching transactions:', error);
          return [];
        }
        return data || [];
      } catch (e) {
        console.error('[UjrahTask Transactions]: Exception:', e);
        return [];
      }
    },

    // Fetch active direct tasks from Supabase
    getDirectTasks: async function() {
      if (!supabase) return [];
      try {
        const { data, error } = await supabase
          .from('direct_tasks')
          .select('*')
          .eq('is_active', true)
          .order('created_at', { ascending: false });

        if (error) {
          console.error('[UjrahTask Tasks]: Error fetching direct_tasks:', error);
          return [];
        }
        return data || [];
      } catch (e) {
        console.error('[UjrahTask Tasks]: Exception:', e);
        return [];
      }
    },

    // Submit direct task proof via secure Supabase RPC
    submitDirectTask: async function(taskId, proofText, proofScreenshot) {
      if (!supabase) {
        throw new Error('Database connection unavailable.');
      }
      const { data, error } = await supabase.rpc('submit_direct_task', {
        p_task_id: taskId,
        p_proof_text: proofText,
        p_proof_screenshot: proofScreenshot || ''
      });
      if (error) {
        throw new Error(error.message || 'Failed to submit task proof.');
      }
      return data;
    },

    // Fetch user's direct task submissions
    getTaskSubmissions: async function() {
      if (!supabase) return [];
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (!session || !session.user) return [];

        const { data, error } = await supabase
          .from('task_submissions')
          .select('id, task_id, reward_bdt, status, created_at')
          .eq('user_id', session.user.id)
          .order('created_at', { ascending: false })
          .limit(25);

        if (error) return [];
        return data || [];
      } catch (e) {
        return [];
      }
    },

    // Fetch privacy-safe leaderboard from Supabase RPC
    getLeaderboard: async function(limit = 20) {
      if (!supabase) return [];
      try {
        const { data, error } = await supabase.rpc('get_leaderboard', { p_limit: limit });
        if (error) {
          console.error('[UjrahTask Leaderboard]:', error);
          return [];
        }
        return data || [];
      } catch (e) {
        return [];
      }
    }
  };
})();
