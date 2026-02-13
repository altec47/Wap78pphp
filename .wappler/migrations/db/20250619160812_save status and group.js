
exports.up = function(knex) {
  return knex.schema
    .table('user', async function (table) {
      table.renameColumn('salt', 'group');
      table.integer('group').alter();
      table.renameColumn('validated', 'status');
      table.integer('status').alter();
    })

};

exports.down = function(knex) {
  return knex.schema
    .table('user', async function (table) {
      table.renameColumn('group', 'salt');
      table.string('salt', 255).alter();
      table.renameColumn('status', 'validated');
      table.datetime('validated').alter();
    })
};
