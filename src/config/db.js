const { Pool } = require("pg");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    //  require: true,
    rejectUnauthorized: false,
  },
});

pool.connect()
  .then(() => console.log("PostgreSQL Connected"))
  .catch((err) => {
    console.error("DB Connection Error:", err);
    process.exit(1);
  });

module.exports = pool;