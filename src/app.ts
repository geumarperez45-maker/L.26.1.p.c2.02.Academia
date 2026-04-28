import { Cl_vAcademia } from "./views/Cl_vAcademia.js";
import { Cl_mAcademia } from "./models/Cl_mAcademia.js";
import { Cl_cAcademia } from "./controllers/Cl_cAcademia.js";

const vista = new Cl_vAcademia();
const modelo = new Cl_mAcademia();
const controlador = new Cl_cAcademia(vista, modelo);

vista.onAceptar(() => {
    controlador.procesar();
});