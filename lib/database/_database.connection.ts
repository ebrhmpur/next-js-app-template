import { Pool } from "pg";

const database_postgres_pool = new Pool({
  host: "",
  port: ,
  user: "",
  password: process.env.DATABASE_PASSWORD,
  database: "",
});

export { database_postgres_pool };
