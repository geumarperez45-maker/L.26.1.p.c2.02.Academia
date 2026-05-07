export class Cl_cAcademia {
    constructor(vista, modelo) {
        this.vista = vista;
        this.modelo = modelo;
    }
    procesar() {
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
