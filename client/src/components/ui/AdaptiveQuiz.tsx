import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { 
  AdaptiveQuizQuestion, 
  QuizDifficulty,
  insertQuizSessionSchema
} from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger
} from "@/components/ui/tabs";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogFooter,
  DialogClose
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Loader2, Award, ArrowRight, Check, X, HelpCircle, 
  ChevronRight, RotateCcw, BookOpen, Brain, Eye, EyeOff 
} from "lucide-react";
import confetti from "canvas-confetti";

export function AdaptiveQuiz() {
  const { toast } = useToast();
  const [currentDifficulty, setCurrentDifficulty] = useState<QuizDifficulty>("basic");
  const [sessionId, setSessionId] = useState<number | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [questionsAnswered, setQuestionsAnswered] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [quizInProgress, setQuizInProgress] = useState(false);
  const [xpEarned, setXpEarned] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [viewAllMode, setViewAllMode] = useState(false);
  const [viewAllDifficulty, setViewAllDifficulty] = useState<QuizDifficulty>("basic");

  // Fetch questions from the API based on difficulty - for quiz mode
  const { data: questions, isLoading, error } = useQuery<AdaptiveQuizQuestion[]>({
    queryKey: [`/api/adaptive-quiz-questions?difficulty=${currentDifficulty}`],
    enabled: quizInProgress,
  });
  
  // Fetch all questions for a specific difficulty - for viewing all questions mode
  const { data: allQuestions, isLoading: isLoadingAll, error: errorAll } = useQuery<AdaptiveQuizQuestion[]>({
    queryKey: [`/api/adaptive-quiz-questions?difficulty=${viewAllDifficulty}&viewAll=true`],
    enabled: viewAllMode,
  });

  // Start a new quiz session
  const startSessionMutation = useMutation({
    mutationFn: async () => {
      const res = await apiRequest('POST', '/api/quiz-sessions', { difficulty: currentDifficulty });
      return await res.json();
    },
    onSuccess: (data) => {
      setSessionId(data.id);
      setCurrentQuestionIndex(0);
      setQuestionsAnswered(0);
      setCorrectAnswers(0);
      setScore(0);
      setStreak(0);
      setXpEarned(0);
      setShowResults(false);
      setQuizInProgress(true);
    },
    onError: (error) => {
      toast({
        title: "Erreur",
        description: "Impossible de démarrer le quiz. Veuillez réessayer.",
        variant: "destructive",
      });
    }
  });

  // Submit an answer
  const submitAnswerMutation = useMutation({
    mutationFn: async (isCorrect: boolean) => {
      const answer = {
        sessionId,
        questionId: questions?.[currentQuestionIndex].id,
        userAnswer: selectedAnswer,
        isCorrect,
      };
      const res = await apiRequest('POST', '/api/quiz-session-answers', answer);
      return await res.json();
    },
    onSuccess: () => {
      // Check if we should update difficulty
      if (streak >= 3 && currentDifficulty !== "expert") {
        increaseDifficulty();
      } else if (streak <= -2 && currentDifficulty !== "basic") {
        decreaseDifficulty();
      }
    },
    onError: (error) => {
      toast({
        title: "Erreur",
        description: "Impossible de soumettre votre réponse. Veuillez réessayer.",
        variant: "destructive",
      });
    }
  });
  
  // Passer à la question suivante (appelé après fermeture de la modale d'explication)
  const goToNextQuestion = () => {
    // Move to next question or end quiz after 10 questions
    if (questionsAnswered >= 9) {
      completeQuiz();
    } else {
      setCurrentQuestionIndex((prev) => (prev + 1) % (questions?.length || 1));
      setSelectedAnswer(null);
      setIsAnswerSubmitted(false);
      setIsCorrect(null);
      setShowExplanation(false);
    }
  };

  // Complete the quiz session
  const completeQuizMutation = useMutation({
    mutationFn: async () => {
      const data = {
        sessionId,
        questionsAnswered,
        correctAnswers,
        score,
        xpEarned,
      };
      const res = await apiRequest('PATCH', `/api/quiz-sessions/${sessionId}`, data);
      return await res.json();
    },
    onSuccess: (data) => {
      setShowResults(true);
      setQuizInProgress(false);
      queryClient.invalidateQueries({ queryKey: ['/api/user'] });
      
      // Vérifier si l'utilisateur a monté de niveau
      if (data.levelUp) {
        toast({
          title: "Félicitations! 🎉",
          description: `Vous avez atteint le niveau "${data.levelUp.newLevel}"!`,
          variant: "default",
          className: "bg-primary text-white border-primary",
        });
        
        // Déclencher un effet de confetti plus important pour le passage de niveau
        confetti({
          particleCount: 200,
          spread: 90,
          origin: { y: 0.6 }
        });
      }
      
      // Trigger confetti if score is good
      if (score > 70) {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    },
    onError: (error) => {
      toast({
        title: "Erreur",
        description: "Impossible de terminer le quiz. Veuillez réessayer.",
        variant: "destructive",
      });
    }
  });

  const startQuiz = (difficulty: QuizDifficulty) => {
    setCurrentDifficulty(difficulty);
    startSessionMutation.mutate();
  };

  const submitAnswer = () => {
    if (!selectedAnswer || !questions) return;

    const currentQuestion = questions[currentQuestionIndex];
    const correct = selectedAnswer === currentQuestion.correctAnswer;
    
    setIsAnswerSubmitted(true);
    setIsCorrect(correct);
    setQuestionsAnswered((prev) => prev + 1);
    
    if (correct) {
      setCorrectAnswers((prev) => prev + 1);
      setScore((prev) => prev + currentQuestion.xpReward);
      setXpEarned((prev) => prev + currentQuestion.xpReward);
      setStreak((prev) => prev + 1);
    } else {
      setStreak((prev) => prev - 1);
    }
    
    submitAnswerMutation.mutate(correct);
    // Ne pas ouvrir automatiquement l'explication
  };

  const completeQuiz = () => {
    completeQuizMutation.mutate();
  };

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setIsAnswerSubmitted(false);
    setIsCorrect(null);
    setScore(0);
    setStreak(0);
    setQuestionsAnswered(0);
    setCorrectAnswers(0);
    setShowResults(false);
    setQuizInProgress(false);
    setXpEarned(0);
    setSessionId(null);
  };

  const increaseDifficulty = () => {
    let newDifficulty: QuizDifficulty = "basic";
    if (currentDifficulty === "basic") {
      newDifficulty = "easy";
      toast({
        title: "Difficulté augmentée!",
        description: "Vous passez au niveau facile.",
      });
    } else if (currentDifficulty === "easy") {
      newDifficulty = "medium";
      toast({
        title: "Difficulté augmentée!",
        description: "Vous passez au niveau intermédiaire.",
      });
    } else if (currentDifficulty === "medium") {
      newDifficulty = "hard";
      toast({
        title: "Difficulté augmentée!",
        description: "Vous passez au niveau difficile.",
      });
    } else if (currentDifficulty === "hard") {
      newDifficulty = "expert";
      toast({
        title: "Difficulté maximale!",
        description: "Vous êtes maintenant au niveau expert!",
      });
    }
    setCurrentDifficulty(newDifficulty);
    setStreak(0);
    
    // Reset selected answer when difficulty changes to prevent visual bug
    setSelectedAnswer(null);
    setIsAnswerSubmitted(false);
    setIsCorrect(null);
    
    // Rechargement des questions pour le nouveau niveau de difficulté
    queryClient.invalidateQueries({ 
      queryKey: [`/api/adaptive-quiz-questions?difficulty=${newDifficulty}`] 
    });
  };

  const decreaseDifficulty = () => {
    let newDifficulty: QuizDifficulty = "basic";
    if (currentDifficulty === "expert") {
      newDifficulty = "hard";
      toast({
        title: "Difficulté réduite",
        description: "Vous revenez au niveau difficile.",
      });
    } else if (currentDifficulty === "hard") {
      newDifficulty = "medium";
      toast({
        title: "Difficulté réduite",
        description: "Vous revenez au niveau intermédiaire.",
      });
    } else if (currentDifficulty === "medium") {
      newDifficulty = "easy";
      toast({
        title: "Difficulté réduite",
        description: "Vous revenez au niveau facile.",
      });
    } else if (currentDifficulty === "easy") {
      newDifficulty = "basic";
      toast({
        title: "Difficulté minimale",
        description: "Vous êtes maintenant au niveau de base.",
      });
    }
    setCurrentDifficulty(newDifficulty);
    setStreak(0);
    
    // Reset selected answer when difficulty changes to prevent visual bug
    setSelectedAnswer(null);
    setIsAnswerSubmitted(false);
    setIsCorrect(null);
    
    // Rechargement des questions pour le nouveau niveau de difficulté
    queryClient.invalidateQueries({ 
      queryKey: [`/api/adaptive-quiz-questions?difficulty=${newDifficulty}`] 
    });
  };

  const getDifficultyColor = (difficulty: QuizDifficulty) => {
    switch (difficulty) {
      case "basic": return "bg-green-100 text-green-800";
      case "easy": return "bg-blue-100 text-blue-800";
      case "medium": return "bg-amber-100 text-amber-800";
      case "hard": return "bg-orange-100 text-orange-800";
      case "expert": return "bg-red-100 text-red-800";
      default: return "bg-neutral-100 text-neutral-800";
    }
  };

  const getDifficultyLabel = (difficulty: QuizDifficulty) => {
    switch (difficulty) {
      case "basic": return "De base";
      case "easy": return "Facile";
      case "medium": return "Intermédiaire";
      case "hard": return "Difficile";
      case "expert": return "Expert";
      default: return "Inconnu";
    }
  };

  // États pour le mode consultation
  const [showAnswers, setShowAnswers] = useState(false);
  
  // Fonction pour afficher toutes les questions pour un niveau de difficulté
  const viewAllQuestions = (difficulty: QuizDifficulty) => {
    setViewAllDifficulty(difficulty);
    setViewAllMode(true);
    setShowAnswers(false); // Par défaut, ne pas montrer les réponses
  };
  
  // Fonction pour revenir à la sélection
  const backToSelection = () => {
    setViewAllMode(false);
    setShowAnswers(false);
  };
  
  // Rendu de toutes les questions d'un niveau
  const renderAllQuestions = () => {
    if (isLoadingAll) {
      return (
        <div className="flex flex-col items-center justify-center p-12">
          <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
          <p>Chargement des questions...</p>
        </div>
      );
    }
    
    if (errorAll || !allQuestions) {
      return (
        <div className="text-center p-8">
          <p className="text-red-600 mb-4">Une erreur est survenue lors du chargement des questions.</p>
          <Button onClick={backToSelection}>Retour</Button>
        </div>
      );
    }
    
    return (
      <Card className="w-full">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-2xl font-heading">
              Questions de niveau {getDifficultyLabel(viewAllDifficulty)}
            </CardTitle>
            <CardDescription>
              Liste complète des questions pour ce niveau de difficulté.
            </CardDescription>
          </div>
          <Badge className={`${getDifficultyColor(viewAllDifficulty)}`}>
            {getDifficultyLabel(viewAllDifficulty)}
          </Badge>
        </CardHeader>
        <CardContent>
          <div className="flex justify-between mb-6">
            <Button 
              variant="outline" 
              onClick={backToSelection}
            >
              <ChevronRight className="h-4 w-4 mr-2 rotate-180" /> Retour à la sélection
            </Button>
            
            <Button
              variant={showAnswers ? "default" : "outline"}
              onClick={() => setShowAnswers(!showAnswers)}
              className="ml-4"
            >
              {showAnswers ? (
                <>
                  <Eye className="h-4 w-4 mr-2" /> Cacher les réponses
                </>
              ) : (
                <>
                  <EyeOff className="h-4 w-4 mr-2" /> Afficher les réponses
                </>
              )}
            </Button>
          </div>
          
          <div className="space-y-6">
            {allQuestions.map((question, index) => (
              <motion.div
                key={question.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.05 }}
                className="border rounded-lg p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between mb-4">
                  <h3 className="text-lg font-medium">Question #{index + 1}</h3>
                  <div className="flex items-center">
                    <span className="text-sm mr-2">Récompense:</span>
                    <Badge variant="outline" className="bg-amber-50">
                      {question.xpReward} XP
                    </Badge>
                  </div>
                </div>
                
                <p className="text-lg mb-4">{question.question}</p>
                
                {question.imageUrl && (
                  <div className="mb-4 rounded-lg overflow-hidden">
                    <img
                      src={question.imageUrl}
                      alt="Question illustration"
                      className="w-full h-auto max-h-48 object-cover"
                    />
                  </div>
                )}
                
                <div className="space-y-3 mt-4">
                  <h4 className="font-medium text-neutral-600">Options:</h4>
                  {question.options.map(option => (
                    <div 
                      key={option.id} 
                      className={`p-3 rounded-md ${
                        showAnswers && option.id === question.correctAnswer 
                        ? "bg-green-50 border border-green-200" 
                        : "bg-neutral-50 border border-neutral-200"
                      }`}
                    >
                      <div className="flex items-start">
                        <div className="flex-1">
                          {option.text}
                        </div>
                        {showAnswers && option.id === question.correctAnswer && (
                          <div className="flex-shrink-0 ml-3">
                            <Check className="h-5 w-5 text-green-600" />
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                
                {showAnswers && question.explanation && (
                  <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-md">
                    <h4 className="font-medium text-blue-800 flex items-center mb-2">
                      <HelpCircle className="h-4 w-4 mr-2" />
                      Explication
                    </h4>
                    <p className="text-blue-800">{question.explanation}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  };
  
  const renderDifficultySelection = () => (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-2xl font-heading">Quiz Adaptatif</CardTitle>
        <CardDescription>
          Testez vos connaissances sur l'asthme avec ce quiz qui s'adapte à votre niveau. 
          Plus vous répondez correctement, plus les questions deviennent difficiles.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="quiz" className="w-full">
          <TabsList className="grid grid-cols-2 mb-6">
            <TabsTrigger value="quiz" className="flex items-center">
              <Brain className="h-4 w-4 mr-2" />
              Test adaptatif
            </TabsTrigger>
            <TabsTrigger value="view" className="flex items-center">
              <BookOpen className="h-4 w-4 mr-2" />
              Toutes les questions
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="quiz">
            <div className="space-y-4">
              <h3 className="font-medium text-lg">Choisissez votre niveau de départ :</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {Object.keys(QuizDifficulty).map((difficultyKey) => {
                  const difficulty = QuizDifficulty[difficultyKey as keyof typeof QuizDifficulty];
                  return (
                    <motion.button
                      key={difficulty}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => startQuiz(difficulty)}
                      className="flex flex-col items-center p-4 border rounded-lg hover:border-primary hover:shadow-md transition-all"
                    >
                      <div className={`w-12 h-12 rounded-full ${getDifficultyColor(difficulty)} flex items-center justify-center mb-2`}>
                        {difficulty === "basic" && <span className="material-icons">school</span>}
                        {difficulty === "easy" && <span className="material-icons">emoji_objects</span>}
                        {difficulty === "medium" && <span className="material-icons">psychology</span>}
                        {difficulty === "hard" && <span className="material-icons">local_fire_department</span>}
                        {difficulty === "expert" && <span className="material-icons">workspace_premium</span>}
                      </div>
                      <span className="font-medium">{getDifficultyLabel(difficulty)}</span>
                      <span className="text-xs text-neutral-500 mt-1">
                        {difficulty === "basic" && "Pour débutants"}
                        {difficulty === "easy" && "Concepts fondamentaux"}
                        {difficulty === "medium" && "Application clinique"}
                        {difficulty === "hard" && "Cas complexes"}
                        {difficulty === "expert" && "Niveau spécialiste"}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="view">
            <div className="space-y-4">
              <h3 className="font-medium text-lg">Consultez toutes les questions par niveau :</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {Object.keys(QuizDifficulty).map((difficultyKey) => {
                  const difficulty = QuizDifficulty[difficultyKey as keyof typeof QuizDifficulty];
                  return (
                    <motion.button
                      key={difficulty}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => viewAllQuestions(difficulty)}
                      className="flex flex-col items-center p-4 border rounded-lg hover:border-primary hover:shadow-md transition-all"
                    >
                      <div className={`w-12 h-12 rounded-full ${getDifficultyColor(difficulty)} flex items-center justify-center mb-2`}>
                        <BookOpen className="h-6 w-6" />
                      </div>
                      <span className="font-medium">{getDifficultyLabel(difficulty)}</span>
                      <span className="text-xs text-neutral-500 mt-1">
                        Voir toutes les questions
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );

  const renderQuiz = () => {
    if (isLoading || !questions || questions.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center p-12">
          <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
          <p>Chargement des questions...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="text-center p-8">
          <p className="text-red-600 mb-4">Une erreur est survenue lors du chargement des questions.</p>
          <Button onClick={resetQuiz}>Réessayer</Button>
        </div>
      );
    }

    const currentQuestion = questions[currentQuestionIndex];

    return (
      <div className="w-full">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <Badge className={`${getDifficultyColor(currentDifficulty)} mr-2`}>
              {getDifficultyLabel(currentDifficulty)}
            </Badge>
            <span className="text-sm">Question {questionsAnswered + 1}/10</span>
          </div>
          <div className="text-sm">
            Score: <span className="font-medium">{score} XP</span>
          </div>
        </div>

        <Progress 
          value={(questionsAnswered) * 10} 
          className="h-2 mb-6" 
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="text-xl font-heading">
                  {currentQuestion.question}
                </CardTitle>
                {currentQuestion.imageUrl && (
                  <div className="mt-4 rounded-lg overflow-hidden">
                    <img
                      src={currentQuestion.imageUrl}
                      alt="Question illustration"
                      className="w-full h-auto max-h-48 object-cover"
                    />
                  </div>
                )}
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {currentQuestion.options.map((option) => (
                    <motion.button
                      key={option.id}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      onClick={() => !isAnswerSubmitted && setSelectedAnswer(option.id)}
                      disabled={isAnswerSubmitted}
                      className={`w-full p-4 rounded-lg border text-left transition-colors ${
                        selectedAnswer === option.id
                          ? isAnswerSubmitted
                            ? option.id === currentQuestion.correctAnswer
                              ? "bg-green-100 border-green-500 text-green-800"
                              : "bg-red-100 border-red-500 text-red-800"
                            : "bg-primary/10 border-primary"
                          : isAnswerSubmitted && option.id === currentQuestion.correctAnswer
                          ? "bg-green-100 border-green-500 text-green-800"
                          : "hover:border-primary/50"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span>{option.text}</span>
                        {isAnswerSubmitted && (
                          option.id === currentQuestion.correctAnswer ? (
                            <Check className="w-5 h-5 text-green-600" />
                          ) : selectedAnswer === option.id ? (
                            <X className="w-5 h-5 text-red-600" />
                          ) : null
                        )}
                      </div>
                    </motion.button>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <div />
                {!isAnswerSubmitted ? (
                  <Button 
                    onClick={submitAnswer} 
                    disabled={!selectedAnswer || submitAnswerMutation.isPending}
                    className="ml-auto"
                  >
                    {submitAnswerMutation.isPending ? (
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    ) : (
                      <ChevronRight className="h-4 w-4 mr-2" />
                    )}
                    Valider
                  </Button>
                ) : (
                  <div className="flex gap-2 ml-auto">
                    <Button 
                      variant="outline" 
                      onClick={() => setShowExplanation(true)}
                    >
                      <HelpCircle className="h-4 w-4 mr-2" />
                      Voir l'explication
                    </Button>
                    <Button 
                      onClick={goToNextQuestion}
                    >
                      <ChevronRight className="h-4 w-4 mr-2" />
                      Question suivante
                    </Button>
                  </div>
                )}
              </CardFooter>
            </Card>
          </motion.div>
        </AnimatePresence>

        <Dialog open={showExplanation} onOpenChange={setShowExplanation}>
          <DialogContent className="max-w-[95vw] sm:max-w-4xl max-h-[90vh] overflow-y-auto p-4 sm:p-6">
            <div className="flex flex-col md:flex-row gap-4 md:gap-6">
              {/* Image on top for mobile, left for desktop */}
              <div className="flex-shrink-0 flex justify-center md:justify-start">
                <img 
                  src="/images/expliqueme.png" 
                  alt="Explication" 
                  className="w-32 h-auto md:w-48 object-contain"
                />
              </div>
              
              {/* Content below for mobile, right for desktop */}
              <div className="flex-1 min-w-0">
                <DialogHeader className="space-y-1.5">
                  <DialogTitle className="flex items-center gap-2 text-base sm:text-lg">
                    {isCorrect ? (
                      <><Check className="h-5 w-5 text-green-600" /> Bonne réponse</>
                    ) : (
                      <><X className="h-5 w-5 text-red-600" /> Réponse incorrecte</>
                    )}
                  </DialogTitle>
                  <DialogDescription>
                    {!isCorrect && (
                      <span className="text-sm font-medium mt-1 block">
                        La réponse correcte était : {currentQuestion.options.find(o => o.id === currentQuestion.correctAnswer)?.text}
                      </span>
                    )}
                  </DialogDescription>
                </DialogHeader>
                <div className="py-3">
                  <div className="text-sm text-muted-foreground leading-relaxed space-y-2 max-h-60 overflow-y-auto">
                    {currentQuestion.explanation.split('\n').map((paragraph, i) => (
                      <p key={i}>{paragraph}</p>
                    ))}
                  </div>
                </div>
                <DialogFooter className="flex flex-col gap-2 pt-2">
                  <Button 
                    onClick={() => {
                      setShowExplanation(false);
                      goToNextQuestion();
                    }}
                    className="w-full text-sm"
                  >
                    <ChevronRight className="h-4 w-4 mr-2" />
                    Question suivante
                  </Button>
                </DialogFooter>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    );
  };

  const renderResults = () => (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-2xl font-heading">Résultats du Quiz</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-center mb-6">
          <div className="inline-flex p-6 rounded-full bg-primary/10 mb-4">
            <Award className="h-16 w-16 text-primary" />
          </div>
          <h3 className="text-2xl font-bold mb-2">
            {correctAnswers} / {questionsAnswered} réponses correctes
          </h3>
          <p className="text-lg">
            Vous avez obtenu <span className="font-bold">{score} XP</span>
          </p>
          
          <div className="mt-8 space-y-4">
            <div className="flex justify-between items-center">
              <span>Précision</span>
              <div className="w-2/3">
                <Progress value={(correctAnswers / questionsAnswered) * 100} className="h-3" />
              </div>
              <span className="font-medium">{Math.round((correctAnswers / questionsAnswered) * 100)}%</span>
            </div>
            
            <div className="flex justify-between items-center">
              <span>Niveau atteint</span>
              <Badge className={`${getDifficultyColor(currentDifficulty)} px-3 py-1`}>
                {getDifficultyLabel(currentDifficulty)}
              </Badge>
            </div>
            
            <div className="flex justify-between items-center">
              <span>XP gagnés</span>
              <span className="font-bold text-primary">{xpEarned} XP</span>
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline" onClick={resetQuiz}>
          <RotateCcw className="h-4 w-4 mr-2" />
          Nouveau quiz
        </Button>
        <Button onClick={resetQuiz}>
          <ArrowRight className="h-4 w-4 mr-2" />
          Terminer
        </Button>
      </CardFooter>
    </Card>
  );

  return (
    <div className="w-full max-w-3xl mx-auto">
      {!quizInProgress && !showResults && !viewAllMode && renderDifficultySelection()}
      {viewAllMode && renderAllQuestions()}
      {quizInProgress && !showResults && renderQuiz()}
      {showResults && renderResults()}
    </div>
  );
}