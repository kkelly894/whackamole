import { useState } from "react";

export default function App() {
  const [gameStart, setGameStart] = useState(false);
  const [score, setScore] = useState(0);
  const holes = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  const [moleInHole, setMoleInHole] = useState(Math.floor(Math.random() * 9));
  const [molePosition, setMolePosition] = useState(
    Math.floor(Math.random() * 9),
  );

  function whackIt() {
    console.log("Get rekt");
    setScore(score + 1);
  }

  if (!gameStart) {
    return (
      <>
        <h1>Whack A Mole</h1>

        <p>Hit the mole to win big!</p>

        <button
          onClick={() => {
            console.log("Clicked");
            setGameStart(true);
          }}
        >
          Play
        </button>
      </>
    );
  }

  return (
    <>
      <h2>Score: {score}</h2>
      <div>
        {holes.map((hole) => (
          <button key={hole}>{hole === molePosition ? "🐸" : "Hole"}</button>
        ))}
      </div>
    </>
  );
}
/* see if i can make the play button look like a quarter drop from an arcade machine */
