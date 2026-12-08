'use strict';

/* ============================================================
   Campanha de Popularização Teatro & Dança — programação interativa
   Lê data/config.json, data/teatros.csv e data/espetaculos.csv
   ============================================================ */

const CATS = {
  'teatro-adulto':   { nome: 'Teatro adulto' },
  'teatro-infantil': { nome: 'Teatro infantil' },
  'danca':           { nome: 'Dança' },
  'stand-up':        { nome: 'Stand-up' },
};
const ICO_ZAP = '<svg class="ico ico-zap" viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16.04 3C9.4 3 4 8.4 4 15.02c0 2.12.56 4.19 1.62 6.01L4 28l7.1-1.86a12.03 12.03 0 0 0 4.94 1.06h.01C22.68 27.2 28 21.8 28 15.18 28 8.4 22.68 3 16.04 3zm0 21.95h-.01c-1.8 0-3.56-.48-5.1-1.4l-.37-.22-3.78.99 1.01-3.68-.24-.38a9.9 9.9 0 0 1-1.52-5.26c0-5.46 4.45-9.9 9.92-9.9 2.65 0 5.14 1.03 7.01 2.9a9.82 9.82 0 0 1 2.9 7c0 5.46-4.45 9.95-9.82 9.95zm5.43-7.43c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z"/></svg>';
const ICO_TICKET = '<svg class="ico ico-ticket" viewBox="0 0 40 28" aria-hidden="true"><path d="M3.5 2h33a1.5 1.5 0 0 1 1.5 1.5v6a4.5 4.5 0 0 0 0 9v6a1.5 1.5 0 0 1-1.5 1.5h-33A1.5 1.5 0 0 1 2 24.5v-6a4.5 4.5 0 0 0 0-9v-6A1.5 1.5 0 0 1 3.5 2z" fill="#fff6d6" stroke="#2a0b35" stroke-width="1.6" stroke-linejoin="round"/><path transform="translate(13.38 5.50) scale(0.17)" fill="#2a0b35" fill-rule="evenodd" d="M0.3 25.4 L0.1 25.5 L0.0 25.8 L0.0 48.0 L0.1 48.4 L0.7 48.8 L0.8 49.1 L0.8 50.4 L0.7 50.7 L0.1 51.2 L0.0 51.5 L0.0 56.0 L0.4 57.0 L0.4 68.2 L0.8 69.2 L0.8 70.6 L1.2 71.6 L1.2 72.6 L1.5 73.3 L1.6 74.4 L2.3 76.1 L2.4 77.2 L3.1 78.5 L3.2 79.2 L3.9 80.4 L4.0 81.2 L5.3 83.7 L5.8 84.3 L6.5 85.6 L7.0 86.2 L8.0 88.0 L9.7 89.8 L10.0 90.4 L10.7 91.1 L11.3 91.4 L13.1 93.1 L13.7 93.3 L14.3 93.9 L21.5 97.5 L22.3 97.6 L23.5 98.3 L24.2 98.4 L25.9 99.1 L26.7 99.1 L27.7 99.5 L28.7 99.5 L29.7 99.9 L35.2 99.9 L35.4 99.7 L35.5 99.4 L35.5 98.1 L35.9 97.1 L35.9 91.4 L35.8 91.1 L35.4 90.9 L32.9 90.9 L31.9 90.5 L19.8 90.5 L19.4 90.3 L19.0 89.8 L18.8 88.7 L18.5 88.0 L18.5 84.7 L18.1 83.7 L18.1 79.9 L18.5 78.9 L18.5 76.7 L18.8 76.0 L19.0 75.3 L19.2 74.8 L19.4 73.7 L20.0 72.5 L20.2 71.7 L21.0 70.0 L21.9 69.0 L22.2 68.4 L23.1 67.5 L23.4 66.9 L25.5 64.7 L25.8 64.1 L26.5 63.3 L27.1 63.0 L28.9 61.3 L29.5 61.1 L30.5 60.1 L35.4 57.7 L36.0 57.6 L36.2 57.3 L36.3 45.5 L35.9 44.9 L35.4 44.7 L34.6 44.6 L33.7 44.1 L32.4 43.1 L31.7 42.2 L31.2 41.2 L31.2 40.4 L30.8 39.5 L31.2 38.6 L31.2 37.4 L31.7 36.4 L32.4 35.4 L33.7 34.5 L34.6 34.0 L35.6 33.9 L35.9 33.7 L36.2 33.3 L36.2 25.6 L36.1 25.4 L35.8 25.3ZM76.7 0.1 L42.8 0.0 L42.5 0.1 L42.4 0.3 L42.4 9.2 L42.5 9.4 L43.0 9.7 L44.1 9.8 L44.6 10.0 L46.0 11.1 L47.0 12.5 L47.0 13.3 L47.4 14.2 L47.1 14.8 L47.0 15.5 L46.5 16.5 L45.7 17.3 L45.1 17.5 L44.3 18.1 L42.9 18.2 L42.2 18.6 L41.9 19.1 L41.9 30.2 L42.0 30.6 L42.4 30.8 L63.3 30.8 L63.6 31.0 L64.0 31.5 L64.1 32.5 L64.4 33.3 L64.4 38.2 L64.0 39.2 L64.0 40.6 L63.6 41.6 L63.6 42.6 L63.3 43.3 L63.2 44.1 L62.9 44.9 L62.8 46.0 L62.5 46.4 L62.4 47.2 L62.1 47.6 L62.0 48.4 L61.7 48.8 L61.6 49.5 L61.3 50.0 L60.8 51.9 L58.4 56.8 L57.4 57.8 L57.2 58.4 L54.8 60.7 L54.2 61.0 L52.8 62.3 L48.7 64.4 L48.0 64.5 L46.4 65.2 L45.3 65.3 L44.5 65.6 L42.5 65.7 L41.6 66.2 L41.5 66.5 L41.5 72.2 L41.9 73.2 L41.9 74.1 L42.0 74.4 L42.2 74.6 L47.3 74.6 L48.3 74.2 L49.3 74.2 L50.0 73.9 L50.9 73.8 L51.6 73.5 L52.4 73.5 L53.2 73.1 L54.3 73.0 L55.5 72.3 L56.3 72.2 L56.7 71.9 L58.6 71.4 L65.1 68.2 L65.7 67.7 L66.3 67.4 L70.2 63.5 L70.4 62.9 L71.3 61.9 L73.2 58.2 L73.7 57.6 L74.2 56.7 L74.3 55.9 L74.6 55.5 L75.1 53.6 L75.8 52.3 L75.8 51.4 L76.2 50.7 L76.2 49.9 L76.5 49.1 L76.6 48.3 L77.0 47.3 L77.0 46.3 L77.4 45.3 L77.4 43.5 L77.8 42.6 L77.8 9.6 L77.4 8.6 L77.4 1.3 L77.1 0.5Z"/></svg>';
const DIA_CURTO = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
const DIA_LONGO = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = s => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const sim = v => /^(sim|s|1|x|true)$/i.test(String(v ?? '').trim());
const pad = n => String(n).padStart(2, '0');
const slug = s => norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/* ---------- datas (sempre strings AAAA-MM-DD; meio-dia evita problemas de fuso) ---------- */
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const dt = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d, 12); };
const somaDias = (s, n) => { const d = dt(s); d.setDate(d.getDate() + n); return iso(d); };
const rotuloDia = s => { const d = dt(s); return `${DIA_LONGO[d.getDay()]}, ${d.getDate()} ${MES[d.getMonth()]}`; };
const rotuloCurto = s => { const d = dt(s); return `${DIA_CURTO[d.getDay()]} ${pad(d.getDate())}/${pad(d.getMonth() + 1)}`; };
const horaFmt = h => { const [hh, mm] = h.split(':'); return mm === '00' ? `${+hh}h` : `${+hh}h${mm}`; };
const reais = v => {
  const n = typeof v === 'number' ? v : parseFloat(String(v).replace(/[^\d,.-]/g, '').replace(/\./g, '').replace(',', '.'));
  return isNaN(n) ? '' : 'R$ ' + n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

/* "hoje" vem do aparelho; ?hoje=2027-01-22 na URL serve para testar */
const HOJE = (h => /^\d{4}-\d{2}-\d{2}$/.test(h) ? h : iso(new Date()))(new URLSearchParams(location.search).get('hoje'));
// espetáculo encerrado: tem sessões e todas são de dias anteriores a hoje
const encerrado = s => s.sessoes.length > 0 && s.sessoes.every(x => x.d < HOJE);

/* links vindos de dados: só http, https e mailto */
const urlOk = u => { const t = String(u ?? '').trim(); return /^(https?:|mailto:)/i.test(t) ? t : ''; };
const lojaUrl = () => urlOk(CFG.lojaUrl) || 'https://www.vaaoteatromg.com.br';
const siteUrl = u => /^https?:\/\//i.test(u) ? u : 'https://' + u;

/* ---------- CSV ---------- */
function parseCSV(text) {
  text = text.replace(/^﻿/, '');
  const primeira = text.split(/\r?\n/, 1)[0];
  const delim = primeira.split(';').length > primeira.split(',').length ? ';' : ',';
  const rows = []; let row = [], f = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c;
    } else if (c === '"') q = true;
    else if (c === delim) { row.push(f); f = ''; }
    else if (c === '\n') { row.push(f); rows.push(row); row = []; f = ''; }
    else if (c !== '\r') f += c;
  }
  if (f !== '' || row.length) { row.push(f); rows.push(row); }
  const head = rows.shift().map(h => h.trim().toLowerCase());
  return rows.filter(r => r.some(x => x.trim())).map(r => Object.fromEntries(head.map((h, i) => [h, (r[i] ?? '').trim()])));
}

