import pool from '../database.js';
console.log("DAO VERSION: 3 - RAILWAY COMPATIBLE WITH DETAILED LOGGING");
const egresadosDao = {};

// ── GET ALL ─────────────────────────────────────────────────────────────────
egresadosDao.getAll = async () => {
    try {
        const query = `
            SELECT
                ANY_VALUE(e.id_egresado) AS id_egresado,
                e.no_control,
                ANY_VALUE(e.nombre_completo) AS nombre_completo,
                ANY_VALUE(e.fecha_nacimiento) AS fecha_nacimiento,
                ANY_VALUE(e.curp) AS curp,
                ANY_VALUE(e.sexo) AS sexo,
                ANY_VALUE(e.estado_civil) AS estado_civil,
                ANY_VALUE(e.correo_personal) AS correo_personal,
                ANY_VALUE(e.generacion) AS generacion,
                ANY_VALUE(e.mes_egreso) AS mes_egreso,
                ANY_VALUE(e.anio_egreso) AS anio_egreso,
                ANY_VALUE(e.titulado) AS titulado,
                ANY_VALUE(e.fecha_titulacion) AS fecha_titulacion,
                ANY_VALUE(e.url_foto) AS url_foto,
                ANY_VALUE(e.fecha_creacion) AS fecha_creacion,
                ANY_VALUE(d.colonia) AS colonia,
                ANY_VALUE(d.municipio) AS municipio,
                ANY_VALUE(d.estado) AS estado,
                ANY_VALUE(d.ciudad) AS ciudad,
                ANY_VALUE(d.codigo_postal) AS codigo_postal,
                ANY_VALUE(dl.carrera) AS carrera,
                ANY_VALUE(dl.posgrado) AS posgrado,
                ANY_VALUE(dl.actividad_actual) AS actividad_actual,
                ANY_VALUE(dl.nombre_empresa) AS nombre_empresa,
                ANY_VALUE(dl.direccion_empresa) AS direccion_empresa,
                ANY_VALUE(dl.municipio_empresa) AS municipio_empresa,
                ANY_VALUE(dl.estado_empresa) AS estado_empresa,
                ANY_VALUE(dl.cp_empresa) AS cp_empresa,
                ANY_VALUE(dl.tel_empresa) AS tel_empresa,
                ANY_VALUE(dl.correo_empresa) AS correo_empresa,
                ANY_VALUE(dl.antiguedad) AS antiguedad,
                ANY_VALUE(dl.nivel_jerarquico) AS nivel_jerarquico,
                ANY_VALUE(dl.salario) AS salario,
                ANY_VALUE(dl.condicion_trabajo) AS condicion_trabajo,
                ANY_VALUE(dl.sector) AS sector,
                ANY_VALUE(dl.institucion) AS institucion,
                ANY_VALUE(dl.perfil) AS perfil,
                ANY_VALUE(dl.medio_obtencion) AS medio_obtencion,
                GROUP_CONCAT(CASE WHEN t.tipo = 'Personal' THEN t.numero END) AS telefono,
                GROUP_CONCAT(CASE WHEN t.tipo = 'Casa' THEN t.numero END) AS telefono_casa,
                GROUP_CONCAT(CASE WHEN t.tipo = 'Familiar 1' THEN t.numero END) AS telefono_fam1,
                GROUP_CONCAT(CASE WHEN t.tipo = 'Familiar 2' THEN t.numero END) AS telefono_fam2
            FROM egresado e
            LEFT JOIN direccion d ON e.no_control = d.no_control
            LEFT JOIN detalle_laboral dl ON e.no_control = dl.no_control
            LEFT JOIN telefono t ON e.no_control = t.no_control
            GROUP BY e.no_control
        `;
        
        console.log("📋 [getAll] Ejecutando query...");
        const [rows] = await pool.query(query);
        console.log(`✅ [getAll] Se obtuvieron ${rows.length} egresados`);
        return rows;
    } catch (error) {
        console.error("❌ [getAll] ERROR SQL CRÍTICO:");
        console.error("   - error.code:", error.code);
        console.error("   - error.errno:", error.errno);
        console.error("   - error.sqlMessage:", error.sqlMessage);
        console.error("   - error.sql:", error.sql);
        console.error("   - error.stack:", error.stack);
        throw error;
    }
};

