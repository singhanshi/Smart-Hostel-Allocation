import { useState } from "react";
import { FINISH_LINE, STEP } from "../utils/constants";

export default function useGameLogic() {
  const [car1, setCar1] = useState(0);
  const [car2, setCar2] = useState(0);

  const moveCar = (player) => {
    if (car1 >= FINISH_LINE || car2 >= FINISH_LINE) return;

    if (player === 1) {
      setCar1((prev) => Math.min(prev + STEP, 100));
    } else {
      setCar2((prev) => Math.min(prev + STEP, 100));
    }
  };

  const winner =
    car1 >= FINISH_LINE
      ? "🏆 Player 1 Wins!"
      : car2 >= FINISH_LINE
      ? "🏆 Player 2 Wins!"
      : null;

  const resetGame = () => {
    setCar1(0);
    setCar2(0);
  };

  return {
    car1,
    car2,
    moveCar,
    winner,
    resetGame
  };
}
