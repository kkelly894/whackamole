import Frog from "./Frog";
import { useGame } from "../context/GameContext";

export default function Log({ hole }) {
  const { molePosition } = useGame();
  if (hole === molePosition) {
    return <Frog />;
  }

  return <button className="hole"></button>;
}
