from pathlib import Path
import subprocess, sys, json, tempfile
from shutil import copy2
script='scripts/desktop-check.mjs'
def check(directory,code):
 p=subprocess.run(['node',script,str(directory)],capture_output=True,text=True)
 assert p.returncode==code,(p.returncode,p.stderr[:512])
 report=json.loads(p.stdout)
 f=report['files']; b=report['bytes']
 assert report['licenseStatus']=='HOLD' and not report['interpretationEnabled']
 assert len(report['entries'])==66
 print('exit',code,'confirmed',f['verified'],'missing',f['missing'],'conflicts',f['conflicts'],'neededBytes',b['requiredWithoutDeletingFiles'])
 return report
meta=Path(sys.argv[1])
with tempfile.TemporaryDirectory() as folder:
 root=Path(folder)
 assert check(root,2)['files']['missing']==66
 copy2(meta/'MANIFEST.json',root)
 report=check(root,2)
 assert report['files']['verified']==1
 filename='query-offline.mjs'
 a=root/filename
 a.write_bytes(b'0'*14408)
 (root/'SHA256SUMS.txt').write_text('unfinished')
 (root/'global-true-solar-time.jsonl.zst').symlink_to(root/'MANIFEST.json')
 r=check(root,3)
 assert {x['status'] for x in r['entries']}=={'MISSING','VERIFIED','HASH_MISMATCH','UNSAFE','SIZE_MISMATCH'}
 assert a.read_bytes()==b'0'*14408
 assert r['bytes']['requiredWithoutDeletingFiles']==report['bytes']['requiredWithoutDeletingFiles']
 print('PASS unchanged files, symlink blocked, wrong length and wrong digest isolated')
live=check(meta,2)
assert live['files']==dict(verified=4,missing=62,conflicts=0,verifiedShards=0)
assert live['bytes']['verified']==12909020
assert live['entries']==json.loads(Path('evidence/r28/cloud-inventory.json').read_text())['entries']
print('PASS')
