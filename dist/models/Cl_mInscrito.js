import { Cl_mPersona } from "./Cl_mPersona.js";
export class Cl_mInscrito extends Cl_mPersona {
    constructor(nombre, apellido, cedula, sexo, fechaNac, tipoCurso) {
        super(nombre, apellido, cedula, sexo, fechaNac);
        this.tipoCurso = tipoCurso;
    }
    get _tipoCurso() { return this.tipoCurso; }
    get curso() {
        const costoCurso = this.tipoCurso.toLowerCase();
        if (costoCurso === "ingles")
            return 20;
        if (costoCurso === "computacion")
            return 25;
        if (costoCurso === "ia")
            return 30;
        return 0;
    }
    get inversion() {
        const edad = this.calcularEdad();
        const sexo = this.sexo.toLowerCase();
        if (edad < 18)
            return 0.20;
        if ((sexo === "f" || sexo === "femenino") && edad >= 50)
            return 0.40;
        if ((sexo === "m" || sexo === "masculino") && edad >= 60)
            return 0.40;
        return 0;
    }
    get total() {
        return this.curso * (1 - this.inversion);
    }
}