/* ---------- sessões ----------
   "2027-01-24 16:00"                       um dia
   "2027-01-20..2027-01-25 16:00"           todos os dias do período
   "2027-01-15..2027-01-29 qui/sex 20:00"   só nos dias da semana indicados
   vários blocos separados por ; ou | ou quebra de linha                     */
function parseSessoes(str) {
  const out = [], erros = [];
  String(str || '').split(/[;|\n]/).map(s => s.trim()).filter(Boolean).forEach(parte => {
    const tk = parte.split(/\s+/);
    const m = tk[0].match(/^(\d{4}-\d{2}-\d{2})(?:\.\.(\d{4}-\d{2}-\d{2}))?$/);
    const h = tk.length > 1 && tk[tk.length - 1].match(/^(\d{1,2})(?:[:h](\d{2})?)?$/i);
    if (!m || !h) { erros.push(parte); return; }
    const hora = `${pad(+h[1])}:${h[2] || '00'}`;
    const dias = tk.slice(1, -1).join(' ').split(/[,/\s]+/).filter(Boolean)
      .map(x => DIA_CURTO.findIndex(d => norm(d) === norm(x).slice(0, 3)));
    if (dias.includes(-1)) { erros.push(parte); return; }
    const fim = m[2] || m[1];
    for (let d = m[1], guarda = 0; d <= fim && guarda < 400; d = somaDias(d, 1), guarda++) {
      if (!dias.length || dias.includes(dt(d).getDay())) out.push({ d, h: hora });
    }
  });
  out.sort((a, b) => (a.d + a.h).localeCompare(b.d + b.h));
  return { sessoes: out, erros };
}

