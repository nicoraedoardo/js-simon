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
