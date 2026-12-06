#!/usr/bin/env python3
"""
Validador automatizado de segurança, LGPD, domínio institucional, links e isolamento do Manual AREMAN.
"""

from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"
MKDOCS_YML = ROOT / "mkdocs.yml"

ALLOWED_DEMO_CPFS = {
    "000.000.000-00",
    "111.111.111-11",
    "123.456.789-09",
}

FORBIDDEN_PATTERNS = [
    (re.compile(r"<\?php", re.IGNORECASE), "Código PHP privado detectado"),
    (re.compile(r"@csrf|@method\(|@extends\(|@section\("), "Diretiva Blade privada detectada"),
    (re.compile(r'name="_token"|name="csrf-token"|browser-logger-active'), "Token CSRF ou dev-logger residual detectado"),
    (re.compile(r"modalIllisAberta|Equipe Responsável|Wescley Rabelo|Maik Lima|Vitor Noronha", re.IGNORECASE), "Bloco residual do modal de créditos ou nome pessoal detectado"),
    (re.compile(r"APP_KEY\s*=|DB_PASSWORD\s*=|PAGBANK_TOKEN\s*=|SENDPULSE_SECRET\s*="), "Possível credencial ou variável .env detectada"),
    (re.compile(r"127\.0\.0\.1|localhost(?::\d+)?/", re.IGNORECASE), "URL local hardcoded detectada em docs/"),
    (re.compile(r"viacep\.com\.br|brasilapi\.com\.br|api\.pagseguro|api\.sendpulse|google\.com/recaptcha", re.IGNORECASE), "Endpoint externo real detectado em docs/"),
    (re.compile(r"maikantoniolima\.github\.io/serem-manual", re.IGNORECASE), "URL antiga do GitHub Pages detectada em docs/ (use caminhos relativos ou https://manual.cermam.com.br/)"),
]

# Chamadas de rede reais não permitidas em telas estáticas e adaptadores
REAL_NETWORK_PATTERNS = [
    (re.compile(r"(?<!__aremanDemo)\bfetch\s*\("), "Chamada fetch() real não permitida"),
    (re.compile(r"\bnew\s+XMLHttpRequest\b"), "Uso de XMLHttpRequest real não permitido"),
    (re.compile(r"\baxios\b"), "Uso de axios não permitido"),
]

CPF_PATTERN = re.compile(r"\b\d{3}\.\d{3}\.\d{3}-\d{2}\b")
ROOT_LINK_PATTERN = re.compile(r'(?:href|src)="/(?:assets|telas|candidato|portal|administrador|avaliador)/')


def check_docs_content() -> list[str]:
    errors: list[str] = []
    if not DOCS.exists():
        return ["Diretório docs/ não encontrado."]

    for path in DOCS.rglob("*"):
        if not path.is_file():
            continue
        if "vendor" in path.parts or "sistema" in path.parts:
            continue
        if path.suffix.lower() not in {".md", ".js", ".css", ".html", ".svg"}:
            continue

        rel = path.relative_to(ROOT).as_posix()
        text = path.read_text(encoding="utf-8", errors="replace")

        for regex, msg in FORBIDDEN_PATTERNS:
            if regex.search(text):
                errors.append(f"[SEGURANÇA] {rel}: {msg}")

        for cpf in CPF_PATTERN.findall(text):
            if cpf not in ALLOWED_DEMO_CPFS:
                errors.append(f"[LGPD] {rel}: CPF não autorizado na lista fictícia: {cpf}")

        if path.suffix.lower() in {".md", ".html"}:
            if ROOT_LINK_PATTERN.search(text):
                errors.append(f"[PORTABILIDADE] {rel}: caminho absoluto a partir da raiz ('/...') deve ser relativo.")

        if path.suffix.lower() in {".html", ".js"} and ("telas" in path.parts or "adaptador" in path.name):
            for regex, msg in REAL_NETWORK_PATTERNS:
                if regex.search(text):
                    errors.append(f"[ISOLAMENTO] {rel}: {msg}")

    sys_css = DOCS / "assets" / "sistema" / "app.css"
    if not sys_css.exists():
        errors.append("[ASSET] CSS compilado oficial ausente: docs/assets/sistema/app.css")
    else:
        css_text = sys_css.read_text(encoding="utf-8", errors="replace")
        if re.search(r"127\.0\.0\.1|localhost|APP_KEY|DB_PASSWORD", css_text, re.I):
            errors.append("[SEGURANÇA] docs/assets/sistema/app.css contém referência proibida.")

    return errors


def check_mkdocs_assets() -> list[str]:
    errors: list[str] = []
    if not MKDOCS_YML.exists():
        return ["Arquivo mkdocs.yml não encontrado."]

    content = MKDOCS_YML.read_text(encoding="utf-8")
    if re.search(r"^\s*repo_url:|^\s*repo_name:", content, flags=re.M):
        errors.append("[VISUAL] mkdocs.yml não deve expor repo_url/repo_name (link GitHub no cabeçalho).")

    if "site_url: https://manual.cermam.com.br/" not in content:
        errors.append("[DOMÍNIO] mkdocs.yml deve definir site_url: https://manual.cermam.com.br/")

    local_refs = re.findall(r"(?:logo|favicon|path):\s*([^\s#]+)", content)
    local_refs += re.findall(r"^\s*-\s+(assets/[^\s#]+)", content, flags=re.M)

    for ref in set(local_refs):
        if ref.startswith("http://") or ref.startswith("https://"):
            continue
        if not (DOCS / ref).exists():
            errors.append(f"[ASSET] Referência ausente em mkdocs.yml: docs/{ref}")

    nav_mds = re.findall(r":\s*([a-zA-Z0-9_\-\/]+\.md)\b|^\s*-\s+([a-zA-Z0-9_\-\/]+\.md)\b", content, flags=re.M)
    for m1, m2 in nav_mds:
        ref = m1 or m2
        if not (DOCS / ref).exists():
            errors.append(f"[NAV] Página ausente listada em mkdocs.yml: docs/{ref}")

    return errors


def main() -> int:
    errors = []
    errors.extend(check_docs_content())
    errors.extend(check_mkdocs_assets())

    if errors:
        print("FALHA NA VALIDAÇÃO DO MANUAL AREMAN:")
        for err in errors:
            print(f"  - {err}")
        return 1

    print("OK — Manual AREMAN validado (segurança, LGPD, domínio manual.cermam.com.br, isolamento das telas reais e assets).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
