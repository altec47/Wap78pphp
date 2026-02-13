
exports.up = function(knex) {
  return knex.schema
    .createTable('role', async function (table) {
      table.increments('role_id');
      table.string('user_id');
      table.string('role').defaultTo(1);
    })

};

exports.down = function(knex) {
  return knex.schema
    .dropTable('role')
};
