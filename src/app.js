import express from 'express';
import morgan from 'morgan';
import cors from 'cors'; // Importante para React
import egresadosRoutes from './routes/egresados.routes.js';

const app = express();

// Settings
app.set('port', process.env.PORT || 3000);

// Middlewares
app.use(cors()); // Permite peticiones desde el frontend de React
app.use(express.json());
app.use(morgan('combined')); // Logs más detallados

// Health Check Endpoint
app.get('/health', (req, res) => {
    console.log('🏥 [Health Check] Endpoint solicitado');
    res.status(200).json({
        success: true,
        message: 'API está funcionando correctamente',
        timestamp: new Date().toISOString()
    });
});

// Routes
app.use('/api/egresados', egresadosRoutes);

// 404 Handler
app.use((req, res) => {
    console.warn(`⚠️  [404] Ruta no encontrada: ${req.method} ${req.path}`);
    res.status(404).json({
        success: false,
        message: `Ruta no encontrada: ${req.method} ${req.path}`
    });
});

// Error Handler Global
app.use((err, req, res, next) => {
    console.error('❌ [Error Global]:', err.message);
    console.error('   - Stack:', err.stack);
    res.status(500).json({
        success: false,
        message: 'Error interno del servidor',
        error: process.env.NODE_ENV === 'development' ? err.message : 'Internal Server Error'
    });
});

export default app;