"""Read existing input files offline. Print no content or paths from the given folder."""
from pathlib import Path
from hashlib import sha256
import json
import sys

sources = [json.loads(Path('evidence/r23/source-inputs.json').read_text(encoding='utf8'))['inputs'],
           json.loads(Path('evidence/r24/source-inputs.json').read_text(encoding='utf8'))]
root = Path(sys.argv[1])
seen = {sha256(f.read_bytes()).hexdigest() for f in root.rglob('*.txt')
        if not f.is_symlink() and f.is_file() and f.stat().st_size in
        {t['bytes'] for group in sources for t in group}}
failed = False
for rev, items in enumerate(sources, 23):
    matched = sum(t['sha256'] in seen for t in items)
    print('R%d %d/%d' % (rev, matched, len(items)))
    failed |= matched != len(items)
sys.exit(2 if failed else 0)
