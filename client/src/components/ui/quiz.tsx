import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { ChevronRight, ChevronLeft, Check, X } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { QuizData, QuizQuestion, QuizOption } from "@shared/schema";

interface QuizProps {
  quizData: QuizData;
  onComplete?: (score: number, totalQuestions: number) => void;
}

export function Quiz({ quizData, onComplete }: QuizProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string | string[]>>({});
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  
  const currentQuestion = quizData.questions[currentQuestionIndex];
  
  const handleSingleAnswerSelect = (value: string) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestion.id]: value
    });
  };
  
  const handleMultipleAnswerSelect = (value: string) => {
    const currentSelections = (selectedAnswers[currentQuestion.id] as string[]) || [];
    
    if (currentSelections.includes(value)) {
      setSelectedAnswers({
        ...selectedAnswers,
        [currentQuestion.id]: currentSelections.filter(item => item !== value)
      });
    } else {
      setSelectedAnswers({
        ...selectedAnswers,
        [currentQuestion.id]: [...currentSelections, value]
      });
    }
  };
  
  const isAnswerCorrect = (): boolean => {
    const selectedAnswer = selectedAnswers[currentQuestion.id];
    
    if (!selectedAnswer) return false;
    
    if (currentQuestion.type === 'multiple-choice') {
      if (Array.isArray(currentQuestion.correctAnswer)) {
        if (!Array.isArray(selectedAnswer)) return false;
        
        // Vérifier que toutes les bonnes réponses sont sélectionnées
        if (selectedAnswer.length !== currentQuestion.correctAnswer.length) return false;
        
        return currentQuestion.correctAnswer.every(answer => 
          selectedAnswer.includes(answer)
        );
      } else {
        return selectedAnswer === currentQuestion.correctAnswer;
      }
    } else if (currentQuestion.type === 'true-false') {
      return selectedAnswer === currentQuestion.correctAnswer;
    }
    
    return false;
  };
  
  const handleSubmitAnswer = () => {
    if (!selectedAnswers[currentQuestion.id]) return;
    
    setIsAnswerSubmitted(true);
    
    if (isAnswerCorrect()) {
      setScore(prevScore => prevScore + currentQuestion.points);
    }
  };
  
  const handleNextQuestion = () => {
    setIsAnswerSubmitted(false);
    
    if (currentQuestionIndex < quizData.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setIsCompleted(true);
      if (onComplete) {
        onComplete(score, quizData.questions.reduce((sum, q) => sum + q.points, 0));
      }
    }
  };
  
  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      setIsAnswerSubmitted(selectedAnswers[quizData.questions[currentQuestionIndex - 1].id] !== undefined);
    }
  };
  
  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setIsAnswerSubmitted(false);
    setScore(0);
    setIsCompleted(false);
  };
  
  if (isCompleted) {
    const totalPoints = quizData.questions.reduce((sum, q) => sum + q.points, 0);
    const percentageScore = Math.round((score / totalPoints) * 100);
    
    return (
      <Card className="w-full max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle>Quiz terminé !</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center mb-6">
            <div className="text-4xl font-bold text-primary mb-2">{percentageScore}%</div>
            <p className="text-neutral-600">Votre score: {score} / {totalPoints} points</p>
          </div>
          
          <Progress value={percentageScore} className="h-2 mb-6" />
          
          <div className="space-y-4">
            {percentageScore >= 80 && (
              <div className="bg-green-50 border border-green-200 rounded-md p-4 text-green-800">
                <h3 className="font-medium mb-1 flex items-center"><Check className="h-4 w-4 mr-2" /> Excellent travail !</h3>
                <p className="text-sm">Vous avez obtenu un excellent score. Vous maîtrisez bien ce sujet.</p>
              </div>
            )}
            
            {percentageScore >= 60 && percentageScore < 80 && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4 text-yellow-800">
                <h3 className="font-medium mb-1">Bon travail</h3>
                <p className="text-sm">Vous avez de bonnes connaissances, mais il y a encore de la place pour l'amélioration.</p>
              </div>
            )}
            
            {percentageScore < 60 && (
              <div className="bg-red-50 border border-red-200 rounded-md p-4 text-red-800">
                <h3 className="font-medium mb-1 flex items-center"><X className="h-4 w-4 mr-2" /> Continuez à pratiquer</h3>
                <p className="text-sm">Ce sujet nécessite plus de révision. N'hésitez pas à revoir le matériel du cours.</p>
              </div>
            )}
          </div>
        </CardContent>
        <CardFooter className="flex justify-center">
          <Button onClick={resetQuiz}>Recommencer le quiz</Button>
        </CardFooter>
      </Card>
    );
  }
  
  return (
    <Card className="w-full max-w-3xl mx-auto">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle>Question {currentQuestionIndex + 1} sur {quizData.questions.length}</CardTitle>
          <div className="text-sm text-neutral-500">Points: {currentQuestion.points}</div>
        </div>
        <Progress 
          value={(currentQuestionIndex / quizData.questions.length) * 100} 
          className="h-1 mt-2"
        />
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="text-lg font-medium mb-4">{currentQuestion.text}</h3>
          
          {currentQuestion.type === "multiple-choice" && !Array.isArray(currentQuestion.correctAnswer) && (
            <RadioGroup 
              value={selectedAnswers[currentQuestion.id] as string || ""}
              onValueChange={handleSingleAnswerSelect}
              disabled={isAnswerSubmitted}
            >
              <div className="space-y-2">
                {currentQuestion.options?.map((option) => (
                  <div key={option.id} className="flex items-center space-x-2">
                    <RadioGroupItem 
                      value={option.id} 
                      id={option.id} 
                      disabled={isAnswerSubmitted}
                    />
                    <Label 
                      htmlFor={option.id}
                      className={`${
                        isAnswerSubmitted && option.id === currentQuestion.correctAnswer 
                          ? "text-green-600 font-medium" 
                          : isAnswerSubmitted && option.id === selectedAnswers[currentQuestion.id]
                            ? "text-red-600"
                            : ""
                      }`}
                    >
                      {option.text}
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
          )}
          
          {currentQuestion.type === "multiple-choice" && Array.isArray(currentQuestion.correctAnswer) && (
            <div className="space-y-2">
              {currentQuestion.options?.map((option) => (
                <div key={option.id} className="flex items-start space-x-2">
                  <Checkbox 
                    id={option.id}
                    checked={Array.isArray(selectedAnswers[currentQuestion.id]) && 
                      (selectedAnswers[currentQuestion.id] as string[])?.includes(option.id)}
                    onCheckedChange={(checked) => {
                      if (checked) handleMultipleAnswerSelect(option.id);
                      else handleMultipleAnswerSelect(option.id);
                    }}
                    disabled={isAnswerSubmitted}
                  />
                  <Label 
                    htmlFor={option.id}
                    className={`${
                      isAnswerSubmitted && currentQuestion.correctAnswer.includes(option.id)
                        ? "text-green-600 font-medium"
                        : isAnswerSubmitted && Array.isArray(selectedAnswers[currentQuestion.id]) && 
                          (selectedAnswers[currentQuestion.id] as string[])?.includes(option.id) &&
                          !currentQuestion.correctAnswer.includes(option.id)
                          ? "text-red-600"
                          : ""
                    }`}
                  >
                    {option.text}
                  </Label>
                </div>
              ))}
            </div>
          )}
          
          {currentQuestion.type === "true-false" && (
            <RadioGroup 
              value={selectedAnswers[currentQuestion.id] as string || ""}
              onValueChange={handleSingleAnswerSelect}
              disabled={isAnswerSubmitted}
            >
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="true" id={`${currentQuestion.id}-true`} disabled={isAnswerSubmitted} />
                  <Label 
                    htmlFor={`${currentQuestion.id}-true`}
                    className={`${
                      isAnswerSubmitted && currentQuestion.correctAnswer === "true" 
                        ? "text-green-600 font-medium" 
                        : isAnswerSubmitted && selectedAnswers[currentQuestion.id] === "true" && currentQuestion.correctAnswer !== "true"
                          ? "text-red-600"
                          : ""
                    }`}
                  >
                    Vrai
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="false" id={`${currentQuestion.id}-false`} disabled={isAnswerSubmitted} />
                  <Label 
                    htmlFor={`${currentQuestion.id}-false`}
                    className={`${
                      isAnswerSubmitted && currentQuestion.correctAnswer === "false" 
                        ? "text-green-600 font-medium" 
                        : isAnswerSubmitted && selectedAnswers[currentQuestion.id] === "false" && currentQuestion.correctAnswer !== "false"
                          ? "text-red-600"
                          : ""
                    }`}
                  >
                    Faux
                  </Label>
                </div>
              </div>
            </RadioGroup>
          )}
        </div>
        
        {isAnswerSubmitted && (
          <div className={`p-4 rounded-md ${isAnswerCorrect() ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
            <h4 className={`font-medium mb-1 ${isAnswerCorrect() ? 'text-green-700' : 'text-red-700'}`}>
              {isAnswerCorrect() ? 'Correct!' : 'Incorrect.'}
            </h4>
            <p className={`text-sm ${isAnswerCorrect() ? 'text-green-600' : 'text-red-600'}`}>
              {currentQuestion.explanation}
            </p>
          </div>
        )}
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button 
          variant="outline" 
          onClick={handlePreviousQuestion} 
          disabled={currentQuestionIndex === 0}
        >
          <ChevronLeft className="h-4 w-4 mr-1" />
          Précédent
        </Button>
        
        <div>
          {!isAnswerSubmitted ? (
            <Button 
              onClick={handleSubmitAnswer}
              disabled={!selectedAnswers[currentQuestion.id]}
            >
              Vérifier
            </Button>
          ) : (
            <Button 
              onClick={handleNextQuestion}
            >
              {currentQuestionIndex === quizData.questions.length - 1 ? (
                'Terminer'
              ) : (
                <>
                  Suivant
                  <ChevronRight className="h-4 w-4 ml-1" />
                </>
              )}
            </Button>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}

export default Quiz;