import { I_vPersona } from "../interfaces/I_vPersona";

export class Cl_vInscrito implements I_vPersona {
private inNombre = document.getElementById("nombre") as HTMLInputElement;
private inApellido = document.getElementById("apellido") as HTMLInputElement;
private inCedula = document.getElementById("cedula") as HTMLInputElement;
private inSexo = document.getElementById("sexo") as HTMLInputElement;
private inFechaNac = document.getElementById("fecha") as HTMLInputElement;
private inCurso = document.getElementById("curso") as HTMLInputElement;
private btAceptar = document.getElementById("aceptar") as HTMLButtonElement;
private btCancelar = document.getElementById("aceptar") as HTMLButtonElement;
private vista: HTMLElement;


constructor(){
    this.vista = document.getElementById(
        "planilla") as HTMLElement;
    this.inNombre = document.getElementById(
        "in_nombre") as HTMLInputElement;
    this.inApellido = document.getElementById(
        "in_apellido") as HTMLInputElement;
    this.inCedula = document.getElementById(
        "in_cedula") as HTMLInputElement;
    this.inSexo = document.getElementById(
        "in_sexo") as HTMLInputElement;
    this.inFechaNac = document.getElementById(
        "in_fechaNac") as HTMLInputElement;
    this.btAceptar = document.getElementById(
        "btn_aceptar") as HTMLButtonElement;
    this.btAceptar = document.getElementById(
        "btn_aceptar") as HTMLButtonElement;
    
}
get nombre(): string {
    return this.inNombre.value;
}

get apellido(): string {
    return this.inApellido.value;
}

get cedula(): number {
    return +this.inCedula.value;
}

get sexo(): string {
    return this.inSexo.value;
}

get fechaNac(): Date {
    return new Date(this.inFechaNac.value);
}

get tipoCurso(): string {
    return this.inCurso.value;
}

onAceptar(callback: () => void): void {
    this.btAceptar.onclick = callback;
}

onCancelar(callback: () => void): void {
    this.btCancelar.onclick = callback;
}

mostrar(): void {
    this.vista.hidden = false;
    document.getElementById("planilla")!.innerText = "Procesar Planilla de Inscripcion";
}

ocultar(): void {
    this.vista.hidden = true;
}
}
