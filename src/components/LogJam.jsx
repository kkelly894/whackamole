import { useGame } from "../context/GameContext";
import Log from "./Log";

export default function LogJam() {
  const { score, rageQuit } = useGame();

  const holes = [0, 1, 2, 3, 4, 5, 6, 7, 8];

  return (
    <div className="game-container">
      <h1>Frogs in a Log</h1>

      <button onClick={rageQuit}>Rage quit here. Run like baby!</button>

      <h2>Frogs Got: {score}</h2>

      <div className="log-jam">
        {holes.map((hole) => (
          <Log key={hole} hole={hole} />
        ))}
      </div>
    </div>
  );
}