// ── GET ONE ─────────────────────────────────────────────────────────────────
egresadosDao.getOne = async (no_control) => {
    try {
        const query = `
            SELECT
                ANY_VALUE(e.id_egresado) AS id_egresado,
                e.no_control,
                ANY_VALUE(e.nombre_completo) AS nombre_completo,
                ANY_VALUE(e.fecha_nacimiento) AS fecha_nacimiento,
                ANY_VALUE(e.curp) AS curp,
                ANY_VALUE(e.sexo) AS sexo,
                ANY_VALUE(e.estado_civil) AS estado_civil,
                ANY_VALUE(e.correo_personal) AS correo_personal,
                ANY_VALUE(e.generacion) AS generacion,
                ANY_VALUE(e.mes_egreso) AS mes_egreso,
                ANY_VALUE(e.anio_egreso) AS anio_egreso,
                ANY_VALUE(e.titulado) AS titulado,
                ANY_VALUE(e.fecha_titulacion) AS fecha_titulacion,
                ANY_VALUE(e.url_foto) AS url_foto,
                ANY_VALUE(d.colonia) AS colonia,
                ANY_VALUE(d.municipio) AS municipio,
                ANY_VALUE(d.estado) AS estado,
                ANY_VALUE(d.ciudad) AS ciudad,
                ANY_VALUE(d.codigo_postal) AS codigo_postal,
                ANY_VALUE(dl.carrera) AS carrera,
                ANY_VALUE(dl.posgrado) AS posgrado,
                ANY_VALUE(dl.actividad_actual) AS actividad_actual,
                ANY_VALUE(dl.nombre_empresa) AS nombre_empresa,
                ANY_VALUE(dl.direccion_empresa) AS direccion_empresa,
                ANY_VALUE(dl.municipio_empresa) AS municipio_empresa,
                ANY_VALUE(dl.estado_empresa) AS estado_empresa,
                ANY_VALUE(dl.cp_empresa) AS cp_empresa,
                ANY_VALUE(dl.tel_empresa) AS tel_empresa,
                ANY_VALUE(dl.correo_empresa) AS correo_empresa,
                ANY_VALUE(dl.antiguedad) AS antiguedad,
                ANY_VALUE(dl.nivel_jerarquico) AS nivel_jerarquico,
                ANY_VALUE(dl.salario) AS salario,
                ANY_VALUE(dl.condicion_trabajo) AS condicion_trabajo,
                ANY_VALUE(dl.sector) AS sector,
                ANY_VALUE(dl.institucion) AS institucion,
                ANY_VALUE(dl.perfil) AS perfil,
                ANY_VALUE(dl.medio_obtencion) AS medio_obtencion,
                GROUP_CONCAT(CASE WHEN t.tipo = 'Personal' THEN t.numero END) AS telefono,
                GROUP_CONCAT(CASE WHEN t.tipo = 'Casa' THEN t.numero END) AS telefono_casa,
                GROUP_CONCAT(CASE WHEN t.tipo = 'Familiar 1' THEN t.numero END) AS telefono_fam1,
                GROUP_CONCAT(CASE WHEN t.tipo = 'Familiar 2' THEN t.numero END) AS telefono_fam2
            FROM egresado e
            LEFT JOIN direccion d ON e.no_control = d.no_control
            LEFT JOIN detalle_laboral dl ON e.no_control = dl.no_control
            LEFT JOIN telefono t ON e.no_control = t.no_control
            WHERE e.no_control = ?
            GROUP BY e.no_control
        `;

        console.log("📋 [getOne] Ejecutando query para no_control:", no_control);
        const [rows] = await pool.query(query, [no_control]);
        
        if (rows.length === 0) {
            console.log(`⚠️  [getOne] No se encontró egresado con no_control: ${no_control}`);
            return null;
        }
        
        console.log(`✅ [getOne] Egresado encontrado: ${no_control}`);
        return rows[0];
    } catch (error) {
        console.error("❌ [getOne] ERROR SQL CRÍTICO:");
        console.error("   - error.code:", error.code);
        console.error("   - error.errno:", error.errno);
        console.error("   - error.sqlMessage:", error.sqlMessage);
        console.error("   - error.sql:", error.sql);
        console.error("   - error.stack:", error.stack);
        throw error;
    }
};

