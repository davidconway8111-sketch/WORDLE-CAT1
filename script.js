const grid = document.getElementById("gameGrid");
const keyboard = document.getElementById("keyboard");
const newGameBtn = document.getElementById("newGame");
const showStatsBtn = document.getElementById("showStats");
const statsModal = document.getElementById("statsModal");
const closeStatsBtn = document.getElementById("closeStats");
const statsText = document.getElementById("statsText");

// Word list (demo) — in production you’d fetch or include a larger Catalan word list
const WORDS = ["CATAL", "GATOS", "LLUNA", "ARBRE", "PLENA", "VENTS"];

// Track game state
let targetWord = "";
let currentRow = 0;
let currentCol = 0;
let guesses = [];

// Create grid
for (let i = 0; i < 6 * 5; i++) {
    const cell = document.createElement("div");
    cell.className = "cell";
    grid.appendChild(cell);
}

// Build keyboard
const letters = "QWERTYUIOPASDFGHJKLZXCVBNM".split("");
letters.push("ENTER", "DELETE");
letters.forEach(letter => {
    const key = document.createElement("div");
    key.className = "key";
    key.textContent = letter;
    key.onclick = () => handleKey(letter);
    keyboard.appendChild(key);
});

// Start or reset game
function startGame() {
    targetWord = WORDS[Math.floor(Math.random() * WORDS.length)];
    currentRow = 0;
    currentCol = 0;
    guesses = [];
    Array.from(document.getElementsByClassName("cell")).forEach(c => {
        c.textContent = "";
        c.classList.remove("correct", "present", "absent", "flip");
    });
}
startGame();

// Handle key presses
function handleKey(letter) {
    if (letter === "ENTER") return submitGuess();
    if (letter === "DELETE") return deleteLetter();
    if (currentCol < 5) {
        const cellIndex = currentRow * 5 + currentCol;
        const cell = grid.children[cellIndex];
        cell.textContent = letter;
        currentCol++;
    }
}

function deleteLetter() {
    if (currentCol === 0) return;
    currentCol--;
    const cellIndex = currentRow * 5 + currentCol;
    const cell = grid.children[cellIndex];
    cell.textContent = "";
}

// Evaluate guess
function submitGuess() {
    if (currentCol < 5) return;
    let guess = "";
    for (let i = 0; i < 5; i++) {
        guess += grid.children[currentRow * 5 + i].textContent;
    }
    guess = guess.toUpperCase();

    // Feedback coloring
    for (let i = 0; i < 5; i++) {
        const cell = grid.children[currentRow * 5 + i];
        setTimeout(() => cell.classList.add("flip"), i * 150);
        setTimeout(() => {
            if (guess[i] === targetWord[i]) {
                cell.classList.add("correct");
            } else if (targetWord.includes(guess[i])) {
                cell.classList.add("present");
            } else {
                cell.classList.add("absent");
            }
        }, i * 150);
    }

    guesses.push(guess);
    currentRow++;
    currentCol = 0;

    // Check win or lose
    if (guess === targetWord) {
        setTimeout(() => alert("🎉 YOU GOT IT!"), 800);
    } else if (currentRow === 6) {
        setTimeout(() => alert("Game Over — Word was: " + targetWord), 800);
    }
}

// Stats modal
showStatsBtn.onclick = () => {
    statsText.textContent = `Games Played: ${guesses.length}`;
    statsModal.classList.remove("hidden");
};
closeStatsBtn.onclick = () => statsModal.classList.add("hidden");
newGameBtn.onclick = () => startGame();