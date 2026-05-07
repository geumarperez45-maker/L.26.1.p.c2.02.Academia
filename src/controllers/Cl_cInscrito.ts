import { Cl_mInscrito } from "../models/Cl_mInscrito";
import { I_vPersona } from "../interfaces/I_vPersona";

export class Cl_cInscrito {
  private vista: I_vPersona;
  private inscritos: Cl_mInscrito[] = [];

  constructor(vista: I_vPersona) {
    this.vista = vista;
    this.vista.onAceptar(() => this.procesar());
  }

  private procesar(): void {
    let menores = 0;
    let adultos = 0;
    let tercera = 0;
    let ingles = 0;
    let comp = 0;
    let ia = 0;

    this.inscritos.forEach((i) => {
      const edad = i.calcularEdad();

      if (edad < 18) menores++;
      else if ((i.sexo === "F" && edad > 50) || (i.sexo === "M" && edad > 60))
        tercera++;
      else adultos++;

      if (i.tipoCurso === "ingles") ingles++;
      if (i.tipoCurso === "computacion") comp++;
      if (i.tipoCurso === "ia") ia++;
    });

    const total = this.inscritos.length;

    console.log("TOTAL GENERAL:", total);

    if (total === 0) return;

    console.log("% menores:", (menores / total) * 100);
    console.log("% adultos:", (adultos / total) * 100);
    console.log("% tercera edad:", (tercera / total) * 100);

    console.log("% ingles:", (ingles / total) * 100);
    console.log("% computacion:", (comp / total) * 100);
    console.log("% IA:", (ia / total) * 100);
  }
}