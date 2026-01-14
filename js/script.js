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