// ── INSERT ───────────────────────────────────────────────────────────────────
egresadosDao.insert = async (data) => {
    const connection = await pool.getConnection();
    try {
        await connection.beginTransaction();
        
        console.log("📝 [insert] Iniciando inserción para no_control:", data.no_control);

        // 1. EGRESADO (datos personales y académicos básicos)
        try {
            const egresadoQuery = `
                INSERT INTO egresado
                    (no_control, nombre_completo, fecha_nacimiento, curp, sexo,
                     estado_civil, correo_personal, generacion, mes_egreso,
                     anio_egreso, titulado, fecha_titulacion)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            `;
            console.log("   - Insertando en tabla 'egresado'...");
            await connection.query(egresadoQuery, [
                data.no_control,
                data.nombre_completo,
                (data.fecha_nacimiento && data.fecha_nacimiento !== "") ? data.fecha_nacimiento : null,
                data.curp,
                data.sexo || null,
                data.estado_civil || null,
                data.correo_personal || null,
                data.generacion || null,
                data.mes_egreso || null,
                data.anio_egreso || null,
                data.titulado || null,
                (data.fecha_titulacion && data.fecha_titulacion !== "") ? data.fecha_titulacion : null,
            ]);
            console.log("   ✅ Registro de egresado insertado correctamente");
        } catch (err) {
            console.error("   ❌ Error insertando en 'egresado':", err.sqlMessage || err.message);
            throw err;
        }

        // 2. DIRECCION
        try {
            const direccionQuery = `
                INSERT INTO direccion (no_control, colonia, municipio, estado, ciudad, codigo_postal)
                VALUES (?, ?, ?, ?, ?, ?)
            `;
            console.log("   - Insertando en tabla 'direccion'...");
            await connection.query(direccionQuery, [
                data.no_control,
                data.colonia || null,
                data.municipio || null,
                data.estado || null,
                data.ciudad || null,
                data.codigo_postal || null
            ]);
            console.log("   ✅ Registro de dirección insertado correctamente");
        } catch (err) {
            console.error("   ❌ Error insertando en 'direccion':", err.sqlMessage || err.message);
            throw err;
        }

        // 3. TELEFONO (4 filas, una por tipo)
        try {
            const telefonoQuery = `
                INSERT INTO telefono (no_control, numero, tipo) VALUES
                (?, ?, 'Personal'),
                (?, ?, 'Casa'),
                (?, ?, 'Familiar 1'),
                (?, ?, 'Familiar 2')
            `;
            console.log("   - Insertando teléfonos en tabla 'telefono'...");
            await connection.query(telefonoQuery, [
                data.no_control, data.telefono || null,
                data.no_control, data.telefono_casa || null,
                data.no_control, data.telefono_fam1 || null,
                data.no_control, data.telefono_fam2 || null
            ]);
            console.log("   ✅ Teléfonos insertados correctamente");
        } catch (err) {
            console.error("   ❌ Error insertando en 'telefono':", err.sqlMessage || err.message);
            throw err;
        }

        // 4. DETALLE_LABORAL
        try {
            const trabajaActualmente =
                data.actividad_actual === "Trabaja" ||
                data.actividad_actual === "Estudia y trabaja";

            const detalleQuery = `
                INSERT INTO detalle_laboral
                    (no_control, carrera, posgrado, actividad_actual,
                     nombre_empresa, direccion_empresa, municipio_empresa, estado_empresa,
                     cp_empresa, tel_empresa, correo_empresa,
                     antiguedad, nivel_jerarquico, salario, condicion_trabajo,
                     sector, institucion, perfil, medio_obtencion)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            `;
            console.log("   - Insertando en tabla 'detalle_laboral'...");
            await connection.query(detalleQuery, [
                data.no_control,
                data.carrera || null,
                data.posgrado || null,
                data.actividad_actual || null,
                trabajaActualmente ? (data.nombre_empresa || null) : null,
                trabajaActualmente ? (data.direccion_empresa || null) : null,
                trabajaActualmente ? (data.municipio_empresa || null) : null,
                trabajaActualmente ? (data.estado_empresa || null) : null,
                trabajaActualmente ? (data.cp_empresa || null) : null,
                trabajaActualmente ? (data.tel_empresa || null) : null,
                trabajaActualmente ? (data.correo_empresa || null) : null,
                trabajaActualmente ? (data.antiguedad || null) : null,
                trabajaActualmente ? (data.nivel_jerarquico || null) : null,
                trabajaActualmente ? (data.salario || null) : null,
                trabajaActualmente ? (data.condicion_trabajo || null) : null,
                trabajaActualmente ? (data.sector || null) : null,
                trabajaActualmente ? (data.institucion || null) : null,
                trabajaActualmente ? (data.perfil || null) : null,
                trabajaActualmente ? (data.medio_obtencion || null) : null
            ]);
            console.log("   ✅ Detalles laborales insertados correctamente");
        } catch (err) {
            console.error("   ❌ Error insertando en 'detalle_laboral':", err.sqlMessage || err.message);
            throw err;
        }

        await connection.commit();
        console.log("✅ [insert] Transacción completada exitosamente para:", data.no_control);
        return { insertId: data.no_control };

    } catch (error) {
        await connection.rollback();
        console.error("❌ [insert] ERROR EN TRANSACCIÓN:");
        console.error("   - error.code:", error.code);
        console.error("   - error.errno:", error.errno);
        console.error("   - error.sqlMessage:", error.sqlMessage);
        console.error("   - error.sql:", error.sql);
        console.error("   - error.stack:", error.stack);
        throw error;
    } finally {
        connection.release();
    }
};