/* ---------- mapas ---------- */
const enderecoLinha = t => [t.endereco, t.bairro, t.cidade].filter(Boolean).join(', ');
function linkWaze(t) {
  if (t.lat && t.lng) return `https://waze.com/ul?ll=${t.lat},${t.lng}&navigate=yes`;
  const q = `${t.nome}, ${t.endereco.split(' - ')[0]}, ${t.cidade}`;
  return `https://waze.com/ul?q=${encodeURIComponent(q)}&navigate=yes`;
}
function linkMaps(t) {
  const q = t.lat && t.lng ? `${t.lat},${t.lng}` : `${t.nome}, ${t.endereco.split(' - ')[0]}, ${t.cidade}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}

/* ---------- estado ---------- */
let CFG, TEATROS = {}, SHOWS = [];
const PADRAO = { q: '', cat: 'todos', dia: '', teatro: '', genero: '', tipo: '', acess: '', view: 'espetaculos' };
const S = { ...PADRAO };

function lerHash() {
  const p = new URLSearchParams(location.hash.slice(1));
  for (const k of Object.keys(PADRAO)) if (p.has(k)) S[k] = p.get(k);
  return p.get('show');
}
let hashDoSite = location.hash; // último endereço escrito pelo próprio site
function gravarHash(show) {
  const p = new URLSearchParams();
  for (const k of Object.keys(PADRAO)) if (S[k] && S[k] !== PADRAO[k]) p.set(k, S[k]);
  if (show) p.set('show', show);
  history.replaceState(history.state, '', location.pathname + location.search + (p.toString() ? '#' + p : ''));
  hashDoSite = location.hash;
}
// (Object.hasOwn não existe em Safari/iOS anterior ao 15.4)
const tem = (obj, k) => Object.prototype.hasOwnProperty.call(obj, k);
// valores antigos ou digitados errado no endereço voltam ao padrão
function validarEstado() {
  const ok = {
    cat: v => v === 'todos' || tem(CATS, v),
    dia: v => /^\d{4}-\d{2}-\d{2}$/.test(v) && v >= CFG.inicio && v <= CFG.fim,
    teatro: v => tem(TEATROS, v),
    genero: v => SHOWS.some(s => s.genero === v),
    tipo: v => v === 'estreia' || v === 'reapresentacao',
    view: v => ['espetaculos', 'teatros', 'ingressos'].includes(v),
  };
  for (const [k, vale] of Object.entries(ok)) if (S[k] !== PADRAO[k] && !vale(S[k])) S[k] = PADRAO[k];
}


/* ---------- medição própria (sem dados pessoais) ----------
   Cada ação manda uma linha para a planilha configurada em config.json > analyticsUrl. */
const SESSAO = (() => { try { let s = sessionStorage.getItem('sid'); if (!s) { s = Math.random().toString(36).slice(2, 10); sessionStorage.setItem('sid', s); } return s; } catch { return 'anon'; } })();
const ORIGEM = (() => {
  const p = new URLSearchParams(location.search);
  // só letras, números, ponto, hífen e sublinhado (o valor vai para a planilha)
  const limpar = v => String(v || '').trim().replace(/\s+/g, '-').replace(/[^\p{L}\p{N}_.-]/gu, '').replace(/^[-.]+/, '').slice(0, 40);
  const o = limpar(p.get('origem') || p.get('o') || p.get('utm_source'));
  try { if (o) sessionStorage.setItem('origem', o); return o || limpar(sessionStorage.getItem('origem')); } catch { return o; }
})();
const SISTEMA = (() => { const u = navigator.userAgent || ''; return /iPhone|iPad|iPod/.test(u) ? 'iOS' : /Android/.test(u) ? 'Android' : /Windows/.test(u) ? 'Windows' : /Mac/.test(u) ? 'Mac' : /Linux|CrOS/.test(u) ? 'Linux' : 'Outro'; })();
function track(evento, d = {}) {
  try {
    if (!CFG?.analyticsUrl || /^(localhost|127\.|\[::1\])/.test(location.hostname) || new URLSearchParams(location.search).has('hoje')) return;
    const s = d.espetaculo ? SHOWS.find(x => x.id === d.espetaculo) : null;
    const corpo = JSON.stringify({
      evento, sessao: SESSAO, origem: ORIGEM, espetaculo: d.espetaculo || '', titulo: s?.titulo || '', categoria: s?.cat || '',
      local: d.local || '', extra: String(d.extra || '').slice(0, 120), genero: s?.genero || '', sistema: SISTEMA, idioma: (navigator.language || '').slice(0, 10),
      referrer: document.referrer ? new URL(document.referrer).hostname : '', dispositivo: matchMedia('(max-width:700px)').matches ? 'celular' : 'computador',
    });
    fetch(CFG.analyticsUrl, { method: 'POST', mode: 'no-cors', body: corpo, keepalive: true });
  } catch { /* medir nunca pode quebrar o site */ }
}

/* tempo com a tela aberta: enviado quando a pessoa sai ou troca de aba */
let ATIVO = 0, DESDE = document.visibilityState === 'visible' ? Date.now() : 0, ULTIMO = 0;
function enviarTempo() {
  if (DESDE) { ATIVO += Date.now() - DESDE; DESDE = 0; }
  const seg = Math.round(ATIVO / 1000);
  if (seg >= 3 && seg !== ULTIMO) { ULTIMO = seg; track('tempo', { extra: seg }); }
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') enviarTempo(); else DESDE = Date.now(); });
addEventListener('pagehide', enviarTempo);

/* ---------- carga ---------- */
async function carregar() {
  const get = async (u, tipo) => {
    const r = await fetch(u, { cache: 'no-cache' });
    if (!r.ok) throw new Error(`${u}: ${r.status}`);
    return tipo === 'json' ? r.json() : r.text();
  };
  CFG = await get('data/config.json', 'json');
  const [tCsv, eCsv] = await Promise.all([get(CFG.csvTeatros, 'text'), get(CFG.csvEspetaculos, 'text')]);
  parseCSV(tCsv).forEach(t => { if (t.id) TEATROS[t.id] = t; });

  const ids = new Set();
  SHOWS = parseCSV(eCsv).filter(r => r.titulo).map(r => {
    const principal = parseSessoes(r.sessoes);
    const erros = principal.erros;
    let id = r.id || slug(r.titulo);
    while (ids.has(id)) id += '-2';
    ids.add(id);
    const t = TEATROS[r.teatro];
    if (!t) console.warn(`[${r.titulo}] teatro "${r.teatro}" não existe em teatros.csv`);
    if (erros.length) console.warn(`[${r.titulo}] sessões inválidas:`, erros);
    if (!CATS[r.categoria]) console.warn(`[${r.titulo}] categoria inválida: "${r.categoria}"`);
    // um espetáculo pode se apresentar em mais de um teatro: coluna outros_locais = "teatro~sala=sessões || ..."
    const locais = [{ teatro: r.teatro, sala: r.sala || '', t, sessoes: principal.sessoes }];
    String(r.outros_locais || '').split('||').map(x => x.trim()).filter(Boolean).forEach(parte => {
      const i = parte.indexOf('='), [tid, sala = ''] = parte.slice(0, i).split('~').map(x => x.trim());
      const outro = parseSessoes(parte.slice(i + 1));
      erros.push(...outro.erros);
      if (i < 1 || !TEATROS[tid]) console.warn(`[${r.titulo}] outro local inválido: "${parte}"`);
      else locais.push({ teatro: tid, sala, t: TEATROS[tid], sessoes: outro.sessoes });
    });
    locais.forEach(l => l.sessoes.forEach(x => { x.local = l; }));
    const quando = x => x.d + x.h;
    locais.sort((a, b) => (a.sessoes[0] ? quando(a.sessoes[0]) : '9').localeCompare(b.sessoes[0] ? quando(b.sessoes[0]) : '9'));
    const sessoes = locais.flatMap(l => l.sessoes).sort((a, b) => quando(a).localeCompare(quando(b)));
    const s = {
      ...r, id, t: locais[0].t, teatro: locais[0].teatro, sala: locais[0].sala, locais, sessoes,
      cat: CATS[r.categoria] ? r.categoria : 'teatro-adulto',
      estreia: sim(r.estreia), libras: sim(r.libras), ad: sim(r.audiodescricao),
      criancas: sim(r.criancas_pagam), esgotado: sim(r.esgotado),
    };
    // além do título como está, aceita "desconectados" para "(Des)Conectados" e "Dom" para "D."
    s.nomeBusca = ` ${[s.titulo, s.titulo.replace(/\(([^)]*)\)\s*/g, '$1'), s.titulo.replace(/\bD\. /g, 'Dom ')].map(limpa).join(' | ')} `; // a busca olha somente o título
    return s;
  });
}

/* ---------- filtros ---------- */
const limpa = x => norm(String(x ?? '').normalize('NFKD')).replace(/[^a-z0-9]+/g, ' ').trim();
let buscaFeita = null, achados = null;
// busca por aproximação (só no título): grafias que soam igual viram a mesma coisa
const som = w => w.replace(/^h/, '').replace(/ph/g, 'f').replace(/th/g, 't').replace(/y/g, 'i').replace(/w/g, 'v')
  .replace(/ch/g, 'x').replace(/qu(?=[ei])/g, 'k').replace(/sc?(?=[ei])|c(?=[ei])/g, 's').replace(/[cq]/g, 'k')
  .replace(/z/g, 's').replace(/g(?=[ei])/g, 'j').replace(/(.)\1+/g, '$1');
// letras erradas, faltando, sobrando ou trocadas de lugar; com "comeco", a palavra pode estar incompleta
function distancia(a, b, comeco) {
  let antes, ant = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const lin = [i];
    for (let j = 1; j <= b.length; j++) {
      lin[j] = Math.min(ant[j] + 1, lin[j - 1] + 1, ant[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) lin[j] = Math.min(lin[j], antes[j - 2] + 1);
    }
    antes = ant; ant = lin;
  }
  return comeco ? Math.min(...ant) : ant[b.length];
}
// quanto a palavra digitada difere da palavra do título (Infinity: não é ela)
function custo(w, t) {
  if (t.startsWith(w)) return 0;
  if (w.length < 3 || /\d/.test(w)) return Infinity; // palavra muito curta ou número: só exato
  const a = som(w), b = som(t);
  if (w.length === 3) return a === b ? .5 : Infinity; // três letras: só se soar igual (oko, oco)
  if (a.length >= 3 && b.startsWith(a)) return .5;
  const d = distancia(a, b, w.length >= 5);
  return d <= (w.length >= 8 ? 2 : 1) ? d : Infinity;
}
// os títulos mais parecidos: todas as palavras têm de bater, e ficam só os de menor diferença
function parecidos(palavras) {
  const notas = SHOWS.map(s => {
    const titulo = s.nomeBusca.split(/[ |]+/).filter(Boolean);
    return [s, palavras.reduce((soma, w) => soma + Math.min(...titulo.map(t => custo(w, t))), 0)];
  });
  const menor = Math.min(...notas.map(x => x[1]));
  return menor < Infinity ? notas.filter(x => x[1] === menor).map(x => x[0]) : [];
}
// A busca considera somente o título do espetáculo, pelo começo das palavras.
// Se o que foi digitado aparece em sequência em algum título, mostra só esses.
function buscar(q) {
  if (q === buscaFeita) return achados;
  const n = limpa(q), palavras = n.split(' ');
  let r = SHOWS.filter(s => s.nomeBusca.includes(' ' + n));
  if (!r.length) r = SHOWS.filter(s => palavras.every(w => s.nomeBusca.includes(' ' + w)));
  if (!r.length) r = parecidos(palavras); // só quando nada bate exatamente
  buscaFeita = q; achados = new Set(r);
  return achados;
}
const porTitulo = (a, b) => limpa(a.titulo).localeCompare(limpa(b.titulo), 'pt'); // ignora reticências etc.
// com um teatro escolhido no filtro, valem só as datas naquele teatro
const temDia = (s, dia) => s.sessoes.some(x => x.d === dia && (!S.teatro || x.local.teatro === S.teatro));
const noTeatro = (s, tid) => s.locais.some(l => l.teatro === tid);
const nomeLocal = l => l.t ? l.t.nome + (l.sala ? ' (' + l.sala + ')' : '') : 'Local a confirmar';
function passa(s, ignorarDia) {
  if (S.cat !== 'todos' && s.cat !== S.cat) return false;
  if (S.teatro && !noTeatro(s, S.teatro)) return false;
  if (S.genero && s.genero !== S.genero) return false;
  if (S.tipo === 'estreia' && !s.estreia) return false;
  if (S.tipo === 'reapresentacao' && s.estreia) return false;
  if (S.acess && !(s.libras || s.ad)) return false;
  if (limpa(S.q) && !buscar(S.q).has(s)) return false;
  if (!ignorarDia && S.dia && !temDia(s, S.dia)) return false;
  return true;
}
const refData = () => (HOJE < CFG.inicio ? CFG.inicio : HOJE);

/* ---------- peças de HTML ---------- */
// só aceita duas porcentagens ("50% 20%"): o valor vai para dentro de um style
const fotoPos = s => /^\d{1,3}% \d{1,3}%$/.test(s.foto_pos || '') ? ` style="object-position:${s.foto_pos}"` : '';
function foto(s, grande) {
  const img = s.foto ? `<img src="${esc(s.foto)}" alt="" loading="lazy"${fotoPos(s)}>` : `<span class="inicial">${esc(s.titulo.trim()[0] || '')}</span>`;
  return img;
}
function selos(s) {
  return [
    `<span class="selo cat">${CATS[s.cat].nome}</span>`,
    s.estreia ? '<span class="selo estreia">Estreante</span>' : '',
    s.libras ? '<span class="selo">Libras</span>' : '',
    s.ad ? '<span class="selo">Audiodescrição</span>' : '',
    encerrado(s) ? '<span class="selo encerrado">Encerrado</span>' : '',
  ].join('');
}
const precoTxt = s => {
  const v = String(s.preco ?? '').trim() === '' ? CFG.precoPadrao : s.preco;
  return /^(0|gratuito|gratis|grátis)$/i.test(String(v).trim()) ? 'Gratuito' : reais(v);
};
function precoHtml(s) {
  const p = precoTxt(s);
  const b = s.preco_bilheteria ? reais(s.preco_bilheteria) : '';
  return `<span class="preco">${p}${b ? `<s>${b} na bilheteria</s>` : ''}</span>`;
}
function botaoComprar(s, classe = 'btn primario', local = 'card') {
  if (encerrado(s)) return `<span class="${classe}" aria-disabled="true">Sessões encerradas</span>`;
  if (s.esgotado) return `<span class="${classe}" aria-disabled="true">Esgotado</span>`;
  const gratis = precoTxt(s) === 'Gratuito';
  if (gratis && !s.link_ingresso) return `<button class="${classe}" data-detalhe="${esc(s.id)}">Entrada gratuita · detalhes</button>`;
  const url = urlOk(s.link_ingresso) || lojaUrl();
  return `<a class="${classe}" href="${esc(url)}" target="_blank" rel="noopener" data-track="comprar" data-id="${esc(s.id)}" data-local="${local}">${ICO_TICKET}Comprar ingresso</a>`;
}

/* ---------- vídeos e links ---------- */
function listaVideos(s) {
  return String(s.videos || '').split('|').map(x => x.trim()).filter(Boolean).map(x => {
    const i = x.indexOf('::');
    return i > -1 ? { rotulo: x.slice(0, i).trim(), url: x.slice(i + 2).trim() } : { rotulo: '', url: x };
  }).filter(v => /^https?:\/\//i.test(v.url));
}
const ytId = u => (u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]{11})/) || [])[1];
const igPost = u => { const m = u.match(/instagram\.com\/(p|reel|tv)\/([\w-]+)/); return m && `https://www.instagram.com/${m[1]}/${m[2]}/embed`; };
function videoHtml(v, id) {
  const yt = ytId(v.url), ig = igPost(v.url);
  const rot = esc(v.rotulo || (yt ? 'Vídeo' : ig ? 'Vídeo no Instagram' : 'Link'));
  if (yt) return `<button type="button" class="video" data-play="yt:${yt}" data-id="${esc(id)}" aria-label="Assistir: ${rot}">
      <img src="https://img.youtube.com/vi/${yt}/hqdefault.jpg" alt="" loading="lazy"><span class="play">▶</span><span class="rot">${rot}</span></button>`;
  if (ig) return `<button type="button" class="video ig" data-play="ig:${esc(ig)}" data-id="${esc(id)}" aria-label="Assistir: ${rot}"><span class="play">▶</span><span class="rot">${rot}</span></button>
      <a class="btn peq" href="${esc(v.url)}" target="_blank" rel="noopener">Abrir no Instagram</a>`;
  const insta = /instagram\.com/i.test(v.url), you = /youtube\.com|youtu\.be/i.test(v.url);
  return `<a class="btn" href="${esc(v.url)}" target="_blank" rel="noopener">${insta ? '📷' : you ? '▶' : '🔗'} ${rot}</a>`;
}
function fichaHtml(txt) {
  const itens = String(txt || '').split('|').map(x => x.trim()).filter(it => it && !/^[^:]{1,48}:\s*[-–—]?\s*$/.test(it));
  return `<dl class="ficha">${itens.map(it => {
    const i = it.indexOf(':');
    return i > 0 && i < 48 ? `<dt>${esc(it.slice(0, i))}</dt><dd>${esc(it.slice(i + 1).trim())}</dd>` : `<dd class="solo">${esc(it)}</dd>`;
  }).join('')}</dl>`;
}

