
// 1

function logItems(array) {
  for (let i = 0; i < array.length; i++) {
    console.log(`${i + 1} - ${array[i]}`);
  }
}
logItems(['Mango', 'Poly', 'Ajax']);


// 2

function calculateEngravingPrice(message, pricePerWord) {
  const words = message.split(' ');
  return words.length * pricePerWord;
}
console.log(calculateEngravingPrice('JavaScript is awesome', 10));


//  3
function findLongestWord(string) {
  const words = string.split(' ');
  let longestWord = words[0];

  for (const word of words) {
    if (word.length > longestWord.length) {
      longestWord = word;
    }
  }

  return longestWord;
}
console.log(findLongestWord('The quick brown fox jumped over the lazy dog'));


// 4
function formatString(string) {
  if (string.length <= 40) {
    return string;
  }
  return string.slice(0, 40) + '...';
}
console.log(formatString('Curabitur ligula sapien, tincidunt non.'));

// 5
function checkForSpam(message) {
  const normalizedMessage = message.toLowerCase();
  return (
    normalizedMessage.includes('spam') ||
    normalizedMessage.includes('sale')
  );
}
console.log(checkForSpam('Latest SALE today'));
console.log(checkForSpam('Hello world'));


// 6
let input;
const numbers = [];
let total = 0;

while (true) {
  input = prompt('Введіть число');

  if (input === null) {
    break;
  }

  const number = Number(input);

  if (Number.isNaN(number)) {
    alert('Було введено не число, попробуйте ще раз');
    continue;
  }

  numbers.push(number);
}

if (numbers.length > 0) {
  for (const num of numbers) {
    total += num;
  }

  console.log(`Загальна сума чисел дорівнює ${total}`);
}
