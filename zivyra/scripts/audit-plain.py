"""Compare the three fictional reader editions, without writing names or birth data."""
from collections import Counter, defaultdict
from html.parser import HTMLParser
from pathlib import Path
import re
import sys

HEADER = re.compile(r'^(?:(.+?) · )?(\d{4}) · (\d+) tuổi mụ · (.+?)\. (.*)')
SPLIT = re.compile(r'(?<=[.!?]) +')


class Reader(HTMLParser):
    def __init__(self):
        super().__init__()
        self.article = -1
        self.current = None
        self.rows = []

    def handle_starttag(self, tag, attrs):
        if tag == 'article':
            self.article += 1
        if tag == 'p':
            self.current = ''

    def handle_data(self, data):
        if self.current is not None:
            self.current += data

    def handle_endtag(self, tag):
        if tag == 'p' and self.current is not None:
            self.rows.append((self.article, ' '.join(self.current.split())))
            self.current = None


def measure(path, people):
    doc = Reader()
    doc.feed(path.read_text(encoding='utf8'))
    assert doc.article == 7
    years = defaultdict(dict)
    all_text = Counter()
    months = Counter()
    for chapter, text in doc.rows:
        for sentence in SPLIT.split(text):
            if len(sentence.split()) >= 10:
                all_text[sentence] += 1
                if chapter == 6:
                    months[sentence] += 1
        match = HEADER.match(text)
        if chapter == 3 and match:
            name, year, age, theme, body = match.groups()
            assert int(year) not in years[name]
            years[name][int(year)] = (int(age), set(SPLIT.split(body)))
    assert len(years) == people
    intervals = same = similar = 0
    for timeline in years.values():
        assert len(timeline) == 90 and max(timeline)-min(timeline) == 89
        for year, (age, sentences) in timeline.items():
            if year+12 not in timeline:
                continue
            later, other = timeline[year+12]
            assert later-age == 12
            intervals += 1
            same += bool(sentences & other)
            # A review cue only. Word overlap cannot certify meaning or originality.
            words = set(re.findall(r'\w+', ' '.join(sentences).lower()))
            more = set(re.findall(r'\w+', ' '.join(other).lower()))
            similar += len(words & more) / len(words | more) >= .60
    assert intervals == 78 * people
    def copies(counter):
        return sum(n - 1 for n in counter.values())
    return copies(all_text), copies(months), same, similar, intervals


if __name__ == '__main__':
    old, new = map(Path, sys.argv[1:])
    print('Excess exact sentences >=10 whitespace tokens, monthly subset, exact hits 12 years apart, word Jaccard >=0.60, pairs checked')
    for people, slug in enumerate(['Tron-Doi', 'Duyen-Phan', 'Gia-Dinh'], 1):
        file = 'Sach-' + slug + '.fragment'
        before, after = (measure(root / file, people) for root in (old, new))
        print(slug, before, '->', after)
        assert after[0] < before[0]
        assert after[1] < before[1]
        assert not after[2]
    print('PASS')
