const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "hrms",
  password: "m2408",
  port: 5432,
});
      
module.exports = pool;