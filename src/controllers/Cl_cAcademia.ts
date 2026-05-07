import { Cl_mAcademia } from "../models/Cl_mAcademia.js";
import { I_vAcademia } from "../interfaces/I_vAcademia.js";

export class Cl_cAcademia {
    private vista: I_vAcademia;
    private modelo: Cl_mAcademia;

    constructor(vista: I_vAcademia, modelo: Cl_mAcademia) {
        this.vista = vista;
        this.modelo = modelo;
    }

    procesar(): void {
        const nuevoInscrito = this.vista.obtenerDatos();
        this.modelo.agregarInscrito(nuevoInscrito);

        this.vista.actualizarReporte({
            total: this.modelo.totalInscritos,
            pMenores: this.modelo.porcentajeMenoresTotal.toFixed(2),
            pMayores: this.modelo.porcentajeMayoresTotal.toFixed(2),
            porcentajePorCurso: this.modelo.porcentajePorCurso,
            ingresos: this.modelo.totalIngresos.toFixed(2)
        });

        this.vista.reportar(nuevoInscrito);
    }
}