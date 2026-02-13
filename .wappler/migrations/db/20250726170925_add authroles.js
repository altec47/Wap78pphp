
exports.up = function(knex) {
  return knex.schema
    .createTable('authroles', async function (table) {
      table.increments('authroles_id');
      table.string('role');
      table.string('rolename');
    })

};

exports.down = function(knex) {
  return knex.schema
    .dropTable('authroles')
};
