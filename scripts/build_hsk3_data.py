"""Build HSK 3.0 (Levels 1-6) vocabulary JSON files with Vietnamese meanings.

Sources:
  - drkameleon/complete-hsk-vocabulary (complete.min.json) — HSK 3.0 n1..n6 word lists
  - ph0ngp/CVDICT (CVDICT.u8, CC BY-SA 4.0) — Chinese-Vietnamese dictionary
  - Fallback batch translation via Google Translate gtx endpoint for any unmatched words

Outputs (under public/data/):
  - hsk-1.json .. hsk-6.json
  - index.json
"""

from __future__ import annotations

import json
import os
import re
import ssl
import sys
import time
import unicodedata
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path
from typing import Dict, List, Optional, Tuple

ROOT = Path(__file__).resolve().parent.parent
CACHE_DIR = ROOT / "scripts" / ".cache"
OUT_DIR = ROOT / "public" / "data"

HSK_URL = "https://raw.githubusercontent.com/drkameleon/complete-hsk-vocabulary/main/complete.min.json"
CVDICT_URL = "https://raw.githubusercontent.com/ph0ngp/CVDICT/master/CVDICT.u8"

POS_MAP = {
    "n": "Danh từ",
    "nr": "Tên riêng",
    "ns": "Địa danh",
    "nt": "Tổ chức",
    "nz": "Danh từ riêng",
    "v": "Động từ",
    "vd": "Động từ",
    "vn": "Danh động từ",
    "a": "Tính từ",
    "ad": "Phó từ",
    "an": "Tính từ",
    "d": "Phó từ",
    "r": "Đại từ",
    "m": "Số từ",
    "q": "Lượng từ",
    "p": "Giới từ",
    "c": "Liên từ",
    "u": "Trợ từ",
    "e": "Thán từ",
    "y": "Trợ từ ngữ khí",
    "o": "Từ tượng thanh",
    "t": "Thời gian",
    "f": "Phương vị",
    "b": "Định ngữ",
    "z": "Trạng thái từ",
    "i": "Thành ngữ",
    "l": "Cụm từ cố định",
    "k": "Hậu tố",
    "h": "Tiền tố",
    "s": "Nơi chốn",
    "mq": "Số lượng từ",
    "dg": "Phó từ",
    "ng": "Danh từ",
    "vg": "Động từ",
    "ag": "Tính từ",
}

ENTRY_RE = re.compile(r"^(\S+)\s+(\S+)\s+\[([^\]]+)\]\s+/(.+)/$")
EMBED_TAG_RE = re.compile(r"[^\s\[\]|/]+\|([^\s\[\]|/]+)\[[^\]]+\]")
EMBED_SIMPLE_TAG_RE = re.compile(r"([^\s\[\]|/]+)\[[a-zA-Z0-9\s:]+\]")
PURE_VARIANT_RE = re.compile(
    r"^(biến thể của|xem thêm|xem|viết tắt của|cách viết khác của|cách viết thay thế)\b",
    re.IGNORECASE,
)
CL_RE = re.compile(r"^(CL:|Lượng từ:|LT:)\s*", re.IGNORECASE)
DIALECT_NOTE_RE = re.compile(r"\s*\((?:Đài Loan|tiếng lóng|từ vay mượn|cổ|văn ngôn|thường dùng|phương ngữ|viết tắt)[^)]*\)", re.IGNORECASE)


def download_cached(url: str, filename: str) -> Path:
    CACHE_DIR.mkdir(parents=True, exist_ok=True)
    dest = CACHE_DIR / filename
    if dest.exists() and dest.stat().st_size > 1000:
        print(f"Using cached {dest.name} ({dest.stat().st_size:,} bytes)")
        return dest
    print(f"Downloading {url} ...")
    req = urllib.request.Request(url, headers={"User-Agent": "HanNguStudio-DataBuilder/1.0"})
    ctx = ssl.create_default_context()
    try:
        with urllib.request.urlopen(req, timeout=60, context=ctx) as resp:
            data = resp.read()
    except Exception:
        # Fallback if local cert store lacks issuer
        ctx = ssl._create_unverified_context()
        with urllib.request.urlopen(req, timeout=60, context=ctx) as resp:
            data = resp.read()
    dest.write_bytes(data)
    print(f"Saved {dest.name} ({len(data):,} bytes)")
    return dest


