// Read-only cross-check. iztro (Dần-based) and lunar-javascript (Ba Zi)
// are context, never a Vietnamese oracle or a source of expected fixtures.
import { createRequire } from 'node:module';
import minors from '../tests/fixtures/minors.json' with { type: 'json' };
const require = createRequire(import.meta.url);
const { getKuiYueIndex } = require('iztro/lib/star/location');
const { STARS_INFO } = require('iztro/lib/data/stars');
const { LunarUtil } = require('lunar-javascript');
const stemCN = '甲乙丙丁戊己庚辛壬癸';
const stems = 'Giáp Ất Bính Đinh Mậu Kỷ Canh Tân Nhâm Quý'.split(' ');
const branches = 'Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi'.split(' ');
const fromCode = (c) => branches[parseInt(c, 12)];
const fromYin = (i) => (i + 2) % 12;
function unique(values) {
  const results = new Set(values);
  if (results.size !== 1) throw Error('Unexpected rule coverage');
  return [...results][0];
}
console.log('Khôi/Việt · lasotuvi | horoscope | iztro');
for (const [s, stem] of stems.entries()) {
  const rows = minors.rows.filter((r) => (r.lunar[0] - 4) % 10 === s);
  const pairs = ['origin', 'reference'].map((source) =>
    unique(
      rows.flatMap((r) =>
        r[source].map((code) => [59, 60].map((id) => fromCode(code[minors.ids.indexOf(id)])).join('/')),
      ),
    ),
  );
  const { kuiIndex, yueIndex } = getKuiYueIndex(stemCN[s]);
  console.log(stem, pairs.join(' | '), '|', [kuiIndex, yueIndex].map((i) => branches[fromYin(i)]).join('/'));
}
for (const [i, key] of ['wenchangMin', 'wenquMin'].entries()) {
  console.log(key, '· branch | lasotuvi | horoscope | iztro (unmapped)');
  for (const [branch, name] of branches.entries()) {
    const cells = ['origin', 'reference'].map((source) =>
      unique(
        minors.rows.flatMap((r) =>
          r[source]
            .filter((code) => fromCode(code[minors.ids.indexOf(57 + i)]) === name)
            .map((code) => code[14 + i]),
        ),
      ),
    );
    console.log(name, cells.join(' | '), '|', STARS_INFO[key].brightness[(branch + 10) % 12]);
  }
}
console.log('Ba Zi · day stem, other stem, Ten Gods. Interpretive context only.');
for (const a of '壬癸丙丁')
  for (const b of '壬癸丙丁') {
    const x = LunarUtil.WU_XING_GAN[a],
      y = LunarUtil.WU_XING_GAN[b];
    if (x !== y) console.log(a, x, b, y, LunarUtil.SHI_SHEN[a + b]);
  }
