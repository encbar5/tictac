// Game state
let currentPlayer = 'X';
let board = ['', '', '', '', '', '', '', '', ''];
let gameActive = true;

// Player symbols
const symbols = {
    'X': '🎄', // Christmas tree
    'O': '🎀'  // Christmas wreath (using bow as wreath representation)
};

// DOM elements
const squares = document.querySelectorAll('.square');
const statusDisplay = document.getElementById('status');
const newGameBtn = document.getElementById('newGameBtn');

// Winning combinations
const winningConditions = [
    [0, 1, 2], // Top row
    [3, 4, 5], // Middle row
    [6, 7, 8], // Bottom row
    [0, 3, 6], // Left column
    [1, 4, 7], // Middle column
    [2, 5, 8], // Right column
    [0, 4, 8], // Diagonal top-left to bottom-right
    [2, 4, 6]  // Diagonal top-right to bottom-left
];

// Initialize game
function initGame() {
    squares.forEach(square => {
        square.addEventListener('click', handleSquareClick);
    });
    newGameBtn.addEventListener('click', resetGame);
}

// Handle square click
function handleSquareClick(event) {
    const square = event.target;
    const index = square.getAttribute('data-index');

    // Check if square is already taken or game is not active
    if (board[index] !== '' || !gameActive) {
        return;
    }

    // Update board state
    board[index] = currentPlayer;
    square.textContent = symbols[currentPlayer];
    square.classList.add('taken', currentPlayer.toLowerCase());

    // Check for winner or draw
    checkResult();
}

// Check for winner or draw
function checkResult() {
    let roundWon = false;

    // Check all winning conditions
    for (let i = 0; i < winningConditions.length; i++) {
        const [a, b, c] = winningConditions[i];
        if (board[a] === '' || board[b] === '' || board[c] === '') {
            continue;
        }
        if (board[a] === board[b] && board[b] === board[c]) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        const symbol = symbols[currentPlayer];
        statusDisplay.textContent = `${symbol} Player ${currentPlayer} wins! ${symbol}`;
        statusDisplay.classList.add('winner-announcement');
        gameActive = false;
        return;
    }

    // Check for draw
    if (!board.includes('')) {
        statusDisplay.textContent = "It's a draw!";
        statusDisplay.classList.add('winner-announcement');
        gameActive = false;
        return;
    }

    // Switch player
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    statusDisplay.textContent = `Player ${currentPlayer}'s turn`;
}

// Reset game
function resetGame() {
    currentPlayer = 'X';
    board = ['', '', '', '', '', '', '', '', ''];
    gameActive = true;
    statusDisplay.textContent = "Player X's turn";
    statusDisplay.classList.remove('winner-announcement');

    squares.forEach(square => {
        square.textContent = '';
        square.classList.remove('taken', 'x', 'o');
    });
}

// Start the game
initGame();
