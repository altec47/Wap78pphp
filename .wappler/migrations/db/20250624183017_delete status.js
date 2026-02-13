
exports.up = function(knex) {
  return knex.schema
    .table('user', async function (table) {
      table.dropColumn('status');
    })

};

exports.down = function(knex) {
  return knex.schema
    .table('user', async function (table) {
      table.integer('status');
    })
};
