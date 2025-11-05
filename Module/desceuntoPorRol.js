import { DESCUENTO } from "../constantes/constantes.js";

//Aplicar desceunto por rol
export function aplicarDescuentoporRol(total, rol) {
    let resultado=0
    if (rol === 'admin') {
        resultado= total*0.2

    }   else{
        if (rol === 'cliente') {
           resultado = total*DESCUENTO           
        }

    }
    return total-resultado;
}