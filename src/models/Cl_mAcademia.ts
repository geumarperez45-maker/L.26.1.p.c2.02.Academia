import { Cl_mInscrito } from "./Cl_mInscrito.js";
import { Cl_mPersona } from "./Cl_mPersona.js";
export class Cl_mAcademia {
    private inscritos: Cl_mInscrito[];
    constructor (inscritos: Cl_mInscrito[] = []){
        this.inscritos = inscritos;
   
    }

    agregarInscrito (inscrito: Cl_mInscrito): void {
        this.inscritos.push(inscrito);
    }

    get cantidadInscritos(): number {
        return this.inscritos.length;
    }

    get totalIngresos():number {
        return this.inscritos.reduce((acc, i) => acc + i.total, 0);
    }

    get porcentajeMenores(): number {
        const total = this.inscritos.length;
        if (total === 0 ) return 0;
        const menores = this.inscritos.filter(i => i.calcularEdad() <= 18).length;
        return (menores / this.inscritos.length) * 100;
    }

    get porcentajeAdultos(): number {
        const total = this.inscritos.length;
        if (total === 0) return 0;

        const adultos = this.inscritos.filter(i => {
            const edad = i.calcularEdad();
            const tipoSexo = i._sexo.toLowerCase();

            if ((tipoSexo === "f" || tipoSexo === "femenino") && edad > 18 && edad < 50) return true;
            if ((tipoSexo === "m" || tipoSexo === "masculino") && edad > 18 && edad < 60) return true;

        return false;
        }).length;
    return (adultos / total) * 100;
    }


    get porcentajeMayores(): number {
        const total = this.inscritos.length;
        if (total === 0) return 0;

        const mayores = this.inscritos.filter(i => {
            const edad = i.calcularEdad();
            const sexo = i._sexo.toLowerCase();

            if ((sexo === "f" || sexo === "femenino") && edad >= 50) return true;
            if ((sexo === "m" || sexo === "masculino") && edad >= 60) return true;

            return false;
        }).length;

        return (mayores / total) * 100;
    }
    
    porcentajePorCurso(tipo: string): number {
        const total = this.inscritos.length;
        if (total === 0) return 0;

        const cantidad = this.inscritos.filter(i =>
            i._tipoCurso.toLowerCase() === tipo.toLowerCase()
        ).length;

        return (cantidad / total) * 100;
    }

    obtenerConteoEdades() {
        let menores = 0, adultos = 0, tercera = 0;
        this.inscritos.forEach(i => {
            const edad = i.calcularEdad();
            const sexo = i._sexo.toLowerCase();
            if (edad < 18) menores++;
            else if ((sexo === "f" && edad >= 50) || (sexo === "m" && edad >= 60)) tercera++;
            else adultos++;
        });
        return { menores, adultos, tercera };
    }

    obtenerConteoCursos() {
        let ingles = 0, comp = 0, ia = 0;
        this.inscritos.forEach(i => {
            if (i._tipoCurso === "ingles") ingles++;
            else if (i._tipoCurso === "computacion") comp++;
            else if (i._tipoCurso === "ia") ia++;
        });
        return { ingles, comp, ia };
    }

}