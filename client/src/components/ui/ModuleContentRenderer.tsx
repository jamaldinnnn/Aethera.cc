import { useState, useEffect } from "react";
import { ContentBlock, ContentType, ModuleSection, QuizQuestion } from "@shared/schema";
import { Card, CardContent } from "./card";
import { RadioGroup, RadioGroupItem } from "./radio-group";
import { Label } from "./label";
import { Button } from "./button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./dialog";
import { CheckCircle, XCircle, RotateCcw, ChevronLeft, ChevronRight, Eye, EyeOff, ThumbsUp, ThumbsDown, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Progress } from "./progress";

interface ModuleContentRendererProps {
  section: ModuleSection;
  onComplete?: () => void;
  onScoreUpdate?: (score: number) => void;
}

export function ModuleContentRenderer({ section, onComplete, onScoreUpdate }: ModuleContentRendererProps) {
  const [currentBlockIndex, setCurrentBlockIndex] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [showExplanation, setShowExplanation] = useState<Record<string, boolean>>({});
  const [currentSlide, setCurrentSlide] = useState(0);
  const [diagramSelection, setDiagramSelection] = useState<string | null>(null);

  const currentBlock = section.blocks[currentBlockIndex];
  const totalBlocks = section.blocks.length;

  const nextBlock = () => {
    if (currentBlockIndex < totalBlocks - 1) {
      setCurrentBlockIndex(currentBlockIndex + 1);
      window.scrollTo(0, 0);
    } else if (onComplete) {
      onComplete();
    }
  };

  const prevBlock = () => {
    if (currentBlockIndex > 0) {
      setCurrentBlockIndex(currentBlockIndex - 1);
      window.scrollTo(0, 0);
    }
  };

  const handleQuizAnswer = (questionId: string, answer: string) => {
    setQuizAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const toggleExplanation = (questionId: string) => {
    setShowExplanation(prev => ({
      ...prev,
      [questionId]: !prev[questionId]
    }));
  };

  const handleSubmitQuiz = () => {
    if (!currentBlock.quizData) return;

    let correctAnswers = 0;
    let totalPoints = 0;

    currentBlock.quizData.questions.forEach(question => {
      if (quizAnswers[question.id] === question.correctAnswer) {
        correctAnswers++;
        totalPoints += question.points;
      }
    });

    setQuizScore(totalPoints);
    setQuizSubmitted(true);

    if (onScoreUpdate) {
      onScoreUpdate(totalPoints);
    }
  };

  const resetQuiz = () => {
    setQuizAnswers({});
    setQuizSubmitted(false);
    setQuizScore(0);
    setShowExplanation({});
  };

  const handleDiagramElementClick = (elementId: string) => {
    setDiagramSelection(elementId);
  };

  // Fonction pour interpréter le contenu HTML
  const renderHTML = (html: string) => {
    return <div dangerouslySetInnerHTML={{ __html: html }} />;
  };

  // Rendu conditionnel selon le type de contenu
  const renderContent = (block: ContentBlock) => {
    switch (block.type) {
      case ContentType.TEXT:
        return (
          <div className="prose max-w-none">
            {renderHTML(block.content)}
          </div>
        );

      case ContentType.IMAGE:
        return (
          <div className="prose max-w-none">
            {renderHTML(block.content)}
            {block.imageUrl && (
              <div className="my-6 flex justify-center">
                <img 
                  src={block.imageUrl} 
                  alt={block.title || "Image descriptive"} 
                  className="rounded-lg max-h-96 object-contain"
                />
              </div>
            )}
          </div>
        );

      case ContentType.VIDEO:
        return (
          <div className="space-y-4">
            <div className="prose max-w-none">
              {renderHTML(block.content)}
            </div>
            {block.videoUrl && (
              <div className="aspect-w-16 aspect-h-9 my-6">
                <iframe 
                  src={block.videoUrl} 
                  title={block.title || "Vidéo éducative"} 
                  allowFullScreen
                  className="rounded-lg w-full h-full"
                ></iframe>
              </div>
            )}
          </div>
        );

      case ContentType.DIAGRAM:
        return (
          <div className="space-y-6">
            <div className="prose max-w-none">
              {renderHTML(block.content)}
            </div>
            {block.diagramData && (
              <div className="bg-white p-4 rounded-lg border shadow-sm">
                <div className="flex justify-center mb-4">
                  <img 
                    src="/images/OsBFI4d.png" 
                    alt="Diagramme de l'asthme" 
                    className="w-full max-w-4xl h-auto rounded-lg"
                  />
                </div>
                
                {/* Légende */}
                <div className="bg-gray-50 p-4 rounded-lg text-sm">
                  <h4 className="font-medium text-gray-800 mb-3">Légende / Legend:</h4>
                  <div className="space-y-2 text-gray-700">
                    <div><strong>FeNO:</strong> Fractional exhaled nitric oxide / Fraction d'oxyde nitrique exhalé</div>
                    <div><strong>IgE:</strong> Immunoglobulin E / Immunoglobuline E</div>
                    <div><strong>IL:</strong> Interleukin / Interleukine</div>
                    <div><strong>ILC2:</strong> Group 2 innate lymphoid cell / Cellules lymphoïdes innées de groupe 2</div>
                    <div><strong>TARC:</strong> Thymus and activation-regulated chemokine / Chimiokine régulée par le thymus et l'activation</div>
                    <div><strong>Th:</strong> T helper / Lymphocytes T auxiliaires</div>
                    <div><strong>TSLP:</strong> Thymic stromal lymphopoietin / Lymphopoïétine stromale thymique</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        );

      case ContentType.INTERACTIVE:
        return (
          <div className="space-y-4">
            <div className="prose max-w-none">
              {renderHTML(block.content)}
            </div>
          </div>
        );

      case ContentType.QUIZ:
        if (!block.quizData) return <p>Aucune donnée de quiz disponible.</p>;

        return (
          <div className="space-y-6">
            <div className="prose max-w-none mb-6">
              {renderHTML(block.content)}
            </div>

            {quizSubmitted ? (
              <div className="space-y-6">
                <div className="bg-gray-50 p-6 rounded-lg text-center">
                  <h3 className="text-xl font-medium mb-2">Résultats du quiz</h3>
                  <div className="flex justify-center items-center gap-4 mb-4">
                    <span className="text-3xl font-bold text-primary">{quizScore}</span>
                    <span className="text-gray-500">points obtenus</span>
                  </div>
                  <p className="mb-4">
                    Vous avez répondu correctement à {
                      block.quizData.questions.filter(q => quizAnswers[q.id] === q.correctAnswer).length
                    } questions sur {block.quizData.questions.length}.
                  </p>
                  <Button onClick={resetQuiz} variant="outline" className="mr-2">
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Réessayer
                  </Button>
                  <Button onClick={nextBlock}>
                    Continuer
                    <ChevronRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>

                <div className="space-y-4">
                  {block.quizData.questions.map((question, index) => {
                    const isCorrect = quizAnswers[question.id] === question.correctAnswer;
                    return (
                      <Card key={question.id} className={`
                        ${isCorrect ? 'border-green-300 bg-green-50' : 'border-red-300 bg-red-50'}
                      `}>
                        <CardContent className="pt-6 pb-20 md:pb-32 relative overflow-hidden">
                          <div className="flex flex-col items-start gap-4 mb-2 relative z-10">
                            <div className="w-full">
                              <h4 className="font-medium mb-1 text-center md:text-left">Question {index + 1}: {question.text}</h4>
                              <div className="ml-0 md:ml-1">
                                <p className="text-sm font-medium">
                                  Votre réponse: {
                                    question.options?.find(opt => opt.id === quizAnswers[question.id])?.text || quizAnswers[question.id]
                                  }
                                </p>
                                {!isCorrect && (
                                  <p className="text-sm font-medium text-green-600">
                                    Réponse correcte: {
                                      question.options?.find(opt => opt.id === question.correctAnswer)?.text || question.correctAnswer
                                    }
                                  </p>
                                )}
                              </div>
                            </div>
                            {/* Mobile character - centered and smaller */}
                            <div className="flex-shrink-0 self-center md:hidden">
                              {isCorrect ? (
                                <img 
                                  src="/images/correct.png" 
                                  alt="Correct" 
                                  className="w-32 h-32 object-contain"
                                />
                              ) : (
                                <img 
                                  src="/images/nuhuh.png" 
                                  alt="Incorrect" 
                                  className="w-32 h-32 object-contain"
                                />
                              )}
                            </div>
                          </div>
                          {/* Desktop character - positioned below text, large and clipped */}
                          <div className="hidden md:block absolute right-0 bottom-0 w-80 h-64 overflow-hidden">
                            {isCorrect ? (
                              <img 
                                src="/images/correct.png" 
                                alt="Correct" 
                                className="absolute bottom-0 right-0 w-96 h-96 object-contain transform -translate-x-5 translate-y-36"
                              />
                            ) : (
                              <img 
                                src="/images/nuhuh.png" 
                                alt="Incorrect" 
                                className="absolute bottom-0 right-0 w-96 h-96 object-contain transform -translate-x-5 translate-y-36"
                              />
                            )}
                          </div>

                          <div className="mt-4">
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button 
                                  variant="ghost" 
                                  size="sm" 
                                  className="text-gray-500 text-sm flex items-center"
                                >
                                  <Eye className="h-4 w-4 mr-1" />
                                  Voir l'explication
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-2xl">
                                <DialogHeader>
                                  <DialogTitle>Explication</DialogTitle>
                                </DialogHeader>
                                <div className="flex flex-col md:flex-row gap-4 items-start">
                                  <div className="flex-shrink-0 order-1 md:order-1 self-center md:self-start">
                                    <img 
                                      src="/images/expliqueme.png" 
                                      alt="Explication" 
                                      className="w-24 h-24 md:w-48 md:h-48 object-contain"
                                    />
                                  </div>
                                  <div className="flex-1 order-2 md:order-2">
                                    <p className="text-sm md:text-base leading-relaxed text-center md:text-left">{question.explanation}</p>
                                  </div>
                                </div>
                              </DialogContent>
                            </Dialog>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {block.quizData.questions.map((question, index) => (
                  <Card key={question.id} className="border-gray-200">
                    <CardContent className="pt-6">
                      <h4 className="font-medium text-lg mb-4">Question {index + 1}: {question.text}</h4>
                      <RadioGroup
                        value={quizAnswers[question.id] || ""}
                        onValueChange={(value) => handleQuizAnswer(question.id, value)}
                        className="space-y-2"
                      >
                        {question.options?.map(option => (
                          <div key={option.id} className="flex items-center space-x-2 p-2 rounded hover:bg-gray-50">
                            <RadioGroupItem 
                              value={option.id} 
                              id={`${question.id}-${option.id}`}
                            />
                            <Label 
                              htmlFor={`${question.id}-${option.id}`}
                              className="cursor-pointer flex-1"
                            >
                              {option.text}
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </CardContent>
                  </Card>
                ))}

                <div className="flex justify-end">
                  <Button 
                    onClick={handleSubmitQuiz}
                    disabled={block.quizData.questions.some(q => !quizAnswers[q.id])}
                  >
                    Soumettre mes réponses
                  </Button>
                </div>
              </div>
            )}
          </div>
        );

      default:
        return <p>Type de contenu non pris en charge.</p>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xl font-bold">{currentBlock.title}</h2>
        <div className="text-sm text-gray-500">
          {currentBlockIndex + 1} / {totalBlocks}
        </div>
      </div>

      <Progress 
        value={(currentBlockIndex / (totalBlocks - 1)) * 100} 
        className="h-2 mb-6" 
      />

      {renderContent(currentBlock)}

      <div className="flex flex-col sm:flex-row gap-3 sm:justify-between pt-4 border-t mt-6">
        <Button 
          variant="outline" 
          onClick={prevBlock}
          disabled={currentBlockIndex === 0}
          className="w-full sm:w-auto"
        >
          <ChevronLeft className="h-4 w-4 mr-2" />
          Précédent
        </Button>

        <Button 
          onClick={nextBlock}
          disabled={currentBlock.type === ContentType.QUIZ && !quizSubmitted}
          className="w-full sm:w-auto"
        >
          Suivant
          <ChevronRight className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}