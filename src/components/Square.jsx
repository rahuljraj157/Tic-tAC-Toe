import React from "react";

function Square({ value, onClick, highlight }) {
  return (
    <button
      className={`w-20 h-20 border-2 border-gray-500 text-2xl font-bold flex items-center justify-center rounded 
        ${highlight ? "bg-green-600 text-white" : "bg-gray-800 hover:bg-gray-700"}`}
      onClick={onClick}
    >
      {value}
    </button>
  );
}

export default Square;
