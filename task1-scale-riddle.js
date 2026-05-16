// Scale riddle. With 8 balls, ex. [1,2,1,1,1,1,1,1] get position of the “heavy” ball. Indexes are to be chosen at random. Use weights comparison only two times.

// Running
// node task1-scale-riddle.js

function getPositionOfTheHeavyBall() {
  let arrayBalls = new Array(8).fill(1);
  const randomIndex = Math.floor(Math.random() * 8);
  arrayBalls[randomIndex] = 2;
  console.log(arrayBalls);

  const weightBalls0_2 = arrayBalls.slice(0, 3).reduce((acc, weight) => acc + weight);
  const weightBalls3_5 = arrayBalls.slice(3, 6).reduce((acc, weight) => acc + weight);

  if (weightBalls0_2 > weightBalls3_5) {
    if (arrayBalls[0] > arrayBalls[1]) {
      return 0;
    } else if (arrayBalls[0] < arrayBalls[1]) {
      return 1;
    } else {
      return 2
    }
  } else if (weightBalls0_2 < weightBalls3_5) {
    if (arrayBalls[3] > arrayBalls[4]) {
      return 3;
    } else if (arrayBalls[3] < arrayBalls[4]) {
      return 4;
    } else {
      return 5;
    }
  } else {
    if (arrayBalls[6] > arrayBalls[7]) {
      return 6;
    } else {
      return 7;
    }
  }

}

console.log("'Heavy' ball index: " + getPositionOfTheHeavyBall())
