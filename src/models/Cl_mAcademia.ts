import {Cl_mInscrito} from "./Cl_mInscrito.js";

export class Cl_mAcademia {
    private cntInscritos: number = 0;
    private acmIngreso: number = 0;
    private totalPersonas: number = 0;
    private porcentajeMenores: number = 0;
    private porcentajeAdultos: number = 0;
    private porcentajeMayores: number = 0;
    // Contadores de personas inscritas por curso
    private totalIngles: number = 0;
    private totalComputacion: number = 0;
    private totalIA: number = 0;

    agregarInscrito (inscrito: Cl_mInscrito): void {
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
        } else if (curso === "computacion") {
            this.totalComputacion++;
        } else if (curso === "ia") {
            this.totalIA++;
        }
    }
    
// metodo para obtener el porcentaje de inscritos por curso
    get porcentajePorCurso(): {ingles: number, computacion: number, ia: number} {
        const ingles = this.totalPersonas > 0 ? (this.totalIngles / this.totalPersonas) * 100 : 0;
        const computacion = this.totalPersonas > 0 ? (this.totalComputacion / this.totalPersonas) * 100 : 0;
        const ia = this.totalPersonas > 0 ? (this.totalIA / this.totalPersonas) * 100 : 0;
        return {"computacion": computacion, "ingles": ingles, "ia": ia};
    }

    get totalIngresos(): number {
        return this.acmIngreso;
    }

    get totalInscritos(): number {
        return this.cntInscritos;
    }

    get porcentajeMenoresTotal(): number {
        return this.totalPersonas > 0 ? (this.porcentajeMenores / this.totalPersonas) * 100 : 0;
    }


    get porcentajeMayoresTotal(): number {
        return this.totalPersonas > 0 ? (this.porcentajeMayores / this.totalPersonas) * 100 : 0;
    }
}