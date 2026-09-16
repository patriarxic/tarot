export type ITarotCardCategory = "problem" | "prediction" | "solution";

export type ITarotCardPosition = 0 | 1 | 2;

export interface ITarotCardData {
  id: number;
  name: string;
  meaning: string;
  category: ITarotCardCategory;
  description?: string;
  image?: string;
}

export interface ITarotTriplet {
  id: number;
  meaning?: string;
  product?: string;
  cards: ITarotCardData[];
}

export interface ITarotCardsData {
  triplets: ITarotTriplet[];
}

export interface ITarotCardBackCover {
  position: ITarotCardPosition;
  imagePath: string;
  category: ITarotCardCategory;
}
