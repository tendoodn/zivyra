// Inject a user-scoped client only in a separately approved integration.
// No endpoint, constructor, tokens or network dependency in the application.
export function preferences(client) {
  return async function perform({ consent = false, operation, theme } = {}) {
    if (consent !== true) throw Error('Opt-in required');
    if (!['read', 'create', 'change', 'delete'].includes(operation)) throw Error('Unsupported operation');
    if (['create', 'change'].includes(operation) && !['paper', 'ink'].includes(theme))
      throw Error('Invalid theme');
    const { data, error } = await client.auth.getUser();
    if (error || !data?.user?.id || data.user.is_anonymous !== false) throw Error('Account required');
    const table = client.from('zivyra_preferences');
    const query =
      operation === 'create'
        ? table.insert({ theme })
        : operation === 'change'
          ? table.update({ theme })
          : operation === 'delete'
            ? table.delete()
            : table.select('theme');
    const result = await (operation === 'create' ? query : query.eq('user_id', data.user.id));
    if (result.error) throw Error('Preference request failed');
    return operation === 'read' ? (result.data[0]?.theme ?? null) : undefined;
  };
}
