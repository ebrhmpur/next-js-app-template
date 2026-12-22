import "dotenv/config";

const transforms = [
  {
    mode: "sql",
    include: "**/*.sql",
    emitTemplate: "{{dir}}/{{name}}.ts",
  },
];
const srcDir = "./lib/database/queries";
const failOnError = false;
const camelCaseColumnNames = false;
const db = {
  host: "localhost",
  port: 5432,
  user: "alisa_user",
  password: process.env.DATABASE_PASSWORD,
  dbName: "alisa",
};
const typesOverrides = {};

export {
  transforms,
  srcDir,
  failOnError,
  camelCaseColumnNames,
  db,
  typesOverrides,
};
