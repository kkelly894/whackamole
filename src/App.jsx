import { useState } from "react";

export default function App() {
  const [gameStart, setGameStart] = useState(false);
  const [score, setScore] = useState(0);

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
      <h2>The games have begun!</h2>
      <p>How many moles will you whack?</p>
    </>
  );
}
/* see if i can make the play button look like a quarter drop from an arcade machine */
