export class Cl_cAcademia {
    constructor(vista, modelo) {
        this.vista = vista;
        this.modelo = modelo;
    }
    procesar() {
        const nuevoInscrito = this.vista.obtenerDatos();
        this.modelo.agregarInscrito(nuevoInscrito);
        this.vista.actualizarReporte({
            total: this.modelo.cantidadInscritos,
            pMenores: this.modelo.porcentajeMenores.toFixed(2),
            pMayores: this.modelo.porcentajeMayores.toFixed(2),
            ingresos: this.modelo.totalIngresos.toFixed(2)
        });
        this.vista.reportar(nuevoInscrito);
    }
}
