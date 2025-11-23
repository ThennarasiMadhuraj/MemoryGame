const gameBoard = document.getElementById("game-board");
const restartBtn = document.getElementById("restart");

//const emojis = ["🐶", "🐱", "🐻", "🦊", "🐼", "🐸", "🐵", "🐧"];
const emojis = ["🍎", "🍌", "🍇", "🍉", "🍓", "🍍", "🥭", "🍒"];
let cardsArray = [...emojis, ...emojis]; // Duplicate for pairs

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let matchedPairs = 0;

// Shuffle function
function shuffle(array) {
  array.sort(() => Math.random() - 0.5);
}

// Create the cards
function createBoard() {
  shuffle(cardsArray);
  gameBoard.innerHTML = "";
  cardsArray.forEach((emoji) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <div class="card-inner">
        <div class="card-front">${emoji}</div>
        <div class="card-back"></div>
      </div>
    `;
    card.addEventListener("click", () => flipCard(card, emoji));
    gameBoard.appendChild(card);
  });
}

// Flip card logic
function flipCard(card, emoji) {
  if (lockBoard || card === firstCard || card.classList.contains("matched")) return;

  card.classList.add("flip");

  if (!firstCard) {
    firstCard = card;
    return;
  }

  secondCard = card;
  checkForMatch();
}

// Check if two flipped cards match
function checkForMatch() {
  const isMatch =
    firstCard.querySelector(".card-front").textContent ===
    secondCard.querySelector(".card-front").textContent;

  if (isMatch) {
    firstCard.classList.add("matched");
    secondCard.classList.add("matched");
    resetTurn();
    matchedPairs++;

    if (matchedPairs === emojis.length) {
      setTimeout(() => alert("🎉 You found all pairs!"), 500);
    }
  } else {
    lockBoard = true;
    setTimeout(() => {
      firstCard.classList.remove("flip");
      secondCard.classList.remove("flip");
      resetTurn();
    }, 1000);
  }
}

// Reset turn
function resetTurn() {
  [firstCard, secondCard, lockBoard] = [null, null, false];
}

// Restart the game
restartBtn.addEventListener("click", () => {
  matchedPairs = 0;
  resetTurn();
  createBoard();
});

// Initialize game
createBoard();