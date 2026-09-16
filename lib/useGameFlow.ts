"use client";

import { useState, useEffect } from "react";

export type GamePhase = "idle" | "dealing" | "flipping" | "interactive";

export const useGameFlow = () => {
  const [gamePhase, setGamePhase] = useState<GamePhase>("idle");

  useEffect(() => {
    if (gamePhase === "dealing") {
      setTimeout(() => setGamePhase("flipping"), 3000);
    } else if (gamePhase === "flipping") {
      setTimeout(() => setGamePhase("interactive"), 3000);
    }
  }, [gamePhase]);

  return {
    gamePhase,
    startDealing: () => setGamePhase("dealing"),
    reset: () => setGamePhase("idle"),
  };
};
