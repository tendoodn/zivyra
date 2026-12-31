from pathlib import Path
from playwright.sync_api import sync_playwright
import subprocess
import sys, os
o=Path(sys.argv[1])
(o/'qa').mkdir(exist_ok=True)
with sync_playwright() as pl:
 b=pl.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'))
 for name in ['Tong-luan','Bat-tu','Dinh-Mui']:
  page=b.new_page(viewport={'width':360,'height':920})
  page.set_default_timeout(120000)
  page.set_content((o/(name+'.html')).read_text())
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  if name=='Dinh-Mui':assert page.locator('tbody tr').count()==354
  f=o/'qa'/(name+'.pdf')
  page.pdf(path=f,prefer_css_page_size=True,print_background=True)
  txt=subprocess.check_output(['pdftotext',f,'-'],text=True)
  assert all(s not in txt for s in ('NaN','undefined','[object Object]'))
  print(name,len(txt.split('\f'))-1,min(len(x.strip()) for x in txt.split('\f')[:-1]))
  subprocess.check_call(['pdftoppm','-f','3','-l','3','-scale-to','520','-singlefile','-png',f,o/'qa'/name])
  page.close()
 b.close()
print('PASS')
