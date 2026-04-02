const cells = document.querySelectorAll('.cell');
const info = document.querySelector('.info');
const restartBtn = document.querySelector('.restart');

let turn = 'X';
let board = ['', '', '', '', '', '', '', '', ''];
let gameOver = false;

const winConditions = [
  [0,1,2], [3,4,5], [6,7,8],  // rows
  [0,3,6], [1,4,7], [2,5,8],  // columns
  [0,4,8], [2,4,6]            // diagonals
];

function checkWinner() {
  for (let condition of winConditions) {
    const [a, b, c] = condition;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      gameOver = true;
      info.textContent = `${board[a]} Wins!`;
      return;
    }
  }

  if (!board.includes('')) {
    gameOver = true;
    info.textContent = `It's a Draw!`;
  }
}

function handleClick(e) {
  const index = e.target.dataset.index;
  if (board[index] !== '' || gameOver) return;

  board[index] = turn;
  e.target.textContent = turn;
  checkWinner();

  if (!gameOver) {
    turn = turn === 'X' ? 'O' : 'X';
    info.textContent = `Turn: ${turn}`;
  }
}

cells.forEach(cell => cell.addEventListener('click', handleClick));

restartBtn.addEventListener('click', () => {
  board = ['', '', '', '', '', '', '', '', ''];
  gameOver = false;
  turn = 'X';
  cells.forEach(cell => cell.textContent = '');
  info.textContent = `Turn: ${turn}`;
});