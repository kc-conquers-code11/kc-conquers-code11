import fs from 'node:fs';
import path from 'node:path';

const REPO = 'kc-conquers-code11/kc-conquers-code11';
const STATE_PATH = path.resolve('.github/state/ttt.json');
const README_PATH = path.resolve('README.md');

const WINS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

function checkWinner(board) {
  for (const [a, b, c] of WINS) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return board.every(Boolean) ? 'DRAW' : null;
}

function pickBotMove(board) {
  const empty = board.map((v, i) => (v === null ? i : -1)).filter((i) => i !== -1);
  if (empty.length === 0) return -1;

  // Win if possible, else block X, else center, else first open
  for (const mark of ['O', 'X']) {
    for (const idx of empty) {
      const copy = [...board];
      copy[idx] = mark;
      if (checkWinner(copy) === mark) return idx;
    }
  }
  if (board[4] === null) return 4;
  return empty[Math.floor(Math.random() * empty.length)];
}

function renderBoard(state) {
  const { board, status, lastPlayer, gamesPlayed } = state;
  const finished = checkWinner(board) !== null;

  const cellHtml = (i) => {
    const val = board[i];
    if (val === 'X') return `<img src="./assets/ttt-x.svg" width="56" height="56" alt="X" />`;
    if (val === 'O') return `<img src="./assets/ttt-o.svg" width="56" height="56" alt="O" />`;
    if (finished) return `<img src="./assets/ttt-empty.svg" width="56" height="56" alt="·" />`;
    const url = `https://github.com/${REPO}/issues/new?title=ttt%3Amove%3A${i}&body=Click%20%22Submit%20new%20issue%22%20to%20play%20tile%20%23${i}%20(auto-updates%20in%20~10s).`;
    return `<a href="${url}"><img src="./assets/ttt-empty.svg" width="56" height="56" alt="Play ${i}" /></a>`;
  };

  const resetUrl = `https://github.com/${REPO}/issues/new?title=ttt%3Areset&body=Click%20%22Submit%20new%20issue%22%20to%20start%20a%20fresh%20game.`;
  const by = lastPlayer ? ` · last move by @${lastPlayer}` : '';

  return [
    '<!-- TTT:START -->',
    '<div align="center">',
    '<table>',
    `  <tr><td>${cellHtml(0)}</td><td>${cellHtml(1)}</td><td>${cellHtml(2)}</td></tr>`,
    `  <tr><td>${cellHtml(3)}</td><td>${cellHtml(4)}</td><td>${cellHtml(5)}</td></tr>`,
    `  <tr><td>${cellHtml(6)}</td><td>${cellHtml(7)}</td><td>${cellHtml(8)}</td></tr>`,
    '</table>',
    `<p><sub><b>${status}</b>${by} · games: <code>${gamesPlayed}</code> · <a href="${resetUrl}">↻ New Game</a></sub></p>`,
    '</div>',
    '<!-- TTT:END -->',
  ].join('\n');
}

const title = (process.env.ISSUE_TITLE || '').trim().toLowerCase();
const actor = (process.env.ISSUE_ACTOR || 'visitor').trim();
const state = JSON.parse(fs.readFileSync(STATE_PATH, 'utf8'));

if (title === 'ttt:reset') {
  state.board = Array(9).fill(null);
  state.status = 'Fresh board! Your turn (X) — click any tile';
  state.lastPlayer = actor;
} else if (title.startsWith('ttt:move:')) {
  const idx = Number.parseInt(title.split(':')[2], 10);
  const alreadyOver = checkWinner(state.board) !== null;

  if (!alreadyOver && Number.isInteger(idx) && idx >= 0 && idx <= 8 && state.board[idx] === null) {
    state.board[idx] = 'X';
    state.lastPlayer = actor;

    let result = checkWinner(state.board);
    if (!result) {
      const botIdx = pickBotMove(state.board);
      if (botIdx !== -1) state.board[botIdx] = 'O';
      result = checkWinner(state.board);
    }

    if (result === 'X') {
      state.status = `X wins! GG @${actor}`;
      state.gamesPlayed += 1;
    } else if (result === 'O') {
      state.status = 'Bot (O) wins — hit New Game for a rematch';
      state.gamesPlayed += 1;
    } else if (result === 'DRAW') {
      state.status = 'Draw! Hit New Game to play again';
      state.gamesPlayed += 1;
    } else {
      state.status = 'Your turn (X) — click any tile to play';
    }
  }
}

fs.writeFileSync(STATE_PATH, JSON.stringify(state, null, 2) + '\n');

const readme = fs.readFileSync(README_PATH, 'utf8');
const updated = readme.replace(/<!-- TTT:START -->[\s\S]*?<!-- TTT:END -->/, renderBoard(state));
fs.writeFileSync(README_PATH, updated);

