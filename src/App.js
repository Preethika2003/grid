import React, { useRef, useEffect, useState } from "react";

const GRID_SIZE = 10; // 10x10 grid
const CELL_SIZE = 40; // pixels per cell

export default function App() {
  const canvasRef = useRef(null);
  const [selectedCells, setSelectedCells] = useState(new Set());

  // Draw grid
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let row = 0; row < GRID_SIZE; row++) {
      for (let col = 0; col < GRID_SIZE; col++) {
        const cellKey = `${row},${col}`;
        const x = col * CELL_SIZE;
        const y = row * CELL_SIZE;

        // Fill if selected
        if (selectedCells.has(cellKey)) {
          ctx.fillStyle = "#4ade80"; // green
          ctx.fillRect(x, y, CELL_SIZE, CELL_SIZE);
        }

        // Draw border
        ctx.strokeStyle = "#1f2937"; // gray
        ctx.strokeRect(x, y, CELL_SIZE, CELL_SIZE);
      }
    }
  }, [selectedCells]);

  // Handle click
  const handleClick = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const col = Math.floor(x / CELL_SIZE);
    const row = Math.floor(y / CELL_SIZE);
    const cellKey = `${row},${col}`;

    setSelectedCells((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(cellKey)) newSet.delete(cellKey);
      else newSet.add(cellKey);
      return newSet;
    });
  };

  return (
    <div className="flex flex-col items-center mt-10">
      <h1 className="text-2xl font-bold mb-4">
        React Matrix/Grid Visualization
      </h1>
      <canvas
        ref={canvasRef}
        width={GRID_SIZE * CELL_SIZE}
        height={GRID_SIZE * CELL_SIZE}
        onClick={handleClick}
        style={{ border: "2px solid black", cursor: "pointer" }}
      />
      <p className="mt-4 text-gray-600">Click cells to toggle selection ✅</p>
    </div>
  );
}
