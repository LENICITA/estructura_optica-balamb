import { Sequelize } from 'sequelize';
import { createRequire } from 'module';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Esto asegura que siempre encuentre el .env en la raíz del proyecto (Backend)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const require = createRequire(import.meta.url);
const mysql2 = require('mysql2');

// Verificamos qué nombre de BD usar
const dbName = process.env.NODE_ENV === 'test' ? 'opticamdb_test' : process.env.DB_NAME;

// Si por alguna razón sigue vacío, forzamos 'opticamdb' (solo para que no falle)
const finalDbName = dbName || 'opticamdb';

console.log(`📡 Conectando a la base de datos: ${finalDbName}`); // Esto te ayudará a ver si lo lee bien

const sequelize = new Sequelize(
  finalDbName, // Usamos la variable asegurada
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || '',
  {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    dialect: 'mysql',
    dialectModule: mysql2,
    dialectOptions: process.env.NODE_ENV === 'production' && process.env.DB_HOST !== 'localhost' ? {
      ssl: {
        minVersion: 'TLSv1.2',
        rejectUnauthorized: false
      }
    } : {},
    logging: false
  }
);

export default sequelize;