// ── UPDATE ───────────────────────────────────────────────────────────────────
egresadosDao.update = async (no_control, data) => {
    const connection = await pool.getConnection();
    try {
        await connection.beginTransaction();
        
        console.log("🔄 [update] Iniciando actualización para no_control:", no_control);

        try {
            const egresadoQuery = `
                UPDATE egresado SET
                    nombre_completo=?, fecha_nacimiento=?, curp=?, sexo=?,
                    estado_civil=?, correo_personal=?, generacion=?,
                    mes_egreso=?, anio_egreso=?, titulado=?, fecha_titulacion=?
                WHERE no_control=?
            `;
            console.log("   - Actualizando tabla 'egresado'...");
            await connection.query(egresadoQuery, [
                data.nombre_completo, data.fecha_nacimiento || null,
                data.curp, data.sexo || null, data.estado_civil || null,
                data.correo_personal || null, data.generacion || null,
                data.mes_egreso || null, data.anio_egreso || null,
                data.titulado || null, data.fecha_titulacion || null,
                no_control
            ]);
            console.log("   ✅ Tabla 'egresado' actualizada");
        } catch (err) {
            console.error("   ❌ Error actualizando 'egresado':", err.sqlMessage || err.message);
            throw err;
        }

        try {
            const direccionQuery = `
                UPDATE direccion SET colonia=?, municipio=?, estado=?, ciudad=?, codigo_postal=?
                WHERE no_control=?
            `;
            console.log("   - Actualizando tabla 'direccion'...");
            await connection.query(direccionQuery, [
                data.colonia || null, data.municipio || null,
                data.estado || null, data.ciudad || null,
                data.codigo_postal || null, no_control
            ]);
            console.log("   ✅ Tabla 'direccion' actualizada");
        } catch (err) {
            console.error("   ❌ Error actualizando 'direccion':", err.sqlMessage || err.message);
            throw err;
        }

        try {
            console.log("   - Actualizando teléfonos en tabla 'telefono'...");
            const telefonos = [
                { tipo: 'Personal', numero: data.telefono || null },
                { tipo: 'Casa', numero: data.telefono_casa || null },
                { tipo: 'Familiar 1', numero: data.telefono_fam1 || null },
                { tipo: 'Familiar 2', numero: data.telefono_fam2 || null },
            ];
            for (const t of telefonos) {
                const telefonoQuery = 'UPDATE telefono SET numero=? WHERE no_control=? AND tipo=?';
                await connection.query(telefonoQuery, [t.numero, no_control, t.tipo]);
            }
            console.log("   ✅ Teléfonos actualizados");
        } catch (err) {
            console.error("   ❌ Error actualizando 'telefono':", err.sqlMessage || err.message);
            throw err;
        }

        try {
            const detalleQuery = `
                UPDATE detalle_laboral SET
                    carrera=?, posgrado=?, actividad_actual=?,
                    nombre_empresa=?, direccion_empresa=?, municipio_empresa=?,
                    estado_empresa=?, cp_empresa=?, tel_empresa=?, correo_empresa=?,
                    antiguedad=?, nivel_jerarquico=?, salario=?, condicion_trabajo=?,
                    sector=?, institucion=?, perfil=?, medio_obtencion=?
                WHERE no_control=?
            `;
            console.log("   - Actualizando tabla 'detalle_laboral'...");
            await connection.query(detalleQuery, [
                data.carrera || null, data.posgrado || null, data.actividad_actual || null,
                data.nombre_empresa || null, data.direccion_empresa || null,
                data.municipio_empresa || null, data.estado_empresa || null,
                data.cp_empresa || null, data.tel_empresa || null, data.correo_empresa || null,
                data.antiguedad || null, data.nivel_jerarquico || null,
                data.salario || null, data.condicion_trabajo || null,
                data.sector || null, data.institucion || null,
                data.perfil || null, data.medio_obtencion || null,
                no_control
            ]);
            console.log("   ✅ Tabla 'detalle_laboral' actualizada");
        } catch (err) {
            console.error("   ❌ Error actualizando 'detalle_laboral':", err.sqlMessage || err.message);
            throw err;
        }

        await connection.commit();
        console.log("✅ [update] Transacción completada exitosamente para:", no_control);
        return { affectedRows: 1 };

    } catch (error) {
        await connection.rollback();
        console.error("❌ [update] ERROR EN TRANSACCIÓN:");
        console.error("   - error.code:", error.code);
        console.error("   - error.errno:", error.errno);
        console.error("   - error.sqlMessage:", error.sqlMessage);
        console.error("   - error.sql:", error.sql);
        console.error("   - error.stack:", error.stack);
        throw error;
    } finally {
        connection.release();
    }
};

