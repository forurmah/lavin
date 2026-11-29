import mysql from 'mysql2/promise'
import { env } from './env.js'

/**
 * One shared connection pool for the whole app. A pool reuses a handful of open connections
 * instead of opening a new one for every request.
 */
export const pool = mysql.createPool({
  host: env.DB_HOST,
  port: env.DB_PORT,
  user: env.DB_USER,
  password: env.DB_PASSWORD,
  database: env.DB_NAME,
  charset: 'UTF8MB4_UNICODE_CI',
  connectionLimit: 10,
  // Fail fast when MySQL isn't running, instead of hanging the request.
  connectTimeout: 5000,
})
