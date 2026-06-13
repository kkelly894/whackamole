import { createContext, useContext, useState } from "react";

const GameContext = createContext();

export function GameProvider({ children }) {
  const [gameStart, setGameStart] = useState(false);
  const [score, setScore] = useState(0);
  const [molePosition, setMolePosition] = useState(
    Math.floor(Math.random() * 9),
  );

  function whackIt() {
    setScore(score + 1);

    setMolePosition(Math.floor(Math.random() * 9));
  }

  function startGame() {
    setScore(0);

    setMolePosition(Math.floor(Math.random() * 9));

    setGameStart(true);
  }

  function rageQuit() {
    setGameStart(false);
  }

  return (
    <GameContext.Provider
      value={{
        gameStart,
        score,
        molePosition,
        startGame,
        rageQuit,
        whackIt,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  return useContext(GameContext);
}
