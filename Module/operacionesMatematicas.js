import { DESCUENTO, IVA } from "../constantes/constantes.js";

export function calcularTotal(precio, cantidad){
    return precio * cantidad;
}

export function aplicarImpuestos(total){
    return total * (1 + IVA);
}

export function aplicarDescuento(total){
    return total * (1 - DESCUENTO);
}