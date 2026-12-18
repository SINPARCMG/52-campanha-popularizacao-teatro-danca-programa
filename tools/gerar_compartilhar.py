"""Gera uma página de compartilhamento por espetáculo (e/<id>.html) com a foto dele, inteira.

O WhatsApp (e Facebook, Telegram...) monta a prévia do link lendo as tags og:* da página.
Como o site é uma página só, cada espetáculo ganha uma página pequena com título, resumo e
foto próprios, que leva a pessoa direto ao detalhe do espetáculo no site.

Uso: python3 tools/gerar_compartilhar.py   (rode de novo sempre que mudar espetaculos.csv ou as fotos)
"""
import csv, datetime as dt, html, json, os, re, sys

from PIL import Image, ImageOps

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CFG = json.load(open(os.path.join(RAIZ, 'data/config.json'), encoding='utf-8'))
SITE = CFG.get('siteUrl', 'https://samubhz.github.io/campanha-popularizacao-2027/')
DIA = ['seg', 'ter', 'qua', 'qui', 'sex', 'sáb', 'dom']
e = lambda s: html.escape(str(s or ''), quote=True)

teatros = {t['id']: t for t in csv.DictReader(open(os.path.join(RAIZ, 'data/teatros.csv'), encoding='utf-8'))}
shows = list(csv.DictReader(open(os.path.join(RAIZ, 'data/espetaculos.csv'), encoding='utf-8')))
# o id vira nome de arquivo e entra num <script>: confere todos antes de gravar qualquer coisa
for s in shows:
    if not re.fullmatch(r'[a-z0-9-]{1,80}', s['id'] or ''):
        sys.exit(f"id inválido em espetaculos.csv: {s['id']!r} ({s['titulo']}). Use só letras minúsculas sem acento, números e hífen.")
saida = os.path.join(RAIZ, 'e'); os.makedirs(os.path.join(saida, 'img'), exist_ok=True)


# foto trocada ganha número novo, para o WhatsApp não mostrar a antiga
VERSAO = {i: 3 for i in ('tangos-e-boleros', 'desempregados-uma-comedia-que-da-trabalho', 'dona-doida', 'a-alma-boa-de-setsuan', 'cinderela', 'a-mulher-de-preto', 'acredite-um-espirito-baixou-em-mim', 'rirvotril-porque-rir-e-melhor-que-remedio', 'velorio-a-brasileira', 'a-rainha-da-neve', 'moana-o-musical', 'o-mambembe-canto-e-cena', 'meu-tio-e-tia', 'colisao')}


def imagem(s):
    """Foto inteira, na proporção original, para a prévia do link; sem foto, usa a arte da capa.
    Devolve (url, largura, altura)."""
    f = os.path.join(RAIZ, s['foto']) if s.get('foto') else ''
    if f and os.path.exists(f):
        im = ImageOps.exif_transpose(Image.open(f)).convert('RGB')
        esc = min(1.0, 1200 / max(im.size))
        esc = max(esc, 600 / im.width)  # fotos muito pequenas: o WhatsApp só mostra grande a partir de certo tamanho
        if esc != 1:
            im = im.resize((round(im.width * esc), round(im.height * esc)), Image.LANCZOS)
    else:
        capa = Image.open(os.path.join(RAIZ, 'assets/capa-pdf.jpg')).convert('RGB')
        im = ImageOps.fit(capa.crop((0, 40, 1080, 640)), (1200, 630), Image.LANCZOS)
    destino = os.path.join(saida, 'img', s['id'] + '.jpg')
    for q in (80, 70, 60, 50):  # o WhatsApp ignora imagens pesadas
        im.save(destino, quality=q, optimize=True, progressive=True)
        if os.path.getsize(destino) < 280_000:
            break
    return f"{SITE}e/img/{s['id']}.jpg?v={VERSAO.get(s["id"], 2)}", im.width, im.height


for s in shows:
    # todos os teatros do espetáculo (coluna teatro + outros_locais), do primeiro a estrear
    locais = [(s['teatro'], s['sessoes'])] + [(p.split('=', 1)[0].split('~')[0].strip(), p.split('=', 1)[1]) for p in (s.get('outros_locais') or '').split('||') if '=' in p]
    locais.sort(key=lambda l: min(re.findall(r'\d{4}-\d{2}-\d{2}', l[1]) or ['9']))
    nomes = ' e '.join(teatros[i]['nome'] for i, _ in locais if i in teatros)
    sess = sorted(re.findall(r'(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2})', ' '.join(x for _, x in locais)))
    datas = ' · '.join(f"{DIA[dt.date.fromisoformat(d).weekday()]} {d[8:]}/{d[5:7]} às {h.replace(':00', 'h').replace(':', 'h')}" for d, h in sess)
    if len(sess) > 3:  # a prévia do WhatsApp corta textos longos: resume o período (a mensagem leva todas as datas)
        datas = f"{len(sess)} sessões de {sess[0][0][8:]}/{sess[0][0][5:7]} a {sess[-1][0][8:]}/{sess[-1][0][5:7]}"
    desc = ' · '.join(x for x in [nomes, datas, f"Ingresso a R$ {s['preco'] or CFG.get('precoPadrao', '')},00 nos Postos Sinparc, app e internet"] if x)
    destino = f"../?origem=compartilhar#show={s['id']}"
    titulo = f"{s['titulo'].upper()} | {CFG.get('edicao', '')} Campanha de Popularização Teatro & Dança"
    img, larg, alt = imagem(s)
    open(os.path.join(saida, s['id'] + '.html'), 'w', encoding='utf-8').write(f"""<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(titulo)}</title>
<meta name="description" content="{e(desc)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Campanha de Popularização Teatro &amp; Dança">
<meta property="og:title" content="{e(s['titulo'].upper())}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:image" content="{e(img)}">
<meta property="og:image:width" content="{larg}"><meta property="og:image:height" content="{alt}">
<meta property="og:url" content="{e(SITE)}e/{e(s['id'])}.html">
<meta name="twitter:card" content="summary_large_image">
<meta http-equiv="refresh" content="0; url={e(destino)}">
<script>location.replace({json.dumps(destino)})</script>
<style>body{{background:#240a30;color:#f8f0ff;font-family:system-ui,sans-serif;text-align:center;padding:40px 16px}}a{{color:#f3cf5e}}</style>
</head><body><p>Abrindo <a href="{e(destino)}">{e(s['titulo'])}</a>…</p></body></html>
""")
print(f'{len(shows)} páginas de compartilhamento em e/')
