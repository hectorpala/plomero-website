#!/usr/bin/env python3
"""check-archivos-internos.py — ningún archivo interno del repo se publica en internet.

Netlify publica la raíz completa (publish = "."), así que cualquier nota, script o JSON de
trabajo que se versione queda visible en plomeroculiacanpro.mx/<ruta> salvo que
_redirects lo mande a 404. Hasta 20-dic-2026 eso se hacía a mano, archivo por archivo, y se
escaparon 10 servicios/*/config.json (títulos y keywords internos, visibles en producción).

Regla: todo archivo versionado con extensión interna (md, py, sh, jsonl, toml, csv, txt,
json) fuera de carpetas ocultas debe quedar cubierto por una regla «404!» de _redirects
(ruta exacta, carpeta con /* o comodín :nombre). Excepciones públicas: robots.txt,
manifest.json. Si no está cubierto → hallazgo ALTA (bloquea el push vía ci-gate).

Salida: JSON {"hallazgos": [...]} como los demás checkers del gate.
"""
import json
import os
import re
import subprocess
import urllib.parse

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INTERNAS = {".md", ".py", ".sh", ".jsonl", ".toml", ".csv", ".txt", ".json"}
PUBLICOS = {"robots.txt", "manifest.json", "netlify.toml"}  # netlify.toml: Netlify nunca lo sirve (404 comprobado)


def reglas_404():
    pats = []
    try:
        lineas = open(os.path.join(ROOT, "_redirects"), encoding="utf-8").read().splitlines()
    except FileNotFoundError:
        return pats
    for ln in lineas:
        partes = ln.split("#", 1)[0].split()
        if len(partes) < 3 or not partes[2].startswith("404"):
            continue
        desde = urllib.parse.unquote(partes[0])  # "/reivision%20de%20sitio/*" = carpeta con espacio
        rx = ""
        for trozo in re.split(r"(\*|:[A-Za-z_]+)", desde):
            if trozo == "*":
                rx += ".*"
            elif trozo.startswith(":"):
                rx += "[^/]+"
            else:
                rx += re.escape(trozo)
        pats.append(re.compile("^" + rx + "$"))
    return pats


def main():
    archivos = subprocess.run(["git", "ls-files"], cwd=ROOT, capture_output=True,
                              text=True, check=True).stdout.splitlines()
    pats = reglas_404()
    hallazgos = []
    for f in archivos:
        if any(p.startswith(".") for p in f.split("/")) or f.startswith("node_modules/"):
            continue  # Netlify no sirve rutas con carpetas/archivos ocultos
        if os.path.splitext(f)[1].lower() not in INTERNAS or f in PUBLICOS:
            continue
        if f.startswith("estudio/"):
            continue  # PENDIENTE decisión Héctor (20-dic-2026): estudio/ es su teleprompter y guiones del
            # curso Tu Primer Flip; tu-primer-flip.html enlaza a curso-archivos/*.txt → esconderlos la rompe.
        if re.fullmatch(r"[0-9a-f]{32}\.txt", f):
            continue  # llave IndexNow: Bing/IndexNow la lee en la raíz, debe ser pública
        url = "/" + f
        if not any(p.match(url) for p in pats):
            hallazgos.append({
                "severidad": "alta", "archivo": f, "categoria": "seguridad",
                "descripcion": "Archivo interno visible en internet (%s): no hay regla 404! en _redirects" % url,
                "arreglo": "Agregar «%s  /404.html  404!» (o una regla de carpeta) a _redirects" % url,
            })
    print(json.dumps({"hallazgos": hallazgos}, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
