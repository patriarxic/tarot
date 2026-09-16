import type { ITarotCardBackCover, ITarotCardPosition } from "@/types";

export const CARD_BACK_COVERS: Record<ITarotCardPosition, ITarotCardBackCover> =
  {
    0: {
      position: 0,
      category: "problem",
      imagePath: "/images/card-backs/problem.webp",
    },
    1: {
      position: 1,
      category: "prediction",
      imagePath: "/images/card-backs/prediction.webp",
    },
    2: {
      position: 2,
      category: "solution",
      imagePath: "/images/card-backs/solution.webp",
    },
  };

export const getBackCoverImage = (position: ITarotCardPosition): string => {
  return CARD_BACK_COVERS[position].imagePath;
};

export const getCategoryForPosition = (
  position: ITarotCardPosition
): string => {
  return CARD_BACK_COVERS[position].category;
};