def normalize_num_pinyin(py: str) -> str:
    py = py.lower().strip()
    py = py.replace("u:", "v").replace("ü", "v")
    py = re.sub(r"[^a-z0-9]", "", py)
    return py


def strip_pinyin_to_plain(py: str) -> str:
    # Remove tone marks & digits, collapse spaces
    nfkd = unicodedata.normalize("NFKD", py)
    no_marks = "".join(c for c in nfkd if not unicodedata.combining(c))
    no_marks = no_marks.replace("ü", "v").replace("Ü", "v")
    no_marks = re.sub(r"[0-9]", "", no_marks)
    no_marks = re.sub(r"[^a-zA-Z\s']", " ", no_marks)
    return re.sub(r"\s+", " ", no_marks).strip().lower()


def clean_gloss(raw: str) -> str:
    s = raw.strip()
    if not s:
        return ""
    if CL_RE.match(s):
        return ""
    s = EMBED_TAG_RE.sub(r"\1", s)
    s = EMBED_SIMPLE_TAG_RE.sub(r"\1", s)
    # Remove any lingering bracketed pinyin tags like [Yu2] or [a1 b2]
    s = re.sub(r"\s*\[[a-zA-Z0-9\s:']+\]", "", s)
    # Remove trailing empty parens or extra spaces
    s = re.sub(r"\(\s*\)", "", s)
    s = re.sub(r"\s+", " ", s).strip(" ;,")
    # Drop pure "biến thể cũ của X" / "biến thể của X" clauses when combined with semicolons
    parts = [p.strip() for p in s.split(";") if p.strip()]
    non_var_parts = [p for p in parts if not PURE_VARIANT_RE.match(p)]
    if non_var_parts:
        s = "; ".join(non_var_parts)
    return s


def pick_best_vietnamese(glosses: List[str]) -> str:
    cleaned: List[str] = []
    variants: List[str] = []
    surnames: List[str] = []
    for g in glosses:
        c = clean_gloss(g)
        if not c:
            continue
        if re.match(r"^(họ|Họ)\s", c) and len(c) < 25:
            surnames.append(c)
            continue
        if PURE_VARIANT_RE.match(c):
            variants.append(c)
            continue
        if len(c) > 120:
            first_clause = c.split(";")[0].split("(")[0].strip()
            if 1 <= len(first_clause) <= 80:
                c = first_clause
            else:
                variants.append(c)
                continue
        if c.lower() not in [x.lower() for x in cleaned]:
            cleaned.append(c)

    if not cleaned:
        if variants:
            v = DIALECT_NOTE_RE.sub("", variants[0]).strip(" ;,")
            return v[:100] if v else variants[0][:100]
        if surnames:
            return surnames[0]
        return ""

    chosen: List[str] = []
    total_len = 0
    for c in cleaned:
        if len(chosen) >= 1 and total_len + len(c) > 85:
            break
        chosen.append(c)
        total_len += len(c) + 2
        if len(chosen) >= 3:
            break
    return "; ".join(chosen)


def choose_best_form(forms: List[dict]) -> dict:
    """Pick the most common non-surname, non-variant form from complete-hsk-vocabulary."""
    if len(forms) == 1:
        return forms[0]

    def score_form(f: dict) -> tuple:
        info = f.get("i") or {}
        py = (info.get("y") or "").strip()
        meanings = " ".join(f.get("m") or []).lower()
        is_upper = 1 if (py and py[0].isupper()) else 0
        is_surname = 1 if meanings.startswith("surname ") else 0
        is_variant = 1 if ("variant of" in meanings or "archaic" in meanings or "see " in meanings[:6]) else 0
        return (is_surname, is_upper, is_variant, -len(f.get("m") or []))

    return sorted(forms, key=score_form)[0]


