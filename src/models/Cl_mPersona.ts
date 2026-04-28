export class Cl_mPersona {
    protected nombre: string;
    protected apellido: string;
    protected cedula: number;
    protected sexo: string;
    protected fechaNac: Date | null;

    constructor(nombre: string, apellido: string, cedula: number, sexo: string, fechaNac: Date) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.cedula = cedula;
        this.sexo = sexo;
        this.fechaNac = fechaNac;
    }

    get _nombre(): string { return this.nombre; }
    get _apellido(): string { return this.apellido; }
    get _cedula(): number { return this.cedula; }
    get _sexo(): string { return this.sexo; }
    get _fechaNac(): Date | null { return this.fechaNac; }

    calcularEdad(): number {
        if (!this.fechaNac) return 0;
        const hoy = new Date();
        const nacimiento = this.fechaNac;
        let edad = hoy.getFullYear() - nacimiento.getFullYear();
        const mes = hoy.getMonth() - nacimiento.getMonth();
        if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
            edad--;
        }
    return edad;
    }
}