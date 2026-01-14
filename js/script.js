// Genera un numero random tra min e max
function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Genera un array di numeri casuali NON ripetuti
function generateUniqueNumbers(amount, min, max) {
  const numbers = [];

  while (numbers.length < amount) {
    const randomNum = getRandomNumber(min, max);

    if (!numbers.includes(randomNum)) {
      numbers.push(randomNum);
    }
  }

  return numbers;
}

// SELEZIONE ELEMENTI
const numbersList = document.getElementById("numbers-list");
const countdownEl = document.getElementById("countdown");
const form = document.getElementById("answers-form");
const inputs = document.querySelectorAll("#input-group input");
const messageEl = document.getElementById("message");

// VARIABILI
let secretNumbers = [];
let timeLeft = 30;

// 1. GENERAZIONE NUMERI
secretNumbers = generateUniqueNumbers(5, 1, 50);

// Mostro i numeri in pagina
secretNumbers.forEach((number) => {
  const li = document.createElement("li");
  li.textContent = number;
  li.classList.add("fw-bold");
  numbersList.appendChild(li);
});

// 3. NASCONDI NUMERI
function startGame() {
  numbersList.classList.add("d-none");
  form.classList.remove("d-none");
  countdownEl.textContent = "Ora inserisci i numeri!";
}

// 4. CONTROLLO RISPOSTE
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const userNumbers = [];
  const guessedNumbers = [];

  // Prendiamo i valori dagli input
  inputs.forEach((input) => {
    userNumbers.push(parseInt(input.value));
  });

  // Controllo numeri corretti
  userNumbers.forEach((number) => {
    if (secretNumbers.includes(number) && !guessedNumbers.includes(number)) {
      guessedNumbers.push(number);
    }
  });

  // 5. OUTPUT
  if (guessedNumbers.length > 0) {
    messageEl.textContent = `Hai indovinato ${
      guessedNumbers.length
    } numeri: ${guessedNumbers.join(", ")}`;
  } else {
    messageEl.textContent = "Non hai indovinato nessun numero ";
  }
});