/* ---------- compartilhar ---------- */
// página própria do espetáculo (e/<id>.html, gerada por tools/gerar_compartilhar.py): traz a foto na prévia do WhatsApp
function linkShow(s) { return new URL(`e/${encodeURIComponent(s.id)}.html`, location.origin + location.pathname.replace(/[^/]*$/, '')).href; }
function msgWhats(s) {
  const fim = encerrado(s); // encerrado: sem convite, sem datas passadas e sem preço
  const ref = refData();
  // vão TODAS as datas que ainda não passaram, uma por linha
  const datasDe = lista => lista.filter(x => x.d >= ref).map(x => `📅 ${rotuloCurto(x.d)} às ${horaFmt(x.h)}`);
  const onde = s.locais.filter(l => l.t).flatMap(l => [`📍 ${nomeLocal(l)}`, ...datasDe(l.sessoes)]);
  return [
    'Olha o espetáculo que eu vi na Campanha de Popularização Teatro & Dança! 🎭',
    fim ? '' : 'Vamos juntos? Acho que você vai gostar!',
    '',
    `*${s.titulo.toLocaleUpperCase('pt-BR')}*`,
    ...onde,
    fim ? 'Sessões encerradas.' : `🎟 ${precoTxt(s) === 'Gratuito' ? 'Entrada gratuita' : 'Ingresso a ' + precoTxt(s)}`,
    '',
    linkShow(s),
  ].filter((x, i, a) => x !== '' || a[i - 1] !== '').join('\n');
}
const linkWhats = s => `https://wa.me/?text=${encodeURIComponent(msgWhats(s))}`;
/* ---------- convite para o programa inteiro ---------- */
// o mesmo texto está em tools/gerar_pdf.py: ao mudar um, mude o outro
const CAPA_CONVITE = 'assets/capa-convite.jpg?v=2';
function msgPrograma() {
  const n = c => SHOWS.filter(s => s.cat === c).length;
  const mes = d => d.toLocaleDateString('pt-BR', { month: 'long' });
  const di = dt(CFG.inicio), df = dt(CFG.fim);
  const periodo = `${di.getDate()}${mes(di) === mes(df) ? '' : ' de ' + mes(di)} a ${df.getDate()} de ${mes(df)} de ${df.getFullYear()}`;
  return [
    `🎭 *${CFG.edicao} ${CFG.titulo}*`,
    `📍 BH · ${periodo}`,
    '',
    `*${SHOWS.length} espetáculos*: ${n('teatro-adulto')} adultos, ${n('teatro-infantil')} infantis e ${n('danca')} de dança.`,
    `🎟 *${reais(CFG.precoPadrao)}* nos Postos Sinparc, app e internet.`,
    '',
    '👉 Eu acho que você vai gostar, e a gente bem que podia ir juntos em algum desses espetáculos!',
    CFG.siteUrl,
    '',
    '📲 *Compartilhe com os amigos!* 💜',
  ].join('\n');
}
// no celular manda a própria capa, inteira, com o texto de legenda; sem esse recurso, segue o link do WhatsApp (só texto)
function iniciarConvite() {
  const btn = $('#btn-programa');
  if (!btn || HOJE > CFG.fim) return; // campanha encerrada: sem convite
  const texto = msgPrograma();
  btn.href = `https://wa.me/?text=${encodeURIComponent(texto)}`;
  btn.innerHTML = `${ICO_ZAP}Compartilhar o programa`;
  btn.hidden = false;
  if (!navigator.canShare || !matchMedia('(pointer: coarse)').matches) return;
  let capa = null;
  // a capa é baixada antes do toque: o celular só deixa compartilhar logo depois dele
  setTimeout(() => fetch(CAPA_CONVITE).then(r => r.ok ? r.blob() : null).then(b => {
    const f = b && new File([b], 'campanha-teatro-e-danca.jpg', { type: 'image/jpeg' });
    if (f && navigator.canShare({ files: [f] })) capa = f;
  }).catch(() => {}), 1200);
  btn.addEventListener('click', e => {
    if (!capa) return;
    e.preventDefault();
    navigator.share({ files: [capa], text: texto }).catch(err => { if (err.name !== 'AbortError') location.href = btn.href; });
  });
}
const localLinha = l => `<div class="local">📍 ${l.t ? esc(l.t.nome) : 'Local a confirmar'}${l.sala ? ` <span class="meta">(${esc(l.sala)})</span>` : ''}</div>`;
// local(is) e horários do cartão
function locaisCard(s) {
  if (s.locais.length === 1) return localLinha(s.locais[0]) + horasCard(s);
  return s.locais.filter(l => !S.dia || l.sessoes.some(x => x.d === S.dia))
    .map(l => localLinha(l) + horasCard({ sessoes: l.sessoes })).join('');
}
function horasCard(s) {
  if (S.dia) {
    const hs = s.sessoes.filter(x => x.d === S.dia).map(x => `<span class="hora destaque">${horaFmt(x.h)}</span>`);
    return `<div class="horas">${hs.join('')}</div>`;
  }
  const ref = refData();
  let prox = s.sessoes.filter(x => x.d >= ref);
  if (!prox.length) prox = s.sessoes.slice(-3); // encerrado: o selo avisa; mostra as últimas datas
  const mostra = prox.slice(0, 3).map(x => `<span class="hora">${rotuloCurto(x.d)} · ${horaFmt(x.h)}</span>`);
  const resto = prox.length - 3;
  return `<div class="horas">${mostra.join('')}${resto > 0 ? `<span class="hora">+${resto}</span>` : ''}</div>`;
}

