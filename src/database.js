import mysql from 'mysql2/promise';

const pool = mysql.createPool({
    host: 'maglev.proxy.rlwy.net',
    port: 24723,
    user: 'root',
    password: 'coBrLCkgIHyWcJHHtvgEgaXxtQuyfazS',
    database: 'control_egresados',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    charset: 'utf8mb4',
    collation: 'utf8mb4_unicode_ci',
    ssl: {
        rejectUnauthorized: false
    }
});


export default pool;