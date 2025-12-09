import React from 'react';

const GameBoard = ({ boardSize, snake, food }) => {
  const { width, height } = boardSize;

  // Create grid
  const grid = [];
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let type = 'empty';
      const isFood = food.x === x && food.y === y;
      const isSnakeHead = snake[0].x === x && snake[0].y === y;
      const isSnakeBody = snake.slice(1).some(segment => segment.x === x && segment.y === y);

      if (isFood) type = 'food';
      else if (isSnakeHead) type = 'snake-head';
      else if (isSnakeBody) type = 'snake-body';

      grid.push(
        <div
          key={`${x}-${y}`}
          className={`cell ${type}`}
          style={{
            gridColumnStart: x + 1,
            gridRowStart: y + 1,
          }}
        />
      );
    }
  }

  return (
    <div
      className="game-board"
      style={{
        gridTemplateColumns: `repeat(${width}, 20px)`,
        gridTemplateRows: `repeat(${height}, 20px)`,
        width: `${width * 20}px`,
        height: `${height * 20}px`,
      }}
    >
      {grid}
    </div>
  );
};

export default GameBoard;