function cardHtml(s) {
  const t = s.t;
  const onde = s.locais.map(l => l.teatro).filter(x => TEATROS[x]).join(',');
  return `<article class="card" data-card="${esc(s.id)}" tabindex="0" style="--cat:var(--c-${s.cat})">
    <div class="foto${s.foto ? ' inteira' : ''}">${foto(s)}</div>
    <div class="corpo">
      <div class="selos">${selos(s)}</div>
      <h3 class="titulo">${esc(s.titulo)}</h3>
      <div class="meta">${[s.genero, s.classificacao, s.duracao].filter(Boolean).map(esc).join(' · ')}</div>
      ${locaisCard(s)}
      ${precoHtml(s)}
      <div class="acoes">
        ${botaoComprar(s)}
        <button class="btn" data-detalhe="${esc(s.id)}">Detalhes</button>
        ${onde ? `<button class="btn" data-onde="${esc(onde)}">Como chegar</button>` : ''}
        ${listaVideos(s).length ? `<button class="btn" data-detalhe="${esc(s.id)}" data-sec="sec-videos">▶ Vídeos</button>` : ''}
        <a class="btn whats" href="${esc(linkWhats(s))}" target="_blank" rel="noopener" aria-label="Compartilhar no WhatsApp" data-track="whatsapp" data-id="${esc(s.id)}" data-local="card">${ICO_ZAP}Compartilhar</a>
      </div>
    </div>
  </article>`;
}

/* ---------- renderização ---------- */
function renderCats() {
  const cnt = c => SHOWS.filter(s => (c === 'todos' || s.cat === c) && passaSemCat(s)).length;
  const itens = [['todos', 'Todos'], ...Object.entries(CATS).map(([k, v]) => [k, v.nome])]
    .filter(([k]) => k === 'todos' || SHOWS.some(s => s.cat === k));
  $('#cats').innerHTML = itens.map(([k, nome]) =>
    `<button class="chip" data-cat="${k}" aria-pressed="${S.cat === k}">${nome}<small>${cnt(k)}</small></button>`).join('');
}
function renderTipos() {
  const base = SHOWS.filter(s => { const t = S.tipo; S.tipo = ''; const r = passa(s, false); S.tipo = t; return r; });
  const n = { estreia: base.filter(s => s.estreia).length, reapresentacao: base.filter(s => !s.estreia).length };
  $('#tipos').innerHTML = `<span class="rotulo">Na Campanha</span><button class="chip" data-tipo="*" aria-pressed="${!S.tipo}">Todos</button>` +
    `<button class="chip" data-tipo="estreia" aria-pressed="${S.tipo === 'estreia'}">Estreantes<small>${n.estreia}</small></button>` +
    `<button class="chip" data-tipo="reapresentacao" aria-pressed="${S.tipo === 'reapresentacao'}">Reapresentações<small>${n.reapresentacao}</small></button>`;
}
function renderGeneros() {
  const base = SHOWS.filter(s => { const g = S.genero; S.genero = ''; const r = passa(s, false); S.genero = g; return r; });
  const gs = [...new Set(SHOWS.map(s => s.genero).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'pt'));
  $('#generos').innerHTML = `<span class="rotulo">Gênero</span><button class="chip" data-gen="*" aria-pressed="${!S.genero}">Todos</button>` +
    gs.map(g => [g, base.filter(s => s.genero === g).length]).filter(([g, n]) => n || S.genero === g)
      .map(([g, n]) => `<button class="chip" data-gen="${esc(g)}" aria-pressed="${S.genero === g}">${esc(g)}<small>${n}</small></button>`).join('');
}
function passaSemCat(s) {
  const cat = S.cat; S.cat = 'todos';
  const r = passa(s, false);
  S.cat = cat; return r;
}

let diasPosicionados = false;
function renderDias() {
  const base = SHOWS.filter(s => passa(s, true));
  let h = '';
  for (let d = CFG.inicio; d <= CFG.fim; d = somaDias(d, 1)) {
    const n = base.filter(s => temDia(s, d)).length;
    const dow = dt(d).getDay(), dd = dt(d);
    h += `<button class="dia${d === HOJE ? ' hoje' : ''}${n ? '' : ' vazio'}${dow === 0 || dow === 6 ? ' fds' : ''}" data-dia="${d}" aria-pressed="${S.dia === d}" aria-label="${rotuloDia(d)}, ${n} espetáculos">
      <span>${DIA_CURTO[dow]}</span><b>${dd.getDate()}</b><i>${dd.getDate() === 1 || d === CFG.inicio ? MES[dd.getMonth()] : n}</i></button>`;
  }
  $('#dias').innerHTML = h;
  $('#btn-hoje').setAttribute('aria-pressed', S.dia === HOJE);
  $('#btn-amanha').setAttribute('aria-pressed', S.dia === somaDias(HOJE, 1));
  $('#btn-todos-dias').setAttribute('aria-pressed', !S.dia);
  // centraliza o dia escolhido; na primeira vez, o dia de hoje (durante a Campanha)
  const alvo = S.dia ? '[aria-pressed="true"]' : (!diasPosicionados && '.hoje');
  diasPosicionados = true;
  if (alvo) setTimeout(() => {
    const c = $('#dias'), sel = $(alvo, c);
    if (sel) c.scrollLeft = sel.offsetLeft - (c.clientWidth - sel.offsetWidth) / 2;
  }, 50);
}

function renderSelects() {
  const ts = Object.values(TEATROS).filter(t => SHOWS.some(s => noTeatro(s, t.id))).sort((a, b) => a.nome.localeCompare(b.nome, 'pt'));
  $('#sel-teatro').innerHTML = `<option value="">Todos os teatros</option>` +
    ts.map(t => `<option value="${esc(t.id)}">${esc(t.nome)}</option>`).join('');
  const gs = [...new Set(SHOWS.map(s => s.genero).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'pt'));
  $('#sel-genero').innerHTML = `<option value="">Todos os gêneros</option>` + gs.map(g => `<option>${esc(g)}</option>`).join('');
  $('#sel-teatro').value = S.teatro; $('#sel-genero').value = S.genero;
  $('#chk-acess').checked = !!S.acess; $('#busca').value = S.q;
  if (S.teatro || S.genero || S.acess) $('#mais').open = true;
}

