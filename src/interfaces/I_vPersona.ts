export interface I_vPersona{
    get nombre(): string;
    get apellido(): string;
    get cedula(): number;
    get sexo(): string;
    get fechaNac(): Date;

    mostrar(): void;
    ocultar(): void;
    onAceptar(callback:() => void): void;
}