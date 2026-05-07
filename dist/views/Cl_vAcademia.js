import { Cl_mInscrito } from "../models/Cl_mInscrito.js";
export class Cl_vAcademia {
    constructor() {
        this.btAceptar = document.getElementById("aceptar");
    }
    obtenerDatos() {
        const nombre = document.getElementById("nombre").value;
        const apellido = document.getElementById("apellido").value;
        const cedula = Number(document.getElementById("cedula").value);
        const sexo = document.getElementById("sexo").value;
        const fecha = document.getElementById("fecha").value;
        const curso = document.getElementById("curso").value;
        return new Cl_mInscrito(nombre, apellido, cedula, sexo, new Date(fecha), curso);
    }
    onAceptar(callback) {
        this.btAceptar.onclick = callback;
    }
    actualizarReporte(datos) {
        document.getElementById("outTotal").innerText = datos.total;
        document.getElementById("outMenores").innerText = datos.pMenores;
        document.getElementById("outMayores").innerText = datos.pMayores;
        document.getElementById("outPorcentajeCurso").innerText = JSON.stringify(datos.porcentajePorCurso);
        document.getElementById("outIngresos").innerText = datos.ingresos;
    }
    reportar(estudiante) {
        alert(`Estudiante: ${estudiante._nombre}\nCurso: ${estudiante._tipoCurso}\nTotal a pagar: $${estudiante.total.toFixed(2)}`);
    }
}
