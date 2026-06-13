import { useGame } from "./context/GameContext";

import Homescreen from "./components/HomeScreen";
import LogJam from "./components/LogJam";

export default function App() {
  const { gameStart, startGame, rageQuit, whackIt } = useGame();

  if (!gameStart) {
    return <Homescreen startGame={startGame} />;
  }

  return <LogJam />;
}
/* see if i can make the play button look like a quarter drop from an arcade machine */
