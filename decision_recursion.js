
const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

// Leap Year Checker
function isLeapYear(year) {
  if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
    return true;
  } else {
    return false;
  }
}

// Ticket Pricing
function getTicketPrice(age) {
  if (age <= 12) {
    return 10;
  } else if (age >= 13 && age <= 17) {
    return 15;
  } else if (age >= 18) {
    return 20;
  } else {
    return null; // Invalid age
  }
}

// Fibonacci Sequence (Recursive)
function fibonacci(n) {
  if (n === 0) return 0;
  if (n === 1) return 1;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Palindrome Checker (Recursive)
function isPalindrome(str) {
  str = str.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
  function check(s, left, right) {
    if (left >= right) return true;
    if (s[left] !== s[right]) return false;
    return check(s, left + 1, right - 1);
  }
  return check(str, 0, str.length - 1);
}

function askLeapYear() {
  readline.question('Enter a year to check if it is a leap year: ', (input) => {
    const year = parseInt(input);
    if (isNaN(year)) {
      console.log('Invalid input. Please enter a valid year.');
    } else {
      console.log(year + (isLeapYear(year) ? ' is a leap year.' : ' is not a leap year.'));
    }
    askTicketPrice();
  });
}

function askTicketPrice() {
  readline.question('Enter your age to get the movie ticket price: ', (input) => {
    const age = parseInt(input);
    const price = getTicketPrice(age);
    if (price === null) {
      console.log('Invalid age entered.');
    } else {
      console.log('Ticket price: $' + price);
    }
    askFibonacci();
  });
}

function askFibonacci() {
  readline.question('Enter n to get the nth Fibonacci number: ', (input) => {
    const n = parseInt(input);
    if (isNaN(n) || n < 0) {
      console.log('Please enter a non-negative integer.');
    } else {
      console.log('Fibonacci(' + n + '):', fibonacci(n));
    }
    askPalindrome();
  });
}

function askPalindrome() {
  readline.question('Enter a string to check if it is a palindrome: ', (input) => {
    if (isPalindrome(input)) {
      console.log('It is a palindrome!');
    } else {
      console.log('It is not a palindrome.');
    }
    readline.close();
  });
}

// Start the prompt chain
askLeapYear();
