"use client";

import { useState } from "react";
import type { ITarotCardData, ITarotTriplet } from "@/types";

export const useCardSelection = () => {
  const [selectedCards, setSelectedCards] = useState<ITarotCardData[]>([]);
  const [isDrawing, setIsDrawing] = useState(false);

  const drawCards = (triplets: ITarotTriplet[]) => {
    setIsDrawing(true);

    setTimeout(() => {
      // Pick one random triplet
      const randomTriplet =
        triplets[Math.floor(Math.random() * triplets.length)];

      if (randomTriplet && randomTriplet.cards) {
        setSelectedCards(randomTriplet.cards);
      }

      setIsDrawing(false);
    }, 1000);
  };

  const clearCards = () => setSelectedCards([]);

  return { selectedCards, isDrawing, drawCards, clearCards };
};
