import { Cl_mAcademia } from "./src/models/Cl_mAcademia.js";
import { Cl_vAcademia } from "./src/views/Cl_vAcademia.js";
import { Cl_cAcademia } from "./src/controllers/Cl_cAcademia.js";
import { Cl_mInscrito } from "./src/models/Cl_mInscrito.js";

const modelo = new Cl_mAcademia();
const vista = new Cl_vAcademia();
const controlador = new Cl_cAcademia(vista, modelo);

// ===============================
// 12 REGISTROS DE PRUEBA
// ===============================

const datos = [
  { nombre: "Ana", apellido: "Lopez", cedula: 1111, sexo: "F", fechaNac: "2010-05-10", tipoCurso: "ingles", inversion: 20, descuento: 4, total: 16 }, // menor
  { nombre: "Luis", apellido: "Perez", cedula: 2222, sexo: "M", fechaNac: "2008-03-15", tipoCurso: "computacion", inversion: 25, descuento: 0, total: 25 }, // menor
  { nombre: "Carlos", apellido: "Gomez", cedula: 3333, sexo: "M", fechaNac: "1995-07-20", tipoCurso: "ia", inversion: 30, descuento: 0, total: 30 },
  { nombre: "Maria", apellido: "Diaz", cedula: 4444, sexo: "F", fechaNac: "1970-02-10", tipoCurso: "ingles", inversion: 20, descuento: 8, total: 12 }, // 3ra edad mujer
  { nombre: "Jose", apellido: "Martinez", cedula: 5555, sexo: "M", fechaNac: "1955-09-25", tipoCurso: "computacion", inversion: 25, descuento: 10, total: 15 }, // 3ra edad hombre
  { nombre: "Elena", apellido: "Ruiz", cedula: 6666, sexo: "F", fechaNac: "1988-11-30", tipoCurso: "ia", inversion: 30, descuento: 0, total: 30 },
  { nombre: "Pedro", apellido: "Santos", cedula: 7777, sexo: "M", fechaNac: "2003-01-05", tipoCurso: "ingles", inversion: 20, descuento: 0, total: 20 },
  { nombre: "Lucia", apellido: "Torres", cedula: 8888, sexo: "F", fechaNac: "2012-06-18", tipoCurso: "computacion", inversion: 25, descuento: 5, total: 20 }, // menor
  { nombre: "Miguel", apellido: "Vargas", cedula: 9999, sexo: "M", fechaNac: "1962-04-12", tipoCurso: "ia", inversion: 30, descuento: 12, total: 18 }, // 3ra edad hombre
  { nombre: "Sofia", apellido: "Castro", cedula: 1010, sexo: "F", fechaNac: "1999-08-08", tipoCurso: "ingles", inversion: 20, descuento: 0, total: 20 },
  { nombre: "Raul", apellido: "Ortega", cedula: 1212, sexo: "M", fechaNac: "2006-12-01", tipoCurso: "computacion", inversion: 25, descuento: 0, total: 25 },
  { nombre: "Carmen", apellido: "Mendoza", cedula: 1313, sexo: "F", fechaNac: "1965-03-22", tipoCurso: "ia", inversion: 30, descuento: 12, total: 18 }, // 3ra edad mujer
];

// Registrar todos
datos.forEach(d => {
    const inscrito = new Cl_mInscrito(d.nombre, d.apellido, d.cedula, d.sexo, new Date(d.fechaNac), d.tipoCurso);
    modelo.agregarInscrito(inscrito);
});

// Actualizar la pantalla con los datos iniciales
controlador.procesar();

// Configurar el evento del botón para nuevos registros
vista.onAceptar(() => {
    controlador.procesar();
});