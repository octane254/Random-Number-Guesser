const prompt = require('prompt-sync')();

const randomNumber = 10 + Math.round(Math.random() * 90);

let guesses = 0;
while (true) {
  const guess = Number(prompt('Guess a number between 10 and 100: '));
  if (guess < 10 || guess > 100 || isNaN(guess)) {
    console.log('Invalid input. Please enter a number between 10 and 100.');
    continue;
  }
  
  guesses++;
  
  if (guess === randomNumber) {
    console.log(`Congratulations! You guessed the number ${randomNumber} in ${guesses} guess(es).`);
    break;
  } else if (guess < randomNumber) {
    console.log('Too low! Try again.');
  } else {
    console.log('Too high! Try again.');
  } 
}