function renderLista() {
  const alvo = $('#lista');
  let lista = SHOWS.filter(s => passa(s, false));
  if (S.dia) {
    const primeira = s => s.sessoes.find(x => x.d === S.dia).h;
    lista.sort((a, b) => primeira(a).localeCompare(primeira(b)) || porTitulo(a, b));
  } else lista.sort(porTitulo);

  renderResumo();

  if (!lista.length) {
    alvo.innerHTML = `<p class="vazio-msg">Nenhum espetáculo encontrado com esses filtros.<br><button class="btn" id="limpar" style="margin-top:12px">Limpar filtros</button></p>`;
    return;
  }
  const grupos = Object.keys(CATS).map(k => [k, lista.filter(s => s.cat === k)]).filter(([, l]) => l.length);
  if (S.cat === 'todos' && grupos.length > 1) {
    alvo.innerHTML = grupos.map(([k, l]) => `<section class="grupo" id="g-${k}" style="--cat:var(--c-${k})">
      <h2><span>${CATS[k].nome}</span><small>${l.length} ${l.length === 1 ? 'espetáculo' : 'espetáculos'}</small></h2>
      <div class="grid">${l.map(cardHtml).join('')}</div></section>`).join('');
  } else alvo.innerHTML = `<div class="grid">${lista.map(cardHtml).join('')}</div>`;
}

/* Resumo no topo da lista: quantos espetáculos de cada categoria (no dia escolhido); clicar filtra. */
function renderResumo() {
  const base = SHOWS.filter(passaSemCat);
  const porCat = Object.keys(CATS).map(k => [k, base.filter(s => s.cat === k).length]).filter(([, n]) => n);
  const teatros = new Set(base.flatMap(s => S.dia ? s.sessoes.filter(x => x.d === S.dia).map(x => x.local.teatro) : s.locais.map(l => l.teatro)).filter(Boolean)).size;
  const quando = S.dia ? `${rotuloDia(S.dia)}${S.dia === HOJE ? ' (hoje)' : ''}` : 'Toda a programação';
  const titulo = quando.charAt(0).toUpperCase() + quando.slice(1);
  const n = base.length;
  const chips = porCat.map(([k, c]) => `<button class="rc${S.cat === k ? ' ativo' : ''}" data-cat="${k}" style="--cat:var(--c-${k})" aria-pressed="${S.cat === k}"><b>${c}</b><span>${CATS[k].nome}</span></button>`).join('');
  $('#resumo').innerHTML = n ? `<div class="resumo-box">
      <div class="resumo-tit"><b>${esc(titulo)}</b><span>${n} ${n === 1 ? 'espetáculo' : 'espetáculos'} em ${teatros} ${teatros === 1 ? 'teatro' : 'teatros'}</span></div>
      <div class="resumo-chips">${chips}${S.cat !== 'todos' ? '<button class="rc todos" data-cat="todos"><b>↺</b><span>Ver todos</span></button>' : ''}</div>
    </div>` : '';
}

function renderTeatros() {
  const palavras = limpa(S.q).split(' ').filter(Boolean); // ignora acentos e pontuação
  const ts = Object.values(TEATROS).filter(t => SHOWS.some(s => noTeatro(s, t.id)))
    .filter(t => { const texto = limpa(`${t.nome} ${t.bairro} ${t.endereco} ${t.cidade}`); return palavras.every(w => texto.includes(w)); })
    .sort((a, b) => a.nome.localeCompare(b.nome, 'pt'));
  $('#resumo').textContent = ts.length === 1 ? '1 teatro ou espaço' : `${ts.length} teatros e espaços`;
  if (!ts.length) {
    $('#lista').innerHTML = '<p class="vazio-msg">Nenhum teatro encontrado.<br>Tente outro nome ou bairro.</p>';
    return;
  }
  $('#lista').innerHTML = `<div class="lista-teatros">${ts.map(t => {
    const n = SHOWS.filter(s => noTeatro(s, t.id)).length;
    return `<article class="teatro">
      <h3>${esc(t.nome)}</h3>
      <p>📍 ${esc(enderecoLinha(t))}</p>
      ${t.telefone ? `<p>☎ <a href="tel:${esc(t.telefone.replace(/[^\d+]/g, ''))}">${esc(t.telefone)}</a></p>` : ''}
      ${t.lugares ? `<p>🪑 ${esc(t.lugares)} lugares</p>` : ''}
      ${t.acessibilidade ? `<p>♿ ${esc(t.acessibilidade)}</p>` : ''}
      ${t.onibus ? `<p>🚌 ${esc(t.onibus)}</p>` : ''}
      <div class="acoes">
        <a class="btn waze peq" href="${esc(linkWaze(t))}" target="_blank" rel="noopener" data-track="waze" data-extra="${esc(t.id)}" data-local="aba-teatros">Abrir no Waze</a>
        <a class="btn peq" href="${esc(linkMaps(t))}" target="_blank" rel="noopener" data-track="maps" data-extra="${esc(t.id)}" data-local="aba-teatros">Google Maps</a>
        ${n ? `<button class="btn peq" data-ver-teatro="${esc(t.id)}">${n} ${n === 1 ? 'espetáculo' : 'espetáculos'}</button>` : ''}
      </div>
    </article>`;
  }).join('')}</div>`;
}

function renderIngressos() {
  $('#resumo').textContent = '';
  const c = CFG.contato || {};
  $('#lista').innerHTML = `
    <div class="bloco"><h2>Ingressos: ${reais(CFG.precoPadrao)}</h2>
      <p>(Valor promocional nos Postos Sinparc, no app e na internet.)</p>
      <p><a class="btn primario" href="${esc(lojaUrl())}" target="_blank" rel="noopener">${ICO_TICKET}Comprar on-line</a></p></div>
    <div class="bloco"><h2>Bom saber</h2><ul>${(CFG.regras || []).map(r => `<li>${esc(r)}</li>`).join('')}</ul></div>
    <div class="bloco"><h2>Dúvidas</h2>
      <p>${c.email ? `E-mail: <a href="mailto:${esc(c.email)}">${esc(c.email)}</a><br>` : ''}${c.instagram ? `Instagram: <a href="https://www.instagram.com/${esc(c.instagram.replace(/^@/, ''))}/" target="_blank" rel="noopener">${esc(c.instagram)}</a>` : ''}</p></div>`;
}

function render() {
  // o innerHTML dos filtros é refeito: guarda qual chip tinha o foco para devolvê-lo
  const ativo = document.activeElement;
  const chave = ['cat', 'tipo', 'gen', 'dia'].find(k => ativo?.dataset?.[k] !== undefined);
  const grupo = chave && ativo.parentElement.closest('[id]')?.id;
  const voltarFoco = grupo && `#${grupo} [data-${chave}="${CSS.escape(ativo.dataset[chave])}"]`;
  document.querySelectorAll('.tab').forEach(b => b.setAttribute('aria-pressed', b.dataset.view === S.view));
  const filtrosShow = S.view === 'espetaculos';
  $('#cats').hidden = $('#tipos').hidden = $('#generos').hidden = $('#dias-wrap').hidden = $('#mais').hidden = !filtrosShow;
  $('#filtros').hidden = S.view === 'ingressos';
  $('#busca').placeholder = filtrosShow ? 'Buscar pelo nome do espetáculo…' : 'Buscar teatro ou bairro…';
  if (filtrosShow) { renderCats(); renderTipos(); renderGeneros(); renderDias(); renderLista(); }
  else if (S.view === 'teatros') renderTeatros();
  else renderIngressos();
  if (voltarFoco && !ativo.isConnected) $(voltarFoco)?.focus({ preventScroll: true });
  gravarHash($('#dlg').open ? $('#dlg').dataset.id : '');
}

/* cada aba com lista tem a sua própria busca */
const BUSCAS = { espetaculos: '', teatros: '' };
function trocarAba(view) {
  if (S.view in BUSCAS) BUSCAS[S.view] = $('#busca').value.trim();
  S.view = view;
  S.q = BUSCAS[view] || '';
  $('#busca').value = S.q;
}

/* ---------- avisos ---------- */
function aviso(msg) {
  const el = $('#aviso');
  el.hidden = !msg; el.textContent = msg || '';
}
function irParaDia(d) {
  aviso('');
  S.dia = d; render();
}
function botaoHoje() {
  if (HOJE >= CFG.inicio && HOJE <= CFG.fim) return irParaDia(HOJE);
  if (HOJE < CFG.inicio) {
    irParaDia(CFG.inicio);
    aviso(`A Campanha começa em ${rotuloDia(CFG.inicio)}. Mostrando a programação do primeiro dia.`);
  } else aviso(`A Campanha ${CFG.ano} terminou em ${rotuloDia(CFG.fim)}. Escolha outro dia na lista.`);
}

/* ---------- modais ----------
   Abrir um modal cria uma entrada no histórico, para o botão "voltar" do celular fechá-lo
   em vez de sair do site. Quem chega por link direto (#show=) não ganha entrada extra. */
