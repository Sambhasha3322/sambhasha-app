module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: { message: 'Method not allowed' } });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: { message: 'Server API key (GEMINI_API_KEY) not configured in Vercel.' } });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const { model = 'gemini-3.8-flash', payload } = body;
    const allowedModels = ['gemini-3.8-flash', 'gemini-3.5-flash-lite', 'gemini-3.0-flash'];
    const targetModel = allowedModels.includes(model) ? model : 'gemini-3.8-flash';

    const googleRes = await fetch(
      https://generativelanguage.googleapis.com/v1beta/models/:generateContent?key=,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }
    );

    const data = await googleRes.json();
    return res.status(googleRes.status).json(data);
  } catch (err) {
    return res.status(500).json({ error: { message: err.message || 'Proxy request failed' } });
  }
};
