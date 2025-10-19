import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { ClinicalCase, DetailedClinicalCase, QuizQuestion } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { ChevronLeft, ChevronRight, Loader2, User, Stethoscope, Microscope, ClipboardList, Brain, Pill, Calendar, CheckCircle, X, FileText, BookOpen, Info as InfoIcon, Lightbulb as LightbulbIcon, MessageSquare } from "lucide-react";
import { Link } from "wouter";
import { DesktopNavigation } from "@/components/ui/DesktopNavigation";
import { MobileNavigation } from "@/components/ui/MobileNavigation";
import { useAuth } from "@/hooks/use-auth";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";

// Define stages for the case
enum CaseStage {
  Introduction = "introduction",
  History = "history",
  Examination = "examination",
  Investigations = "investigations",
  Diagnosis = "diagnosis",
  Treatment = "treatment",
  Followup = "followup",
  Summary = "summary"
}

export default function SimpleCaseStudy() {
  // State
  const { toast } = useToast();
  const { user } = useAuth();
  const [currentCaseId, setCurrentCaseId] = useState<number | null>(null);
  const [currentStage, setCurrentStage] = useState<CaseStage>(CaseStage.Introduction);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [answeredQuestions, setAnsweredQuestions] = useState<Record<string, boolean>>({});
  const [score, setScore] = useState<number>(0);
  const [completed, setCompleted] = useState<boolean>(false);
  const [progressPercentage, setProgressPercentage] = useState<number>(0);
  
  console.log("Current user:", user);
  
  // Fetch all cases
  const { data: cases = [], isLoading, error } = useQuery<ClinicalCase[]>({
    queryKey: ['/api/clinical-cases'],
  });
  
  console.log("API response for cases:", cases, "Error:", error);
  
  // Fetch detailed case if one is selected
  const { data: detailedCase, error: detailedError, isLoading: isLoadingCase } = useQuery<DetailedClinicalCase>({
    queryKey: [`/api/detailed-clinical-cases/${currentCaseId}`],
    enabled: Boolean(currentCaseId),
  });
  
  console.log("API response for detailedCase:", detailedCase, "Error:", detailedError);
  
  // Fetch user case progress
  const { data: userCaseProgress = [] } = useQuery({
    queryKey: ['/api/user-case-progress'],
    enabled: Boolean(user),
  });
  
  // Award XP mutation
  const awardXpMutation = useMutation({
    mutationFn: async (xpAmount: number) => {
      const res = await apiRequest('POST', '/api/award-xp', { xpAmount });
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/user'] });
      toast({
        title: 'XP Gagnée!',
        description: 'Vous avez reçu des points d\'expérience pour avoir complété ce cas.',
      });
    },
    onError: (error: Error) => {
      toast({
        title: 'Erreur',
        description: error.message,
        variant: 'destructive',
      });
    },
  });
  
  // Complete case mutation
  const completeCaseMutation = useMutation({
    mutationFn: async (caseId: number) => {
      const res = await apiRequest('POST', `/api/clinical-cases/${caseId}/complete`);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/user-case-progress'] });
    },
    onError: (error: Error) => {
      console.error('Erreur lors de la complétion du cas:', error);
    },
  });
  
  // Calculate progress percentage based on current stage
  useEffect(() => {
    const stages = Object.values(CaseStage);
    const currentIndex = stages.indexOf(currentStage);
    const percentage = Math.round((currentIndex / (stages.length - 1)) * 100);
    setProgressPercentage(percentage);
  }, [currentStage]);
  
  // Function to handle case selection
  const selectCase = (caseId: number) => {
    setCurrentCaseId(caseId);
    setCurrentStage(CaseStage.Introduction);
    setAnswers({});
    setAnsweredQuestions({});
    setScore(0);
    setCompleted(false);
  };
  
  // Navigation functions
  const nextStage = () => {
    const stages = Object.values(CaseStage);
    const currentIndex = stages.indexOf(currentStage);
    
    if (currentIndex < stages.length - 1) {
      setCurrentStage(stages[currentIndex + 1] as CaseStage);
    }
    
    // If we're moving to Summary, calculate score and award XP
    if (stages[currentIndex + 1] === CaseStage.Summary && !completed && detailedCase) {
      // Calculate score (if quiz data is available)
      let correctCount = 0;
      let totalQuestions = detailedCase.quizData?.questions?.length || 0;
      
      if (detailedCase.quizData?.questions) {
        detailedCase.quizData.questions.forEach(question => {
          if (answers[question.id] === question.correctAnswer) {
            correctCount++;
          }
        });
      }
      
      const newScore = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 80;
      setScore(newScore);
      setCompleted(true);
      
      // Award XP to the user if they completed the case
      if (detailedCase.xpReward) {
        awardXpMutation.mutate(detailedCase.xpReward);
      }
      
      // Mark the case as completed in the database
      if (currentCaseId) {
        completeCaseMutation.mutate(currentCaseId);
      }
    }
  };
  
  const prevStage = () => {
    const stages = Object.values(CaseStage);
    const currentIndex = stages.indexOf(currentStage);
    
    if (currentIndex > 0) {
      setCurrentStage(stages[currentIndex - 1] as CaseStage);
    }
  };
  
  const handleSelectAnswer = (questionId: string, answer: string) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
    
    setAnsweredQuestions(prev => ({
      ...prev,
      [questionId]: true
    }));
  };
  
  // Filter questions based on the current stage
  const getStageQuestions = (stage: CaseStage) => {
    if (!detailedCase?.quizData?.questions) return [];
    
    // Check for case-specific questions using the question ID prefix pattern
    // Questions now have IDs like q1-case1-history, q2-case1-history, q3-case1-exam, etc.
    const casePrefix = `case${currentCaseId}`;
    
    // Determine which questions are relevant based on the stage
    switch (stage) {
      case CaseStage.History:
        return detailedCase.quizData.questions.filter(q => 
          q.id.includes('-history') || 
          q.text.toLowerCase().includes('anamnèse') ||
          q.text.toLowerCase().includes('antécédent') ||
          q.text.toLowerCase().includes('histoire') ||
          q.text.toLowerCase().includes('symptôme')
        );
      case CaseStage.Examination:
        return detailedCase.quizData.questions.filter(q => 
          q.id.includes('-exam') || 
          q.text.toLowerCase().includes('examen') || 
          q.text.toLowerCase().includes('physique') ||
          q.text.toLowerCase().includes('auscultation')
        );
      case CaseStage.Investigations:
        return detailedCase.quizData.questions.filter(q => 
          q.id.includes('-invest') || 
          q.text.toLowerCase().includes('spirométrie') || 
          q.text.toLowerCase().includes('test') ||
          q.text.toLowerCase().includes('biologie') ||
          q.text.toLowerCase().includes('radio') ||
          q.text.toLowerCase().includes('labo')
        );
      case CaseStage.Diagnosis:
        return detailedCase.quizData.questions.filter(q => 
          q.id.includes('-diag') || 
          q.text.toLowerCase().includes('diagnostic') || 
          q.text.toLowerCase().includes('classification')
        );
      case CaseStage.Treatment:
        return detailedCase.quizData.questions.filter(q => 
          q.id.includes('-treat') || 
          q.text.toLowerCase().includes('traitement') || 
          q.text.toLowerCase().includes('thérapie') ||
          q.text.toLowerCase().includes('prise en charge')
        );
      case CaseStage.Followup:
        return detailedCase.quizData.questions.filter(q => 
          q.id.includes('-follow') || 
          q.text.toLowerCase().includes('suivi') || 
          q.text.toLowerCase().includes('pronostic')
        );
      default:
        return [];
    }
  };
  
  // Get icon for the current stage
  const getStageIcon = (stage: CaseStage) => {
    switch (stage) {
      case CaseStage.Introduction:
        return <FileText className="h-6 w-6" />;
      case CaseStage.History:
        return <BookOpen className="h-6 w-6" />;
      case CaseStage.Examination:
        return <Stethoscope className="h-6 w-6" />;
      case CaseStage.Investigations:
        return <Microscope className="h-6 w-6" />;
      case CaseStage.Diagnosis:
        return <Brain className="h-6 w-6" />;
      case CaseStage.Treatment:
        return <Pill className="h-6 w-6" />;
      case CaseStage.Followup:
        return <Calendar className="h-6 w-6" />;
      case CaseStage.Summary:
        return <ClipboardList className="h-6 w-6" />;
    }
  };
  
  // Show loading state for initial cases
  if (isLoading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <Loader2 className="h-10 w-10 animate-spin text-primary mx-auto" />
          <p className="mt-4 text-neutral-700 font-medium">Chargement des cas cliniques...</p>
        </div>
      </div>
    );
  }
  
  // Show loading state for detailed case
  if (isLoadingCase && currentCaseId) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <Loader2 className="h-10 w-10 animate-spin text-primary mx-auto" />
          <p className="mt-4 text-neutral-700 font-medium">Préparation du cas clinique...</p>
        </div>
      </div>
    );
  }
  
  // If a case is selected, show the case study
  if (currentCaseId && detailedCase) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <DesktopNavigation />
        
        <main className="container mx-auto p-4 pt-20 pb-24 md:pb-16 max-w-4xl">
          <div className="mb-6 flex justify-between items-center">
            <Button variant="outline" onClick={() => setCurrentCaseId(null)} className="flex items-center gap-2">
              <ChevronLeft className="h-4 w-4" /> Retour aux cas
            </Button>
            
            <div className="text-sm text-neutral-600">
              {user && (
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  <span>{user.firstName} {user.lastName}</span>
                </div>
              )}
            </div>
          </div>
          
          <div className="mb-6">
            <h1 className="text-2xl md:text-3xl font-heading font-bold">{detailedCase.title}</h1>
            <p className="text-neutral-600 mt-1">{detailedCase.patientDetails}</p>
            
            <div className="mt-4 w-full bg-neutral-200 rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>
          
          <Card className="border-0 shadow-lg overflow-hidden">
            <CardHeader className="bg-white border-b p-4 md:p-6">
              <div className="flex items-center gap-3">
                <div className="bg-primary bg-opacity-10 p-2 rounded-full">
                  {getStageIcon(currentStage)}
                </div>
                <CardTitle className="text-xl">
                  {currentStage === CaseStage.Introduction && "Présentation du cas"}
                  {currentStage === CaseStage.History && "Anamnèse"}
                  {currentStage === CaseStage.Examination && "Examen Physique"}
                  {currentStage === CaseStage.Investigations && "Examens Complémentaires"}
                  {currentStage === CaseStage.Diagnosis && "Diagnostic"}
                  {currentStage === CaseStage.Treatment && "Traitement"}
                  {currentStage === CaseStage.Followup && "Suivi du Patient"}
                  {currentStage === CaseStage.Summary && "Résumé du Cas"}
                </CardTitle>
              </div>
            </CardHeader>
            
            <CardContent className="p-4 md:p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStage}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Introduction Stage */}
                  {currentStage === CaseStage.Introduction && (
                    <div className="prose prose-neutral max-w-none">
                      <div className="flex items-start gap-4 mb-6">
                        <div className="h-16 w-16 rounded-full bg-gradient-to-br from-primary to-blue-600 text-white flex items-center justify-center text-xl font-bold">
                          {detailedCase.patientDetails.charAt(0)}
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold mt-0">{detailedCase.patientDetails}</h3>
                          <p className="text-neutral-600 mt-1">{detailedCase.description}</p>
                        </div>
                      </div>
                      
                      <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 flex gap-3 mb-6">
                        <InfoIcon className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
                        <div>
                          <h4 className="text-blue-800 font-medium mb-1">À propos de ce cas</h4>
                          <p className="text-blue-700 text-sm">Dans ce cas clinique, vous allez suivre la prise en charge d'un patient atteint d'asthme. Vous progresserez à travers les différentes étapes de la consultation, et répondrez à des questions pour tester vos connaissances.</p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                        <div className="bg-neutral-50 p-4 rounded-lg border border-neutral-200">
                          <h4 className="font-medium flex items-center gap-2">
                            <LightbulbIcon className="h-5 w-5 text-amber-500" />
                            <span>Difficulté</span>
                          </h4>
                          <p className="text-neutral-600 text-sm mt-1">
                            {detailedCase.difficulty}
                          </p>
                        </div>
                        
                        <div className="bg-neutral-50 p-4 rounded-lg border border-neutral-200">
                          <h4 className="font-medium flex items-center gap-2">
                            <MessageSquare className="h-5 w-5 text-emerald-500" />
                            <span>XP à gagner</span>
                          </h4>
                          <p className="text-neutral-600 text-sm mt-1">
                            {detailedCase.xpReward} points
                          </p>
                        </div>
                      </div>
                      
                      <p className="text-neutral-700">
                        Prêt à commencer? Cliquez sur "Suivant" pour démarrer l'examen du cas.
                      </p>
                    </div>
                  )}
                  
                  {/* History Stage */}
                  {currentStage === CaseStage.History && (
                    <div>
                      <div className="prose prose-neutral max-w-none mb-6">
                        <h3 className="text-xl font-semibold">Anamnèse</h3>
                        <p className="text-neutral-700">{detailedCase.history}</p>
                      </div>
                      
                      {getStageQuestions(CaseStage.History).length > 0 && (
                        <div className="bg-neutral-50 p-4 rounded-lg border border-neutral-200 mt-6">
                          <h4 className="font-medium mb-4">Questions</h4>
                          <div className="space-y-6">
                            {getStageQuestions(CaseStage.History).map((question) => (
                              <div key={question.id} className="bg-white p-4 rounded-lg border border-neutral-200">
                                <p className="font-medium mb-3">{question.text}</p>
                                <RadioGroup
                                  value={answers[question.id] || ""}
                                  onValueChange={(value) => handleSelectAnswer(question.id, value)}
                                >
                                  {question.options && question.options.map((option) => (
                                    <div key={option.id} className="flex items-start space-x-2 my-2">
                                      <RadioGroupItem 
                                        value={option.id} 
                                        id={`${question.id}-${option.id}`} 
                                        className="mt-1"
                                      />
                                      <Label 
                                        htmlFor={`${question.id}-${option.id}`}
                                        className="cursor-pointer"
                                      >
                                        {option.text}
                                      </Label>
                                    </div>
                                  ))}
                                </RadioGroup>
                                
                                {answeredQuestions[question.id] && (
                                  <div className={`mt-4 p-3 rounded-lg ${
                                    answers[question.id] === question.correctAnswer
                                    ? "bg-green-50 text-green-800 border border-green-200"
                                    : "bg-red-50 text-red-800 border border-red-200"
                                  }`}>
                                    {answers[question.id] === question.correctAnswer ? (
                                      <div className="flex gap-2">
                                        <CheckCircle className="h-5 w-5 text-green-600" />
                                        <span>Correct! {question.explanation}</span>
                                      </div>
                                    ) : (
                                      <div className="flex gap-2">
                                        <X className="h-5 w-5 text-red-600" />
                                        <span>Incorrect. {question.explanation}</span>
                                      </div>
                                    )}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                  
                  {/* Examination Stage */}
                  {currentStage === CaseStage.Examination && (
                    <div>
                      <div className="prose prose-neutral max-w-none mb-6">
                        <h3 className="text-xl font-semibold">Examen Physique</h3>
                        <p className="text-neutral-700">{detailedCase.physicalExam}</p>
                      </div>
                      
                      {getStageQuestions(CaseStage.Examination).length > 0 && (
                        <div className="bg-neutral-50 p-4 rounded-lg border border-neutral-200 mt-6">
                          <h4 className="font-medium mb-4">Questions</h4>
                          <div className="space-y-6">
                            {getStageQuestions(CaseStage.Examination).map((question) => (
                              <div key={question.id} className="bg-white p-4 rounded-lg border border-neutral-200">
                                <p className="font-medium mb-3">{question.text}</p>
                                <RadioGroup
                                  value={answers[question.id] || ""}
                                  onValueChange={(value) => handleSelectAnswer(question.id, value)}
                                >
                                  {question.options && question.options.map((option) => (
                                    <div key={option.id} className="flex items-start space-x-2 my-2">
                                      <RadioGroupItem 
                                        value={option.id} 
                                        id={`${question.id}-${option.id}`} 
                                        className="mt-1"
                                      />
                                      <Label 
                                        htmlFor={`${question.id}-${option.id}`}
                                        className="cursor-pointer"
                                      >
                                        {option.text}
                                      </Label>
                                    </div>
                                  ))}
                                </RadioGroup>
                                
                                {answeredQuestions[question.id] && (
                                  <div className={`mt-4 p-3 rounded-lg ${
                                    answers[question.id] === question.correctAnswer
                                    ? "bg-green-50 text-green-800 border border-green-200"
                                    : "bg-red-50 text-red-800 border border-red-200"
                                  }`}>
                                    {answers[question.id] === question.correctAnswer ? (
                                      <div className="flex gap-2">
                                        <CheckCircle className="h-5 w-5 text-green-600" />
                                        <span>Correct! {question.explanation}</span>
                                      </div>
                                    ) : (
                                      <div className="flex gap-2">
                                        <X className="h-5 w-5 text-red-600" />
                                        <span>Incorrect. {question.explanation}</span>
                                      </div>
                                    )}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                  
                  {/* Investigations Stage */}
                  {currentStage === CaseStage.Investigations && (
                    <div>
                      <div className="prose prose-neutral max-w-none mb-6">
                        <h3 className="text-xl font-semibold">Examens Complémentaires</h3>
                        <p className="text-neutral-700">{detailedCase.investigations}</p>
                      </div>
                      
                      {getStageQuestions(CaseStage.Investigations).length > 0 && (
                        <div className="bg-neutral-50 p-4 rounded-lg border border-neutral-200 mt-6">
                          <h4 className="font-medium mb-4">Questions</h4>
                          <div className="space-y-6">
                            {getStageQuestions(CaseStage.Investigations).map((question) => (
                              <div key={question.id} className="bg-white p-4 rounded-lg border border-neutral-200">
                                <p className="font-medium mb-3">{question.text}</p>
                                <RadioGroup
                                  value={answers[question.id] || ""}
                                  onValueChange={(value) => handleSelectAnswer(question.id, value)}
                                >
                                  {question.options && question.options.map((option) => (
                                    <div key={option.id} className="flex items-start space-x-2 my-2">
                                      <RadioGroupItem 
                                        value={option.id} 
                                        id={`${question.id}-${option.id}`} 
                                        className="mt-1"
                                      />
                                      <Label 
                                        htmlFor={`${question.id}-${option.id}`}
                                        className="cursor-pointer"
                                      >
                                        {option.text}
                                      </Label>
                                    </div>
                                  ))}
                                </RadioGroup>
                                
                                {answeredQuestions[question.id] && (
                                  <div className={`mt-4 p-3 rounded-lg ${
                                    answers[question.id] === question.correctAnswer
                                    ? "bg-green-50 text-green-800 border border-green-200"
                                    : "bg-red-50 text-red-800 border border-red-200"
                                  }`}>
                                    {answers[question.id] === question.correctAnswer ? (
                                      <div className="flex gap-2">
                                        <CheckCircle className="h-5 w-5 text-green-600" />
                                        <span>Correct! {question.explanation}</span>
                                      </div>
                                    ) : (
                                      <div className="flex gap-2">
                                        <X className="h-5 w-5 text-red-600" />
                                        <span>Incorrect. {question.explanation}</span>
                                      </div>
                                    )}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                  
                  {/* Diagnosis Stage */}
                  {currentStage === CaseStage.Diagnosis && (
                    <div>
                      <div className="prose prose-neutral max-w-none mb-6">
                        <h3 className="text-xl font-semibold">Diagnostic</h3>
                        <p className="text-neutral-700">{detailedCase.diagnosis}</p>
                      </div>
                      
                      {getStageQuestions(CaseStage.Diagnosis).length > 0 && (
                        <div className="bg-neutral-50 p-4 rounded-lg border border-neutral-200 mt-6">
                          <h4 className="font-medium mb-4">Questions</h4>
                          <div className="space-y-6">
                            {getStageQuestions(CaseStage.Diagnosis).map((question) => (
                              <div key={question.id} className="bg-white p-4 rounded-lg border border-neutral-200">
                                <p className="font-medium mb-3">{question.text}</p>
                                <RadioGroup
                                  value={answers[question.id] || ""}
                                  onValueChange={(value) => handleSelectAnswer(question.id, value)}
                                >
                                  {question.options && question.options.map((option) => (
                                    <div key={option.id} className="flex items-start space-x-2 my-2">
                                      <RadioGroupItem 
                                        value={option.id} 
                                        id={`${question.id}-${option.id}`} 
                                        className="mt-1"
                                      />
                                      <Label 
                                        htmlFor={`${question.id}-${option.id}`}
                                        className="cursor-pointer"
                                      >
                                        {option.text}
                                      </Label>
                                    </div>
                                  ))}
                                </RadioGroup>
                                
                                {answeredQuestions[question.id] && (
                                  <div className={`mt-4 p-3 rounded-lg ${
                                    answers[question.id] === question.correctAnswer
                                    ? "bg-green-50 text-green-800 border border-green-200"
                                    : "bg-red-50 text-red-800 border border-red-200"
                                  }`}>
                                    {answers[question.id] === question.correctAnswer ? (
                                      <div className="flex gap-2">
                                        <CheckCircle className="h-5 w-5 text-green-600" />
                                        <span>Correct! {question.explanation}</span>
                                      </div>
                                    ) : (
                                      <div className="flex gap-2">
                                        <X className="h-5 w-5 text-red-600" />
                                        <span>Incorrect. {question.explanation}</span>
                                      </div>
                                    )}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                  
                  {/* Treatment Stage */}
                  {currentStage === CaseStage.Treatment && (
                    <div>
                      <div className="prose prose-neutral max-w-none mb-6">
                        <h3 className="text-xl font-semibold">Traitement</h3>
                        <p className="text-neutral-700">{detailedCase.treatment}</p>
                      </div>
                      
                      {getStageQuestions(CaseStage.Treatment).length > 0 && (
                        <div className="bg-neutral-50 p-4 rounded-lg border border-neutral-200 mt-6">
                          <h4 className="font-medium mb-4">Questions</h4>
                          <div className="space-y-6">
                            {getStageQuestions(CaseStage.Treatment).map((question) => (
                              <div key={question.id} className="bg-white p-4 rounded-lg border border-neutral-200">
                                <p className="font-medium mb-3">{question.text}</p>
                                <RadioGroup
                                  value={answers[question.id] || ""}
                                  onValueChange={(value) => handleSelectAnswer(question.id, value)}
                                >
                                  {question.options && question.options.map((option) => (
                                    <div key={option.id} className="flex items-start space-x-2 my-2">
                                      <RadioGroupItem 
                                        value={option.id} 
                                        id={`${question.id}-${option.id}`} 
                                        className="mt-1"
                                      />
                                      <Label 
                                        htmlFor={`${question.id}-${option.id}`}
                                        className="cursor-pointer"
                                      >
                                        {option.text}
                                      </Label>
                                    </div>
                                  ))}
                                </RadioGroup>
                                
                                {answeredQuestions[question.id] && (
                                  <div className={`mt-4 p-3 rounded-lg ${
                                    answers[question.id] === question.correctAnswer
                                    ? "bg-green-50 text-green-800 border border-green-200"
                                    : "bg-red-50 text-red-800 border border-red-200"
                                  }`}>
                                    {answers[question.id] === question.correctAnswer ? (
                                      <div className="flex gap-2">
                                        <CheckCircle className="h-5 w-5 text-green-600" />
                                        <span>Correct! {question.explanation}</span>
                                      </div>
                                    ) : (
                                      <div className="flex gap-2">
                                        <X className="h-5 w-5 text-red-600" />
                                        <span>Incorrect. {question.explanation}</span>
                                      </div>
                                    )}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                  
                  {/* Followup Stage */}
                  {currentStage === CaseStage.Followup && (
                    <div>
                      <div className="prose prose-neutral max-w-none mb-6">
                        <h3 className="text-xl font-semibold">Suivi du Patient</h3>
                        <p className="text-neutral-700">{detailedCase.followUp}</p>
                      </div>
                      
                      {getStageQuestions(CaseStage.Followup).length > 0 && (
                        <div className="bg-neutral-50 p-4 rounded-lg border border-neutral-200 mt-6">
                          <h4 className="font-medium mb-4">Questions</h4>
                          <div className="space-y-6">
                            {getStageQuestions(CaseStage.Followup).map((question) => (
                              <div key={question.id} className="bg-white p-4 rounded-lg border border-neutral-200">
                                <p className="font-medium mb-3">{question.text}</p>
                                <RadioGroup
                                  value={answers[question.id] || ""}
                                  onValueChange={(value) => handleSelectAnswer(question.id, value)}
                                >
                                  {question.options && question.options.map((option) => (
                                    <div key={option.id} className="flex items-start space-x-2 my-2">
                                      <RadioGroupItem 
                                        value={option.id} 
                                        id={`${question.id}-${option.id}`} 
                                        className="mt-1"
                                      />
                                      <Label 
                                        htmlFor={`${question.id}-${option.id}`}
                                        className="cursor-pointer"
                                      >
                                        {option.text}
                                      </Label>
                                    </div>
                                  ))}
                                </RadioGroup>
                                
                                {answeredQuestions[question.id] && (
                                  <div className={`mt-4 p-3 rounded-lg ${
                                    answers[question.id] === question.correctAnswer
                                    ? "bg-green-50 text-green-800 border border-green-200"
                                    : "bg-red-50 text-red-800 border border-red-200"
                                  }`}>
                                    {answers[question.id] === question.correctAnswer ? (
                                      <div className="flex gap-2">
                                        <CheckCircle className="h-5 w-5 text-green-600" />
                                        <span>Correct! {question.explanation}</span>
                                      </div>
                                    ) : (
                                      <div className="flex gap-2">
                                        <X className="h-5 w-5 text-red-600" />
                                        <span>Incorrect. {question.explanation}</span>
                                      </div>
                                    )}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                  
                  {/* Summary Stage */}
                  {currentStage === CaseStage.Summary && (
                    <div>
                      <div className="text-center mb-6">
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-6">
                          <div className="inline-flex items-center justify-center p-4 bg-primary bg-opacity-10 rounded-full">
                            {score >= 70 ? (
                              <CheckCircle className="h-12 w-12 text-green-600" />
                            ) : (
                              <InfoIcon className="h-12 w-12 text-amber-600" />
                            )}
                          </div>
                          
                          <div className="flex-shrink-0">
                            <img 
                              src={score >= 70 ? "/images/correct.png" : "/images/nuhuh.png"} 
                              alt={score >= 70 ? "Félicitations" : "Peut mieux faire"} 
                              className="h-32 w-32 sm:h-40 sm:w-40 object-contain"
                            />
                          </div>
                        </div>
                        
                        <h3 className="text-2xl font-bold mb-2">
                          {score >= 70 ? "Félicitations!" : "Cas terminé"}
                        </h3>
                        
                        <p className="text-neutral-600 max-w-md mx-auto">
                          {score >= 70 
                            ? "Vous avez brillamment géré ce cas clinique. Continuez comme ça!" 
                            : "Vous avez terminé ce cas clinique. Revoyez les points clés pour améliorer votre compréhension."}
                        </p>
                        
                        <div className="my-6">
                          <div className="flex justify-center items-center gap-3 mb-2">
                            <span className="text-2xl font-bold">{score}%</span>
                            <Progress value={score} className="w-40 h-3" />
                          </div>
                          <p className="text-sm text-neutral-500">
                            {detailedCase.xpReward} XP gagnés
                          </p>
                        </div>
                      </div>
                      
                      <div className="bg-white p-4 rounded-lg border border-neutral-200 divide-y">
                        <div className="py-4">
                          <h4 className="font-medium mb-2">Informations du patient</h4>
                          <p className="text-neutral-600 text-sm">{detailedCase.patientDetails}</p>
                          <p className="text-neutral-600 text-sm mt-1">{detailedCase.description}</p>
                        </div>
                        
                        <div className="py-4">
                          <h4 className="font-medium mb-2">Diagnostic principal</h4>
                          <p className="text-neutral-600 text-sm">{detailedCase.diagnosis}</p>
                        </div>
                        
                        <div className="py-4">
                          <h4 className="font-medium mb-2">Traitement</h4>
                          <p className="text-neutral-600 text-sm">{detailedCase.treatment}</p>
                        </div>
                        
                        <div className="py-4">
                          <h4 className="font-medium mb-2">Points clés à retenir</h4>
                          <ul className="text-neutral-600 text-sm space-y-2 mt-2">
                            <li className="flex items-start gap-2">
                              <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                              <span>L'asthme est caractérisé par une inflammation chronique des voies respiratoires.</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                              <span>La spirométrie est essentielle pour confirmer le diagnostic d'asthme.</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                              <span>Le traitement doit être ajusté en fonction de la sévérité et du contrôle des symptômes.</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                              <span>L'éducation du patient est cruciale pour une autogestion efficace de l'asthme.</span>
                            </li>
                          </ul>
                        </div>
                      </div>
                      
                      <div className="flex justify-center mt-6">
                        <Link href="/etudes-de-cas">
                          <Button>Revenir à la liste des cas</Button>
                        </Link>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </CardContent>
            
            <CardFooter className="bg-gray-50 p-4 md:p-6 flex justify-between">
              <Button 
                variant="outline" 
                onClick={prevStage}
                disabled={currentStage === CaseStage.Introduction}
              >
                <ChevronLeft className="h-4 w-4 mr-2" />
                Précédent
              </Button>
              
              <Button 
                onClick={nextStage}
                disabled={currentStage === CaseStage.Summary}
              >
                {currentStage === CaseStage.Followup ? "Terminer" : "Suivant"}
                {currentStage !== CaseStage.Followup && <ChevronRight className="h-4 w-4 ml-2" />}
              </Button>
            </CardFooter>
          </Card>
        </main>
        
        <MobileNavigation />
      </div>
    );
  }
  
  // Show case list by default
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <DesktopNavigation />
      
      <main className="container mx-auto p-4 pt-20 pb-24 md:pb-16">
        <div className="mb-6">
          <Link href="/outils-interactifs">
            <Button variant="outline" className="flex items-center gap-2">
              <ChevronLeft className="h-4 w-4" /> Retour aux outils interactifs
            </Button>
          </Link>
          
          <h1 className="text-3xl font-heading font-bold mt-6">Études de cas cliniques</h1>
          <p className="text-neutral-600 mt-2">
            Explorez ces cas cliniques interactifs pour tester et améliorer vos connaissances sur l'asthme
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cases.map((caseItem, index) => (
            <motion.div
              key={caseItem.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden hover:shadow-lg transition-all cursor-pointer card-hover-effect h-full" onClick={() => selectCase(caseItem.id)}>
                <CardHeader className={`bg-gradient-to-r ${
                  index % 3 === 0 ? "from-blue-500 to-indigo-600" :
                  index % 3 === 1 ? "from-purple-500 to-pink-600" :
                  "from-teal-500 to-blue-600"
                } text-white p-5`}>
                  <CardTitle className="text-xl">
                    {caseItem.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-5">
                  <div className="flex items-start mb-4">
                    <div className={`h-14 w-14 rounded-full flex items-center justify-center text-xl font-bold shadow-md text-white ${
                      index % 3 === 0 ? "bg-gradient-to-br from-blue-400 to-indigo-500" :
                      index % 3 === 1 ? "bg-gradient-to-br from-purple-400 to-pink-500" :
                      "bg-gradient-to-br from-teal-400 to-blue-500"
                    }`}>
                      {caseItem.patientDetails.charAt(0)}
                    </div>
                    <div className="ml-4">
                      <h4 className="font-medium">{caseItem.patientDetails}</h4>
                      <p className="text-neutral-500 text-sm mt-1">{caseItem.description}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between mt-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      caseItem.difficulty === "Facile" ? "bg-green-100 text-green-800" :
                      caseItem.difficulty === "Moyen" ? "bg-amber-100 text-amber-800" :
                      "bg-red-100 text-red-800"
                    }`}>
                      {caseItem.difficulty}
                    </span>
                    <span className="text-neutral-500 text-sm flex items-center gap-1">
                      <BookOpen className="h-3.5 w-3.5" />
                      {caseItem.xpReward} XP
                    </span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </main>
      
      <MobileNavigation />
    </div>
  );
}