def parse_cvdict(path: Path) -> Tuple[Dict[Tuple[str, str], List[str]], Dict[str, List[Tuple[str, List[str]]]]]:
    by_exact: Dict[Tuple[str, str], List[str]] = {}
    by_simp: Dict[str, List[Tuple[str, List[str]]]] = {}
    text = path.read_text(encoding="utf-8", errors="replace")
    count = 0
    for line in text.splitlines():
        if not line or line.startswith("#"):
            continue
        m = ENTRY_RE.match(line)
        if not m:
            continue
        _trad, simp, py, defs = m.groups()
        # Skip pure surname entries only if better entries exist later
        glosses = [d.strip() for d in defs.split("/") if d.strip()]
        if not glosses:
            continue
        norm_py = normalize_num_pinyin(py)
        key = (simp, norm_py)
        # Skip surname-only entries when merging
        is_surname = bool(re.match(r"^(họ|Họ)\s", glosses[0])) and py[0].isupper()
        if key not in by_exact:
            by_exact[key] = glosses
        elif not is_surname:
            # Append unique non-surname glosses
            existing = by_exact[key]
            for g in glosses:
                if g not in existing:
                    existing.append(g)
        by_simp.setdefault(simp, []).append((norm_py, glosses))
        count += 1
    print(f"Parsed {count:,} CVDICT entries ({len(by_simp):,} unique simplified terms)")
    return by_exact, by_simp


def lookup_cvdict(
    simp: str,
    py_num: str,
    by_exact: Dict[Tuple[str, str], List[str]],
    by_simp: Dict[str, List[Tuple[str, List[str]]]],
) -> str:
    norm_py = normalize_num_pinyin(py_num)
    if (simp, norm_py) in by_exact:
        res = pick_best_vietnamese(by_exact[(simp, norm_py)])
        if res:
            return res
    # Try matching neutral tone variations (e.g. 5 vs original)
    if simp in by_simp:
        candidates = by_simp[simp]
        # Prefer entries without pure surname or uppercase-pinyin-only entries
        non_surname = []
        for cpy, glosses in candidates:
            if not (len(glosses) == 1 and re.match(r"^(họ|Họ)\s", glosses[0])):
                non_surname.append((cpy, glosses))
        use_list = non_surname if non_surname else candidates
        # Compare without tone numbers
        target_base = re.sub(r"[0-9]", "", norm_py)
        for cpy, glosses in use_list:
            if re.sub(r"[0-9]", "", cpy) == target_base:
                res = pick_best_vietnamese(glosses)
                if res:
                    return res
        res = pick_best_vietnamese(use_list[0][1])
        if res:
            return res
    return ""


def translate_batch(texts: List[str], sl: str = "zh-CN", tl: str = "vi") -> Optional[List[str]]:
    if not texts:
        return []
    joined = "\n".join(texts)
    q = urllib.parse.quote(joined)
    url = f"https://translate.googleapis.com/translate_a/single?client=gtx&sl={sl}&tl={tl}&dt=t&q={q}"
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    ctx = ssl.create_default_context()
    try:
        with urllib.request.urlopen(req, timeout=20, context=ctx) as resp:
            payload = json.loads(resp.read().decode("utf-8"))
    except Exception:
        try:
            ctx = ssl._create_unverified_context()
            with urllib.request.urlopen(req, timeout=20, context=ctx) as resp:
                payload = json.loads(resp.read().decode("utf-8"))
        except Exception as exc:
            print(f"  Translation request failed: {exc}")
            return None
    full = "".join(part[0] for part in payload[0] if part and part[0])
    lines = [ln.strip() for ln in full.split("\n")]
    if len(lines) != len(texts):
        return None
    return lines


def map_pos(pos_list: List[str]) -> str:
    if not pos_list:
        return ""
    mapped: List[str] = []
    for p in pos_list:
        label = POS_MAP.get(p.lower(), "")
        if label and label not in mapped:
            mapped.append(label)
        if len(mapped) >= 2:
            break
    return " / ".join(mapped)


