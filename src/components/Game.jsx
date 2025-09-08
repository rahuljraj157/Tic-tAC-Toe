
import React, { useState } from "react";
import Board from "./Board";

function Game() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true); // true = client turn

  function calculateWinner(squares) {
    const lines = [
      [0,1,2],[3,4,5],[6,7,8],  // rows
      [0,3,6],[1,4,7],[2,5,8],  // cols
      [0,4,8],[2,4,6]           // diagonals
    ];
    for (let [a,b,c] of lines) {
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return { winner: squares[a], line: [a,b,c] };
      }
    }
    return null;
  }

  function handleClick(i) {
    const result = calculateWinner(squares);
    if (squares[i] || result || !xIsNext) return;

    const nextSquares = squares.slice();
    nextSquares[i] = "X"; // client move
    setSquares(nextSquares);
    setXIsNext(false);

    setTimeout(() => {
      systemMove(nextSquares);
    }, 500);
  }

  function systemMove(currentSquares) {
    if (calculateWinner(currentSquares)) return;

    const emptySquares = currentSquares
      .map((val, idx) => (val === null ? idx : null))
      .filter((val) => val !== null);

    if (emptySquares.length === 0) return;

    const randomIndex = emptySquares[Math.floor(Math.random() * emptySquares.length)];
    currentSquares[randomIndex] = "O";
    setSquares([...currentSquares]);
    setXIsNext(true);
  }

  function restartGame() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  const result = calculateWinner(squares);

  let status;
  if (result) {
    status = result.winner === "X" ? "🎉 You Win!" : "🤖 Computer Wins!";
  } else if (squares.every(Boolean)) {
    status = "It's a Draw!";
  } else {
    status = xIsNext ? "Your Turn (X)" : "Computer's Turn (O)";
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <h1 className="text-3xl font-bold">Tic Tac Toe</h1>
      <Board squares={squares} onClick={handleClick} winningLine={result?.line} />
      <div className="mt-2 text-lg font-semibold">{status}</div>

      {/* Restart button */}
      <button
        onClick={restartGame}
        className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded text-white font-semibold"
      >
        Restart Game
      </button>
    </div>
  );
}

export default Game;