//DELETE 
egresadosDao.delete = async (no_control) => {
    const connection = await pool.getConnection();
    try {
        await connection.beginTransaction();
        
        console.log("🗑️  [delete] Iniciando eliminación para no_control:", no_control);

        try {
            const deleteEgresadoQuery = 'DELETE FROM egresado WHERE no_control = ?';
            console.log("   - Eliminando de tabla 'egresado'...");
            const [result] = await connection.query(deleteEgresadoQuery, [no_control]);
            console.log("   ✅ Registro eliminado de 'egresado'");
            return result;
        } catch (err) {
            console.error("   ❌ Error eliminando de 'egresado':", err.sqlMessage || err.message);
            throw err;
        }
    } catch (error) {
        await connection.rollback();
        console.error("❌ [delete] ERROR:");
        console.error("   - error.code:", error.code);
        console.error("   - error.errno:", error.errno);
        console.error("   - error.sqlMessage:", error.sqlMessage);
        console.error("   - error.sql:", error.sql);
        console.error("   - error.stack:", error.stack);
        throw error;
    } finally {
        connection.release();
    }
};

// ── GET DASHBOARD STATS ──────────────────────────────────────────────────────
egresadosDao.getDashboardStats = async () => {
    try {
        console.log("📊 [getDashboardStats] Obteniendo estadísticas...");
        
        const [stats] = await pool.query(`
            SELECT
                (SELECT COUNT(*) FROM egresado) AS total_egresados,
                (SELECT COUNT(*) FROM egresado WHERE titulado = 1) AS egresados_titulados,
                (SELECT COUNT(*) FROM detalle_laboral WHERE actividad_actual = 'Trabaja' OR actividad_actual = 'Estudia y trabaja') AS egresados_trabajando,
                (SELECT COUNT(*) FROM detalle_laboral WHERE actividad_actual = 'Desempleado') AS egresados_desempleados,
                (SELECT COUNT(*) FROM detalle_laboral WHERE actividad_actual = 'Estudia') AS egresados_estudiando,
                (SELECT AVG(salario) FROM detalle_laboral WHERE salario > 0) AS salario_promedio
        `);
        
        console.log("✅ [getDashboardStats] Estadísticas obtenidas correctamente");
        return stats[0] || {
            total_egresados: 0,
            egresados_titulados: 0,
            egresados_trabajando: 0,
            egresados_desempleados: 0,
            egresados_estudiando: 0,
            salario_promedio: 0
        };
    } catch (error) {
        console.error("❌ [getDashboardStats] ERROR SQL CRÍTICO:");
        console.error("   - error.code:", error.code);
        console.error("   - error.errno:", error.errno);
        console.error("   - error.sqlMessage:", error.sqlMessage);
        console.error("   - error.sql:", error.sql);
        console.error("   - error.stack:", error.stack);
        throw error;
    }
};

export default egresadosDao;