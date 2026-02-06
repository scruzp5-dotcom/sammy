const prompt = require("prompt-sync")();

// =====================
// EJERCICIOS CONDICIONALES
// =====================

// 1. Positivo, negativo o cero
let numero = Number(prompt("1) Ingrese un numero: "));
if (numero > 0) console.log("Es positivo");
else if (numero < 0) console.log("Es negativo");
else console.log("Es cero");

// 2. Mayor o menor de edad
let edad = Number(prompt("2) Ingrese su edad: "));
console.log(edad >= 18 ? "Mayor de edad" : "Menor de edad");

// 3. Dos numeros: mayor o iguales
let num1 = Number(prompt("3) Numero 1: "));
let num2 = Number(prompt("Numero 2: "));
if (num1 > num2) console.log("El mayor es:", num1);
else if (num2 > num1) console.log("El mayor es:", num2);
else console.log("Son iguales");

// 4. Par o impar
let n = Number(prompt("4) Ingrese un numero: "));
console.log(n % 2 === 0 ? "Es par" : "Es impar");

// 5. Aprobado o reprobado
let nota = Number(prompt("5) Ingrese calificacion (0-10): "));
console.log(nota >= 7 ? "Aprobado" : "Reprobado");

// 6. Dia de la semana
let dia = Number(prompt("6) Ingrese numero (1-7): "));
const dias = ["Lunes","Martes","Miercoles","Jueves","Viernes","Sabado","Domingo"];
console.log(dia >= 1 && dia <= 7 ? dias[dia - 1] : "Numero invalido");

// 7. Temperatura
let temp = Number(prompt("7) Ingrese temperatura: "));
if (temp < 15) console.log("Hace frio");
else if (temp <= 25) console.log("Templado");
else console.log("Hace calor");

// 8. Verificar contraseña
let claveCorrecta = "1234";
let clave = prompt("8) Ingrese contraseña: ");
console.log(clave === claveCorrecta ? "Correcta" : "Incorrecta");

// 9. Mayor de tres numeros
let a = Number(prompt("9) Numero 1: "));
let b = Number(prompt("Numero 2: "));
let c = Number(prompt("Numero 3: "));
let mayor = a;
if (b > mayor) mayor = b;
if (c > mayor) mayor = c;
console.log("El mayor es:", mayor);

// 10. Bono de salario
let salario = Number(prompt("10) Ingrese salario: "));
if (salario > 500) {
  console.log("Bono:", salario * 0.10);
} else {
  console.log("No recibe bono");
}

// =====================
// BUCLES
// =====================

// 11. Numeros del 1 al 10
console.log("11) Numeros del 1 al 10:");
for (let i = 1; i <= 10; i++) console.log(i);

// 12. Tabla de multiplicar
let tabla = Number(prompt("12) Ingrese un numero: "));
for (let i = 1; i <= 10; i++) {
  console.log(`${tabla} x ${i} = ${tabla * i}`);
}

// 13. Suma de los primeros N numeros
let N = Number(prompt("13) Ingrese N: "));
let suma = 0;
for (let i = 1; i <= N; i++) suma += i;
console.log("Suma:", suma);

// 14. Contar pares entre 1 y 50
let contadorPares = 0;
for (let i = 1; i <= 50; i++) {
  if (i % 2 === 0) contadorPares++;
}
console.log("14) Pares:", contadorPares);

// 15. Promedio hasta ingresar -1
let sumaNotas = 0, cantidad = 0;
while (true) {
  let notaIngresada = Number(prompt("15) Ingrese nota (-1 para salir): "));
  if (notaIngresada === -1) break;
  sumaNotas += notaIngresada;
  cantidad++;
}
console.log("Promedio:", cantidad > 0 ? sumaNotas / cantidad : 0);

// 16. Ingresar numeros hasta 0
let numeroIngreso;
do {
  numeroIngreso = Number(prompt("16) Ingrese numero (0 para salir): "));
} while (numeroIngreso !== 0);

// 17. Guardar 5 numeros en arreglo
let arreglo = [];
for (let i = 0; i < 5; i++) {
  arreglo.push(Number(prompt("17) Ingrese numero: ")));
}
console.log("Arreglo:", arreglo);

// 18. Mayor de un arreglo
let mayorArreglo = arreglo[0];
for (let valor of arreglo) {
  if (valor > mayorArreglo) mayorArreglo = valor;
}
console.log("18) Mayor:", mayorArreglo);

// 19. Contar positivos y negativos
let positivos = 0, negativos = 0;
for (let valor of arreglo) {
  if (valor > 0) positivos++;
  else if (valor < 0) negativos++;
}
console.log("19) Positivos:", positivos, "Negativos:", negativos);

// =====================
// MENÚ Y OTROS
// =====================

// 20. Menu simple
let opcion = Number(prompt("20) Menu (1-Sumar, 2-Restar, 3-Salir): "));
if (opcion === 1) {
  console.log("Resultado:", 5 + 3);
} else if (opcion === 2) {
  console.log("Resultado:", 5 - 3);
} else {
  console.log("Salir");
}

// 21. Factorial
let factNum = Number(prompt("21) Ingrese numero: "));
let factorial = 1;
while (factNum > 1) {
  factorial *= factNum;
  factNum--;
}
console.log("Factorial:", factorial);

// 22. Primeros N pares
let paresN = Number(prompt("22) Ingrese N: "));
for (let i = 1; i <= paresN; i++) {
  console.log(i * 2);
}

// 23. Numeros hasta repetido
let numerosIngresados = [];
let repetido = false;
while (!repetido) {
  let valor = Number(prompt("23) Ingrese numero: "));
  if (numerosIngresados.includes(valor)) {
    repetido = true;
  } else {
    numerosIngresados.push(valor);
  }
}

// 24. Nombres y edades (mayores de edad)
let personas = [
  { nombre: "Ana", edad: 20 },
  { nombre: "Luis", edad: 15 }
];
console.log("24) Mayores de edad:");
for (let persona of personas) {
  if (persona.edad >= 18) console.log(persona.nombre);
}

// 25. Promedio y mayores al promedio
let notas = [7, 8, 5, 9];
let promedio = notas.reduce((a, b) => a + b) / notas.length;
console.log("25) Sobre el promedio:");
for (let n of notas) {
  if (n > promedio) console.log(n);
}

// 26. Caja registradora
let totalVentas = 0;
totalVentas += 10;
totalVentas += 20;
console.log("26) Total ventas:", totalVentas);

// 27. Productos y precios
let productos = [
  { nombre: "Pan", precio: 1 },
  { nombre: "Leche", precio: 2 }
];
let totalCompra = 0;
for (let p of productos) totalCompra += p.precio;
console.log("27) Total compra:", totalCompra);

// 28. Contar vocales
let palabra = prompt("28) Ingrese palabra: ").toLowerCase();
let vocales = 0;
for (let letra of palabra) {
  if ("aeiou".includes(letra)) vocales++;
}
console.log("Vocales:", vocales);

// 29. Diccionario de estudiantes
let estudiantes = {
  Juan: 8,
  Maria: 6
};
console.log("29) Aprobados:");
for (let nombre in estudiantes) {
  if (estudiantes[nombre] >= 7) console.log(nombre);
}

// 30. Login con 3 intentos
let intentos = 0;
let acceso = false;
while (intentos < 3 && !acceso) {
  let pass = prompt("30) Ingrese clave: ");
  if (pass === "admin") acceso = true;
  intentos++;
}
console.log(acceso ? "Acceso concedido" : "Acceso bloqueado");
