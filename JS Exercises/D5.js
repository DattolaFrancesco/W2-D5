/*
REGOLE
- Tutte le risposte devono essere scritte in JavaScript
- Puoi usare Google / StackOverflow ma solo quanto ritieni di aver bisogno di qualcosa che non è stato spiegato a lezione
- Puoi testare il tuo codice in un file separato, o de-commentando un esercizio alla volta
- Per visualizzare l'output, lancia il file HTML a cui è collegato e apri la console dagli strumenti di sviluppo del browser. 
- Utilizza dei console.log() per testare le tue variabili e/o i risultati delle espressioni che stai creando.
*/

/* ESERCIZIO 1
    Dato il seguente array, scrivi del codice per stampare ogni elemento dell'array in console.
*/
const pets = ["dog", "cat", "hamster", "redfish"];
for (let i = 0; i < pets.length; i++) {
  console.log(pets[i]);
}
/* ESERCIZIO 2
    Scrivi del codice per ordinare alfabeticamente gli elementi dell'array "pets".
*/
pets.sort();
console.log(pets);
/* ESERCIZIO 3
    Scrivi del codice per stampare nuovamente in console gli elementi dell'array "pets", questa volta in ordine invertito.
*/
pets.reverse();
console.log(pets);
/* ESERCIZIO 4
    Scrivi del codice per spostare il primo elemento dall'array "pets" in ultima posizione.
*/
let firstElement = pets.splice(0, 1);
console.log(firstElement);
pets.push(firstElement.toString());
console.log(pets);
/* ESERCIZIO 5
    Dato il seguente array di oggetti, scrivi del codice per aggiungere ad ognuno di essi una proprietà "licensePlate" con valore a tua scelta.
*/
function generateLetter() {
  let letters = ["a", "b", "c", "d", "e", "f", "g", "h"]; // in italia si arriva alla h come massimo per la licensePlate
  let licensePlateLetters = [];
  for (let i = 0; i < 2; i++) {
    licensePlateLetters.push(letters[Math.floor(Math.random() * 8)]);
  }
  return licensePlateLetters.toString().replaceAll(",", "");
}
function generateLicensePlateNumber() {
  let licensePlate = [];
  for (let i = 0; i < 6; i++) {
    let numero = Math.floor(Math.random() * 9);
    licensePlate.push(numero);
  }
  return licensePlate.toString().replaceAll(",", "");
}

const cars = [
  {
    brand: "Ford",
    model: "Fiesta",
    color: "red",
    trims: ["titanium", "st", "active"],
  },
  {
    brand: "Peugeot",
    model: "208",
    color: "blue",
    trims: ["allure", "GT"],
  },
  {
    brand: "Volkswagen",
    model: "Polo",
    color: "black",
    trims: ["life", "style", "r-line"],
  },
];

for (let i = 0; i < cars.length; i++) {
  let car = cars[i];
  car.licensePlate = generateLetter() + "" + generateLicensePlateNumber();
}
console.log(cars);

/* ESERCIZIO 6
    Scrivi del codice per aggiungere un nuovo oggetto in ultima posizione nell'array "cars", rispettando la struttura degli altri elementi.
    Successivamente, rimuovi l'ultimo elemento della proprietà "trims" da ogni auto.
*/
cars.push({
  brand: "Volkswagen",
  model: "golf",
  color: "white",
  trims: ["life", "style", "r-line"],
  licensePlate: generateLetter() + "" + generateLicensePlateNumber(),
});
for (let i = 0; i < cars.length; i++) {
  cars[i].trims.pop();
}
console.log(cars);

/* ESERCIZIO 7
    Scrivi del codice per salvare il primo elemento della proprietà "trims" di ogni auto nel nuovo array "justTrims", sotto definito.
*/
const justTrims = [];
for (let i = 0; i < cars.length; i++) {
  let firstTrim = cars[i].trims.slice(0, 1);
  justTrims.push(firstTrim);
}
console.log(justTrims);
/* ESERCIZIO 8
    Cicla l'array "cars" e costruisci un if/else statament per mostrare due diversi messaggi in console. Se la prima lettera della proprietà
    "color" ha valore "b", mostra in console "Fizz". Altrimenti, mostra in console "Buzz".
*/
for (let i = 0; i < cars.length; i++) {
  let firstLetter = cars[i].color.charAt(0);
  if (firstLetter === "b") {
    console.log("Fizz");
  } else {
    console.log("Buzz");
  }
}
/* ESERCIZIO 9
    Utilizza un ciclo while per stampare in console i valori del seguente array numerico fino al raggiungimento del numero 32.
*/
const numericArray = [6, 90, 45, 75, 84, 98, 35, 74, 31, 2, 8, 23, 100, 32, 66, 313, 321, 105];
let i = 0;
while (numericArray[i] !== 32) {
  console.log(numericArray[i]);
  i++;
}
/* ESERCIZIO 10
    Partendo dall'array fornito e utilizzando un costrutto switch, genera un nuovo array composto dalle posizioni di ogni carattere all'interno
    dell'alfabeto italiano.
    es. [f, b, e] --> [6, 2, 5]
*/
const charactersArray = ["g", "n", "u", "z", "d"];
const arrayPosition = [];
for (let i = 0; i < charactersArray.length; i++) {
  switch (charactersArray[i]) {
    case "a":
      arrayPosition.push(1);
      break;
    case "b":
      arrayPosition.push(2);
      break;
    case "c":
      arrayPosition.push(3);
      break;
    case "d":
      arrayPosition.push(4);
      break;
    case "e":
      arrayPosition.push(5);
      break;
    case "f":
      arrayPosition.push(6);
      break;
    case "g":
      arrayPosition.push(7);
      break;
    case "h":
      arrayPosition.push(8);
      break;
    case "i":
      arrayPosition.push(9);
      break;
    case "j":
      arrayPosition.push(10);
      break;
    case "k":
      arrayPosition.push(11);
      break;
    case "l":
      arrayPosition.push(12);
      break;
    case "m":
      arrayPosition.push(13);
      break;
    case "n":
      arrayPosition.push(14);
      break;
    case "o":
      arrayPosition.push(15);
      break;
    case "p":
      arrayPosition.push(16);
      break;
    case "q":
      arrayPosition.push(17);
      break;
    case "r":
      arrayPosition.push(18);
      break;
    case "s":
      arrayPosition.push(19);
      break;
    case "t":
      arrayPosition.push(20);
      break;
    case "u":
      arrayPosition.push(21);
      break;
    case "v":
      arrayPosition.push(22);
      break;
    case "w":
      arrayPosition.push(23);
      break;
    case "x":
      arrayPosition.push(24);
      break;
    case "y":
      arrayPosition.push(25);
      break;
    case "z":
      arrayPosition.push(26);
      break;
  }
}
console.log(arrayPosition);
