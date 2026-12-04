const {readJson, writeJson} = require('../lib/content-store');

const LI_PATH = '_data/linkedin.json';

module.exports = async function(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({error: 'Method Not Allowed'});
  const key = req.headers['x-api-key'] || '';
  if (!process.env.HERMES_NEWS_KEY || key !== process.env.HERMES_NEWS_KEY) {
    return res.status(401).json({error: 'Unauthorized'});
  }
  const {noticias} = req.body || {};
  if (!Array.isArray(noticias) || noticias.length === 0) {
    return res.status(400).json({error: 'El campo noticias debe ser un array no vacío.'});
  }
  try {
    const stored = await readJson(LI_PATH);
    const li = stored?.data || {posts: [], pendingFromVideos: [], hermesNews: [], analysis: []};
    for (const k of ['posts', 'pendingFromVideos', 'hermesNews', 'analysis'])
      if (!Array.isArray(li[k])) li[k] = [];
    const results = [];
    for (const n of noticias) {
      const link = n.link || '';
      if (!link) { results.push({link, status: 'error', reason: 'missing link'}); continue; }
      if (li.hermesNews.some(x => x.link === link)) {
        results.push({link, status: 'duplicada'}); continue;
      }
      li.hermesNews.unshift({
        id: 'hn' + Date.now() + Math.random().toString(36).slice(2, 6),
        title: (n.titulo || n.title || '').slice(0, 300),
        tag: (n.tema || n.tag || '').slice(0, 60),
        link,
        summary: (n.resumen || n.summary || '').slice(0, 500),
        receivedAt: n.fecha || new Date().toISOString(),
        usedInPost: false
      });
      results.push({link, status: 'guardada'});
    }
    if (li.hermesNews.length > 100) li.hermesNews = li.hermesNews.slice(0, 100);
    try {
      await writeJson(LI_PATH, li, stored?.etag);
    } catch (e) {
      if (String(e?.message || '').includes('422') || String(e?.message || '').includes('409')) {
        return res.status(409).json({error: 'Conflicto: el archivo fue modificado. Reintenta en unos segundos.'});
      }
      throw e;
    }
    return res.status(200).json({results});
  } catch (error) {
    console.error('Hermes news error:', error?.message || error);
    return res.status(500).json({error: 'Error interno al guardar noticias.'});
  }
};
