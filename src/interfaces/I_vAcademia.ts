import { Cl_mInscrito } from "../models/Cl_mInscrito.js";

export interface I_vAcademia {
    obtenerDatos(): Cl_mInscrito;
    onAceptar(callback: () => void): void;
    reportar(estudiante: Cl_mInscrito): void;
    actualizarReporte(datos: any): void;
}