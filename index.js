const prompt = require("prompt-sync")();

//VARIABLES Y TIPOS DE DATOS
console.log("1. VARIABLES Y TIPOS DE DATOS");
//EJERCICIO 1:
console.log("EJERCICIO 1:");
let nombre = "Ricardo";
let edad = 35;
let esEstudiante = true;
console.log(typeof nombre);
console.log(typeof edad);
console.log(typeof esEstudiante);
//EJERCICIO 2:
console.log("EJERCICIO 2:")
let sinValor;
let valorNulo = null;
console.log(typeof sinValor);
console.log(typeof valorNulo);


//INGRESO DE DATOS POR TECLADO
console.log("INGRESO DE DATOS POR TECLADO");
//EJERCICIO 1:
console.log("EJERCICIO 1:");
let año_actual = 2025;
let año = Number(prompt("Ingresa tu año de nacimiento: "));
let edad_user = año_actual - año;
console.log("Su edad es: ", edad_user);
//EJERCICIO 2:
console.log("EJERCICIO 2: ")
let numero_1 = prompt("Ingresa un número: ");
let numero_2 = prompt("Ingresa otro número: ");
parseInt(numero_1);
parseInt(numero_2);
console.log("Los numeros que escribió fueron:",numero_1,"y",numero_2);


//CONFICIONAL IF
console.log("CONDICIONAL IF");
//EJERCICIO 1:
console.log("EJERCICIO 1:");
let edad_actual = Number(prompt("Ingresa tu edad: "));
if (edad_actual >= 18){
    console.log("Puedes entrar");
}else{
    console.log("No puedes entrar");
}
//EJERCICIO 2:
console.log("EJERCICIO 2:");
let num = Number(prompt("Ingresa un número: "));
if (num > 0){
    console.log("Es positivo");
}else if (num < 0){
    console.log("Es negativo");
}else{
    console.log("Es cero");
}


//BUCLE WHILE
console.log("4.BUCLE WHILE");
//EJERCICIO 1:
console.log("EJERCICIO 1:");
let nume = Number(prompt("Ingresa un número: "));
let contador= 1;
while (contador <= nume){
    console.log(contador);
    contador++;
}
//EJERCICIO 2:
console.log("EJERCICIO 2:");
password = prompt("Ingresa una contraseña: ");
while(password !== "1234"){
    password = prompt("Inténtalo de nuevo: ");
}
console.log("Contraseña correcta")


//BUBLE FOR
console.log("BUCLE FOR");
//EJERCICIO 1:
console.log("EJERCICIO 1:");
for (let i = 1; i <= 10; i++){
    console.log(i);
}
//EJERCICIO 2:
console.log("EJERCICIO 2:");
let numb = Number(prompt("Ingresa una numero: "));
for (let i = 1; i <= 10; i++){
    let multi = numb * i;
    console.log(multi);
}







