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

// Test inicial de conexión
async function testConnection() {
    try {
        const connection = await pool.getConnection();
        
        // Verificar base de datos actual
        const [dbResult] = await connection.query('SELECT DATABASE() as current_db');
        const currentDb = dbResult[0]?.current_db || 'unknown';
        console.log(`✅ [DATABASE] Conexión exitosa a Railway MySQL Database`);
        console.log(`📊 [DATABASE] Base de datos actual: ${currentDb}`);
        
        // Verificar que existan las tablas
        const [tables] = await connection.query(`
            SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES 
            WHERE TABLE_SCHEMA = 'control_egresados'
        `);
        
        console.log(`📋 [DATABASE] Tablas encontradas en '${currentDb}':`);
        tables.forEach(table => {
            console.log(`   - ${table.TABLE_NAME}`);
        });
        
        // Verificar que existan las tablas necesarias
        const requiredTables = ['egresado', 'direccion', 'detalle_laboral', 'telefono'];
        const foundTables = tables.map(t => t.TABLE_NAME);
        const missingTables = requiredTables.filter(t => !foundTables.includes(t));
        
        if (missingTables.length > 0) {
            console.warn('⚠️  [DATABASE] ADVERTENCIA: Faltan las siguientes tablas:');
            missingTables.forEach(t => console.warn(`   - ${t}`));
        } else {
            console.log('✅ [DATABASE] Todas las tablas requeridas existen');
        }
        
        connection.release();
    } catch (err) {
        console.error('❌ [DATABASE] Error en la conexión inicial:');
        console.error('   - error.code:', err.code);
        console.error('   - error.errno:', err.errno);
        console.error('   - error.sqlMessage:', err.sqlMessage);
        console.error('   - error.message:', err.message);
        console.error('   - error.stack:', err.stack);
    }
}

// Ejecutar test de conexión
testConnection();

export default pool;