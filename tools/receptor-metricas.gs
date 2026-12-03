// Receptor das métricas da Campanha de Popularização Teatro & Dança  (versão 3)
// - doPost: o site manda um evento por vez e vira uma linha na aba "eventos".
// - doGet : o painel (com login) lê os dados usando a chave abaixo. Sem a chave, só responde "receptor ativo".
// Não guarda nome, e-mail, IP ou qualquer dado pessoal.

var CHAVE = ''; // cole entre as aspas a chave do arquivo .sheet_token. Não divulgue.
var ABA = 'eventos';
var CABECALHO = ['data_hora', 'sessao', 'origem', 'evento', 'espetaculo', 'titulo', 'categoria', 'local', 'extra', 'referrer', 'dispositivo', 'genero', 'sistema', 'idioma'];

function garantirCabecalho(sh) {
  if (sh.getLastRow() === 0) sh.appendRow(CABECALHO);
  else if (sh.getLastColumn() < CABECALHO.length) sh.getRange(1, 1, 1, CABECALHO.length).setValues([CABECALHO]);
}

// Proteção do receptor: o endereço é público, então tudo o que chega é conferido.
// Só estes eventos são aceitos (os mesmos que o app.js envia).
var EVENTOS = ['visita', 'ver_espetaculo', 'comprar', 'whatsapp', 'copiar_link', 'video', 'waze', 'maps',
  'busca', 'filtro', 'aba', 'tempo', 'pdf', 'patrocinio', 'patrocinio_view'];
var MAX_POR_MINUTO = 600;        // soma de todas as pessoas
var MAX_POR_SESSAO_MINUTO = 60;  // por sessão do navegador
var MAX_LINHAS = 300000;         // a planilha tem limite de células
var MAX_CORPO = 5000;            // caracteres por envio

// texto puro na planilha: sem caracteres de controle e nunca começando como fórmula
function limpaTexto(v) {
  var s = String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]/g, ' ').slice(0, 150);
  return /^\s*[=+\-@]/.test(s) ? "'" + s : s;
}

// devolve os dados do envio, ou null se não passar na conferência
function conferir(e) {
  var corpo = e && e.postData && e.postData.contents;
  if (!corpo || corpo.length > MAX_CORPO) return null;
  var d = JSON.parse(corpo);
  if (!d || typeof d !== 'object') return null;
  if (typeof d.evento !== 'string' || EVENTOS.indexOf(d.evento) < 0) return null;
  if (typeof d.sessao !== 'string' || !/^[a-z0-9]{1,12}$/.test(d.sessao)) return null;
  var esp = d.espetaculo == null ? '' : d.espetaculo;
  if (typeof esp !== 'string' || !/^[a-z0-9-]{0,80}$/.test(esp)) return null;
  return d;
}

// conta os envios do minuto (chamada com o lock, para a contagem não se perder)
function dentroDoLimite(sessao) {
  var cache = CacheService.getScriptCache();
  var minuto = Math.floor(Date.now() / 60000);
  var contar = function (chave, maximo) {
    var n = Number(cache.get(chave) || 0);
    if (n >= maximo) return false;
    cache.put(chave, String(n + 1), 120);
    return true;
  };
  // "anon" é o navegador sem sessionStorage: várias pessoas, vale só o limite geral
  if (sessao !== 'anon' && !contar('s:' + sessao + ':' + minuto, MAX_POR_SESSAO_MINUTO)) return false;
  return contar('g:' + minuto, MAX_POR_MINUTO);
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var d = conferir(e); // antes do lock: lixo não ocupa a fila
    if (d) {
      lock.waitLock(15000);
      if (dentroDoLimite(d.sessao)) {
        var ss = SpreadsheetApp.getActiveSpreadsheet();
        var sh = ss.getSheetByName(ABA) || ss.insertSheet(ABA);
        garantirCabecalho(sh);
        if (sh.getLastRow() <= MAX_LINHAS) {
          sh.appendRow([new Date()].concat([
            d.sessao, d.origem, d.evento, d.espetaculo, d.titulo,
            d.categoria, d.local, d.extra, d.referrer, d.dispositivo,
            d.genero, d.sistema, d.idioma
          ].map(limpaTexto)));
        }
      }
    }
  } catch (err) {
    // medir nunca pode atrapalhar o site
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
  return ContentService.createTextOutput('ok');
}

function doGet(e) {
  var p = (e && e.parameter) || {};
  if (p.acao === 'dados' && CHAVE.length >= 20 && p.chave === CHAVE) {
    var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(ABA);
    var saida = { cols: CABECALHO, rows: [] };
    if (sh && sh.getLastRow() > 1) {
      var v = sh.getRange(2, 1, sh.getLastRow() - 1, CABECALHO.length).getValues();
      saida.rows = v.map(function (r) {
        r[0] = r[0] instanceof Date ? Utilities.formatDate(r[0], 'America/Sao_Paulo', "yyyy-MM-dd'T'HH:mm:ss") : String(r[0]);
        return r;
      });
    }
    return ContentService.createTextOutput(JSON.stringify(saida)).setMimeType(ContentService.MimeType.JSON);
  }
  return ContentService.createTextOutput('receptor ativo');
}