let voltando = false; // true enquanto o history.back() feito pelo próprio site não termina
// Safari/iOS anterior ao 15.4 não conhece <dialog>: o mínimo para o detalhe abrir e fechar
function dialogoAntigo(d) {
  if (typeof d.showModal === 'function') return;
  Object.defineProperty(d, 'open', { get: () => d.hasAttribute('open') });
  d.showModal = () => d.setAttribute('open', '');
  d.close = () => { if (!d.open) return; d.removeAttribute('open'); setTimeout(() => d.dispatchEvent(new Event('close'))); };
  d.classList.add('antigo');
}
function abrirDlg(html, id = '', semEntrada = false) {
  const d = $('#dlg');
  if (!d.open && !semEntrada && !history.state?.modal) {
    history.replaceState({ base: true }, '');
    history.pushState({ modal: true }, '');
  }
  d.innerHTML = `<button class="fechar" data-fechar aria-label="Fechar">×</button>${html}`;
  d.dataset.id = id;
  if (!d.open) d.showModal();
  d.scrollTop = 0;
  gravarHash(id);
}
function aoFecharDlg() {
  const d = $('#dlg');
  if (d.open) return; // já foi reaberto
  d.innerHTML = ''; // remove os vídeos: sem isso o áudio continua tocando
  d.dataset.id = '';
  if (history.state?.modal) { voltando = true; history.back(); }
  else gravarHash('');
}
function aoNavegar() {
  const d = $('#dlg');
  if (voltando) { voltando = false; gravarHash(d.open ? d.dataset.id : ''); return; }
  if (history.state?.base) { // voltou de um modal
    if (d.open) d.close();
    d.dataset.id = '';
    gravarHash('');
  } else if (history.state?.modal && !d.open) { // botão "avançar"
    const id = new URLSearchParams(location.hash.slice(1)).get('show');
    if (id) abrirDetalhe(id);
    hashDoSite = location.hash;
  }
}
function enderecoBox(t, showId = '') {
  return `<div class="endereco-box"><b>${esc(t.nome)}</b><br>${esc(enderecoLinha(t))}
    ${t.telefone ? `<br><span class="meta">☎ ${esc(t.telefone)}</span>` : ''}
    ${t.onibus ? `<br><span class="meta">🚌 ${esc(t.onibus)}</span>` : ''}
    ${t.acessibilidade ? `<br><span class="meta">♿ ${esc(t.acessibilidade)}</span>` : ''}</div>
    <div class="acoes">
      <a class="btn waze" href="${esc(linkWaze(t))}" target="_blank" rel="noopener" data-track="waze" data-id="${esc(showId)}" data-extra="${esc(t.id)}" data-local="${showId ? 'detalhe' : 'como-chegar'}">Abrir no Waze</a>
      <a class="btn" href="${esc(linkMaps(t))}" target="_blank" rel="noopener" data-track="maps" data-id="${esc(showId)}" data-extra="${esc(t.id)}" data-local="${showId ? 'detalhe' : 'como-chegar'}">Google Maps</a>
      <button class="btn" data-copiar="${esc(enderecoLinha(t))}">Copiar endereço</button>
    </div>`;
}
function abrirOnde(ids) {
  const ts = String(ids).split(',').map(x => TEATROS[x]).filter(Boolean); if (!ts.length) return;
  abrirDlg(`<div class="dlg-corpo"><h2 id="dlg-titulo">Como chegar</h2>${ts.map(t => enderecoBox(t)).join('<br>')}</div>`);
}
function abrirDetalhe(id, secao, semEntrada) {
  const s = SHOWS.find(x => x.id === id); if (!s) return;
  track('ver_espetaculo', { espetaculo: id, local: secao ? 'videos' : '' });
  const dias = lista => lista.map(x => `<div class="${x.d < HOJE ? 'passou' : ''}">${rotuloDia(x.d)} · <b>${horaFmt(x.h)}</b></div>`).join('') || '<div>Datas a confirmar</div>';
  const varios = s.locais.length > 1;
  const sessoesHtml = s.locais.map(l => `${varios ? `<p class="local-sessoes">📍 ${esc(nomeLocal(l))}</p>` : ''}<div class="sessoes-lista">${dias(l.sessoes)}</div>`).join('');
  const ondeHtml = s.locais.filter(l => l.t).map(l => `<h3>Onde${l.sala ? ` · ${esc(l.sala)}` : ''}</h3>${enderecoBox(l.t, s.id)}`).join('');
  const vids = listaVideos(s).map(v => videoHtml(v, s.id));
  const extras = [s.instagram && `<a class="btn" href="https://www.instagram.com/${esc(s.instagram.replace(/^@/, ''))}/" target="_blank" rel="noopener">📷 ${esc(s.instagram)}</a>`,
    s.site && `<a class="btn" href="${esc(siteUrl(s.site))}" target="_blank" rel="noopener">🔗 ${esc(s.site.replace(/^https?:\/\//i, '').split(/[/?#]/)[0])}</a>`].filter(Boolean);
  abrirDlg(`
    <div class="dlg-foto${s.foto ? ' inteira' : ''}" style="--cat:var(--c-${s.cat})">${s.foto ? `<img src="${esc(s.foto)}" alt=""${fotoPos(s)}>` : ''}</div>
    <div class="dlg-corpo" style="--cat:var(--c-${s.cat})">
      <div class="selos" style="position:static">${selos(s)}</div>
      <h2 id="dlg-titulo" class="nome-show">${esc(s.titulo)}</h2>
      <div class="meta">${[['Gênero', s.genero], ['Classificação', s.classificacao], ['Duração', s.duracao], ['Na Campanha', s.estreia ? 'Estreante' : 'Reapresentação']].filter(([, v]) => v).map(([k, v]) => `${k}: ${esc(v)}`).join(' · ')}</div>
      <div class="meta">Produção: ${esc(s.produtor || '—')}</div>
      <div class="acoes">${botaoComprar(s, 'btn primario', 'topo')}
        <a class="btn whats" href="${esc(linkWhats(s))}" target="_blank" rel="noopener" data-track="whatsapp" data-id="${esc(s.id)}" data-local="topo">${ICO_ZAP}Compartilhar no WhatsApp</a></div>
      ${s.criancas ? '<p class="meta">Todas as crianças pagam ingresso.</p>' : ''}
      ${s.sinopse ? `<h3>Sinopse</h3><p>${esc(s.sinopse)}</p>` : ''}
      ${vids.length || extras.length ? `<h3 id="sec-videos">Vídeos e links</h3><div class="videos">${vids.join('')}</div>${extras.length ? `<div class="acoes">${extras.join('')}</div>` : ''}` : ''}
      ${s.ficha ? `<h3>Ficha técnica</h3>${fichaHtml(s.ficha)}` : ''}
      <h3>Sessões</h3>${sessoesHtml}
      <h3>Ingressos</h3>
      <div class="precos"><div><b>${precoTxt(s)}</b><span>${precoTxt(s) === 'Gratuito' ? 'Entrada' : 'Postos Sinparc, app e internet'}</span></div>
      ${s.preco_bilheteria ? `<div><b>${reais(s.preco_bilheteria)}</b><span>Inteira na bilheteria</span></div>` : ''}</div>
      <div class="acoes">${botaoComprar(s, 'btn primario', 'preco')}</div>
      ${ondeHtml}
      <div class="acoes" style="margin-top:18px">${botaoComprar(s, 'btn primario', 'fim')}
        <a class="btn whats" href="${esc(linkWhats(s))}" target="_blank" rel="noopener" data-track="whatsapp" data-id="${esc(s.id)}" data-local="fim">${ICO_ZAP}Compartilhar no WhatsApp</a>
        <button class="btn" data-copiarlink="${esc(s.id)}">Copiar link</button></div>
    </div>`, s.id, semEntrada);
  if (secao) setTimeout(() => $('#' + secao)?.scrollIntoView({ block: 'start' }), 60);
}
function tocarVideo(el) {
  track('video', { espetaculo: el.dataset.id, extra: el.dataset.play.split(':')[0] });
  const [tipo, ...r] = el.dataset.play.split(':'); const v = r.join(':');
  if (tipo === 'yt') el.outerHTML = `<div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/${v}?autoplay=1&rel=0" title="Vídeo" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe></div>`;
  else el.outerHTML = `<div class="video-frame ig"><iframe src="${v}" title="Instagram" allowfullscreen loading="lazy"></iframe></div>`;
}
async function copiarTexto(texto, el, feito, pedido) {
  try { await navigator.clipboard.writeText(texto); el.textContent = feito; } catch { prompt(pedido, texto); }
}
function copiarLink(id, el) {
  const s = SHOWS.find(x => x.id === id);
  track('copiar_link', { espetaculo: id });
  copiarTexto(linkShow(s), el, 'Link copiado!', 'Copie o link:');
}

