// POST /api/notify
// Body: { title, message, priority?, tags? }
// Manda una notificación push a ntfy (canal configurado en NTFY_CHANNEL)

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const channel = process.env.NTFY_CHANNEL;
  if (!channel) {
    return res.status(500).json({ error: 'NTFY_CHANNEL no configurado' });
  }

  // Permitir llamadas internas (tareas Claude) con un token simple
  const authHeader = req.headers['authorization'] || '';
  const internalToken = process.env.CONTENT_ACCESS_KEY; // reutilizamos la misma clave
  if (internalToken && authHeader !== `Bearer ${internalToken}`) {
    return res.status(401).json({ error: 'No autorizado' });
  }

  const { title = 'Estudio Benja', message, priority = 3, tags = [] } = req.body || {};
  if (!message) {
    return res.status(400).json({ error: 'message requerido' });
  }

  try {
    const ntfyRes = await fetch(`https://ntfy.sh/${encodeURIComponent(channel)}`, {
      method: 'POST',
      headers: {
        'Title': title,
        'Priority': String(priority),
        'Tags': tags.join(','),
        'Content-Type': 'text/plain; charset=utf-8',
      },
      body: message,
    });

    if (!ntfyRes.ok) {
      const text = await ntfyRes.text();
      return res.status(502).json({ error: `ntfy error ${ntfyRes.status}: ${text}` });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
