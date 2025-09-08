import React from "react";
import Square from "./Square";

function Board({ squares, onClick, winningLine }) {
  return (
    <div className="relative grid grid-cols-3 gap-2">
      {squares.map((value, i) => {
        const highlight = winningLine?.includes(i);
        return (
          <Square key={i} value={value} onClick={() => onClick(i)} highlight={highlight} />
        );
      })}
    </div>
  );
}

export default Board;