def main() -> int:
    hsk_path = download_cached(HSK_URL, "complete.min.json")
    cvdict_path = download_cached(CVDICT_URL, "CVDICT.u8")

    hsk_raw = json.loads(hsk_path.read_text(encoding="utf-8"))
    by_exact, by_simp = parse_cvdict(cvdict_path)

    levels: Dict[int, List[dict]] = {i: [] for i in range(1, 7)}
    unmatched: List[Tuple[dict, str]] = []  # (entry_dict, english_fallback)

    for item in hsk_raw:
        item_levels = [int(lv[1:]) for lv in item.get("l", []) if re.match(r"^n[1-6]$", lv)]
        if not item_levels:
            continue
        level = min(item_levels)
        simp = (item.get("s") or "").strip()
        if not simp:
            continue
        forms = item.get("f") or []
        if not forms:
            continue
        best_form = choose_best_form(forms)
        info = best_form.get("i") or {}
        pinyin = (info.get("y") or "").strip()
        pinyin_num = (info.get("n") or "").strip()
        pinyin_plain = strip_pinyin_to_plain(pinyin or pinyin_num)
        radical = (item.get("r") or "").strip()
        freq = int(item.get("q") or 999999)
        pos = map_pos(item.get("p") or [])
        en_meanings = best_form.get("m") or []
        en_first = en_meanings[0] if en_meanings else ""

        vi_meaning = lookup_cvdict(simp, pinyin_num, by_exact, by_simp)

        # Clean common formatting artifacts
        if vi_meaning:
            vi_meaning = vi_meaning.replace("  ", " ").strip(" ;,")

        entry = {
            "id": f"hsk{level}-{len(levels[level]) + 1}",
            "hanzi": simp,
            "pinyin": pinyin,
            "pinyinPlain": pinyin_plain,
            "meaning": vi_meaning,
            "pos": pos,
            "radical": radical,
            "level": level,
            "freq": freq,
        }
        levels[level].append(entry)
        if not vi_meaning:
            unmatched.append((entry, en_first))

    total_words = sum(len(v) for v in levels.values())
    print(f"Extracted {total_words:,} HSK 3.0 (1-6) words. Matched CVDICT: {total_words - len(unmatched):,}. Need fallback: {len(unmatched):,}")

    # Fallback translation for unmatched words
    if unmatched:
        chunk_size = 35
        for i in range(0, len(unmatched), chunk_size):
            batch = unmatched[i : i + chunk_size]
            zh_texts = [e["hanzi"] for e, _ in batch]
            translated = translate_batch(zh_texts, sl="zh-CN", tl="vi")
            if translated:
                for (entry, _en), vi in zip(batch, translated):
                    entry["meaning"] = vi.strip(" ;,")
            else:
                # Try one-by-one using English gloss if available, else Chinese
                for entry, en in batch:
                    src_text = en if en else entry["hanzi"]
                    src_lang = "en" if en else "zh-CN"
                    res = translate_batch([src_text], sl=src_lang, tl="vi")
                    if res and res[0]:
                        entry["meaning"] = res[0].strip(" ;,")
                    elif en:
                        entry["meaning"] = en
                    else:
                        entry["meaning"] = entry["hanzi"]
                    time.sleep(0.15)
            time.sleep(0.35)
            print(f"  Translated fallback batch {min(i + chunk_size, len(unmatched))}/{len(unmatched)}")

    # Ensure zero empty meanings and sort by freq ascending
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    missing_after = 0
    level_counts: Dict[str, int] = {}

    for lv in range(1, 7):
        words = levels[lv]
        words.sort(key=lambda w: (w["freq"], w["hanzi"]))
        for idx, w in enumerate(words, start=1):
            w["id"] = f"hsk{lv}-{idx}"
            if not w["meaning"]:
                missing_after += 1
                w["meaning"] = w["hanzi"]
        out_file = OUT_DIR / f"hsk-{lv}.json"
        out_file.write_text(json.dumps(words, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
        level_counts[str(lv)] = len(words)
        size_kb = out_file.stat().st_size / 1024
        print(f"Wrote {out_file.name}: {len(words):,} words ({size_kb:.1f} KB)")

    index_payload = {
        "total": sum(level_counts.values()),
        "levels": level_counts,
        "generatedAt": datetime.now(timezone.utc).isoformat(),
        "sources": [
            "drkameleon/complete-hsk-vocabulary (HSK 3.0 n1–n6)",
            "ph0ngp/CVDICT (CC BY-SA 4.0)",
        ],
    }
    (OUT_DIR / "index.json").write_text(
        json.dumps(index_payload, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    print(f"\nDONE! Total: {index_payload['total']:,} words. Missing after fallback: {missing_after}")

    # Show 3 sample entries from each level
    for lv in range(1, 7):
        samples = levels[lv][:3]
        print(f"  HSK {lv} samples:", [(s["hanzi"], s["pinyin"], s["meaning"], s["pos"]) for s in samples])

    return 0


if __name__ == "__main__":
    sys.exit(main())
