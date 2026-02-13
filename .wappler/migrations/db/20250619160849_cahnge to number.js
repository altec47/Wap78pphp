
exports.up = function(knex) {
  return knex.schema
    .table('user', async function (table) {
      table.integer('group').alter();
      table.integer('status').alter();
    })

};

exports.down = function(knex) {
  return knex.schema
    .table('user', async function (table) {
      table.string('group', 255).alter();
      table.datetime('status').alter();
    })
};
