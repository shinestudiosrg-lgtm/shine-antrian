const webpush = require('web-push');

const VAPID_PUBLIC_KEY = process.env.VAPID_PUBLIC_KEY || 'BGPmgFuMFeW2tvJPdBAKlLcZPjjYRuBR4VGh1oB174HbVW32xi1FZ6zNYpdW4uD4suLjrvn9aWfGHwBFw0FtxTs';
const VAPID_PRIVATE_KEY = process.env.VAPID_PRIVATE_KEY || 'fSP_nFzzd_hbXc8eOyUsOvf8VXL10sMeUr6tPBeCuO0';

webpush.setVapidDetails(
  'mailto:admin@shinephotostudio.my.id',
  VAPID_PUBLIC_KEY,
  VAPID_PRIVATE_KEY
);

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const { subscription, title, message, url } = body;

    if (!subscription || !subscription.endpoint) {
      return res.status(400).json({ ok: false, error: 'Missing push subscription' });
    }

    const payload = JSON.stringify({
      title: title || '🎉 Giliran Kamu Tiba!',
      body: message || 'Silakan langsung menuju ke bilik Shine Photobooth sekarang!',
      url: url || '/customer.html'
    });

    await webpush.sendNotification(subscription, payload);
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Web Push Error:', err);
    return res.status(500).json({ ok: false, error: err.message });
  }
};
