"""Páginas para compartir cada prenda con foto (vista previa en WhatsApp, Facebook, Instagram…).

WhatsApp no corre JavaScript: para mostrar foto, nombre y precio necesita una página propia por
prenda con etiquetas «og:». Este script crea, por cada color de cada prenda visible:

    p/<id>/<color>/index.html   → etiquetas og: y manda al cliente a /#prenda/<id>/<n>
    p/<id>/<color>/foto.jpg     → 1200×630 con las 2 primeras fotos del color

Lo corre solo GitHub (.github/workflows/fichas.yml) cada vez que cambia productos.js o una foto,
así funciona también con lo que se cambia desde el panel. A mano:  python generar_fichas.py <carpeta del sitio>
"""
import hashlib
import html
import json
import re
import shutil
import sys
import unicodedata
from pathlib import Path

from PIL import Image

DOMINIO = "https://onyxfitmx.com"
FONDO = (17, 19, 21)  # carbón (#111315)
ANCHO, ALTO = 1200, 630


def slug(t):
    t = unicodedata.normalize("NFD", str(t)).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", "-", t).strip("-") or "color"


def slugs_colores(p):
    """Igual que en app.js y en el panel: si dos colores dan el mismo nombre, el 2.º lleva -2."""
    vistos, r = {}, []
    for c in p.get("colores") or []:
        s = slug(c.get("nombre", ""))
        vistos[s] = vistos.get(s, 0) + 1
        r.append(s if vistos[s] == 1 else f"{s}-{vistos[s]}")
    return r


def leer_catalogo(raiz):
    txt = (raiz / "productos.js").read_text(encoding="utf-8")
    ini = txt.index("window.ONYX_PRODUCTOS")
    cuerpo = txt[txt.index("[", ini):txt.rindex("]") + 1]
    lista = json.loads(cuerpo)
    extra = raiz / "restock.js"  # sección Restock
    if extra.exists():
        txt = extra.read_text(encoding="utf-8")
        ini = txt.index("window.ONYX_RESTOCK =")
        lista += json.loads(txt[txt.index("[", ini):txt.rindex("]") + 1])
    return lista


def ruta_foto(raiz, f):
    return raiz / "img" / "productos" / (f if re.search(r"\.(webp|jpe?g|png)$", f, re.I) else f + ".webp")


def tarjeta(raiz, fotos):
    lienzo = Image.new("RGB", (ANCHO, ALTO), FONDO)
    ims = []
    for f in fotos[:2]:
        r = ruta_foto(raiz, f)
        if r.exists():
            im = Image.open(r).convert("RGB")
            w = round(im.width * ALTO / im.height)
            ims.append(im.resize((w, ALTO), Image.LANCZOS))
    if not ims:
        return None
    total = sum(i.width for i in ims)
    x = (ANCHO - total) // 2
    for im in ims:
        lienzo.paste(im, (x, 0))
        x += im.width
    return lienzo


def precio_txt(n):
    return "$" + f"{int(n):,}" + " MXN" if n is not None else "Precio por WhatsApp"


def pagina(p, ci, color, url, foto_url):
    titulo = f"{p['marca']} {p['nombre']} · {color['nombre']}"
    extra = []
    if p.get("agotado"):
        extra.append("Agotado")
    elif p.get("g5"):
        extra.append("G5")
    elif p.get("sobrePedido") and not (color.get("enExistencia") or p.get("enExistencia")):
        extra.append("En camino" if color.get("enCamino") else "Sobre pedido")
    desc = " · ".join([precio_txt(p.get("precio"))] + extra) + " · Entregas en Pachuca y Xicotepec, envíos a todo México."
    destino = f"/#prenda/{p['id']}/{ci}"
    e = html.escape
    return f"""<!doctype html>
<html lang="es-MX">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(titulo)} · ONYX FIT</title>
<meta name="description" content="{e(desc)}">
<link rel="canonical" href="{e(url)}">
<meta property="og:type" content="product">
<meta property="og:site_name" content="ONYX FIT">
<meta property="og:locale" content="es_MX">
<meta property="og:title" content="{e(titulo)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="{e(url)}">
<meta property="og:image" content="{e(foto_url)}">
<meta property="og:image:width" content="{ANCHO}">
<meta property="og:image:height" content="{ALTO}">
<meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#111315">
<link rel="icon" type="image/svg+xml" href="/img/isotipo.svg">
<script>location.replace({json.dumps(destino)});</script>
<style>body{{margin:0;background:#111315;color:#f4f4ef;font:16px system-ui,sans-serif;display:grid;place-items:center;min-height:100vh;text-align:center}}a{{color:#f4f4ef}}</style>
</head>
<body><p>Abriendo <a href="{e(destino)}">{e(titulo)}</a>…</p></body>
</html>
"""


def main():
    raiz = Path(sys.argv[1] if len(sys.argv) > 1 else ".").resolve()
    salida = Path(sys.argv[2]).resolve() if len(sys.argv) > 2 else raiz / "p"
    if salida.exists():
        shutil.rmtree(salida)  # se rehace todo: lo que se borró u ocultó deja de existir
    n = 0
    for p in leer_catalogo(raiz):
        if p.get("oculto") or not p.get("colores") or not re.fullmatch(r"[A-Za-z0-9._-]+", p.get("id", "")):
            continue
        for ci, (color, s) in enumerate(zip(p["colores"], slugs_colores(p))):
            carpeta = salida / p["id"] / s
            carpeta.mkdir(parents=True, exist_ok=True)
            url = f"{DOMINIO}/p/{p['id']}/{s}/"
            img = tarjeta(raiz, color.get("fotos") or [])
            if img:
                img.save(carpeta / "foto.jpg", "JPEG", quality=82, optimize=True, progressive=True)
                h = hashlib.sha1((carpeta / "foto.jpg").read_bytes()).hexdigest()[:8]
                foto_url = f"{url}foto.jpg?v={h}"  # si cambia la foto, WhatsApp la vuelve a bajar
            else:
                foto_url = f"{DOMINIO}/img/compartir.jpg"
            (carpeta / "index.html").write_text(pagina(p, ci, color, url, foto_url), encoding="utf-8")
            n += 1
    print(f"{n} páginas para compartir en {salida}")


if __name__ == "__main__":
    main()
