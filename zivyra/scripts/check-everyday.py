"""Measure the reader's A5 examples with the same page size and pdftotext as the reviewed draft."""
import re
import subprocess
import sys
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path

baseline = {"Tron-Doi": (35, 9139), "Duyen-Phan": (45, 13873), "Gia-Dinh": (59, 18797)}

class Paragraphs(HTMLParser):
    def __init__(self):
        super().__init__()
        self.lines = []
        self.current = None

    def handle_starttag(self, tag, attrs):
        if tag == "p":
            self.current = ""

    def handle_endtag(self, tag):
        if tag == "p" and self.current is not None:
            self.lines.append(" ".join(self.current.split()))
            self.current = None

    def handle_data(self, data):
        if self.current is not None:
            self.current += data

for name, (old_count, old_tokens) in baseline.items():
    path = Path(sys.argv[1]) / ("Sach-" + name + ".pdf")
    reader = Paragraphs()
    reader.feed(path.with_suffix(".fragment").read_text())
    text = subprocess.check_output(["pdftotext", path, "-"], text=True)
    pages = text.split("\f")[:-1]
    assert all(x.strip() for x in pages)
    assert "A5" in subprocess.check_output(["pdfinfo", path], text=True)
    tokens = len(text.split())
    long_paragraphs = Counter(x for x in reader.lines if len(x.split()) >= 25)
    copies = [x for x, count in long_paragraphs.items() if count > 1]
    years = [x for x in reader.lines if re.search(r'\d{4} · \d+ tuổi mụ · ', x)]
    print(name, "pages",old_count,"->",len(pages),"whitespace tokens",old_tokens,"->",tokens,
          "annual readings", len(years), "duplicate paragraphs >=25 tokens",len(copies), flush=True)
    assert not copies, copies[:2]
    assert len(years) == 90 * (1 + list(baseline).index(name))
    assert len(pages) >= 2 * old_count and tokens >= 2 * old_tokens
print("PASS")
