import { useGame } from "../context/GameContext";

export default function Frog() {
  const { whackIt } = useGame();
  return <button className="mole" onClick={whackIt}></button>;
}
