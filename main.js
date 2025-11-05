import { DIAS_SEMANA, IVA, PI, ROLES } from "./constantes/constantes.js";
import { aplicarDescuentoporRol } from "./Module/desceuntoPorRol.js";
import {
  aplicarDescuento,
  aplicarImpuestos,
  areaCirculo,
  calcularTotal,
  multiplicar,
  restar,
  sumar,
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

console.log("Suma:", sumar(10, 5));
console.log("Resta:", restar(10, 5));
console.log("Multiplicación:", multiplicar(10, 5));
console.log("Área del círculo usando función:", areaCirculo(5));
const precioProducto = 1000000;
const cantidad = 3;


//==========Calculadora e Impuesto=================================//
console.log("--------Calculadora e Impuestos----");

let total = calcularTotal(precioProducto, cantidad);
console.log("Total sin impuestos:", total);

let totalConImpuestos = aplicarImpuestos(total);
console.log("Total con impuestos:", totalConImpuestos);

let totalFinal = aplicarDescuento(totalConImpuestos);
console.log("Total final con descuento:", totalFinal);

//========Gestion de Usuarios -==================//
//crear dos usuarios
console.log("----------Sistema de Usuarios----");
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

console.log("Finalmente calculando caso 1 Rol Admin............");
total2 = calcularTotal(25, 4);
console.log("Total sin impuestos:", total2);

totalConImpuestos = aplicarImpuestos(total2);
console.log("Total con impuestos:", totalConImpuestos);

calculaDescuento = aplicarDescuentoporRol(totalConImpuestos, ROLES.ADMIN);
console.log(`El total con descuento para ADMIN es: $${calculaDescuento}`);


console.log("Finalmente calculando caso 2 rol Cliente............");
total2 = calcularTotal(50, 3);
console.log("Total sin impuestos:", total2);

totalConImpuestos = aplicarImpuestos(total2);
console.log("Total con impuestos:", totalConImpuestos);

calculaDescuento = aplicarDescuentoporRol(totalConImpuestos, ROLES.CLIENTE);
console.log(`El total con descuento para CLIENTE es: $${calculaDescuento}`);