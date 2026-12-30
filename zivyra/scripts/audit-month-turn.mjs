// Check Vietnam civil time at the first integer second in each solar month.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {calendarDay,vietnamTime} from '../src/almanac.mjs';
const rows=readFileSync('evidence/r31/gates.csv','utf8').trim().split('\n').slice(1);
assert.equal(rows.length,900);
console.log('year,month,term,second,branchBefore,branchAfter,splitMinute');
for(const row of rows){
  const [y,m,name,app,lunar,erfa]=row.split(',');
  const at=s=>calendarDay({...vietnamTime(Date.UTC(+y,m-1,1,-7,0,s)),second:s%60});
  const before=at(app-1),after=at(+app);
  const a=before.pillars[1],b=after.pillars[1];
  assert.equal(a.branch,(+m+11)%12);
  assert.equal(b.branch,m%12);
  assert.equal(b.stem,(a.stem+1)%10);
  assert.equal(after.solarYear-before.solarYear,Number(m==='2'));
  assert.ok(before.nearTerm && after.nearTerm);
  const minutes=new Set([app,lunar,erfa].map(x=>Math.ceil(x/60)));
  for(const minute of minutes)assert.ok(at(minute*60).nearTerm);
  console.log([y,m,name,app,a.branch,b.branch,Number(minutes.size>1)].join(','));
}
