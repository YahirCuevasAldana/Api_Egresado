import { Router } from 'express';
import egresadosController from '../controllers/egresados.controller.js';

const router = Router();


router.get('/analytics/dashboard', egresadosController.getStats);


// GET: Obtener todos los registros
router.get('/', egresadosController.getAll);

// GET: Obtener un registro específico por número de control
router.get('/:no_control', egresadosController.getOne);

// POST: Crear un nuevo registro
router.post('/', egresadosController.insert);

// PUT: Actualizar un registro (se usa PUT para actualizaciones completas)
router.put('/:no_control', egresadosController.update);

// DELETE: Eliminar un registro
router.delete('/:no_control', egresadosController.delete);

export default router;