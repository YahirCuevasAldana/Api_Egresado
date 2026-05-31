import egresadosDao from "../daos/egresados.dao.js";

const egresadosController = {};

// Obtener todos los egresados
egresadosController.getAll = async (req, res) => {
    try {
        console.log("🔍 [Controller] GET /api/egresados - Obteniendo todos los egresados");
        const egresados = await egresadosDao.getAll();
        console.log(`✅ [Controller] Se obtuvieron ${egresados.length} egresados exitosamente`);
        res.status(200).json({
            success: true,
            data: egresados,
            count: egresados.length
        });
    } catch (error) {
        console.error("❌ [Controller] ERROR EN GET ALL:");
        console.error("   - Mensaje:", error.message);
        console.error("   - Código SQL:", error.code);
        console.error("   - Mensaje SQL:", error.sqlMessage);
        console.error("   - SQL:", error.sql);
        console.error("   - Stack:", error.stack);
        
        res.status(500).json({
            success: false,
            message: "Error al obtener la lista de egresados",
            error: {
                message: error.message,
                code: error.code,
                sqlMessage: error.sqlMessage
            }
        });
    }
};

// Obtener un solo egresado por no_control
egresadosController.getOne = async (req, res) => {
    try {
        const no_control = req.params.no_control;
        console.log(`🔍 [Controller] GET /api/egresados/${no_control} - Buscando egresado`);
        
        const egresado = await egresadosDao.getOne(no_control);
        
        if (egresado) {
            console.log(`✅ [Controller] Egresado ${no_control} encontrado`);
            res.status(200).json({
                success: true,
                data: egresado
            });
        } else {
            console.log(`⚠️  [Controller] Egresado ${no_control} no encontrado`);
            res.status(404).json({
                success: false,
                message: `Egresado con no_control '${no_control}' no encontrado`
            });
        }
    } catch (error) {
        console.error("❌ [Controller] ERROR EN GET ONE:");
        console.error("   - Mensaje:", error.message);
        console.error("   - Código SQL:", error.code);
        console.error("   - Mensaje SQL:", error.sqlMessage);
        console.error("   - SQL:", error.sql);
        console.error("   - Stack:", error.stack);
        
        res.status(500).json({
            success: false,
            message: "Error al buscar el egresado",
            error: {
                message: error.message,
                code: error.code,
                sqlMessage: error.sqlMessage
            }
        });
    }
};

// Registrar un nuevo egresado
egresadosController.insert = async (req, res) => {
    try {
        console.log("📝 [Controller] POST /api/egresados - Registrando nuevo egresado");
        const result = await egresadosDao.insert(req.body);
        console.log(`✅ [Controller] Egresado registrado con ID: ${result.insertId}`);
        res.status(201).json({
            success: true,
            message: "Egresado registrado con éxito",
            insertId: result.insertId
        });
    } catch (error) {
        console.error("❌ [Controller] ERROR EN INSERT:");
        console.error("   - Mensaje:", error.message);
        console.error("   - Código SQL:", error.code);
        console.error("   - Mensaje SQL:", error.sqlMessage);
        console.error("   - SQL:", error.sql);
        console.error("   - Stack:", error.stack);
        
        res.status(500).json({
            success: false,
            message: "Error al registrar egresado",
            error: {
                message: error.message,
                code: error.code,
                sqlMessage: error.sqlMessage
            }
        });
    }
};

// Actualizar datos de un egresado
egresadosController.update = async (req, res) => {
    try {
        const no_control = req.params.no_control;
        console.log(`🔄 [Controller] PUT /api/egresados/${no_control} - Actualizando egresado`);
        
        const result = await egresadosDao.update(no_control, req.body);
        
        if (result.affectedRows > 0) {
            console.log(`✅ [Controller] Egresado ${no_control} actualizado`);
            res.status(200).json({
                success: true,
                message: "Datos actualizados correctamente",
                no_control: no_control
            });
        } else {
            console.log(`⚠️  [Controller] No se encontró egresado ${no_control} para actualizar`);
            res.status(404).json({
                success: false,
                message: `No se encontró el egresado '${no_control}' para actualizar`
            });
        }
    } catch (error) {
        console.error("❌ [Controller] ERROR EN UPDATE:");
        console.error("   - Mensaje:", error.message);
        console.error("   - Código SQL:", error.code);
        console.error("   - Mensaje SQL:", error.sqlMessage);
        console.error("   - SQL:", error.sql);
        console.error("   - Stack:", error.stack);
        
        res.status(500).json({
            success: false,
            message: "Error al actualizar datos",
            error: {
                message: error.message,
                code: error.code,
                sqlMessage: error.sqlMessage
            }
        });
    }
};

// Eliminar un egresado
egresadosController.delete = async (req, res) => {
    try {
        const no_control = req.params.no_control;
        console.log(`🗑️  [Controller] DELETE /api/egresados/${no_control} - Eliminando egresado`);
        
        const result = await egresadosDao.delete(no_control);
        
        if (result.affectedRows > 0) {
            console.log(`✅ [Controller] Egresado ${no_control} eliminado`);
            res.status(200).json({
                success: true,
                message: "Egresado eliminado del sistema",
                no_control: no_control
            });
        } else {
            console.log(`⚠️  [Controller] El egresado ${no_control} no existe`);
            res.status(404).json({
                success: false,
                message: `El egresado '${no_control}' no existe`
            });
        }
    } catch (error) {
        console.error("❌ [Controller] ERROR EN DELETE:");
        console.error("   - Mensaje:", error.message);
        console.error("   - Código SQL:", error.code);
        console.error("   - Mensaje SQL:", error.sqlMessage);
        console.error("   - SQL:", error.sql);
        console.error("   - Stack:", error.stack);
        
        res.status(500).json({
            success: false,
            message: "Error al eliminar registro",
            error: {
                message: error.message,
                code: error.code,
                sqlMessage: error.sqlMessage
            }
        });
    }
};

// Obtener estadísticas para el Dashboard
egresadosController.getStats = async (req, res) => {
    try {
        console.log("📊 [Controller] GET /api/egresados/analytics/dashboard - Obteniendo estadísticas");
        const stats = await egresadosDao.getDashboardStats();
        console.log("✅ [Controller] Estadísticas obtenidas exitosamente");
        res.status(200).json({
            success: true,
            data: stats
        });
    } catch (error) {
        console.error("❌ [Controller] ERROR EN GET STATS:");
        console.error("   - Mensaje:", error.message);
        console.error("   - Código SQL:", error.code);
        console.error("   - Mensaje SQL:", error.sqlMessage);
        console.error("   - SQL:", error.sql);
        console.error("   - Stack:", error.stack);
        
        res.status(500).json({
            success: false,
            message: "Error al recopilar estadísticas del Dashboard",
            error: {
                message: error.message,
                code: error.code,
                sqlMessage: error.sqlMessage
            }
        });
    }
};

export default egresadosController;