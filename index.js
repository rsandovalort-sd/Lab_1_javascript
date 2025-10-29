const prompt = require("prompt-sync")();

//1. VARIABLES Y TIPOS DE DATOS
//Ejercicios 1 y 2::
let numero = 30;
let saludo = "Hola";
let estudiante = true;
let valor = null;
let sindefinir;

console.log(typeof numero);
console.log(typeof saludo);
console.log(typeof estudiante);
console.log(typeof valor);
console.log(typeof sindefinir);


//INGRESO DE DATOS POR TECLADO
//Ejercicio 1:
let año_actual = 2025;
let año = Number(prompt("Ingresa tu año de nacimiento: "));
let edad = año_actual - año;

console.log("Su edad es: ", edad);
//Ejercicio 2:
let numero_1 = prompt("Ingresa un número: ");
let numero_2 = prompt("Ingresa otro número: ");

parseInt(numero_1);
parseInt(numero_2);

console.log("Los numeros que escribió fueron:",numero_1,"y",numero_2);


//CONDICIONAL IF
//Ejercicio 1:
let edad_actual = Number(prompt("Ingresa tu edad: "));
if (edad_actual >= 18){
    console.log("Puedes entrar");
}else{
    console.log("No puedes entrar");
}
//Ejercicio 2: 
let num = Number(prompt("Ingresa un número: "));
if (num > 0){
    console.log("Es positivo");
}else if (num < 0){
    console.log("Es negativo");
}else{
    console.log("Es cero");
}


//4.BUCLE WHILE
//Ejercicio 1:
let nume = Number(prompt("Ingresa un número: "));
let contador= 1;
while (contador <= nume){
    console.log(contador);
    contador++;
}
//Ejercicio 2:
password = prompt("Ingresa una contraseña: ");
while(password !== "1234"){
    password = prompt("Inténtalo de nuevo: ");
}
console.log("Contraseña correcta")


//BUCLE FOR
//Ejercicio 1:
for (let i = 1; i <= 10; i++){
    console.log(i);
}
//Ejercicio 2:
let numb = Number(prompt("Ingresa una numero: "));
for (let i = 1; i <= 10; i++){
    let multi = numb * i;
    console.log(multi);
}







