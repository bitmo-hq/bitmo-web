# -*- coding: utf-8 -*-
"""앱 저장소의 docs/PRIVACY_POLICY.md에서 게시할 본문만 뽑아 privacy/index.html로 만든다.

쓰는 법: python3 tools/build_privacy.py <PRIVACY_POLICY.md 경로>
        python3 tools/build_privacy.py <PRIVACY_POLICY_EN.md 경로>   # 영어판 → en/privacy/index.html
게시할 본문은 "# 비트모 개인정보 처리방침"(영어판 "# Bitmo Privacy Policy")부터 "---"(문서 관리용 앞)까지다.
"""
import html
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def inline(text: str) -> str:
    out = html.escape(text, quote=False)
    out = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", out)
    out = re.sub(r"`(.+?)`", r"\1", out)
    out = re.sub(r"(support@matstudio\.dev)", r'<a href="mailto:\1">\1</a>', out)
    out = re.sub(r"\[([^\]]+)\]\((https://[^)\s]+)\)", r'<a href="\2">\1</a>', out)
    # 아직 채우지 않은 칸은 눈에 띄게
    out = re.sub(r"\[([^\]]+)\]", r'<mark>[\1]</mark>', out)
    return out


TITLES = {"ko": "# 비트모 개인정보 처리방침", "en": "# Bitmo Privacy Policy"}


def convert(md: str, lang: str = "ko") -> tuple[str, str]:
    start = md.index(TITLES[lang])
    end = md.index("\n---", start)
    lines = md[start:end].splitlines()
    body: list[str] = []
    meta = ""
    in_list = False
    table: list[list[str]] = []

    def close_list():
        nonlocal in_list
        if in_list:
            body.append("</ul>")
            in_list = False

    def flush_table():
        if not table:
            return
        head, *rows = table
        body.append('<div class="table-wrap"><table><thead><tr>')
        body.extend(f"<th>{inline(c)}</th>" for c in head)
        body.append("</tr></thead><tbody>")
        for r in rows:
            body.append("<tr>" + "".join(f"<td>{inline(c)}</td>" for c in r) + "</tr>")
        body.append("</tbody></table></div>")
        table.clear()

    for line in lines[1:]:
        s = line.strip()
        if s.startswith("|"):
            close_list()
            cells = [c.strip() for c in s.strip("|").split("|")]
            if not all(set(c) <= set("-: ") for c in cells):
                table.append(cells)
            continue
        flush_table()
        if not s:
            close_list()
            continue
        if s.startswith(("**시행일", "**Effective date")):
            meta = inline(s.strip("*"))
            continue
        if s.startswith("## "):
            close_list()
            body.append(f"<h2>{inline(s[3:])}</h2>")
        elif s.startswith("- "):
            if not in_list:
                body.append("<ul>")
                in_list = True
            body.append(f"<li>{inline(s[2:])}</li>")
        else:
            close_list()
            body.append(f"<p>{inline(s)}</p>")
    close_list()
    flush_table()
    return meta, "\n".join(body)


def main():
    src = Path(sys.argv[1])
    md = src.read_text(encoding="utf-8")
    lang = "en" if TITLES["en"] in md else "ko"
    meta, body = convert(md, lang)
    template = "privacy_template_en.html" if lang == "en" else "privacy_template.html"
    out = ROOT / ("en/privacy" if lang == "en" else "privacy") / "index.html"
    page = (ROOT / "tools" / template).read_text(encoding="utf-8")
    page = page.replace("{{META}}", meta).replace("{{BODY}}", body)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(page, encoding="utf-8")
    print(f"{out.relative_to(ROOT)} 만듦")


if __name__ == "__main__":
    main()
