// variables
let numeroSecret = 0;
let intentsMaxims = 0;
let intentsFets = 0;

// selectores del html
let inputIntents = document.querySelector("header input");
let btnGuardar = document.querySelectorAll(".btn")[0];

let inputNumero = document.querySelector(".guess");
let btnProva = document.querySelectorAll(".zona-joc .btn")[0];

let textIntents = document.querySelector(".zona-joc p");
let missatge = document.querySelector(".zona-missatge");

let btnReiniciar = document.querySelectorAll(".btn")[1];

// boton de guardar
btnGuardar.addEventListener("click", function () {
  intentsMaxims = Number(inputIntents.value);

  if (intentsMaxims > 0) {
    numeroSecret = Math.floor(Math.random() * 100) + 1;
    intentsFets = 0;

    textIntents.textContent = "Intents restants: " + intentsMaxims;
    missatge.textContent = "Comença el joc!";
    document.body.style.backgroundColor = "#222";
  } else {
    missatge.textContent = "Introdueix un nombre d'intents vàlid";
  }
});

// boton de provar
btnProva.addEventListener("click", function () {
  let numeroUsuari = Number(inputNumero.value);

  if (numeroUsuari < 1 || numeroUsuari > 100) {
    missatge.textContent = "Introdueix un número entre 1 i 100";
    return;
  }

  intentsFets = intentsFets + 1;
  let intentsRestants = intentsMaxims - intentsFets;

  textIntents.textContent = "Intents restants: " + intentsRestants;

  if (numeroUsuari == numeroSecret) {
    missatge.textContent = "Correcte! Has guanyat!";
    document.body.style.backgroundColor = "green";
  } else {
    if (intentsRestants == 0) {
      missatge.textContent = "Has perdut! El número era " + numeroSecret;
      document.body.style.backgroundColor = "red";
    } else if (numeroUsuari > numeroSecret) {
      missatge.textContent = "El número secret és més PETIT";
    } else {
      missatge.textContent = "El número secret és més GRAN";
    }
  }
});

// boton de reiniciar
btnReiniciar.addEventListener("click", function () {
  intentsFets = 0;
  intentsMaxims = 0;
  inputIntents.value = "";
  inputNumero.value = "";
  textIntents.textContent = "Intents restants: 0";
  missatge.textContent = "Joc reiniciat. Prem Guardar!";
});
