import app from './app.js';
import './database.js';

const PORT = app.get('port');

const server = app.listen(PORT, () => {
    console.log('');
    console.log('╔════════════════════════════════════════════════════╗');
    console.log('║        🚀 API EGRESADOS INICIADA EXITOSAMENTE      ║');
    console.log(`║        Server escuchando en puerto: ${PORT}                      ║`);
    console.log('║        Versión: 3.0 (Railway Compatible)          ║');
    console.log('╚════════════════════════════════════════════════════╝');
    console.log('');
    console.log('📌 Endpoints disponibles:');
    console.log('   - GET    /health                          (Health Check)');
    console.log('   - GET    /api/egresados                   (Obtener todos)');
    console.log('   - GET    /api/egresados/:no_control       (Obtener uno)');
    console.log('   - POST   /api/egresados                   (Crear)');
    console.log('   - PUT    /api/egresados/:no_control       (Actualizar)');
    console.log('   - DELETE /api/egresados/:no_control       (Eliminar)');
    console.log('   - GET    /api/egresados/analytics/dashboard (Estadísticas)');
    console.log('');
});

// Manejo de cierre graceful
process.on('SIGTERM', () => {
    console.log('🛑 SIGTERM recibido, cerrando servidor...');
    server.close(() => {
        console.log('✅ Servidor cerrado');
        process.exit(0);
    });
});

process.on('SIGINT', () => {
    console.log('🛑 SIGINT recibido, cerrando servidor...');
    server.close(() => {
        console.log('✅ Servidor cerrado');
        process.exit(0);
    });
});