// Vercel Serverless Function: /api/cpx/wall-url
// Generates the secure CPX survey wall iframe URL without exposing CPX_SECURE_HASH

const crypto = require('crypto');

module.exports = async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ success: false, error: 'Method Not Allowed' });
  }

  try {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';

    if (!token) {
      return res.status(401).json({
        success: false,
        error: 'Authentication token required.'
      });
    }

    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!supabaseUrl || !supabaseServiceKey) {
      return res.status(500).json({
        success: false,
        error: 'Server Supabase configuration missing.'
      });
    }

    // Verify Supabase JWT server-side so users cannot spoof another user's ID
    const userRes = await fetch(`${supabaseUrl}/auth/v1/user`, {
      headers: {
        'apikey': supabaseServiceKey,
        'Authorization': `Bearer ${token}`
      }
    });

    if (!userRes.ok) {
      return res.status(401).json({
        success: false,
        error: 'Invalid or expired session token.'
      });
    }

    const verifiedUser = await userRes.json();
    const userId = verifiedUser && verifiedUser.id ? String(verifiedUser.id).trim() : '';
    if (!userId) {
      return res.status(401).json({
        success: false,
        error: 'Unable to verify user identity.'
      });
    }

    const appSecureHash = process.env.CPX_SECURE_HASH;
    if (!appSecureHash) {
      return res.status(500).json({
        success: false,
        error: 'CPX_SECURE_HASH is not configured in Vercel environment variables.'
      });
    }

    const cpxAppId = process.env.CPX_APP_ID || '37638';

    // Generate MD5(user_id + "-" + CPX_SECURE_HASH) securely on the server
    const secureHash = crypto
      .createHash('md5')
      .update(`${userId}-${appSecureHash.trim()}`)
      .digest('hex');

    const wallUrl = `https://offers.cpx-research.com/index.php?app_id=${encodeURIComponent(cpxAppId)}&ext_user_id=${encodeURIComponent(userId)}&secure_hash=${secureHash}`;

    return res.status(200).json({
      success: true,
      url: wallUrl,
      app_id: cpxAppId
    });
  } catch (err) {
    console.error('[CPX Wall URL Exception]:', err);
    return res.status(500).json({ success: false, error: 'Internal Server Error' });
  }
};
