
exports.up = function(knex) {
  return knex.schema
    .createTable('user', async function (table) {
      table.increments('user_id');
      table.string('first_name');
      table.string('last_name ');
      table.string(' member_id');
      table.string('password');
      table.string('email');
      table.string('address');
      table.string('city');
      table.string('state');
      table.string('postal_code');
      table.string('home_phone');
      table.string('cell_phone');
      table.string('URL');
      table.string('instrument');
      table.string('authcode');
      table.datetime('validated');
      table.datetime('date_registered').defaultTo(knex.fn.now());
    })

};

exports.down = function(knex) {
  return knex.schema
    .dropTable('user')
};
