import { useState, useEffect } from "react";
import { DesktopNavigation } from "@/components/ui/DesktopNavigation";
import { MobileNavigation } from "@/components/ui/MobileNavigation";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { ChevronLeft, ChevronRight, Loader2, BrainCircuit, User, BadgePlus, Stethoscope, Microscope, ClipboardList, Brain, Pill, Calendar, CheckCircle, X, FileText, BookOpen, Info as InfoIcon, Lightbulb as LightbulbIcon, MessageSquare } from "lucide-react";
import { ClinicalCase, DetailedClinicalCase, QuizQuestion } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { ConfettiEffect } from "@/components/animations/ConfettiEffect";
import { useAuth } from "@/hooks/use-auth";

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

export default function ImprovedCasePage() {
  const { toast } = useToast();
  const { user } = useAuth();
  const [currentCaseId, setCurrentCaseId] = useState<number | null>(null);
  const [currentStage, setCurrentStage] = useState<CaseStage>(CaseStage.Introduction);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [answeredQuestions, setAnsweredQuestions] = useState<Record<string, boolean>>({});
  const [score, setScore] = useState<number>(0);
  const [completed, setCompleted] = useState<boolean>(false);
  
  // Fetch clinical cases list
  const { data: clinicalCases, isLoading: isLoadingCases } = useQuery<ClinicalCase[]>({
    queryKey: ['/api/clinical-cases'],
    enabled: Boolean(user),
  });
  
  // Fetch detailed case data if a case is selected
  const { data: detailedCase, isLoading: isLoadingDetailedCase } = useQuery<DetailedClinicalCase>({
    queryKey: ['/api/detailed-clinical-cases', currentCaseId],
    enabled: Boolean(currentCaseId) && Boolean(user),
  });

  // Fetch regular case data as a fallback
  const { data: caseData, isLoading: isLoadingCaseData } = useQuery<ClinicalCase>({
    queryKey: ['/api/clinical-cases', currentCaseId],
    enabled: Boolean(currentCaseId) && Boolean(user),
  });
  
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
  
  // Function to handle starting a case
  const startCase = (caseId: number) => {
    setCurrentCaseId(caseId);
    setCurrentStage(CaseStage.Introduction);
    setAnswers({});
    setAnsweredQuestions({});
    setScore(0);
    setCompleted(false);
  };
  
  const nextStage = () => {
    const stages = Object.values(CaseStage);
    const currentIndex = stages.indexOf(currentStage);
    
    if (currentIndex < stages.length - 1) {
      setCurrentStage(stages[currentIndex + 1] as CaseStage);
    }
    
    // If we're moving to Summary, calculate score and award XP
    if (stages[currentIndex + 1] === CaseStage.Summary && !completed) {
      // Calculate score based on correct answers
      let correctCount = 0;
      let totalQuestions = detailedCase?.quizData?.questions.length || 0;
      
      if (detailedCase?.quizData?.questions) {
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
      if (caseData?.xpReward) {
        awardXpMutation.mutate(caseData.xpReward);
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
  
  const handleSelectAnswer = (question: string, answer: string) => {
    setAnswers(prev => ({
      ...prev,
      [question]: answer
    }));
    
    // Mark this question as answered to show immediate feedback
    setAnsweredQuestions(prev => ({
      ...prev,
      [question]: true
    }));
  };
  
  // Nouvelle fonction - afficher toutes les questions du quiz dans l'étape de diagnostic/traitement
  useEffect(() => {
    if (currentStage === CaseStage.Diagnosis && detailedCase) {
      console.log("DIAGNOSTIC - Cas clinique complet:", detailedCase);
      
      if (detailedCase.quizData) {
        console.log("DIAGNOSTIC - Quiz data complète:", detailedCase.quizData);
        
        if (detailedCase.quizData.questions && Array.isArray(detailedCase.quizData.questions)) {
          console.log("DIAGNOSTIC - Questions de type Array:", detailedCase.quizData.questions);
          console.log("DIAGNOSTIC - Nombre de questions:", detailedCase.quizData.questions.length);
        } else {
          console.log("DIAGNOSTIC - Les questions ne sont pas un tableau:", detailedCase.quizData.questions);
        }
      } else {
        console.log("DIAGNOSTIC - Pas de quizData dans le cas clinique");
      }
    }
  }, [currentStage, detailedCase]);
  
  // Function to get stage-specific questions
  const getStageQuestions = (questions: QuizQuestion[], stage: CaseStage) => {
    // Vérifications de sécurité sur les questions
    if (!questions) {
      console.error(`[${stage}] Questions undefined ou null`);
      return [];
    }
    
    // Si questions n'est pas un tableau (devrait toujours être un tableau selon notre schéma)
    if (!Array.isArray(questions)) {
      console.error(`[${stage}] Questions n'est pas un tableau mais:`, typeof questions);
      return [];
    }
    
    // Filtrer les questions en fonction de l'étape actuelle
    switch (stage) {
      case CaseStage.History:
        return questions.filter(q => q.id.includes('-history'));
      case CaseStage.Examination:
        return questions.filter(q => q.id.includes('-exam'));
      case CaseStage.Investigations:
        return questions.filter(q => q.id.includes('-invest'));
      case CaseStage.Diagnosis:
        return questions.filter(q => q.id.includes('-diag'));
      case CaseStage.Treatment:
        return questions.filter(q => q.id.includes('-treat'));
      case CaseStage.Followup:
        return questions.filter(q => q.id.includes('-follow'));
      default:
        return [];
    }
  };
  
  // If we're loading cases or user is not logged in
  const isLoading = isLoadingCases || !user;
  
  // If no case is selected, show case selection screen
  if (!currentCaseId) {
    return (
      <div className="flex flex-col min-h-screen bg-pattern text-neutral-800">
        <DesktopNavigation />
        
        <main className="flex-1 pt-6 pb-20 md:pb-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-6">
              <Link href="/outils-interactifs">
                <Button variant="ghost" className="flex items-center text-neutral-600 hover:text-neutral-900">
                  <ChevronLeft className="mr-1 h-4 w-4" />
                  Retour aux outils interactifs
                </Button>
              </Link>
              
              <h1 className="text-3xl font-heading font-bold text-neutral-900 mt-4">Cas cliniques</h1>
              <p className="mt-2 text-lg text-neutral-600">Appliquez vos connaissances à des scénarios cliniques réels</p>
            </div>
            
            {isLoading ? (
              <div className="flex justify-center items-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {clinicalCases && clinicalCases.map((clinicalCase: ClinicalCase, index: number) => (
                  <Card key={clinicalCase.id} className="card-hover-effect overflow-hidden shadow-md card-hover-grow">
                    <CardHeader className="bg-gradient-primary bg-opacity-90 pb-2">
                      <div className="flex justify-between items-start">
                        <CardTitle className="text-lg font-heading text-white">{clinicalCase.title}</CardTitle>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          clinicalCase.difficulty === "Facile" ? "bg-green-500 text-white" :
                          clinicalCase.difficulty === "Moyen" ? "bg-amber-500 text-white" :
                          "bg-red-500 text-white"
                        } pulse-glow`}>
                          {clinicalCase.difficulty}
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-4">
                      <div className="flex items-start mb-4">
                        <div className={`h-14 w-14 rounded-full bg-gradient-to-br ${
                          index % 3 === 0 ? "from-blue-500 to-indigo-600" :
                          index % 3 === 1 ? "from-purple-500 to-pink-600" :
                          "from-cyan-500 to-blue-600"
                        } text-white flex items-center justify-center text-xl font-bold shadow-md animate-breath`}>
                          {clinicalCase.patientDetails ? clinicalCase.patientDetails.charAt(0) : "?"}
                        </div>
                        <div className="ml-4">
                          <h4 className="font-medium">{clinicalCase.patientDetails || "Cas verrouillé"}</h4>
                          <p className="text-sm text-neutral-600">{clinicalCase.description}</p>
                        </div>
                      </div>
                      
                      <div className="mt-4 flex items-center text-sm text-neutral-500">
                        <BrainCircuit className="h-4 w-4 mr-1" />
                        <span>Difficulté: {clinicalCase.difficulty}</span>
                        <span className="mx-2">•</span>
                        <BadgePlus className="h-4 w-4 mr-1" />
                        <span>{clinicalCase.xpReward} XP</span>
                      </div>
                    </CardContent>
                    <CardFooter className="pt-0">
                      <Button 
                        className="w-full bg-secondary hover:bg-secondary-dark"
                        onClick={() => startCase(clinicalCase.id)}
                        disabled={index > 2} // Enable all 3 cases
                      >
                        {index <= 2 ? "Démarrer ce cas" : "Verrouillé"}
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            )}
            
            <div className="mt-8 bg-white rounded-lg p-6 shadow-md">
              <h2 className="text-xl font-heading font-semibold mb-4">Qu'est-ce que les cas cliniques ?</h2>
              <p className="text-neutral-600 mb-6">
                Les cas cliniques sont des scénarios interactifs qui vous permettent d'appliquer vos connaissances dans un contexte simulé de rencontre avec un patient. Vous serez guidé à travers le cas, depuis la présentation jusqu'à la prise en charge, en prenant des décisions tout au long du processus.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-primary/5 p-4 rounded-lg">
                  <h3 className="font-medium flex items-center mb-2">
                    <BookOpen className="h-5 w-5 mr-2 text-primary" />
                    Apprendre en pratiquant
                  </h3>
                  <p className="text-sm text-neutral-600">Appliquez vos connaissances théoriques à des scénarios pratiques</p>
                </div>
                
                <div className="bg-primary/5 p-4 rounded-lg">
                  <h3 className="font-medium flex items-center mb-2">
                    <BrainCircuit className="h-5 w-5 mr-2 text-primary" />
                    Raisonnement clinique
                  </h3>
                  <p className="text-sm text-neutral-600">Développez vos compétences de prise de décision pour le diagnostic et le traitement</p>
                </div>
                
                <div className="bg-primary/5 p-4 rounded-lg">
                  <h3 className="font-medium flex items-center mb-2">
                    <BadgePlus className="h-5 w-5 mr-2 text-primary" />
                    Gagner des badges
                  </h3>
                  <p className="text-sm text-neutral-600">Complétez les cas avec succès pour obtenir des badges d'accomplissement</p>
                </div>
              </div>
            </div>
          </div>
        </main>
        
        <MobileNavigation />
      </div>
    );
  }
  
  // Loading state or case not found
  if (isLoadingDetailedCase || !detailedCase) {
    return (
      <div className="flex flex-col min-h-screen bg-pattern">
        <DesktopNavigation />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            {isLoadingDetailedCase ? (
              <>
                <Loader2 className="h-10 w-10 animate-spin text-primary mx-auto mb-4" />
                <h2 className="text-2xl font-bold mb-4">Chargement du cas clinique...</h2>
              </>
            ) : (
              <>
                <h2 className="text-2xl font-bold mb-4">Cas non trouvé</h2>
                <p className="mb-6 text-neutral-600">Le cas que vous recherchez n'existe pas ou n'est pas disponible.</p>
                <Button onClick={() => setCurrentCaseId(null)}>Retour aux cas</Button>
              </>
            )}
          </div>
        </div>
        <MobileNavigation />
      </div>
    );
  }
  
  // Show the current case at the selected stage
  return (
    <div className="flex flex-col min-h-screen bg-pattern text-neutral-800">
      <DesktopNavigation />
      
      <main className="flex-1 pt-6 pb-20 md:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <Button 
              variant="ghost" 
              className="flex items-center text-neutral-600 hover:text-neutral-900"
              onClick={() => setCurrentCaseId(null)}
            >
              <ChevronLeft className="mr-1 h-4 w-4" />
              Retour aux cas cliniques
            </Button>
            
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mt-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-heading font-bold text-neutral-900">Cas #{detailedCase.id}: {detailedCase.title}</h1>
                <p className="mt-1 text-neutral-600">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    detailedCase.difficulty === "Facile" ? "bg-green-100 text-green-800" :
                    detailedCase.difficulty === "Moyen" ? "bg-amber-100 text-amber-800" :
                    "bg-red-100 text-red-800"
                  }`}>
                    {detailedCase.difficulty}
                  </span>
                  <span className="ml-2">{detailedCase.patientDetails}</span>
                </p>
              </div>
              
              <div className="mt-4 md:mt-0">
                <div className="px-3 py-1 rounded-md bg-accent bg-opacity-10 text-accent text-sm flex items-center">
                  <BadgePlus className="h-4 w-4 mr-1" />
                  <span>+{detailedCase.xpReward} XP</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
            <div className="p-6">
              <div className="mb-6">
                <div className="flex space-x-1 overflow-x-auto pb-2">
                  {Object.values(CaseStage).map((stage, index) => (
                    <div 
                      key={stage}
                      className={`flex-shrink-0 py-1 px-3 rounded-full text-xs font-medium ${
                        currentStage === stage ? 
                          'bg-primary text-white' : 
                          index < Object.values(CaseStage).indexOf(currentStage) ?
                            'bg-neutral-200 text-neutral-700' :
                            'bg-neutral-100 text-neutral-400'
                      }`}
                    >
                      {stage === 'introduction' ? 'Introduction' :
                       stage === 'history' ? 'Anamnèse' :
                       stage === 'examination' ? 'Examen clinique' :
                       stage === 'investigations' ? 'Examens' :
                       stage === 'diagnosis' ? 'Diagnostic' :
                       stage === 'treatment' ? 'Traitement' :
                       stage === 'followup' ? 'Suivi' :
                       'Résumé'}
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Introduction Stage - Immersive Storytelling Interface */}
              {currentStage === CaseStage.Introduction && (
                <div className="space-y-6">
                  <Card className="border-0 shadow-lg overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5 opacity-80 z-0"></div>
                    
                    <div className="relative z-10">
                      <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 pb-3 border-b border-primary/10">
                        <div className="flex justify-between items-center">
                          <CardTitle className="text-xl font-heading">
                            <span className="text-primary">{detailedCase.title}</span>
                          </CardTitle>
                          <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary animate-pulse">
                            Nouveau cas
                          </span>
                        </div>
                      </CardHeader>
                      
                      <CardContent className="p-6">
                        <div className="flex flex-col md:flex-row items-start gap-6">
                          <div className="relative flex-shrink-0 w-24 h-24 md:w-32 md:h-32 rounded-lg bg-primary-50 overflow-hidden mb-2 md:mb-0 shadow-md">
                            <User className="h-12 w-12 text-primary absolute z-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                            <div className="absolute inset-0 bg-gradient-to-br from-primary-100 to-primary-200 opacity-50"></div>
                            <div className="absolute bottom-0 left-0 right-0 text-center bg-primary/70 py-1 text-xs text-white">
                              Patient
                            </div>
                          </div>
                          
                          <div className="flex-grow">
                            <div className="mb-6">
                              <h3 className="text-xl font-medium text-neutral-900">
                                {detailedCase.patientDetails}
                              </h3>
                              <p className="text-neutral-500 mt-1 italic border-l-2 border-primary/20 pl-3">
                                {detailedCase.description}
                              </p>
                            </div>
                            
                            <div className="prose prose-sm max-w-none mt-6 text-neutral-600 bg-white/50 p-5 rounded-md border border-neutral-100 shadow-sm">
                              <div className="flex items-start mb-4">
                                <div className="bg-primary/10 p-2 rounded-full mr-3 flex-shrink-0">
                                  <Stethoscope className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                  <h4 className="font-medium text-neutral-800 mb-1">Situation clinique</h4>
                                  <p className="text-neutral-600 italic">
                                    "C'est un mardi matin au Centre Hospitalier Universitaire Mohammed VI de Marrakech. 
                                    Vous êtes en consultation de pneumologie pédiatrique lorsque Mme Benali arrive avec son 
                                    fils Jacob, 8 ans. Elle semble inquiète et vous explique que son fils souffre 
                                    depuis quelques mois de difficultés respiratoires récurrentes..."
                                  </p>
                                </div>
                              </div>
                              
                              <div className="flex items-start mb-4">
                                <div className="bg-blue-50 p-2 rounded-full mr-3 flex-shrink-0">
                                  <MessageSquare className="h-5 w-5 text-blue-500" />
                                </div>
                                <div>
                                  <h4 className="font-medium text-blue-800 mb-1">Votre rôle</h4>
                                  <p>
                                    En tant que médecin, vous allez mener l'investigation clinique complète de ce cas, du recueil 
                                    des antécédents jusqu'au suivi, en passant par l'examen physique, les tests diagnostiques, 
                                    et l'élaboration d'un plan de traitement.
                                  </p>
                                </div>
                              </div>
                            </div>

                            <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-primary/5 rounded-md border border-blue-100/80 shadow-sm">
                              <div className="flex">
                                <div className="mr-4 flex-shrink-0">
                                  <LightbulbIcon className="h-6 w-6 text-amber-500" />
                                </div>
                                <div>
                                  <h4 className="font-medium text-neutral-800 mb-2">Objectifs d'apprentissage</h4>
                                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
                                    <li className="flex items-center text-sm">
                                      <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                                      <span>Reconnaître les symptômes typiques de l'asthme chez l'enfant</span>
                                    </li>
                                    <li className="flex items-center text-sm">
                                      <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                                      <span>Identifier les facteurs de risque et les déclencheurs</span>
                                    </li>
                                    <li className="flex items-center text-sm">
                                      <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                                      <span>Interpréter les tests de fonction respiratoire</span>
                                    </li>
                                    <li className="flex items-center text-sm">
                                      <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                                      <span>Élaborer un plan de traitement personnalisé</span>
                                    </li>
                                    <li className="flex items-center text-sm">
                                      <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                                      <span>Proposer un suivi approprié et des mesures préventives</span>
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </div>
                  </Card>
                  
                  <div className="flex justify-between">
                    <Button
                      variant="outline"
                      onClick={() => setCurrentCaseId(null)}
                      className="group"
                    >
                      <ChevronLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                      Retour aux cas
                    </Button>
                    
                    <Button
                      onClick={nextStage}
                      className="group relative overflow-hidden bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary transition-all duration-300"
                    >
                      <span className="relative z-10 flex items-center">
                        Commencer l'investigation
                        <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                      <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></span>
                    </Button>
                  </div>
                </div>
              )}
              
              {/* History Stage */}
              {currentStage === CaseStage.History && (
                <div className="space-y-6">
                  <Card className="border-0 shadow-sm overflow-hidden">
                    <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5 pb-3">
                      <CardTitle>Anamnèse</CardTitle>
                    </CardHeader>
                    <CardContent className="p-5">
                      <div className="flex items-start space-x-4 mb-6">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <FileText className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-medium">Histoire de la maladie actuelle</h4>
                          <p className="text-neutral-600 mt-2 whitespace-pre-line">
                            {detailedCase.history}
                          </p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                        <div className="bg-neutral-50 p-4 rounded-lg">
                          <h4 className="font-medium mb-2">Points clés de l'anamnèse</h4>
                          <ul className="list-disc list-inside space-y-1 text-sm text-neutral-600">
                            <li>Épisodes récurrents de symptômes respiratoires</li>
                            <li>Déclenchés par l'effort et l'air froid</li>
                            <li>Symptômes nocturnes perturbant le sommeil</li>
                            <li>Impact sur les activités quotidiennes</li>
                            <li>Exacerbation lors des infections respiratoires</li>
                          </ul>
                        </div>
                        
                        <div className="bg-neutral-50 p-4 rounded-lg">
                          <h4 className="font-medium mb-2">Antécédents significatifs</h4>
                          <ul className="list-disc list-inside space-y-1 text-sm text-neutral-600">
                            <li>Personnels : eczéma dans l'enfance</li>
                            <li>Familiaux : père asthmatique</li>
                            <li>Familiaux : mère avec allergies</li>
                            <li>Absence d'autres maladies chroniques</li>
                          </ul>
                        </div>
                      </div>
                      
                      <div className="mt-8 p-4 bg-yellow-50 border border-yellow-100 rounded-md">
                        <h4 className="font-medium text-yellow-800 mb-2 flex items-center">
                          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                          </svg>
                          Réflexion clinique
                        </h4>
                        <p className="text-sm text-yellow-700">
                          Notez la présence d'une histoire familiale d'atopie (asthme paternel, allergies maternelles) et d'antécédents personnels d'eczéma, qui sont des facteurs de risque importants pour le développement de l'asthme chez l'enfant.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                  
                  {/* Quiz sur l'anamnèse */}
                  {detailedCase.quizData && (
                    <div className="mt-6 bg-white border border-primary/10 rounded-md overflow-hidden shadow-sm">
                      <div className="p-4 bg-primary/5 border-b border-primary/10">
                        <h3 className="font-medium text-primary flex items-center">
                          <BrainCircuit className="h-5 w-5 mr-2" />
                          Vérifiez votre compréhension
                        </h3>
                      </div>
                      <div className="p-4">
                        {detailedCase.quizData && getStageQuestions(detailedCase.quizData.questions, CaseStage.History)
                          .map(question => (
                          <div key={question.id} className="mb-4">
                            <div className="bg-neutral-50 p-3 rounded-md mb-3">
                              <h4 className="font-medium text-sm">{question.text}</h4>
                            </div>
                            <RadioGroup 
                              value={answers[question.id] || ''} 
                              onValueChange={(value) => handleSelectAnswer(question.id, value)}
                              className="space-y-2"
                            >
                              {question.options?.map(option => (
                                <div key={option.id} className="flex items-center">
                                  <RadioGroupItem 
                                    value={option.id} 
                                    id={`${question.id}-${option.id}`} 
                                    disabled={answeredQuestions[question.id] || completed} 
                                  />
                                  <Label htmlFor={`${question.id}-${option.id}`} className="ml-2">
                                    {option.text}
                                  </Label>
                                </div>
                              ))}
                            </RadioGroup>
                            
                            {(answeredQuestions[question.id] || completed) && (
                              <div className={`mt-3 p-3 rounded-md ${
                                answers[question.id] === question.correctAnswer ? 
                                  'bg-green-50 border border-green-200' : 
                                  'bg-red-50 border border-red-200'
                              }`}>
                                <div className="flex items-start">
                                  <div className={`rounded-full p-1 mr-2 ${
                                    answers[question.id] === question.correctAnswer ? 
                                      'bg-green-100 text-green-600' : 
                                      'bg-red-100 text-red-600'
                                  }`}>
                                    {answers[question.id] === question.correctAnswer ? 
                                      <CheckCircle className="h-4 w-4" /> : 
                                      <X className="h-4 w-4" />}
                                  </div>
                                  <div>
                                    <p className="text-sm font-medium">
                                      {answers[question.id] === question.correctAnswer ? 
                                        'Bonne réponse' : 
                                        'Réponse incorrecte'}
                                    </p>
                                    <p className="text-xs mt-1 text-neutral-700">{question.explanation}</p>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <div className="flex justify-between">
                    <Button
                      variant="outline"
                      onClick={prevStage}
                    >
                      <ChevronLeft className="mr-2 h-4 w-4" />
                      Précédent
                    </Button>
                    
                    <Button
                      onClick={nextStage}
                    >
                      Suite : Examen clinique
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
              
              {/* Examination Stage */}
              {currentStage === CaseStage.Examination && (
                <div className="space-y-6">
                  <Card className="border-0 shadow-sm overflow-hidden">
                    <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5 pb-3">
                      <CardTitle>Examen clinique</CardTitle>
                    </CardHeader>
                    <CardContent className="p-5">
                      <div className="flex items-start space-x-4 mb-6">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Stethoscope className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-medium">Résultats de l'examen physique</h4>
                          <p className="text-neutral-600 mt-2 whitespace-pre-line">
                            {detailedCase.physicalExam}
                          </p>
                        </div>
                      </div>
                      
                      <div className="mt-8">
                        <h4 className="font-medium mb-3">Signes vitaux</h4>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          <div className="bg-neutral-50 p-3 rounded-lg text-center">
                            <div className="text-sm text-neutral-500 mb-1">Fréq. respiratoire</div>
                            <div className="font-medium">22/min</div>
                          </div>
                          <div className="bg-neutral-50 p-3 rounded-lg text-center">
                            <div className="text-sm text-neutral-500 mb-1">Saturation O₂</div>
                            <div className="font-medium">97%</div>
                          </div>
                          <div className="bg-neutral-50 p-3 rounded-lg text-center">
                            <div className="text-sm text-neutral-500 mb-1">Fréq. cardiaque</div>
                            <div className="font-medium">88 bpm</div>
                          </div>
                          <div className="bg-neutral-50 p-3 rounded-lg text-center">
                            <div className="text-sm text-neutral-500 mb-1">Température</div>
                            <div className="font-medium">36.8°C</div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="mt-8 p-4 bg-yellow-50 border border-yellow-100 rounded-md">
                        <h4 className="font-medium text-yellow-800 mb-2 flex items-center">
                          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                          </svg>
                          Points importants de l'examen
                        </h4>
                        <p className="text-sm text-yellow-700">
                          La présence de sibilants expiratoires à l'auscultation est caractéristique de l'asthme. Notez également les signes d'atopie (rhinorrhée claire, congestion nasale, eczéma) qui constituent la "marche atopique" : eczéma → rhinite allergique → asthme.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                  
                  {/* Quiz sur l'examen clinique */}
                  {detailedCase.quizData && (
                    <div className="mt-6 bg-white border border-primary/10 rounded-md overflow-hidden shadow-sm">
                      <div className="p-4 bg-primary/5 border-b border-primary/10">
                        <h3 className="font-medium text-primary flex items-center">
                          <Stethoscope className="h-5 w-5 mr-2" />
                          Vérifiez vos connaissances sur l'examen clinique
                        </h3>
                      </div>
                      <div className="p-4">
                        {detailedCase.quizData && getStageQuestions(detailedCase.quizData.questions, CaseStage.Examination)
                          .map(question => (
                          <div key={question.id} className="mb-4">
                            <div className="bg-neutral-50 p-3 rounded-md mb-3">
                              <h4 className="font-medium text-sm">{question.text}</h4>
                            </div>
                            <RadioGroup 
                              value={answers[question.id] || ''} 
                              onValueChange={(value) => handleSelectAnswer(question.id, value)}
                              className="space-y-2"
                            >
                              {question.options?.map(option => (
                                <div key={option.id} className="flex items-center">
                                  <RadioGroupItem 
                                    value={option.id} 
                                    id={`${question.id}-${option.id}`} 
                                    disabled={answeredQuestions[question.id] || completed} 
                                  />
                                  <Label htmlFor={`${question.id}-${option.id}`} className="ml-2">
                                    {option.text}
                                  </Label>
                                </div>
                              ))}
                            </RadioGroup>
                            
                            {(answeredQuestions[question.id] || completed) && (
                              <div className={`mt-3 p-3 rounded-md ${
                                answers[question.id] === question.correctAnswer ? 
                                  'bg-green-50 border border-green-200' : 
                                  'bg-red-50 border border-red-200'
                              }`}>
                                <div className="flex items-start">
                                  <div className={`rounded-full p-1 mr-2 ${
                                    answers[question.id] === question.correctAnswer ? 
                                      'bg-green-100 text-green-600' : 
                                      'bg-red-100 text-red-600'
                                  }`}>
                                    {answers[question.id] === question.correctAnswer ? 
                                      <CheckCircle className="h-4 w-4" /> : 
                                      <X className="h-4 w-4" />}
                                  </div>
                                  <div>
                                    <p className="text-sm font-medium">
                                      {answers[question.id] === question.correctAnswer ? 
                                        'Bonne réponse' : 
                                        'Réponse incorrecte'}
                                    </p>
                                    <p className="text-xs mt-1 text-neutral-700">{question.explanation}</p>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <div className="flex justify-between">
                    <Button
                      variant="outline"
                      onClick={prevStage}
                    >
                      <ChevronLeft className="mr-2 h-4 w-4" />
                      Précédent
                    </Button>
                    
                    <Button
                      onClick={nextStage}
                    >
                      Suite : Examens complémentaires
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
              
              {/* Investigations Stage */}
              {currentStage === CaseStage.Investigations && (
                <div className="space-y-6">
                  <Card className="border-0 shadow-sm overflow-hidden">
                    <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5 pb-3">
                      <CardTitle>Examens complémentaires</CardTitle>
                    </CardHeader>
                    <CardContent className="p-5">
                      <div className="flex items-start space-x-4 mb-6">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Microscope className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-medium">Résultats des examens</h4>
                          <p className="text-neutral-600 mt-2 whitespace-pre-line">
                            {detailedCase.investigations}
                          </p>
                        </div>
                      </div>
                      
                      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-medium mb-3">Tests de fonction respiratoire</h4>
                          <table className="min-w-full border-collapse text-sm">
                            <thead>
                              <tr className="bg-neutral-100">
                                <th className="border px-3 py-2 text-left">Test</th>
                                <th className="border px-3 py-2 text-left">Résultat</th>
                                <th className="border px-3 py-2 text-left">Interprétation</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td className="border px-3 py-2">DEP</td>
                                <td className="border px-3 py-2">180 L/min</td>
                                <td className="border px-3 py-2">75% de la valeur prédite</td>
                              </tr>
                              <tr>
                                <td className="border px-3 py-2">VEMS/CVF</td>
                                <td className="border px-3 py-2">0.78</td>
                                <td className="border px-3 py-2">Légèrement réduit</td>
                              </tr>
                              <tr>
                                <td className="border px-3 py-2">Test bronchodilatateur</td>
                                <td className="border px-3 py-2">+15% VEMS</td>
                                <td className="border px-3 py-2 text-green-600 font-medium">Positif</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                        
                        <div>
                          <h4 className="font-medium mb-3">Tests allergologiques</h4>
                          <table className="min-w-full border-collapse text-sm">
                            <thead>
                              <tr className="bg-neutral-100">
                                <th className="border px-3 py-2 text-left">Allergène</th>
                                <th className="border px-3 py-2 text-left">Résultat</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td className="border px-3 py-2">Acariens</td>
                                <td className="border px-3 py-2 text-green-600 font-medium">Positif</td>
                              </tr>
                              <tr>
                                <td className="border px-3 py-2">Poils de chat</td>
                                <td className="border px-3 py-2 text-green-600 font-medium">Positif</td>
                              </tr>
                              <tr>
                                <td className="border px-3 py-2">Pollens</td>
                                <td className="border px-3 py-2">Négatif</td>
                              </tr>
                              <tr>
                                <td className="border px-3 py-2">Moisissures</td>
                                <td className="border px-3 py-2">Négatif</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                      
                      <div className="mt-8 p-4 bg-blue-50 border border-blue-100 rounded-md">
                        <h4 className="font-medium text-blue-800 mb-2 flex items-center">
                          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          Interprétation des résultats
                        </h4>
                        <p className="text-sm text-blue-700">
                          La spirométrie montre une obstruction réversible des voies aériennes (amélioration de 15% du VEMS après bronchodilatateur), ce qui est caractéristique de l'asthme. Les tests cutanés d'allergie positifs pour les acariens et les poils de chat indiquent une composante allergique.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                  
                  {/* Quiz sur les investigations */}
                  {detailedCase.quizData && (
                    <div className="mt-6 bg-white border border-primary/10 rounded-md overflow-hidden shadow-sm">
                      <div className="p-4 bg-primary/5 border-b border-primary/10">
                        <h3 className="font-medium text-primary flex items-center">
                          <Microscope className="h-5 w-5 mr-2" />
                          Vérifiez vos connaissances sur les examens complémentaires
                        </h3>
                      </div>
                      <div className="p-4">
                        {detailedCase.quizData && getStageQuestions(detailedCase.quizData.questions, CaseStage.Investigations)
                          .map(question => (
                          <div key={question.id} className="mb-4">
                            <div className="bg-neutral-50 p-3 rounded-md mb-3">
                              <h4 className="font-medium text-sm">{question.text}</h4>
                            </div>
                            <RadioGroup 
                              value={answers[question.id] || ''} 
                              onValueChange={(value) => handleSelectAnswer(question.id, value)}
                              className="space-y-2"
                            >
                              {question.options?.map(option => (
                                <div key={option.id} className="flex items-center">
                                  <RadioGroupItem 
                                    value={option.id} 
                                    id={`${question.id}-${option.id}`} 
                                    disabled={answeredQuestions[question.id] || completed} 
                                  />
                                  <Label htmlFor={`${question.id}-${option.id}`} className="ml-2">
                                    {option.text}
                                  </Label>
                                </div>
                              ))}
                            </RadioGroup>
                            
                            {(answeredQuestions[question.id] || completed) && (
                              <div className={`mt-3 p-3 rounded-md ${
                                answers[question.id] === question.correctAnswer ? 
                                  'bg-green-50 border border-green-200' : 
                                  'bg-red-50 border border-red-200'
                              }`}>
                                <div className="flex items-start">
                                  <div className={`rounded-full p-1 mr-2 ${
                                    answers[question.id] === question.correctAnswer ? 
                                      'bg-green-100 text-green-600' : 
                                      'bg-red-100 text-red-600'
                                  }`}>
                                    {answers[question.id] === question.correctAnswer ? 
                                      <CheckCircle className="h-4 w-4" /> : 
                                      <X className="h-4 w-4" />}
                                  </div>
                                  <div>
                                    <p className="text-sm font-medium">
                                      {answers[question.id] === question.correctAnswer ? 
                                        'Bonne réponse' : 
                                        'Réponse incorrecte'}
                                    </p>
                                    <p className="text-xs mt-1 text-neutral-700">{question.explanation}</p>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <div className="flex justify-between">
                    <Button
                      variant="outline"
                      onClick={prevStage}
                    >
                      <ChevronLeft className="mr-2 h-4 w-4" />
                      Précédent
                    </Button>
                    
                    <Button
                      onClick={nextStage}
                    >
                      Suite : Diagnostic
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
              
              {/* Diagnosis Stage */}
              {currentStage === CaseStage.Diagnosis && (
                <div className="space-y-6">
                  <Card className="border-0 shadow-sm overflow-hidden">
                    <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5 pb-3">
                      <CardTitle>Diagnostic</CardTitle>
                    </CardHeader>
                    <CardContent className="p-5">
                      <div className="flex items-start space-x-4 mb-6">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <BrainCircuit className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-medium">Diagnostic retenu</h4>
                          <p className="text-primary-600 mt-2 font-medium text-lg">
                            {detailedCase.diagnosis}
                          </p>
                        </div>
                      </div>
                      
                      <div className="mt-6">
                        <h4 className="font-medium mb-3">Critères diagnostiques de l'asthme</h4>
                        <div className="bg-neutral-50 p-4 rounded-lg">
                          <ul className="space-y-3">
                            <li className="flex items-start">
                              <div className="bg-green-100 text-green-800 h-6 w-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 mr-2">
                                <CheckCircle className="h-4 w-4" />
                              </div>
                              <div>
                                <span className="font-medium">Histoire typique de symptômes respiratoires</span>
                                <p className="text-sm text-neutral-600 mt-1">Épisodes récurrents de respiration sifflante, toux, oppression thoracique et essoufflement</p>
                              </div>
                            </li>
                            <li className="flex items-start">
                              <div className="bg-green-100 text-green-800 h-6 w-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 mr-2">
                                <CheckCircle className="h-4 w-4" />
                              </div>
                              <div>
                                <span className="font-medium">Variabilité des symptômes</span>
                                <p className="text-sm text-neutral-600 mt-1">Variation en intensité et dans le temps</p>
                              </div>
                            </li>
                            <li className="flex items-start">
                              <div className="bg-green-100 text-green-800 h-6 w-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 mr-2">
                                <CheckCircle className="h-4 w-4" />
                              </div>
                              <div>
                                <span className="font-medium">Déclencheurs typiques</span>
                                <p className="text-sm text-neutral-600 mt-1">Exercice, air froid, infections respiratoires</p>
                              </div>
                            </li>
                            <li className="flex items-start">
                              <div className="bg-green-100 text-green-800 h-6 w-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 mr-2">
                                <CheckCircle className="h-4 w-4" />
                              </div>
                              <div>
                                <span className="font-medium">Obstruction réversible des voies aériennes</span>
                                <p className="text-sm text-neutral-600 mt-1">Amélioration de 15% du VEMS après bronchodilatateur</p>
                              </div>
                            </li>
                            <li className="flex items-start">
                              <div className="bg-green-100 text-green-800 h-6 w-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 mr-2">
                                <CheckCircle className="h-4 w-4" />
                              </div>
                              <div>
                                <span className="font-medium">Terrain atopique</span>
                                <p className="text-sm text-neutral-600 mt-1">Antécédent d'eczéma, tests cutanés positifs, histoire familiale d'atopie</p>
                              </div>
                            </li>
                          </ul>
                        </div>
                      </div>
                      
                      <div className="mt-8 p-4 bg-blue-50 border border-blue-100 rounded-md">
                        <h4 className="font-medium text-blue-800 mb-2 flex items-center">
                          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          Classification de la sévérité
                        </h4>
                        <p className="text-sm text-blue-700">
                          Le diagnostic d'asthme persistant léger à modéré est basé sur la fréquence des symptômes (diurnes et nocturnes), l'impact sur les activités, et les résultats des tests de fonction respiratoire (DEP à 75% de la valeur prédite). La composante allergique est confirmée par les tests cutanés positifs aux acariens et aux poils de chat.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                  
                  {/* Quiz sur le diagnostic */}
                  {detailedCase.quizData && (
                    <div className="mt-6 bg-white border border-primary/10 rounded-md overflow-hidden shadow-sm">
                      <div className="p-4 bg-primary/5 border-b border-primary/10">
                        <h3 className="font-medium text-primary flex items-center">
                          <BrainCircuit className="h-5 w-5 mr-2" />
                          Vérifiez vos connaissances sur le diagnostic de l'asthme
                        </h3>
                      </div>
                      <div className="p-4">
                        {detailedCase.quizData && detailedCase.quizData.questions && Array.isArray(detailedCase.quizData.questions) && 
                          getStageQuestions(detailedCase.quizData.questions, CaseStage.Diagnosis).map(question => (
                            <div key={question.id} className="mb-4">
                              <div className="bg-neutral-50 p-3 rounded-md mb-3">
                                <h4 className="font-medium text-sm">{question.text}</h4>
                              </div>
                              <RadioGroup 
                                value={answers[question.id] || ''} 
                                onValueChange={(value) => handleSelectAnswer(question.id, value)}
                                className="space-y-2"
                              >
                                {question.options?.map(option => (
                                  <div key={option.id} className="flex items-center">
                                    <RadioGroupItem 
                                      value={option.id} 
                                      id={`${question.id}-${option.id}`} 
                                      disabled={answeredQuestions[question.id] || completed} 
                                    />
                                    <Label htmlFor={`${question.id}-${option.id}`} className="ml-2">
                                      {option.text}
                                    </Label>
                                  </div>
                                ))}
                              </RadioGroup>
                              
                              {(answeredQuestions[question.id] || completed) && (
                                <div className={`mt-3 p-3 rounded-md ${
                                  answers[question.id] === question.correctAnswer ? 
                                    'bg-green-50 border border-green-200' : 
                                    'bg-red-50 border border-red-200'
                                }`}>
                                  <div className="flex items-start">
                                    <div className={`rounded-full p-1 mr-2 ${
                                      answers[question.id] === question.correctAnswer ? 
                                        'bg-green-100 text-green-600' : 
                                        'bg-red-100 text-red-600'
                                    }`}>
                                      {answers[question.id] === question.correctAnswer ? 
                                        <CheckCircle className="h-4 w-4" /> : 
                                        <X className="h-4 w-4" />}
                                    </div>
                                    <div>
                                      <p className="text-sm font-medium">
                                        {answers[question.id] === question.correctAnswer ? 
                                          'Bonne réponse' : 
                                          'Réponse incorrecte'}
                                      </p>
                                      <p className="text-xs mt-1 text-neutral-700">{question.explanation}</p>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          ))
                        }
                      </div>
                    </div>
                  )}
                  
                  <div className="flex justify-between">
                    <Button
                      variant="outline"
                      onClick={prevStage}
                    >
                      <ChevronLeft className="mr-2 h-4 w-4" />
                      Précédent
                    </Button>
                    
                    <Button
                      onClick={nextStage}
                    >
                      Suite : Traitement
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
              
              {/* Treatment Stage */}
              {currentStage === CaseStage.Treatment && (
                <div className="space-y-6">
                  <Card className="border-0 shadow-sm overflow-hidden">
                    <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5 pb-3">
                      <CardTitle>Traitement</CardTitle>
                    </CardHeader>
                    <CardContent className="p-5">
                      <div className="flex items-start space-x-4 mb-6">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Pill className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-medium">Plan de traitement</h4>
                          <p className="text-neutral-600 mt-2 whitespace-pre-line">
                            {detailedCase.treatment}
                          </p>
                        </div>
                      </div>
                      
                      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-primary/5 p-4 rounded-lg">
                          <h4 className="font-medium mb-3">Traitement pharmacologique</h4>
                          <ul className="space-y-3">
                            <li className="flex items-start">
                              <div className="bg-green-100 text-green-800 h-6 w-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 mr-2">1</div>
                              <div>
                                <span className="font-medium">Traitement de fond</span>
                                <p className="text-sm text-neutral-600 mt-1">Corticostéroïde inhalé à faible dose (budésonide ou équivalent)</p>
                              </div>
                            </li>
                            <li className="flex items-start">
                              <div className="bg-green-100 text-green-800 h-6 w-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 mr-2">2</div>
                              <div>
                                <span className="font-medium">Traitement de secours</span>
                                <p className="text-sm text-neutral-600 mt-1">Salbutamol (béta-2 agoniste à courte durée d'action) à la demande</p>
                              </div>
                            </li>
                          </ul>
                        </div>
                        
                        <div className="bg-secondary/5 p-4 rounded-lg">
                          <h4 className="font-medium mb-3">Mesures non pharmacologiques</h4>
                          <ul className="space-y-3">
                            <li className="flex items-start">
                              <div className="bg-blue-100 text-blue-800 h-6 w-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 mr-2">1</div>
                              <div>
                                <span className="font-medium">Contrôle environnemental</span>
                                <p className="text-sm text-neutral-600 mt-1">Housses anti-acariens, éviter l'exposition aux poils d'animaux</p>
                              </div>
                            </li>
                            <li className="flex items-start">
                              <div className="bg-blue-100 text-blue-800 h-6 w-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 mr-2">2</div>
                              <div>
                                <span className="font-medium">Éducation</span>
                                <p className="text-sm text-neutral-600 mt-1">Plan d'action écrit, reconnaissance des signes d'aggravation</p>
                              </div>
                            </li>
                          </ul>
                        </div>
                      </div>
                      
                      <div className="mt-8 p-4 bg-yellow-50 border border-yellow-100 rounded-md">
                        <h4 className="font-medium text-yellow-800 mb-2 flex items-center">
                          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                          </svg>
                          Points importants du traitement
                        </h4>
                        <p className="text-sm text-yellow-700">
                          L'éducation thérapeutique et la vérification de la technique d'inhalation sont aussi importantes que la prescription médicamenteuse elle-même. Pour un enfant de 8 ans, l'utilisation d'une chambre d'inhalation est généralement recommandée pour optimiser l'administration du médicament.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                  
                  {/* Quiz sur le traitement */}
                  {detailedCase.quizData && (
                    <div className="mt-6 bg-white border border-primary/10 rounded-md overflow-hidden shadow-sm">
                      <div className="p-4 bg-primary/5 border-b border-primary/10">
                        <h3 className="font-medium text-primary flex items-center">
                          <Pill className="h-5 w-5 mr-2" />
                          Vérifiez vos connaissances sur le traitement de l'asthme
                        </h3>
                      </div>
                      <div className="p-4">
                        {detailedCase.quizData && detailedCase.quizData.questions && Array.isArray(detailedCase.quizData.questions) && 
                          getStageQuestions(detailedCase.quizData.questions, CaseStage.Treatment).map(question => (
                          <div key={question.id} className="mb-4">
                            <div className="bg-neutral-50 p-3 rounded-md mb-3">
                              <h4 className="font-medium text-sm">{question.text}</h4>
                            </div>
                            <RadioGroup 
                              value={answers[question.id] || ''} 
                              onValueChange={(value) => handleSelectAnswer(question.id, value)}
                              className="space-y-2"
                            >
                              {question.options?.map(option => (
                                <div key={option.id} className="flex items-center">
                                  <RadioGroupItem 
                                    value={option.id} 
                                    id={`${question.id}-${option.id}`} 
                                    disabled={answeredQuestions[question.id] || completed} 
                                  />
                                  <Label htmlFor={`${question.id}-${option.id}`} className="ml-2">
                                    {option.text}
                                  </Label>
                                </div>
                              ))}
                            </RadioGroup>
                            
                            {(answeredQuestions[question.id] || completed) && (
                              <div className={`mt-3 p-3 rounded-md ${
                                answers[question.id] === question.correctAnswer ? 
                                  'bg-green-50 border border-green-200' : 
                                  'bg-red-50 border border-red-200'
                              }`}>
                                <div className="flex items-start">
                                  <div className={`rounded-full p-1 mr-2 ${
                                    answers[question.id] === question.correctAnswer ? 
                                      'bg-green-100 text-green-600' : 
                                      'bg-red-100 text-red-600'
                                  }`}>
                                    {answers[question.id] === question.correctAnswer ? 
                                      <CheckCircle className="h-4 w-4" /> : 
                                      <X className="h-4 w-4" />}
                                  </div>
                                  <div>
                                    <p className="text-sm font-medium">
                                      {answers[question.id] === question.correctAnswer ? 
                                        'Bonne réponse' : 
                                        'Réponse incorrecte'}
                                    </p>
                                    <p className="text-xs mt-1 text-neutral-700">{question.explanation}</p>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <div className="flex justify-between">
                    <Button
                      variant="outline"
                      onClick={prevStage}
                    >
                      <ChevronLeft className="mr-2 h-4 w-4" />
                      Précédent
                    </Button>
                    
                    <Button
                      onClick={nextStage}
                    >
                      Suite : Suivi
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
              
              {/* Follow-up Stage */}
              {currentStage === CaseStage.Followup && (
                <div className="space-y-6">
                  <Card className="border-0 shadow-sm overflow-hidden">
                    <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5 pb-3">
                      <CardTitle>Suivi et surveillance</CardTitle>
                    </CardHeader>
                    <CardContent className="p-5">
                      <div className="flex items-start space-x-4 mb-6">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Calendar className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-medium">Plan de suivi</h4>
                          <p className="text-neutral-600 mt-2 whitespace-pre-line">
                            {detailedCase.followUp}
                          </p>
                        </div>
                      </div>
                      
                      <div className="mt-8">
                        <h4 className="font-medium mb-3">Calendrier de suivi recommandé</h4>
                        <div className="relative">
                          <div className="absolute left-4 inset-y-0 w-0.5 bg-gray-200"></div>
                          <div className="space-y-6 relative">
                            <div className="flex">
                              <div className="flex-shrink-0 h-8 w-8 rounded-full bg-primary flex items-center justify-center z-10 mr-4">
                                <span className="text-white text-sm font-medium">1</span>
                              </div>
                              <div className="bg-neutral-50 p-3 rounded-lg flex-grow">
                                <h5 className="font-medium text-sm">Visite à 4-6 semaines</h5>
                                <p className="text-xs text-neutral-600 mt-1">Évaluation de la réponse initiale au traitement, vérification de la technique d'inhalation</p>
                              </div>
                            </div>
                            
                            <div className="flex">
                              <div className="flex-shrink-0 h-8 w-8 rounded-full bg-primary flex items-center justify-center z-10 mr-4">
                                <span className="text-white text-sm font-medium">2</span>
                              </div>
                              <div className="bg-neutral-50 p-3 rounded-lg flex-grow">
                                <h5 className="font-medium text-sm">Suivi à 3 mois</h5>
                                <p className="text-xs text-neutral-600 mt-1">Évaluation du contrôle de l'asthme, ajustement thérapeutique si nécessaire</p>
                              </div>
                            </div>
                            
                            <div className="flex">
                              <div className="flex-shrink-0 h-8 w-8 rounded-full bg-primary flex items-center justify-center z-10 mr-4">
                                <span className="text-white text-sm font-medium">3</span>
                              </div>
                              <div className="bg-neutral-50 p-3 rounded-lg flex-grow">
                                <h5 className="font-medium text-sm">Suivi à 6 mois</h5>
                                <p className="text-xs text-neutral-600 mt-1">Spirométrie de contrôle, évaluation de la croissance, considération d'une réduction de dose si bon contrôle</p>
                              </div>
                            </div>
                            
                            <div className="flex">
                              <div className="flex-shrink-0 h-8 w-8 rounded-full bg-primary flex items-center justify-center z-10 mr-4">
                                <span className="text-white text-sm font-medium">4</span>
                              </div>
                              <div className="bg-neutral-50 p-3 rounded-lg flex-grow">
                                <h5 className="font-medium text-sm">Suivi annuel</h5>
                                <p className="text-xs text-neutral-600 mt-1">Révision complète du plan de traitement, vaccination antigrippale, surveillance de la croissance</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="mt-8 p-4 bg-blue-50 border border-blue-100 rounded-md">
                        <h4 className="font-medium text-blue-800 mb-2 flex items-center">
                          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          Objectifs du suivi
                        </h4>
                        <p className="text-sm text-blue-700">
                          Le suivi régulier permet d'évaluer l'efficacité du traitement, d'ajuster les doses selon le niveau de contrôle, de détecter précocement les exacerbations, de surveiller les effets secondaires potentiels (notamment sur la croissance), et de renforcer l'éducation thérapeutique.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                  
                  {/* Quiz sur le suivi */}
                  {detailedCase.quizData && (
                    <div className="mt-6 bg-white border border-primary/10 rounded-md overflow-hidden shadow-sm">
                      <div className="p-4 bg-primary/5 border-b border-primary/10">
                        <h3 className="font-medium text-primary flex items-center">
                          <Calendar className="h-5 w-5 mr-2" />
                          Vérifiez vos connaissances sur le suivi de l'asthme
                        </h3>
                      </div>
                      <div className="p-4">
                        {detailedCase.quizData && detailedCase.quizData.questions && Array.isArray(detailedCase.quizData.questions) && 
                          getStageQuestions(detailedCase.quizData.questions, CaseStage.Followup).map(question => (
                          <div key={question.id} className="mb-4">
                            <div className="bg-neutral-50 p-3 rounded-md mb-3">
                              <h4 className="font-medium text-sm">{question.text}</h4>
                            </div>
                            <RadioGroup 
                              value={answers[question.id] || ''} 
                              onValueChange={(value) => handleSelectAnswer(question.id, value)}
                              className="space-y-2"
                            >
                              {question.options?.map(option => (
                                <div key={option.id} className="flex items-center">
                                  <RadioGroupItem 
                                    value={option.id} 
                                    id={`${question.id}-${option.id}`} 
                                    disabled={answeredQuestions[question.id] || completed} 
                                  />
                                  <Label htmlFor={`${question.id}-${option.id}`} className="ml-2">
                                    {option.text}
                                  </Label>
                                </div>
                              ))}
                            </RadioGroup>
                            
                            {(answeredQuestions[question.id] || completed) && (
                              <div className={`mt-3 p-3 rounded-md ${
                                answers[question.id] === question.correctAnswer ? 
                                  'bg-green-50 border border-green-200' : 
                                  'bg-red-50 border border-red-200'
                              }`}>
                                <div className="flex items-start">
                                  <div className={`rounded-full p-1 mr-2 ${
                                    answers[question.id] === question.correctAnswer ? 
                                      'bg-green-100 text-green-600' : 
                                      'bg-red-100 text-red-600'
                                  }`}>
                                    {answers[question.id] === question.correctAnswer ? 
                                      <CheckCircle className="h-4 w-4" /> : 
                                      <X className="h-4 w-4" />}
                                  </div>
                                  <div>
                                    <p className="text-sm font-medium">
                                      {answers[question.id] === question.correctAnswer ? 
                                        'Bonne réponse' : 
                                        'Réponse incorrecte'}
                                    </p>
                                    <p className="text-xs mt-1 text-neutral-700">{question.explanation}</p>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <div className="flex justify-between">
                    <Button
                      variant="outline"
                      onClick={prevStage}
                    >
                      <ChevronLeft className="mr-2 h-4 w-4" />
                      Précédent
                    </Button>
                    
                    <Button
                      onClick={nextStage}
                    >
                      Terminer le cas
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
              
              {/* Summary Stage */}
              {currentStage === CaseStage.Summary && (
                <div className="space-y-6">
                  <div className="text-center mb-6">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary text-white mb-4">
                      <CheckCircle className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-bold">Cas clinique complété !</h3>
                    <p className="text-neutral-600 mt-2">Vous avez terminé ce cas clinique. Voici un résumé détaillé du cas et de votre prise en charge.</p>
                    {score >= 80 && <ConfettiEffect active={completed} duration={3000} />}
                  </div>
                  
                  <Card className="mb-6 overflow-hidden border-0 shadow-md">
                    <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 pb-3">
                      <div className="flex justify-between items-center">
                        <CardTitle className="text-lg">Résumé du cas</CardTitle>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          score >= 80 ? 'bg-green-100 text-green-800' : 
                          score >= 60 ? 'bg-amber-100 text-amber-800' : 
                          'bg-red-100 text-red-800'
                        }`}>
                          Score: {score}%
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent className="p-5">
                      <div className="h-2 bg-neutral-100 rounded-full mb-6">
                        <div 
                          className={`h-2 rounded-full ${
                            score >= 80 ? 'bg-green-500' : 
                            score >= 60 ? 'bg-amber-500' : 
                            'bg-red-500'
                          }`} 
                          style={{ width: `${score}%` }}
                        ></div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div className="bg-neutral-50 rounded-lg p-4 border border-neutral-100">
                          <div className="flex items-center mb-2">
                            <User className="h-5 w-5 text-primary mr-2" />
                            <h4 className="font-medium text-neutral-800">Informations patient</h4>
                          </div>
                          <p className="text-sm text-neutral-600 mb-1"><span className="font-medium">Patient:</span> {detailedCase.patientDetails}</p>
                          <p className="text-sm text-neutral-600"><span className="font-medium">Présentation:</span> {detailedCase.description}</p>
                        </div>
                        
                        <div className="bg-neutral-50 rounded-lg p-4 border border-neutral-100">
                          <div className="flex items-center mb-2">
                            <BrainCircuit className="h-5 w-5 text-secondary mr-2" />
                            <h4 className="font-medium text-neutral-800">Diagnostic</h4>
                          </div>
                          <p className="text-sm text-neutral-600">{detailedCase.diagnosis}</p>
                        </div>
                      </div>
                      
                      <div className="bg-neutral-50 rounded-lg p-4 border border-neutral-100 mb-4">
                        <div className="flex items-center mb-2">
                          <Pill className="h-5 w-5 text-accent mr-2" />
                          <h4 className="font-medium text-neutral-800">Plan de traitement</h4>
                        </div>
                        <p className="text-sm text-neutral-600 whitespace-pre-line">{detailedCase.treatment}</p>
                      </div>
                      
                      <Tabs defaultValue="details" className="mt-6">
                        <TabsList className="w-full grid grid-cols-3">
                          <TabsTrigger value="details">Détails cliniques</TabsTrigger>
                          <TabsTrigger value="quiz">Évaluation</TabsTrigger>
                          <TabsTrigger value="reflection">Réflexion</TabsTrigger>
                        </TabsList>
                        
                        <TabsContent value="details" className="mt-4 space-y-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Card>
                              <CardHeader className="py-3 px-4 bg-neutral-50 border-b">
                                <div className="flex items-center">
                                  <FileText className="h-4 w-4 text-primary mr-2" />
                                  <CardTitle className="text-sm">Histoire complète</CardTitle>
                                </div>
                              </CardHeader>
                              <CardContent className="p-4">
                                <p className="text-sm text-neutral-600 whitespace-pre-line">{detailedCase.history}</p>
                              </CardContent>
                            </Card>
                            
                            <Card>
                              <CardHeader className="py-3 px-4 bg-neutral-50 border-b">
                                <div className="flex items-center">
                                  <Stethoscope className="h-4 w-4 text-primary mr-2" />
                                  <CardTitle className="text-sm">Examen physique</CardTitle>
                                </div>
                              </CardHeader>
                              <CardContent className="p-4">
                                <p className="text-sm text-neutral-600 whitespace-pre-line">{detailedCase.physicalExam}</p>
                              </CardContent>
                            </Card>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Card>
                              <CardHeader className="py-3 px-4 bg-neutral-50 border-b">
                                <div className="flex items-center">
                                  <Microscope className="h-4 w-4 text-primary mr-2" />
                                  <CardTitle className="text-sm">Investigations</CardTitle>
                                </div>
                              </CardHeader>
                              <CardContent className="p-4">
                                <p className="text-sm text-neutral-600 whitespace-pre-line">{detailedCase.investigations}</p>
                              </CardContent>
                            </Card>
                            
                            <Card>
                              <CardHeader className="py-3 px-4 bg-neutral-50 border-b">
                                <div className="flex items-center">
                                  <Calendar className="h-4 w-4 text-primary mr-2" />
                                  <CardTitle className="text-sm">Suivi</CardTitle>
                                </div>
                              </CardHeader>
                              <CardContent className="p-4">
                                <p className="text-sm text-neutral-600 whitespace-pre-line">{detailedCase.followUp}</p>
                              </CardContent>
                            </Card>
                          </div>
                        </TabsContent>
                        
                        <TabsContent value="quiz" className="mt-4">
                          {detailedCase.quizData && detailedCase.quizData.questions.map((question) => (
                            <div key={question.id} className="mb-6">
                              <div className="bg-neutral-50 p-3 rounded-md mb-3">
                                <h4 className="font-medium text-sm">{question.text}</h4>
                              </div>
                              <RadioGroup value={answers[question.id] || ''} 
                                          onValueChange={(value) => handleSelectAnswer(question.id, value)}
                                          className="space-y-2">
                                {question.options?.map(option => (
                                  <div key={option.id} className="flex items-center">
                                    <RadioGroupItem value={option.id} id={`${question.id}-${option.id}`} 
                                                   disabled={answeredQuestions[question.id] || completed} />
                                    <Label htmlFor={`${question.id}-${option.id}`} className="ml-2">
                                      {option.text}
                                    </Label>
                                  </div>
                                ))}
                              </RadioGroup>
                              
                              {(answeredQuestions[question.id] || completed) && (
                                <div className={`mt-3 p-3 rounded-md ${
                                  answers[question.id] === question.correctAnswer ? 
                                    'bg-green-50 border border-green-200' : 
                                    'bg-red-50 border border-red-200'
                                }`}>
                                  <div className="flex items-start">
                                    <div className={`rounded-full p-1 mr-2 ${
                                      answers[question.id] === question.correctAnswer ? 
                                        'bg-green-100 text-green-600' : 
                                        'bg-red-100 text-red-600'
                                    }`}>
                                      {answers[question.id] === question.correctAnswer ? 
                                        <CheckCircle className="h-4 w-4" /> : 
                                        <X className="h-4 w-4" />}
                                    </div>
                                    <div>
                                      <p className="text-sm font-medium">
                                        {answers[question.id] === question.correctAnswer ? 
                                          'Bonne réponse' : 
                                          'Réponse incorrecte'}
                                      </p>
                                      <p className="text-xs mt-1 text-neutral-700">{question.explanation}</p>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          ))}
                        </TabsContent>
                        
                        <TabsContent value="reflection" className="mt-4">
                          <Card className="border border-primary/20">
                            <CardHeader className="pb-3 bg-primary/5">
                              <CardTitle className="text-base">Réflexion sur le cas</CardTitle>
                            </CardHeader>
                            <CardContent className="p-4">
                              <h4 className="font-medium text-sm mb-3">Points d'apprentissage clés</h4>
                              <ul className="list-disc list-inside space-y-2 text-sm text-neutral-600">
                                <li>L'approche diagnostique de l'asthme est basée sur l'histoire, l'examen physique et les tests de la fonction pulmonaire</li>
                                <li>L'identification et l'évitement des déclencheurs sont des éléments clés de la prise en charge</li>
                                <li>Le traitement est ajusté selon la sévérité et le contrôle des symptômes</li>
                                <li>L'éducation du patient est essentielle pour l'autogestion de la maladie</li>
                                <li>Un suivi régulier est nécessaire pour ajuster le traitement selon l'évolution</li>
                              </ul>
                              
                              <h4 className="font-medium text-sm mt-5 mb-3">Questions de réflexion critique</h4>
                              <ul className="list-disc list-inside space-y-2 text-sm text-neutral-600">
                                <li>Comment auriez-vous adapté votre approche si ce patient avait des comorbidités comme de l'hypertension?</li>
                                <li>Quelles considérations particulières prenez-vous en compte pour les patients asthmatiques pendant le Ramadan?</li>
                                <li>Comment expliqueriez-vous la technique d'utilisation d'un inhalateur à ce patient?</li>
                                <li>Comment adapterez-vous ce plan de traitement si l'asthme n'est pas contrôlé après 3 mois?</li>
                              </ul>
                              
                              <div className="mt-6 p-4 bg-neutral-50 border border-neutral-100 rounded-md">
                                <h4 className="font-medium text-sm mb-2 flex items-center">
                                  <BookOpen className="h-4 w-4 mr-2" />
                                  Ressources supplémentaires
                                </h4>
                                <ul className="space-y-2 text-sm">
                                  <li>
                                    <a href="#" className="text-primary hover:underline flex items-center">
                                      <FileText className="h-3 w-3 mr-1" />
                                      Guide GINA 2023 pour la prise en charge de l'asthme chez l'enfant
                                    </a>
                                  </li>
                                  <li>
                                    <a href="#" className="text-primary hover:underline flex items-center">
                                      <FileText className="h-3 w-3 mr-1" />
                                      Vidéo: Technique correcte d'utilisation des inhalateurs pour les enfants
                                    </a>
                                  </li>
                                </ul>
                              </div>
                            </CardContent>
                          </Card>
                        </TabsContent>
                      </Tabs>
                    </CardContent>
                  </Card>
                  
                  <div className="flex justify-between">
                    <Button variant="outline" onClick={prevStage}>
                      <ChevronLeft className="mr-2 h-4 w-4" />
                      Étape précédente
                    </Button>
                    <Link href="/outils-interactifs">
                      <Button>
                        Terminer
                        <CheckCircle className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      
      <MobileNavigation />
    </div>
  );
}