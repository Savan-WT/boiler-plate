// src/database/conn.js
import fs from 'fs';
import path from 'path';
import { Sequelize } from 'sequelize';
import { fileURLToPath } from 'url';
import databaseConfig from './config/config.js';

// Handle __dirname with ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Sequelize initialization
const sequelize = new Sequelize(
  databaseConfig.database,
  databaseConfig.username,
  databaseConfig.password,
  {
    host: databaseConfig.host,
    port: databaseConfig.port,
    dialect: databaseConfig.dialect,
    logging: databaseConfig.logging,
    pool: databaseConfig.pool,
    define: databaseConfig.define,
  }
);

// Setup DB object
const db = {};

// Dynamically load all models from /models folder
const modelsDir = path.join(__dirname, 'models');
const modelFiles = fs.readdirSync(modelsDir).filter(file => file.endsWith('.js'));
console.log("model files ==== ", modelFiles);

for (const file of modelFiles) {
  const modelPath = path.join(modelsDir, file);
  const { default: defineModel } = await import(`file://${modelPath}`);
  const model = defineModel(sequelize, Sequelize.DataTypes);
  db[model.name] = model;
}

// Setup associations if any
Object.keys(db).forEach(modelName => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

// Connect DB
export const connectDb = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected successfully.');
  } catch (err) {
    console.error('❌ Unable to connect to the database:', err.message);
    throw new Error('Database connection error');
  }
};

// Sync DB
export const syncDb = async () => {
  try {
    await sequelize.sync({ force: false });
    console.log('✅ Database synchronized successfully.');
  } catch (err) {
    console.error('❌ Error syncing the database:', err.message);
  }
};

// Debug: List all registered models
console.log('✅ Registered models:', Object.keys(db));

// Final exports
db.sequelize = sequelize;
db.Sequelize = Sequelize;

export default db;
