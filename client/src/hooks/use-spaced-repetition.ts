import { useState, useEffect, useMemo } from 'react';
import { FlashcardData } from '@/components/ui/flashcard';

// Intervalle de répétition en jours selon la difficulté
const REPETITION_INTERVALS = {
  easy: 7, // 7 jours pour les cartes faciles
  medium: 3, // 3 jours pour les cartes moyennes
  hard: 1, // 1 jour pour les cartes difficiles
};

// Nombre maximum de cartes à réviser par jour
const MAX_CARDS_PER_DAY = 20;

interface SpacedRepetitionHook {
  cards: FlashcardData[];
  dueCards: FlashcardData[];
  currentCard: FlashcardData | null;
  currentCardIndex: number;
  isLast: boolean;
  isFirst: boolean;
  nextCard: () => void;
  previousCard: () => void;
  updateCardDifficulty: (id: string, difficulty: "easy" | "medium" | "hard") => void;
  getCardsByDifficulty: (difficulty: "easy" | "medium" | "hard") => FlashcardData[];
}

export function useSpacedRepetition(cards: FlashcardData[]): SpacedRepetitionHook {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [reviewedCards, setReviewedCards] = useState<string[]>([]);
  
  // Filtrer les cartes dues aujourd'hui
  const dueCards = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // Cartes jamais révisées ou dont la date de révision est aujourd'hui ou avant
    const allDueCards = cards.filter(card => 
      !card.nextReview || new Date(card.nextReview) <= today
    );
    
    // Si nous avons plus de cartes que le maximum par jour, on limite
    return allDueCards.slice(0, MAX_CARDS_PER_DAY);
  }, [cards]);
  
  // Déterminer si nous sommes au début ou à la fin des cartes
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === dueCards.length - 1;
  
  // Carte courante
  const currentCard = dueCards[currentIndex] || null;
  
  // Navigation entre les cartes
  const nextCard = () => {
    if (!isLast) {
      setCurrentIndex(prev => prev + 1);
    }
  };
  
  const previousCard = () => {
    if (!isFirst) {
      setCurrentIndex(prev => prev - 1);
    }
  };
  
  // Mise à jour de la difficulté d'une carte
  const updateCardDifficulty = (id: string, difficulty: "easy" | "medium" | "hard") => {
    if (!reviewedCards.includes(id)) {
      setReviewedCards(prev => [...prev, id]);
    }
    
    // Calculer la prochaine date de révision
    const nextDate = new Date();
    nextDate.setDate(nextDate.getDate() + REPETITION_INTERVALS[difficulty]);
    
    // Mise à jour des propriétés de la carte pour la répétition espacée
    // (Ces modifications seront gérées par le composant parent)
    // Le state local ne fait que suivre les cartes déjà révisées
  };
  
  // Filtres pour les cartes
  const getCardsByDifficulty = (difficulty: "easy" | "medium" | "hard") => {
    return cards.filter(card => card.difficulty === difficulty);
  };
  
  const getReviewedCards = () => {
    return cards.filter(card => reviewedCards.includes(card.id) || 
      (card.repetitionCount && card.repetitionCount > 0));
  };
  
  const getUnreviewedCards = () => {
    return cards.filter(card => !reviewedCards.includes(card.id) && 
      (!card.repetitionCount || card.repetitionCount === 0));
  };
  
  return {
    cards,
    dueCards,
    currentCard,
    currentCardIndex: currentIndex,
    isFirst,
    isLast,
    nextCard,
    previousCard,
    updateCardDifficulty,
    getCardsByDifficulty
  };
}