
exports.up = function(knex) {
  return knex.schema
    .table('user', async function (table) {
      table.string('member_id', 255).defaultTo(4).alter();
    })

};

exports.down = function(knex) {
  return knex.schema
    .table('user', async function (table) {
      table.string('member_id', 255).defaultTo().alter();
    })
};
