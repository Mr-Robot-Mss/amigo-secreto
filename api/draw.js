async function rpc(name, body = {}) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key || !url.startsWith('https://')) throw Error('Configuración de Supabase inválida');
  const headers = { apikey: key, 'Content-Type': 'application/json' };
  if (!key.startsWith('sb_secret_')) headers.Authorization = `Bearer ${key}`;
  const r = await fetch(`${url.replace(/\/$/, '')}/rest/v1/rpc/${name}`, {
    method: 'POST', headers, body: JSON.stringify(body), signal: AbortSignal.timeout(10000)
  });
  if (!r.ok) throw Error(`Database RPC ${name}: HTTP ${r.status}`);
  return r.json();
}
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  try {
    if (req.method === 'GET') {
      const data = await rpc('polluelos_status');
      if (!Array.isArray(data) || data.length !== 9) return res.status(503).json({error:'Sorteo aún no configurado.'});
      return res.status(200).json({participants:data});
    }
    if (req.method !== 'POST') {
      res.setHeader('Allow','GET, POST');
      return res.status(405).json({error:'Método no permitido'});
    }
    let body = req.body;
    if (typeof body === 'string') {
      try { body = JSON.parse(body); } catch { return res.status(400).json({error:'Solicitud inválida'}); }
    }
    const {id} = body || {};
    if (!Number.isInteger(id) || id < 1 || id > 9) return res.status(400).json({error:'Participante inválido.'});
    const result = await rpc('polluelos_reveal_once', {p_id:id});
    if (!result) return res.status(409).json({error:'Esta persona ya participó. No se puede revelar nuevamente.'});
    return res.status(200).json(result);
  } catch (error) {
    console.error('LOS POLLUELOS:', error.message);
    return res.status(503).json({error:'No se pudo conectar al sorteo. Intenta nuevamente.'});
  }
}
