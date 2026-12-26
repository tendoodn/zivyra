import { PGlite } from '@electric-sql/pglite';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import assert from 'node:assert/strict';
import { preferences } from './preferences.mjs';
test('Local PostgreSQL with simulated auth.uid, explicit grants, cross-account isolation and rollback', async (t) => {
  const pg = new PGlite();
  t.after(() => pg.close());
  const a = '00000000-0000-4000-8000-000000000001',
    b = '00000000-0000-4000-8000-000000000002';
  await pg.exec(`create role anon; create role authenticated;
 create schema auth;
 create table auth.users(id uuid primary key);
 insert into auth.users values ('${a}'),('${b}');
 create function auth.uid() returns uuid language sql stable as
 $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
 create function auth.jwt() returns jsonb language sql stable as
 $$select current_setting('request.jwt.claims',true)::jsonb$$;
 grant usage on schema auth to authenticated;`);
  await pg.exec(await readFile(new URL('preferences.draft.sql', import.meta.url), 'utf8'));
  const table = 'public.zivyra_preferences';
  const read = async () => (await pg.query('select * from ' + table)).rows;
  const login = (id) => pg.exec(`set role authenticated; set request.jwt.claim.sub='${id}'; set request.jwt.claims='{"is_anonymous":false}'`);
  await pg.exec('set role anon');
  for (const sql of [
    'select * from ' + table,
    'delete from ' + table,
    `insert into ${table}(theme) values ('ink')`,
  ])
    await assert.rejects(pg.query(sql), { code: '42501' });
  await login(a);
  await pg.exec(`insert into ${table}(theme) values ('ink')`);
  assert.deepEqual(await read(), [{ user_id: a, theme: 'ink' }]);
  await assert.rejects(pg.exec(`update ${table} set user_id='${b}'`), { code: '42501' });
  await assert.rejects(pg.exec(`update ${table} set theme='other'`), { code: '23514' });
  for (const claims of ['{}', '{"is_anonymous":true,"user_metadata":{"role":"admin"}}']) {
    await pg.exec(`set request.jwt.claims='${claims}'`);
    assert.deepEqual(await read(), []);
    await assert.rejects(pg.exec(`insert into ${table}(theme) values ('ink')`), { code: '42501' });
  }
  await login(b);
  assert.deepEqual(await read(), []);
  await assert.rejects(pg.exec(`insert into ${table}(user_id,theme) values ('${a}','ink')`), {
    code: '42501',
  });
  await pg.exec(
    `update ${table} set theme='paper'; delete from ${table}; insert into ${table}(theme) values ('paper');`,
  );
  assert.deepEqual(await read(), [{ user_id: b, theme: 'paper' }]);
  await login('');
  assert.deepEqual(await read(), []);
  await assert.rejects(pg.exec(`insert into ${table}(theme) values ('ink')`), { code: '42501' });
  await login(a);
  assert.equal((await read())[0].theme, 'ink');
  await pg.exec(`begin; update ${table} set theme='paper'`);
  assert.equal((await read())[0].theme, 'paper');
  await pg.exec('rollback');
  assert.equal((await read())[0].theme, 'ink');
  await pg.exec('delete from ' + table);
  assert.deepEqual(await read(), []);
  await login(b);
  assert.equal((await read()).length, 1);
});
test('adapter denies missing consent and only serializes theme', async () => {
  let calls = 0,
    body;
  const save = preferences({
    auth: {
      getUser: async () => {
        calls++;
        return { data: { user: { id: 'fixture', is_anonymous: false } } };
      },
    },
    from: (name) => ({
      insert: (value) => {
        assert.equal(name, 'zivyra_preferences');
        body = value;
        return { error: null };
      },
    }),
  });
  await assert.rejects(save({ operation: 'read' }));
  assert.equal(calls, 0);
  await save({ consent: true, operation: 'create', theme: 'ink', birth: 'ignore', admin: true });
  assert.deepEqual(body, { theme: 'ink' });
});
