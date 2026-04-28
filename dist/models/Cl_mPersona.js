export class Cl_mPersona {
    constructor(nombre, apellido, cedula, sexo, fechaNac) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.cedula = cedula;
        this.sexo = sexo;
        this.fechaNac = fechaNac;
    }
    get _nombre() { return this.nombre; }
    get _apellido() { return this.apellido; }
    get _cedula() { return this.cedula; }
    get _sexo() { return this.sexo; }
    get _fechaNac() { return this.fechaNac; }
    calcularEdad() {
        if (!this.fechaNac)
            return 0;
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
