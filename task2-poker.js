// Create a solution that will tell us what poker set we have. The solution is to deal us 5 cards from the standard 52 card deck at random. Based on cards on our hand the program should tell us what is the best poker set.

// Running
// node task2-poker.js


function fiveRandomCards() {
  let allCards = [];
  let fiveCards = [];

  for (let i = 2; i < 15; i++) {
    allCards.push({ color: "hearts", numOrFigure: i },
      { color: "diamonds", numOrFigure: i },
      { color: "clubs", numOrFigure: i },
      { color: "spades", numOrFigure: i })
  }

  for (let i = 0; i < 5; i++) {
    let indexCard = Math.floor(Math.random() * (52 - i));
    let selectedCard = allCards.splice(indexCard, 1)[0];

    fiveCards.push(selectedCard);
  }
  fiveCards.sort((a, b) => b.numOrFigure - a.numOrFigure);

  return fiveCards;
}


function getPokerSet() {
  let cardsInHend = fiveRandomCards();
  let colors = [];
  let numAndFigures = [];

  for (let card of cardsInHend) {
    colors.push(card.color);
    numAndFigures.push(card.numOrFigure);

    switch (card.numOrFigure) {
      case 11: card.numOrFigure = "jack"; break;
      case 12: card.numOrFigure = "gueen"; break;
      case 13: card.numOrFigure = "king"; break;
      case 14: card.numOrFigure = "ace"; break;
    }
    console.log(` ${card.color}: ${card.numOrFigure}`);
  }

  let checkingNumAndFigures = [...numAndFigures];

  let sortedRepeats = [];
  let counterRepeats = 0;

  for (let i = 0; i < numAndFigures.length; i++) {
    for (let j = checkingNumAndFigures.length - 1; j >= 0; j--) {
      if (numAndFigures[i] === checkingNumAndFigures[j]) {
        counterRepeats += 1;
        checkingNumAndFigures.splice(j, 1)
      }
    }
    if (counterRepeats > 1) {
      sortedRepeats.push(new Array(counterRepeats).fill(numAndFigures[i]));
    }

    if (checkingNumAndFigures.length <= 1) {
      break;
    }
    counterRepeats = 0;
  }

  let isStraight;
  let isColor;

  function getStraight(array) {
    for (let i = 0; i < array.length - 1; i++) {
      if (array[i] - array[i + 1] === 1) {
        isStraight = true;
      } else {
        isStraight = false;
        break;
      }
    }
  }

  getStraight(numAndFigures);

  if (!isStraight && numAndFigures.includes(14)) {
    let arrayWithAce = [...numAndFigures];
    arrayWithAce.shift();
    arrayWithAce.push(1);
    getStraight(arrayWithAce);
  }

  if (colors.every((color) => color === colors[0])) {
    isColor = true;
  }

  if (isColor && isStraight && numAndFigures.includes(14) && !numAndFigures.includes(2)) {
    return "Royal flush";
  } else if (isColor && isStraight) {
    return "Straight flush";
  } else if (sortedRepeats.length === 2) {
    if ((sortedRepeats[0].length + sortedRepeats[1].length) === 5) {
      return "Full house";
    } else {
      return "Two pair";
    }
  } else if (isColor) {
    return "Flush";
  } else if (isStraight) {
    return "Straight";
  } else if (sortedRepeats.length === 1) {
    if (sortedRepeats[0].length === 4) {
      return "Four of a kind";
    }
    if (sortedRepeats[0].length === 3) {
      return "Three of a kind";
    } else {
      return "One pair";
    }
  } else {
    return "High card";
  }
}

console.log("Cards in hand:")
console.log("\nBest poker set: " + getPokerSet());


