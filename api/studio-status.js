// GET /api/studio-status
// Devuelve métricas clave del estudio para los recordatorios inteligentes
// Protegido con CONTENT_ACCESS_KEY

import { readData } from '../lib/content-store.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const authHeader = req.headers['authorization'] || '';
  const internalToken = process.env.CONTENT_ACCESS_KEY;
  if (internalToken && authHeader !== `Bearer ${internalToken}`) {
    return res.status(401).json({ error: 'No autorizado' });
  }

  try {
    const data = await readData();

    const hooks = (data.hooks || []).filter(h => h.status === 'new');
    const scripts = data.scripts || [];
    const readyToRecord = scripts.filter(s => s.productionStatus === 'por_grabar');
    const recordedToday = (() => {
      const today = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Santiago' });
      return scripts.filter(s => {
        const d = (s.recordedAt || '').slice(0, 10);
        return d === today;
      });
    })();
    const publishedThisWeek = (() => {
      const videos = data.uploadedVideos || [];
      const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Santiago' }));
      const weekStart = new Date(now);
      weekStart.setDate(now.getDate() - now.getDay()); // lunes
      weekStart.setHours(0, 0, 0, 0);
      return videos.filter(v => {
        const d = new Date(v.publishedAt || v.date || 0);
        return d >= weekStart;
      }).length;
    })();

    const byFormat = {};
    for (const h of hooks) {
      const fmt = h.format || 'Sin formato';
      byFormat[fmt] = (byFormat[fmt] || 0) + 1;
    }
    const topFormat = Object.entries(byFormat).sort((a, b) => b[1] - a[1])[0];

    return res.status(200).json({
      hooksNew: hooks.length,
      topFormat: topFormat ? topFormat[0] : null,
      readyToRecord: readyToRecord.length,
      recordedToday: recordedToday.length,
      publishedThisWeek,
      weeklyGoal: 5,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