// Rode UMA vez no editor (menu Executar > configurar) para criar as abas de resumo.
function configurar() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  ss.setSpreadsheetLocale('en_US'); // as fórmulas abaixo estão em inglês
  var ev = ss.getSheetByName(ABA) || ss.insertSheet(ABA);
  if (ev.getLastRow() === 0) garantirCabecalho(ev);
  ev.setFrozenRows(1);

  // Resumo por espetáculo
  var r = ss.getSheetByName('resumo_espetaculos') || ss.insertSheet('resumo_espetaculos');
  r.clear();
  r.getRange('A1:I1').setValues([['Espetáculo', 'Visualizações', 'Cliques em Comprar', 'WhatsApp', 'Copiar link', 'Vídeos tocados', 'Waze', 'Google Maps', 'Cliques Comprar / Visualizações']]);
  r.getRange('A2').setFormula('=IFERROR(SORT(UNIQUE(FILTER(eventos!F2:F, eventos!F2:F<>""))),"")');
  var col = { B: 'ver_espetaculo', C: 'comprar', D: 'whatsapp', E: 'copiar_link', F: 'video', G: 'waze', H: 'maps' };
  Object.keys(col).forEach(function (c) {
    r.getRange(c + '2').setFormula('=ARRAYFORMULA(IF($A2:$A="","",COUNTIFS(eventos!$F:$F,$A2:$A,eventos!$D:$D,"' + col[c] + '")))');
  });
  r.getRange('I2').setFormula('=ARRAYFORMULA(IF($A2:$A="","",IF(B2:B=0,0,C2:C/B2:B)))');
  r.getRange('I2:I').setNumberFormat('0%');
  r.setFrozenRows(1); r.getRange('A1:I1').setFontWeight('bold');

  // Resumo geral e por origem (QR Code)
  var g = ss.getSheetByName('resumo_geral') || ss.insertSheet('resumo_geral');
  g.clear();
  g.getRange('A1:B1').setValues([['Indicador', 'Total']]);
  g.getRange('A2:A9').setValues([['Visitas (sessões)'], ['Espetáculos abertos'], ['Cliques em Comprar'], ['Compartilhamentos no WhatsApp'], ['Links copiados'], ['Vídeos tocados'], ['Abriram o Waze/Maps'], ['Buscas']]);
  g.getRange('B2').setFormula('=COUNTA(UNIQUE(FILTER(eventos!B2:B, eventos!B2:B<>"")))');
  g.getRange('B3').setFormula('=COUNTIF(eventos!D:D,"ver_espetaculo")');
  g.getRange('B4').setFormula('=COUNTIF(eventos!D:D,"comprar")');
  g.getRange('B5').setFormula('=COUNTIF(eventos!D:D,"whatsapp")');
  g.getRange('B6').setFormula('=COUNTIF(eventos!D:D,"copiar_link")');
  g.getRange('B7').setFormula('=COUNTIF(eventos!D:D,"video")');
  g.getRange('B8').setFormula('=COUNTIF(eventos!D:D,"waze")+COUNTIF(eventos!D:D,"maps")');
  g.getRange('B9').setFormula('=COUNTIF(eventos!D:D,"busca")');
  g.getRange('D1:F1').setValues([['Origem (QR Code)', 'Visitas', 'Cliques em Comprar']]);
  g.getRange('D2').setFormula('=IFERROR(SORT(UNIQUE(FILTER(eventos!C2:C, eventos!C2:C<>""))),"")');
  g.getRange('E2').setFormula('=ARRAYFORMULA(IF(D2:D="","",COUNTIFS(eventos!$C:$C,D2:D,eventos!$D:$D,"visita")))');
  g.getRange('F2').setFormula('=ARRAYFORMULA(IF(D2:D="","",COUNTIFS(eventos!$C:$C,D2:D,eventos!$D:$D,"comprar")))');
  g.getRange('A1:B1').setFontWeight('bold'); g.getRange('D1:F1').setFontWeight('bold');
  g.setColumnWidth(1, 240); g.setColumnWidth(4, 200);

  // Por dia
  var d = ss.getSheetByName('resumo_por_dia') || ss.insertSheet('resumo_por_dia');
  d.clear();
  d.getRange('A1:D1').setValues([['Dia', 'Visitas', 'Espetáculos abertos', 'Cliques em Comprar']]);
  d.getRange('A2').setFormula('=IFERROR(SORT(UNIQUE(ARRAYFORMULA(TEXT(FILTER(eventos!A2:A, eventos!A2:A<>""),"yyyy-mm-dd")))),"")');
  d.getRange('B2').setFormula('=ARRAYFORMULA(IF(A2:A="","",COUNTIFS(eventos!$A:$A,">="&DATEVALUE(A2:A),eventos!$A:$A,"<"&DATEVALUE(A2:A)+1,eventos!$D:$D,"visita")))');
  d.getRange('C2').setFormula('=ARRAYFORMULA(IF(A2:A="","",COUNTIFS(eventos!$A:$A,">="&DATEVALUE(A2:A),eventos!$A:$A,"<"&DATEVALUE(A2:A)+1,eventos!$D:$D,"ver_espetaculo")))');
  d.getRange('D2').setFormula('=ARRAYFORMULA(IF(A2:A="","",COUNTIFS(eventos!$A:$A,">="&DATEVALUE(A2:A),eventos!$A:$A,"<"&DATEVALUE(A2:A)+1,eventos!$D:$D,"comprar")))');
  d.getRange('A1:D1').setFontWeight('bold');

  ss.setActiveSheet(g);
  ss.moveActiveSheet(1);
}
