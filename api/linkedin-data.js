const {hasSession} = require('../lib/content-auth');
const {readJson, writeJson} = require('../lib/content-store');

const LI_PATH = '_data/linkedin.json';

module.exports = async function(req, res) {
  res.setHeader('Cache-Control', 'private, no-store');
  if (!hasSession(req, process.env.SESSION_SECRET)) {
    return res.status(401).json({error: 'Autoriza este dispositivo para acceder a LinkedIn.'});
  }
  try {
    if (req.method === 'GET') {
      const stored = await readJson(LI_PATH);
      if (!stored) return res.status(200).json({posts: [], pendingFromVideos: [], hermesNews: [], analysis: []});
      res.setHeader('ETag', `"${stored.etag}"`);
      return res.status(200).json(stored.data);
    }
    if (req.method !== 'PUT') return res.status(405).json({error: 'Método no permitido.'});
    const data = req.body;
    if (!data || typeof data !== 'object' || Array.isArray(data) || !Array.isArray(data.posts)) {
      return res.status(400).json({error: 'El contenido LinkedIn no tiene un formato válido.'});
    }
    if (Buffer.byteLength(JSON.stringify(data), 'utf8') > 2_000_000) {
      return res.status(413).json({error: 'El respaldo supera el límite permitido.'});
    }
    const ifMatch = req.headers['if-match'];
    const sha = ifMatch ? ifMatch.replace(/^(?:W\/)?"(.*)"$/, '$1') || ifMatch.replace(/^"|"$/g, '') : undefined;
    let etag;
    try {
      etag = await writeJson(LI_PATH, data, sha);
    } catch (e) {
      const msg = String(e?.message || '');
      if (sha && (msg.includes('422') || msg.includes('409'))) {
        return res.status(409).json({error: 'Conflicto: el archivo fue modificado por otra fuente. Recarga y vuelve a guardar.'});
      }
      throw e;
    }
    res.setHeader('ETag', `"${etag}"`);
    return res.status(200).json({ok: true, etag});
  } catch (error) {
    console.error('LinkedIn data error:', error?.message || error);
    return res.status(500).json({error: 'No se pudo sincronizar LinkedIn.'});
  }
};
