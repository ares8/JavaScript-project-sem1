// Write a program that will solve simple sudoku.

// Running
// node task3-sudoku.js

let unsolvedSudoku = [
  [7, 0, 4, 8, 0, 0, 3, 0, 1],
  [8, 2, 0, 5, 0, 0, 0, 4, 0],
  [0, 0, 9, 4, 3, 0, 5, 0, 0],
  [3, 1, 0, 0, 0, 0, 8, 0, 7],
  [0, 8, 0, 0, 0, 0, 0, 1, 0],
  [9, 0, 7, 0, 0, 0, 0, 3, 2],
  [0, 0, 6, 0, 1, 5, 4, 0, 0],
  [0, 7, 0, 0, 0, 9, 0, 6, 5],
  [5, 0, 8, 0, 0, 2, 1, 0, 3]
];

// let unsolvedSudoku = [
// 	[7, 2, 0, 0, 6, 9, 0, 0, 4],
// 	[0, 0, 9, 0, 3, 0, 0, 5, 0],
// 	[8, 0, 0, 4, 0, 0, 2, 6, 0],
// 	[0, 6, 0, 9, 0, 0, 0, 0, 8],
// 	[0, 3, 0, 0, 8, 0, 0, 1, 0],
// 	[5, 0, 0, 0, 0, 2, 0, 4, 0],
// 	[0, 5, 1, 0, 0, 4, 0, 0, 6],
// 	[0, 8, 0, 0, 2, 0, 4, 0, 0],
// 	[4, 0, 0, 3, 7, 0, 0, 2, 5]
// ];

// let unsolvedSudoku = [
// 	[4, 9, 8, 2, 0, 3, 1, 0, 7],
// 	[0, 0, 0, 5, 0, 8, 2, 0, 4],
// 	[0, 7, 0, 4, 9, 0, 6, 0, 0],
// 	[8, 0, 0, 0, 4, 0, 0, 6, 5],
// 	[6, 0, 3, 0, 0, 0, 0, 0, 0],
// 	[2, 0, 7, 0, 5, 9, 0, 3, 1],
// 	[0, 6, 0, 0, 3, 0, 0, 2, 0],
// 	[9, 8, 0, 1, 0, 0, 3, 0, 0],
// 	[0, 2, 4, 7, 8, 0, 5, 1, 9]
// ];

let sudoku = unsolvedSudoku.flat();

let digits1_9 = [1, 2, 3, 4, 5, 6, 7, 8, 9];

let squares1_9 = [];
let rows = [];
let columns = [];
let extraArray = [[], []];

function fillArraysWithTheMissingDigits() {
  for (let i = 0; i < sudoku.length; i += 3) {
    for (let j = i; j <= i + 18; j += 9) {
      sudoku[j] === 0 ? extraArray[0].push(j) : extraArray[1].push(sudoku[j]);
      sudoku[j + 1] === 0 ? extraArray[0].push(j + 1) : extraArray[1].push(sudoku[j + 1]);
      sudoku[j + 2] === 0 ? extraArray[0].push(j + 2) : extraArray[1].push(sudoku[j + 2]);
    }
    extraArray[1] = digits1_9.filter(num => !extraArray[1].includes(num));
    squares1_9.push(extraArray);
    extraArray = [[], []];
    squares1_9.length % 3 === 0 && (i += 18);
  }

  for (let i = 0; i < sudoku.length; i++) {
    sudoku[i] === 0 ? extraArray[0].push(i) : extraArray[1].push(sudoku[i]);
    if ((i + 1) % 9 === 0) {
      extraArray[1] = digits1_9.filter(num => !extraArray[1].includes(num));
      rows.push(extraArray);
      extraArray = [[], []];
    }
  }

  for (let i = 0; i < 9; i++) {
    for (let j = i; j <= i + 72; j += 9) {
      sudoku[j] === 0 ? extraArray[0].push(j) : extraArray[1].push(sudoku[j]);
    }
    extraArray[1] = digits1_9.filter(num => !extraArray[1].includes(num));
    columns.push(extraArray);
    extraArray = [[], []];
  }
}

fillArraysWithTheMissingDigits();

function findRequiredDigits(index) {
  let possibleDigits = [];

  for (let i = 0; i < 9; i++) {
    squares1_9[i][0].includes(index) && possibleDigits.push(squares1_9[i][1]);
    rows[i][0].includes(index) && possibleDigits.push(rows[i][1]);
    columns[i][0].includes(index) && possibleDigits.push(columns[i][1]);

    if (possibleDigits.length === 3) {
      possibleDigits = possibleDigits.flat();
      break;
    }
  }
  possibleDigits.sort((a, b) => a - b);
  let requiredDigits = [];

  for (let i = 0; i < possibleDigits.length; i++) {
    if (((possibleDigits[i] - possibleDigits[i + 1]) === 0) && ((possibleDigits[i + 1] - possibleDigits[i + 2]) === 0)) {
      requiredDigits.push(possibleDigits[i]);
    }
  }
  return requiredDigits;
}

function clearArrays() {
  squares1_9 = [];
  rows = [];
  columns = [];
  extraArray = [[], []];
}

let isZero = sudoku.includes(0);

while (isZero) {
  for (let i = 0; i < sudoku.length; i++) {
    if (sudoku[i] === 0) {
      let requiredDigits = findRequiredDigits(i);

      if (requiredDigits.length === 1) {
        sudoku[i] = requiredDigits[0];
        isZero = sudoku.includes(0);
        clearArrays();
        fillArraysWithTheMissingDigits();
      }
      if (requiredDigits.length > 1) {
        let impossibleDigits = [];
        for (let square of squares1_9) {
          if (square[0].includes(i)) {
            let otherIndexWithValueZero = square[0].filter(index => index !== i);
            otherIndexWithValueZero.forEach(index => impossibleDigits = [...impossibleDigits, ...findRequiredDigits(index)]);
            break;
          }
        }

        let correctDigit = [];

        for (const num of requiredDigits) {
          if (!impossibleDigits.includes(num)) {
            correctDigit.push(num);
          }
          if (correctDigit.length === 2) {
            break;
          }
        }

        if (correctDigit.length === 1) {
          sudoku[i] = correctDigit[0];
          isZero = sudoku.includes(0);
          clearArrays();
          fillArraysWithTheMissingDigits();
        };
      }
    }
  }
}

let solvedSudoku = [];

while (sudoku.length) {
  let part = sudoku.splice(0, 9);
  solvedSudoku.push(part);
}

function printSudoku(array) {
  let str = "";
  let counterVertical = 0;
  let counterHorizon = 0;
  for (const subArray of array) {
    for (const el of subArray) {
      switch (el) {
        case 0: str += "⬜️"; break;
        case 1: str += "1️⃣ "; break;
        case 2: str += "2️⃣ "; break;
        case 3: str += "3️⃣ "; break;
        case 4: str += "4️⃣ "; break;
        case 5: str += "5️⃣ "; break;
        case 6: str += "6️⃣ "; break;
        case 7: str += "7️⃣ "; break;
        case 8: str += "8️⃣ "; break;
        case 9: str += "9️⃣ "; break;
      }
      counterVertical += 1
      if (counterVertical % 3 === 0) {
        str += "  ";
      }
    }
    str += "\n";
    counterHorizon += 1;
    if (counterHorizon % 3 === 0) {
      str += "\n";
    }
  }
  return str;
}

console.log("Unsolved sudoku");
console.log(printSudoku(unsolvedSudoku));
console.log("Solved sudoku");
console.log(printSudoku(solvedSudoku));