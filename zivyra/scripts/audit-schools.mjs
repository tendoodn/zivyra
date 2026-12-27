// Read-only context from the locked Chinese profile. Do not import the JS chart engine.
import { createRequire } from 'node:module';
import wealth from '../tests/fixtures/wealth.json' with { type: 'json' };
import six from '../tests/fixtures/malefics.json' with { type: 'json' };
const require = createRequire(import.meta.url);
const { astro } = require('iztro');
const { getHuoLingIndex } = require('iztro/lib/star/location');
const { getBoShi12 } = require('iztro/lib/star/decorativeStar');
const { getHeavenlyStemAndEarthlyBranchBySolarDate: pillars } = createRequire(require.resolve('iztro'))(
  'lunar-lite',
);
const stems = '甲乙丙丁戊己庚辛壬癸',
  years = '子丑寅卯辰巳午未申酉戌亥';
const branches = 'Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi'.split(' ');
const order = '博士 力士 青龙 小耗 将军 奏书 飞廉 喜神 病符 大耗 伏兵 官府'.split(' ');
const fromYin = (i) => (i + 2) % 12;
const inputYear = astro.getConfig().yearDivide;
const excluded = new Set();
let accepted = 0,
  changed = 0;
for (const {
  input: [y, m, d, g],
  lunar: [year],
  origin,
} of wealth.rows) {
  const date = [y, m, d].join('-');
  const { yearly } = pillars(date, 0, { year: inputYear });
  const vn = stems[(year - 4) % 10] + years[(year - 4) % 12];
  if (yearly.join('') !== vn) {
    excluded.add([date, vn, yearly.join('')].join(' '));
    continue;
  }
  const byHouse = getBoShi12(date, g === 1 ? '男' : '女');
  for (const [i, name] of order.entries()) {
    const pos = byHouse.indexOf(name);
    if (pos < 0) throw Error('Unknown star ' + name);
    changed += Number(fromYin(pos) !== parseInt(origin[i + 1], 12));
  }
  accepted++;
}
console.log(
  'iztro',
  inputYear,
  'Bác Sĩ 12 members, accepted date/gender',
  accepted,
  'positions',
  accepted * 12,
  'different from lasotuvi',
  changed,
);
console.log('Excluded before comparing positions: civil date, VN lunar year, iztro year');
for (const line of excluded) console.log(line);
console.log(
  'Hỏa/Linh by fixed birth year branch, no calendar conversion. Columns: year, gender, hour probes, differences vs lasotuvi H/L, vs horoscope H/L.',
);
for (const [y, year] of [...years].entries())
  for (const g of [1, -1]) {
    const rows = six.rows.filter((r) => (r.lunar[0] - 4) % 12 === y && r.input[3] === g);
    const delta = [0, 0, 0, 0];
    for (const r of rows)
      for (let h = 0; h < 12; h++) {
        const { huoIndex, lingIndex } = getHuoLingIndex(year, h);
        for (const [j, source] of ['origin', 'reference'].entries()) {
          const v = r[source][h];
          for (const [k, id] of [56, 55].entries())
            delta[2 * j + k] += Number(
              parseInt(v[six.ids.indexOf(id)], 12) !== fromYin([huoIndex, lingIndex][k]),
            );
        }
      }
    console.log(branches[y], g === 1 ? 'nam' : 'nữ', rows.length * 12, ...delta);
  }
