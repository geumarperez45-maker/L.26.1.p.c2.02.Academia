import { I_vAcademia } from "../interfaces/I_vAcademia.js";
import { Cl_mInscrito } from "../models/Cl_mInscrito.js";

export class Cl_vAcademia implements I_vAcademia {
    private btAceptar: HTMLElement;

    constructor() {
        this.btAceptar = document.getElementById("aceptar")!;
    }

    obtenerDatos(): Cl_mInscrito {
        const nombre = (document.getElementById("nombre") as HTMLInputElement).value;
        const apellido = (document.getElementById("apellido") as HTMLInputElement).value;
        const cedula = Number((document.getElementById("cedula") as HTMLInputElement).value);
        const sexo = (document.getElementById("sexo") as HTMLSelectElement).value;
        const fecha = (document.getElementById("fecha") as HTMLInputElement).value;
        const curso = (document.getElementById("curso") as HTMLSelectElement).value;

        return new Cl_mInscrito(nombre, apellido, cedula, sexo, new Date(fecha), curso);
    }

    onAceptar(callback: () => void): void {
        this.btAceptar.onclick = callback;
    }

    actualizarReporte(datos: any): void {
        document.getElementById("outTotal")!.innerText = datos.total;
        document.getElementById("outMenores")!.innerText = datos.pMenores;
        document.getElementById("outMayores")!.innerText = datos.pMayores;
        document.getElementById("outPorcentajeCurso")!.innerText = JSON.stringify(datos.porcentajePorCurso);
        document.getElementById("outIngresos")!.innerText = datos.ingresos;
    }

    reportar(estudiante: Cl_mInscrito): void {
        alert(`Estudiante: ${estudiante._nombre}\nCurso: ${estudiante._tipoCurso}\nTotal a pagar: $${estudiante.total.toFixed(2)}`);
    }
}