let currentScore = 0;
let activePlayer = 0;
const scores = [0, 0];
let playing = true;
let gameMode = "human"; // 'human' or 'computer'
let isComputerTurn = false;
let computerThinking = false;

const score0El = document.getElementById("score--0");
const score1El = document.getElementById("score--1");
const player0El = document.querySelector(".player-0");
const player1El = document.querySelector(".player-1");
const current0El = document.getElementById("current--0");
const current1El = document.getElementById("current--1");
const playerElements = document.querySelectorAll(".player-section");
const totalScoreElements = document.querySelectorAll(".player-total-score");
const currentScoreElements = document.querySelectorAll(".player-current-score");
const diceElement = document.getElementById("dice");
const rollButton = document.querySelector(".btn-roll");
const holdButton = document.querySelector(".btn-hold");
const newGameButtons = document.querySelectorAll(".btn-new");
const winnerOverlay = document.getElementById("winnerOverlay");
const winnerName = document.getElementById("winnerName");
const gameModeOverlay = document.getElementById("gameModeOverlay");
const turnNotification = document.getElementById("turnNotification");
const notificationMessage = document.getElementById("notificationMessage");
const name1El = document.getElementById("name--1");

score0El.textContent = 0;
score1El.textContent = 0;
diceElement.classList.add("hidden");

const startGame = (mode) => {
  gameMode = mode;
  gameModeOverlay.classList.add("hidden");

  if (mode === "computer") {
    name1El.textContent = "Computer";
  } else {
    name1El.textContent = "Player 2";
  }

  // Show initial turn notification
  showTurnNotification();
};

const showTurnNotification = () => {
  if (gameMode === "computer" && activePlayer === 1) {
    notificationMessage.textContent = "Computer is thinking...";
  } else {
    const playerName =
      activePlayer === 0
        ? "Player 1"
        : gameMode === "computer"
        ? "Computer"
        : "Player 2";
    notificationMessage.textContent = `${playerName}, it's your turn to play!`;
  }

  turnNotification.classList.add("show");

  // Auto-hide for computer turns
  if (gameMode === "computer" && activePlayer === 1) {
    setTimeout(() => {
      hideTurnNotification();
      setTimeout(computerTurn, 1000);
    }, 2000);
  }
};

const hideTurnNotification = () => {
  turnNotification.classList.remove("show");
};

const switchPlayer = () => {
  document.getElementById(`current--${activePlayer}`).textContent = 0;
  currentScore = 0;
  activePlayer = activePlayer === 0 ? 1 : 0;
  player0El.classList.toggle("active");
  player1El.classList.toggle("active");

  // Show turn notification for next player
  if (playing) {
    setTimeout(() => {
      showTurnNotification();
    }, 500);
  }
};

const computerTurn = () => {
  if (!playing || activePlayer !== 1 || gameMode !== "computer") return;

  isComputerTurn = true;
  computerThinking = true;

  const makeComputerMove = () => {
    if (!playing || activePlayer !== 1) {
      isComputerTurn = false;
      computerThinking = false;
      return;
    }

    // Computer strategy: Roll until current score is 15+ or total would reach 20+
    const shouldHold = currentScore >= 15 || scores[1] + currentScore >= 20;

    if (shouldHold && currentScore > 0) {
      // Computer decides to hold
      setTimeout(() => {
        if (playing && activePlayer === 1) {
          holdButton.click();
        }
        isComputerTurn = false;
        computerThinking = false;
      }, 1500);
    } else {
      // Computer decides to roll
      setTimeout(() => {
        if (playing && activePlayer === 1) {
          rollButton.click();
          // Continue computer turn if still active
          if (playing && activePlayer === 1) {
            setTimeout(makeComputerMove, 2000);
          } else {
            isComputerTurn = false;
            computerThinking = false;
          }
        }
      }, 1500);
    }
  };

  makeComputerMove();
};

const newGame = () => {
  // Reset all scores and variables
  currentScore = 0;
  activePlayer = 0;
  scores[0] = 0;
  scores[1] = 0;
  playing = true;
  isComputerTurn = false;
  computerThinking = false;

  // Update display
  score0El.textContent = 0;
  score1El.textContent = 0;
  current0El.textContent = 0;
  current1El.textContent = 0;

  // Hide dice and winner overlay
  diceElement.classList.add("hidden");
  winnerOverlay.classList.remove("show");
  turnNotification.classList.remove("show");
  gameModeOverlay.classList.remove("hidden");

  // Show buttons
  holdButton.classList.remove("hidden");
  rollButton.classList.remove("hidden");

  // Reset player states
  player0El.classList.remove("winner");
  player1El.classList.remove("winner");
  player0El.classList.add("active");
  player1El.classList.remove("active");
};

rollButton.addEventListener("click", () => {
  if (
    !playing ||
    (gameMode === "computer" && activePlayer === 1 && !isComputerTurn)
  )
    return;

  const diceValue = Math.floor(Math.random() * 6) + 1;

  diceElement.classList.remove("hidden");
  diceElement.src = `dice-${diceValue}.png`;

  if (diceValue !== 1) {
    currentScore += diceValue;
    document.getElementById(`current--${activePlayer}`).textContent =
      currentScore;
  } else {
    switchPlayer();
  }
});

holdButton.addEventListener("click", () => {
  if (
    !playing ||
    (gameMode === "computer" && activePlayer === 1 && !isComputerTurn)
  )
    return;

  scores[activePlayer] += currentScore;
  document.getElementById(`score--${activePlayer}`).textContent =
    scores[activePlayer];

  if (scores[activePlayer] >= 20) {
    playing = false;
    diceElement.classList.add("hidden");
    holdButton.classList.add("hidden");
    rollButton.classList.add("hidden");

    document.querySelector(`.player-${activePlayer}`).classList.add("winner");
    document
      .querySelector(`.player-${activePlayer}`)
      .classList.remove("active");

    // Show the winner overlay
    winnerOverlay.classList.add("show");
    const winnerText =
      activePlayer === 0 ? "1" : gameMode === "computer" ? "Computer" : "2";
    winnerName.textContent = winnerText;

    turnNotification.classList.remove("show");
  } else {
    switchPlayer();
  }
});

newGameButtons.forEach((button) => {
  button.addEventListener("click", newGame);
});

document.addEventListener("DOMContentLoaded", () => {
  gameModeOverlay.classList.remove("hidden");
});
