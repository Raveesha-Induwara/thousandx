export default () => ({
  database: {
    dbUrl: process.env.DB_URL,
    dbName: process.env.DB_NAME,
  },
  jwt: {
    privateKey: process.env.JWT_SECRET,
  },
});
