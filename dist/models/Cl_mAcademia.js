export class Cl_mAcademia {
    constructor() {
        this.cntInscritos = 0;
        this.acmIngreso = 0;
        this.totalPersonas = 0;
        this.porcentajeMenores = 0;
        this.porcentajeMayores = 0;
        // Contadores de personas inscritas por curso
        this.totalIngles = 0;
        this.totalComputacion = 0;
        this.totalIA = 0;
    }
    agregarInscrito(inscrito) {
        this.cntInscritos++;
        this.acmIngreso += inscrito.total;
        this.totalPersonas++;
        const edad = inscrito.calcularEdad();
        if (edad < 18)
            this.porcentajeMenores++;
        else if (edad >= 18 && edad < 60)
            this.porcentajeAdultos++;
        else
            this.porcentajeMayores++;
        // Contar personas inscritas por curso
        const curso = inscrito._tipoCurso.toLowerCase();
        if (curso === "ingles") {
            this.totalIngles++;
        }
        else if (curso === "computacion") {
            this.totalComputacion++;
        }
        else if (curso === "ia") {
            this.totalIA++;
        }
    }
    // metodo para obtener el porcentaje de inscritos por curso
    get porcentajePorCurso() {
        const ingles = this.totalPersonas > 0 ? (this.totalIngles / this.totalPersonas) * 100 : 0;
        const computacion = this.totalPersonas > 0 ? (this.totalComputacion / this.totalPersonas) * 100 : 0;
        const ia = this.totalPersonas > 0 ? (this.totalIA / this.totalPersonas) * 100 : 0;
        return { "computacion": computacion, "ingles": ingles, "ia": ia };
    }
    get totalIngresos() {
        return this.acmIngreso;
    }
    get totalInscritos() {
        return this.cntInscritos;
    }
    get porcentajeMenoresTotal() {
        return this.totalPersonas > 0 ? (this.porcentajeMenores / this.totalPersonas) * 100 : 0;
    }
    get porcentajeMayoresTotal() {
        return this.totalPersonas > 0 ? (this.porcentajeMayores / this.totalPersonas) * 100 : 0;
    }
}
