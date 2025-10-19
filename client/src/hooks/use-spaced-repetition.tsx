import { useState, useEffect } from "react";
import { FlashcardData } from "@/components/ui/flashcard";

// Fonction d'algorithme de répétition espacée basée sur SM-2 (SuperMemo 2)
function calculateNextReview(difficulty: "easy" | "medium" | "hard", repetitionCount: number): { days: number, newRepetitionCount: number } {
  switch (difficulty) {
    case "easy":
      if (repetitionCount <= 1) return { days: 1, newRepetitionCount: repetitionCount + 1 };
      if (repetitionCount === 2) return { days: 3, newRepetitionCount: repetitionCount + 1 };
      if (repetitionCount === 3) return { days: 7, newRepetitionCount: repetitionCount + 1 };
      if (repetitionCount === 4) return { days: 14, newRepetitionCount: repetitionCount + 1 };
      return { days: 30, newRepetitionCount: repetitionCount + 1 };
      
    case "medium":
      if (repetitionCount <= 1) return { days: 1, newRepetitionCount: repetitionCount + 1 };
      if (repetitionCount === 2) return { days: 2, newRepetitionCount: repetitionCount + 1 };
      if (repetitionCount === 3) return { days: 5, newRepetitionCount: repetitionCount + 1 };
      if (repetitionCount === 4) return { days: 10, newRepetitionCount: repetitionCount + 1 };
      return { days: 21, newRepetitionCount: repetitionCount + 1 };
      
    case "hard":
      return { days: 1, newRepetitionCount: 1 }; // On recommence le processus pour les cartes difficiles
  }
}

export function useSpacedRepetition(initialCards: FlashcardData[]) {
  const [cards, setCards] = useState<FlashcardData[]>(initialCards);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [dueCards, setDueCards] = useState<FlashcardData[]>([]);
  
  // Initialisation et chargement des cartes dues
  useEffect(() => {
    // Vérification des cartes dues (aujourd'hui ou avant)
    const now = new Date();
    const due = initialCards.filter(card => {
      if (!card.nextReview) return true; // Les cartes sans date sont toujours dues
      return new Date(card.nextReview) <= now;
    });
    
    setDueCards(due);
    setCards(initialCards);
  }, [initialCards]);
  
  // Naviguer vers la carte suivante
  const nextCard = () => {
    if (currentCardIndex < dueCards.length - 1) {
      setCurrentCardIndex(currentCardIndex + 1);
    }
  };
  
  // Naviguer vers la carte précédente
  const previousCard = () => {
    if (currentCardIndex > 0) {
      setCurrentCardIndex(currentCardIndex - 1);
    }
  };
  
  // Mettre à jour la difficulté et calculer la prochaine date de révision
  const updateCardDifficulty = (id: string, difficulty: "easy" | "medium" | "hard") => {
    setCards(prevCards => {
      return prevCards.map(card => {
        if (card.id !== id) return card;
        
        const repetitionCount = card.repetitionCount || 0;
        const { days, newRepetitionCount } = calculateNextReview(difficulty, repetitionCount);
        
        const nextReview = new Date();
        nextReview.setDate(nextReview.getDate() + days);
        
        return {
          ...card,
          difficulty,
          lastReviewed: new Date(),
          nextReview,
          repetitionCount: newRepetitionCount
        };
      });
    });
    
    // Passer à la prochaine carte
    nextCard();
  };
  
  return {
    cards,
    dueCards,
    currentCard: dueCards[currentCardIndex],
    currentCardIndex,
    isLast: currentCardIndex === dueCards.length - 1,
    isFirst: currentCardIndex === 0,
    nextCard,
    previousCard,
    updateCardDifficulty
  };
}

export default useSpacedRepetition;