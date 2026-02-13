
exports.up = function(knex) {
  return knex.schema
    .table('user', async function (table) {
      table.renameColumn('authcode', 'salt');
    })

};

exports.down = function(knex) {
  return knex.schema
    .table('user', async function (table) {
      table.renameColumn('salt', 'authcode');
    })
};
