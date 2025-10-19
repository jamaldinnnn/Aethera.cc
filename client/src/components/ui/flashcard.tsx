import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronRight, ChevronLeft, Bookmark, Clock, Sparkles, Brain, CheckCircle2 } from "lucide-react";

export interface FlashcardData {
  id: string;
  question: string;
  answer: string;
  difficulty: "easy" | "medium" | "hard";
  lastReviewed?: Date;
  nextReview?: Date;
  repetitionCount?: number;
  xpRewarded?: boolean; // Indique si la carte a déjà donné de l'XP
}

interface FlashcardProps {
  card: FlashcardData;
  onNext?: () => void;
  onPrevious?: () => void;
  onDifficultyChange?: (id: string, difficulty: "easy" | "medium" | "hard") => void;
  showNavigation?: boolean;
  isLast?: boolean;
  isFirst?: boolean;
}

export function Flashcard({
  card,
  onNext,
  onPrevious,
  onDifficultyChange,
  showNavigation = true,
  isLast = false,
  isFirst = false,
}: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  
  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };
  
  const handleNext = () => {
    setIsFlipped(false);
    if (onNext) onNext();
  };
  
  const handlePrevious = () => {
    setIsFlipped(false);
    if (onPrevious) onPrevious();
  };
  
  const handleDifficultyChange = (difficulty: "easy" | "medium" | "hard") => {
    if (onDifficultyChange) {
      // Réinitialiser l'état à non-retourné avant d'appeler le callback
      setIsFlipped(false);
      onDifficultyChange(card.id, difficulty);
    }
  };
  
  return (
    <div className="w-full max-w-md mx-auto perspective-1000">
      <div 
        className={`relative w-full transition-transform duration-500 transform-style-3d cursor-pointer min-h-[250px] ${
          isFlipped ? "rotate-y-180" : ""
        }`}
        onClick={handleFlip}
      >
        {/* Front side */}
        <Card className={`absolute w-full h-full backface-hidden shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-opacity-30 ${
          card.difficulty === "easy" ? "border-green-300" : 
          card.difficulty === "medium" ? "border-yellow-300" : 
          "border-pink-300"
        } ${isFlipped ? "hidden" : ""}`}>
          <CardContent className="p-6 flex flex-col justify-between h-full">
            <div className="flex justify-between items-start mb-4">
              <div className="text-xs flex items-center font-medium text-purple-500">
                <Brain className="h-3 w-3 mr-1" />
                {card.repetitionCount || 0} révisions
              </div>
              {card.nextReview && (
                <div className="text-xs flex items-center font-medium text-indigo-500">
                  <Clock className="h-3 w-3 mr-1" />
                  {new Date(card.nextReview).toLocaleDateString()}
                </div>
              )}
            </div>
            
            <div className="text-center my-8 flex-grow flex items-center justify-center">
              <p className="text-lg font-medium">{card.question}</p>
            </div>
            
            <div className="text-center text-sm flex justify-center items-center text-indigo-600 font-medium">
              <Sparkles className="h-4 w-4 mr-1 text-amber-500 animate-pulse" />
              Cliquez pour révéler
            </div>
          </CardContent>
        </Card>
        
        {/* Back side */}
        <Card className={`absolute w-full h-full backface-hidden rotate-y-180 shadow-lg border-2 border-opacity-50 ${
          card.difficulty === "easy" ? "border-green-400 bg-green-50" : 
          card.difficulty === "medium" ? "border-yellow-400 bg-yellow-50" : 
          "border-pink-400 bg-pink-50"
        } ${isFlipped ? "" : "hidden"}`}>
          <CardContent className="p-6 flex flex-col justify-between h-full">
            <div className="text-center my-4 flex-grow flex items-center justify-center">
              <p className="text-lg">{card.answer}</p>
            </div>
            
            <div className="flex justify-center space-x-2 mb-4">
              <Button 
                size="sm" 
                variant="outline" 
                className="border-red-500 text-red-500 hover:bg-red-50 hover:scale-105 transition-transform"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDifficultyChange("hard");
                }}
              >
                <Brain className="h-4 w-4 mr-1 animate-pulse" />
                Difficile
              </Button>
              <Button 
                size="sm" 
                variant="outline" 
                className="border-yellow-500 text-yellow-500 hover:bg-yellow-50 hover:scale-105 transition-transform"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDifficultyChange("medium");
                }}
              >
                <CheckCircle2 className="h-4 w-4 mr-1" />
                Moyen
              </Button>
              <Button 
                size="sm" 
                variant="outline" 
                className="border-green-500 text-green-500 hover:bg-green-50 hover:scale-105 transition-transform"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDifficultyChange("easy");
                }}
              >
                <Sparkles className="h-4 w-4 mr-1" />
                Facile
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {showNavigation && (
        <div className="flex justify-between mt-4">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={handlePrevious}
            disabled={isFirst}
            className="border-indigo-300 text-indigo-600 hover:bg-indigo-50 transition-all duration-300 hover:scale-105"
          >
            <ChevronLeft className="h-4 w-4 mr-1" />
            Précédent
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={handleNext}
            disabled={isLast}
            className="border-indigo-300 text-indigo-600 hover:bg-indigo-50 transition-all duration-300 hover:scale-105"
          >
            Suivant
            <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
      )}
    </div>
  );
}

export default Flashcard;