const publicTables = ['site_settings', 'projects', 'experiences', 'skills'];
const adminTables = [...publicTables, 'messages'];
const archiveTables = ['site_settings', 'projects'];
const redirectTables = ['site_settings'];

export function tablesFor(scope) {
  if (scope === 'archive') return archiveTables;
  if (scope === 'redirect') return redirectTables;
  if (scope === 'admin') return adminTables;
  return publicTables;
}

export function readTable(client, table) {
  const query = client.from(table).select('*');
  if (table === 'site_settings') return query.eq('id', 'main').maybeSingle();
  return query.order(table === 'experiences' ? 'order_index' : 'created_at', {
    ascending: table !== 'messages',
  });
}
