import "../styles/Game.css";
import Road from "./RoadTEMP";
import Controls from "./Controls";
import useGameLogic from "../hooks/useGameLogic";

export default function Game() {
  const { car1, car2, moveCar, winner, resetGame } = useGameLogic();

  return (
    <div className="game">
      <h1>🏜 Desert PvP Race</h1>

      <Road car1={car1} car2={car2} />

      {!winner && (
        <Controls onMove={moveCar} disabled={false} />
      )}

      {winner && (
        <div className="winner">
          <h2>{winner}</h2>
          <button onClick={resetGame}>Restart</button>
        </div>
      )}
    </div>
  );
}