/* ---------- eventos ---------- */
function ligar() {
  let t;
  $('#busca').addEventListener('keydown', e => {
    if (e.key !== 'Enter') return;
    // confirma a busca: fecha o teclado e leva até o resultado
    clearTimeout(t); S.q = e.target.value.trim(); render(); e.target.blur(); $('#resumo').scrollIntoView();
  });
  let tb; $('#busca').addEventListener('input', e => { clearTimeout(t); t = setTimeout(() => { S.q = e.target.value.trim(); render(); }, 120); clearTimeout(tb); tb = setTimeout(() => { if (S.q.length >= 3) track('busca', { extra: S.q }); }, 1500); });
  $('#sel-teatro').addEventListener('change', e => { track('filtro', { local: 'teatro', extra: e.target.value }); S.teatro = e.target.value; render(); });
  $('#sel-genero').addEventListener('change', e => { track('filtro', { local: 'genero', extra: e.target.value }); S.genero = e.target.value; render(); });
  $('#chk-acess').addEventListener('change', e => { S.acess = e.target.checked ? '1' : ''; render(); });
  $('#btn-hoje').addEventListener('click', botaoHoje);
  $('#btn-amanha').addEventListener('click', () => {
    const d = somaDias(HOJE, 1);
    if (d >= CFG.inicio && d <= CFG.fim) irParaDia(d);
    else aviso(`Amanhã (${rotuloDia(d)}) está fora do período da Campanha, de ${rotuloDia(CFG.inicio)} a ${rotuloDia(CFG.fim)}.`);
  });
  $('#btn-todos-dias').addEventListener('click', () => irParaDia(''));

  const abrirCard = e => {
    const c = e.target.closest('[data-card]');
    if (c && !e.target.closest('a,button,select,input')) { abrirDetalhe(c.dataset.card); return true; }
  };
  // preventDefault: sem ele o mesmo Enter "clica" no botão Fechar, que recebe o foco ao abrir
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches?.('[data-card]')) { e.preventDefault(); abrirCard(e); } });
  document.addEventListener('click', e => {
    const tr = e.target.closest('[data-track]');
    if (tr) track(tr.dataset.track, { espetaculo: tr.dataset.id, local: tr.dataset.local, extra: tr.dataset.extra });
    if (abrirCard(e)) return;
    const el = e.target.closest('[data-view],[data-cat],[data-gen],[data-tipo],[data-dia],[data-detalhe],[data-onde],[data-ver-teatro],[data-fechar],[data-copiar],[data-copiarlink],[data-play],#limpar');
    if (!el) return;
    const d = el.dataset;
    if (d.view) { track('aba', { extra: d.view }); clearTimeout(t); trocarAba(d.view); aviso(''); render(); scrollTo({ top: 0 }); }
    else if (d.cat) { track('filtro', { local: 'categoria', extra: d.cat }); S.cat = (S.cat === d.cat && d.cat !== 'todos') ? 'todos' : d.cat; render(); }
    else if (d.tipo) { const t = d.tipo === '*' ? '' : d.tipo; track('filtro', { local: 'tipo', extra: t }); S.tipo = S.tipo === t ? '' : t; render(); }
    else if (d.gen) { const g = d.gen === '*' ? '' : d.gen; track('filtro', { local: 'genero', extra: g }); S.genero = S.genero === g ? '' : g; $('#sel-genero').value = S.genero; render(); }
    else if (d.dia) { track('filtro', { local: 'dia', extra: d.dia }); aviso(''); S.dia = S.dia === d.dia ? '' : d.dia; render(); }
    else if (d.detalhe) abrirDetalhe(d.detalhe, d.sec);
    else if (d.onde) abrirOnde(d.onde);
    else if (d.verTeatro) { trocarAba('espetaculos'); BUSCAS.espetaculos = ''; Object.assign(S, PADRAO, { teatro: d.verTeatro }); renderSelects(); render(); $('#resumo').scrollIntoView(); }
    else if ('fechar' in d) $('#dlg').close();
    else if (d.copiar) copiarTexto(d.copiar, el, 'Copiado!', 'Copie o endereço:');
    else if (d.copiarlink) copiarLink(d.copiarlink, el);
    else if (d.play) tocarVideo(el);
    else if (el.id === 'limpar') { BUSCAS.espetaculos = ''; Object.assign(S, PADRAO); renderSelects(); render(); }
  });
  const dlg = $('#dlg');
  dialogoAntigo(dlg);
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', aoFecharDlg);
  addEventListener('popstate', aoNavegar);
  addEventListener('hashchange', () => { // endereço mudado por fora (digitado ou colado)
    if (location.hash === hashDoSite) return;
    const id = lerHash(); validarEstado(); renderSelects(); render();
    if (id) abrirDetalhe(id, '', true); else if (dlg.open) dlg.close();
  });
}


/* ---------- patrocinadores master (banner aleatório; vários = revezam) ---------- */
async function iniciarPatrocinio() {
  const el = $('#patrocinio');
  try {
    const lista = (await (await fetch(CFG.patrocinadores || 'data/patrocinadores.json', { cache: 'no-cache' })).json()).filter(p => p.imagem);
    if (!lista.length) return;
    let i = Math.floor(Math.random() * lista.length);
    const vistos = new Set();
    const mostrar = () => {
      const p = lista[i % lista.length];
      const img = `<img src="${esc(p.imagem)}" width="${p.largura || 960}" height="${p.altura || 240}" alt="${esc(p.alt || p.nome)}">`;
      const link = urlOk(p.link);
      el.innerHTML = `<small>Realização</small>${link
        ? `<a href="${esc(link)}" target="_blank" rel="noopener sponsored" data-track="patrocinio" data-extra="${esc(p.id || p.nome)}">${img}</a>` : img}`;
      el.hidden = false;
      if (!vistos.has(p.id)) { vistos.add(p.id); track('patrocinio_view', { extra: p.id || p.nome }); }
    };
    mostrar();
    if (lista.length > 1) setInterval(() => {
      el.classList.add('troca');
      setTimeout(() => { i++; mostrar(); el.classList.remove('troca'); }, 350);
    }, 9000);
  } catch { el.hidden = true; }
}



/* ---------- início ---------- */
async function iniciar() {
  try {
    const showId = lerHash();
    await carregar();
    validarEstado();
    if (S.view in BUSCAS) BUSCAS[S.view] = S.q;
    $('#aviso-exemplo').hidden = !CFG.modoExemplo;
    const MESES_L = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
    const di = dt(CFG.inicio), df = dt(CFG.fim);
    $('#hero-datas').innerHTML = di.getMonth() === df.getMonth()
      ? `${pad(di.getDate())} a ${pad(df.getDate())} de <b>${MESES_L[df.getMonth()]}</b> de ${df.getFullYear()} · Belo Horizonte`
      : `${di.getDate()} <b>${MESES_L[di.getMonth()]}</b> a ${df.getDate()} <b>${MESES_L[df.getMonth()]}</b> · Belo Horizonte`;
    $('#rodape').innerHTML = `${esc(CFG.edicao)} ${esc(CFG.titulo)}<br>Os valores promocionais são praticados somente nos postos de venda, no app e na internet.`;
    renderSelects(); ligar(); render();
    iniciarConvite();
    iniciarPatrocinio();
    track('visita', { extra: showId ? 'link-espetaculo' : '' });
    if (showId) abrirDetalhe(showId, '', true);
  } catch (err) {
    console.error(err);
    $('#lista').innerHTML = '<p class="vazio-msg">Não foi possível carregar a programação.<br>Tente recarregar a página.<br><button class="btn" id="recarregar" style="margin-top:12px">Tentar de novo</button></p>';
    $('#recarregar').addEventListener('click', () => location.reload());
  }
}
iniciar();
