import dotenv from 'dotenv';

dotenv.config();

const databaseConfig = {
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: process.env.DB_DIALECT,
    logging: false, // Disable query logging, set to true for debugging
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
    define: {
      timestamps: true, // All models will have timestamps (createdAt, updatedAt)
      freezeTableName: true, // Disable auto-pluralization of table names
    },
  };

export default databaseConfig;
