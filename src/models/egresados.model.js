class Egresados {
    constructor(data) {
        // ────────────────────────────────────────────────────────────────
        // Tabla: egresado (datos personales y académicos básicos)
        // ────────────────────────────────────────────────────────────────
        this.id_egresado = data.id_egresado || null;
        this.no_control = data.no_control;
        this.nombre_completo = data.nombre_completo;
        this.fecha_nacimiento = data.fecha_nacimiento || null;
        this.curp = data.curp;
        this.sexo = data.sexo || null;
        this.estado_civil = data.estado_civil || null;
        this.correo_personal = data.correo_personal || null;
        this.generacion = data.generacion || null;
        this.mes_egreso = data.mes_egreso || null;
        this.anio_egreso = data.anio_egreso || null;  // ⚠️ CORREGIDO: anio_egreso (sin tilde)
        this.titulado = data.titulado || null;
        this.fecha_titulacion = data.fecha_titulacion || null;
        this.url_foto = data.url_foto || null;
        this.fecha_creacion = data.fecha_creacion || null;
        this.fecha_actualizacion = data.fecha_actualizacion || null;

        // ────────────────────────────────────────────────────────────────
        // Tabla: direccion (información de domicilio)
        // ────────────────────────────────────────────────────────────────
        this.colonia = data.colonia || null;
        this.municipio = data.municipio || null;
        this.estado = data.estado || null;
        this.ciudad = data.ciudad || null;
        this.codigo_postal = data.codigo_postal || null;

        // ────────────────────────────────────────────────────────────────
        // Tabla: telefono (teléfonos por tipo)
        // ────────────────────────────────────────────────────────────────
        this.telefono = data.telefono || null;          // Personal
        this.telefono_casa = data.telefono_casa || null;
        this.telefono_fam1 = data.telefono_fam1 || null;
        this.telefono_fam2 = data.telefono_fam2 || null;

        // ────────────────────────────────────────────────────────────────
        // Tabla: detalle_laboral (información laboral y educativa)
        // ────────────────────────────────────────────────────────────────
        this.carrera = data.carrera || null;
        this.posgrado = data.posgrado || null;
        this.actividad_actual = data.actividad_actual || null;
        this.nombre_empresa = data.nombre_empresa || null;
        this.direccion_empresa = data.direccion_empresa || null;
        this.municipio_empresa = data.municipio_empresa || null;
        this.estado_empresa = data.estado_empresa || null;
        this.cp_empresa = data.cp_empresa || null;
        this.tel_empresa = data.tel_empresa || null;
        this.correo_empresa = data.correo_empresa || null;
        this.antiguedad = data.antiguedad || null;
        this.nivel_jerarquico = data.nivel_jerarquico || null;
        this.salario = data.salario || null;
        this.condicion_trabajo = data.condicion_trabajo || null;
        this.sector = data.sector || null;
        this.institucion = data.institucion || null;
        this.perfil = data.perfil || null;
        this.medio_obtencion = data.medio_obtencion || null;
    }
}

export default Egresados;