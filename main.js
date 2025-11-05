import { DIAS_SEMANA, IVA, PI } from "./constantes/constantes.js";
import { ROLES } from "./constantes/userConstants.js";
import { aplicarDescuentoporRol } from "./Module/desceuntoPorRol.js";
import {
  aplicarDescuento,
  aplicarImpuestos,
  calcularTotal,
} from "./Module/operacionesMatematicas.js";
import { agregarUsuario } from "./Module/usuarios.js";

//===============Archivos y constantes  ===============//
console.log("-----------Archivos y constantes----");
const area = PI * (5 * 2);
console.log(`¡Hola! Tu circulo tiene un área de: ${area}`);
const precio = 100;
const precioConIVA = precio + precio * IVA;
console.log(`El total final con iva es: $${precioConIVA}`);
console.log(`El tercer día de la semana es: ${DIAS_SEMANA[2]}`);

//==================Funciones Matematicas==================//
console.log("------------Funciones Matematicas----");
const precioProducto = 1000000;
const cantidad = 3;

let total = calcularTotal(precioProducto, cantidad);
console.log("Total sin impuestos:", total);

let totalConImpuestos = aplicarImpuestos(total);
console.log("Total con impuestos:", totalConImpuestos);

let totalFinal = aplicarDescuento(totalConImpuestos);
console.log("Total final con descuento:", totalFinal);

//========Gestion de Usuarios -========//
// Importar ROLES, Crear Usuarios y es Admin
//crear dos usuarios
console.log("----Sistema de Usuarios----");
let resp = agregarUsuario("Carlos", ROLES.CLIENTE);
console.log(resp);

resp = agregarUsuario("Pedro", ROLES.ADMIN);
console.log(resp);

//==================Sistema de descuentos por ROLES==================//

console.log("----Sistema de Descuentos por Roles----");
let total2 = calcularTotal(5300, 3);
let calculaDescuento = aplicarDescuentoporRol(total2, ROLES.ADMIN);
console.log(`El total con descuento para ADMIN es: $${calculaDescuento}`);

calculaDescuento = aplicarDescuentoporRol(total2, ROLES.CLIENTE);
console.log(`El total con descuento para CLIENTE es: $${calculaDescuento}`);

//----------Esenario 2---------------
// admin compra 4 productos a 25 cada uno


console.log("Finalmente calculando............");
total2 = calcularTotal(25, 4);
console.log("Total sin impuestos:", total2);

totalConImpuestos = aplicarImpuestos(total2);
console.log("Total con impuestos:", totalConImpuestos);

calculaDescuento = aplicarDescuentoporRol(totalConImpuestos, ROLES.ADMIN);
console.log(`El total con descuento para ADMIN es: $${calculaDescuento}`);


