import { useState } from "react";
import { DesktopNavigation } from "@/components/ui/DesktopNavigation";
import { MobileNavigation } from "@/components/ui/MobileNavigation";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { 
  ChevronLeft, ChevronRight, Loader2, BrainCircuit, User, BadgePlus, 
  Stethoscope, Microscope, ClipboardList, Brain, Pill, Calendar, 
  CheckCircle, X, FileText, BookOpen, Info as InfoIcon, 
  Lightbulb as LightbulbIcon, MessageSquare 
} from "lucide-react";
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

export default function CaseStudyPage() {
  const { toast } = useToast();
  const { user } = useAuth();
  const [currentCaseId, setCurrentCaseId] = useState<number | null>(null);
  const [currentStage, setCurrentStage] = useState<CaseStage>(CaseStage.Introduction);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [answeredQuestions, setAnsweredQuestions] = useState<Record<string, boolean>>({});
  const [score, setScore] = useState<number>(0);
  const [completed, setCompleted] = useState<boolean>(false);
  
  // Fetch clinical cases list
  const { data: clinicalCases = [], isLoading: isLoadingCases } = useQuery<ClinicalCase[]>({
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
    console.log("Starting case:", caseId);
    toast({
      title: "Démarrage du cas",
      description: `Démarrage du cas clinique #${caseId}`,
    });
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
    if (stages[currentIndex + 1] === CaseStage.Summary && !completed && detailedCase?.quizData?.questions) {
      // Calculate score based on correct answers
      let correctCount = 0;
      let totalQuestions = detailedCase.quizData.questions.length || 0;
      
      detailedCase.quizData.questions.forEach(question => {
        if (answers[question.id] === question.correctAnswer) {
          correctCount++;
        }
      });
      
      const newScore = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 80;
      setScore(newScore);
      setCompleted(true);
      
      // Award XP to the user if they completed the case
      if (caseData && caseData.xpReward) {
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
  
  // Loading state for the entire page
  const isLoading = isLoadingCases || isLoadingDetailedCase || isLoadingCaseData;
  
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
            
            {isLoadingCases ? (
              <div className="flex justify-center items-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {clinicalCases.map((clinicalCase: ClinicalCase, index: number) => (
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
                      <div 
                        className="w-full py-2 px-4 bg-primary text-white text-center rounded-md cursor-pointer hover:bg-primary/90 transition-colors"
                        onClick={() => {
                          console.log("Direct click on case:", clinicalCase.id);
                          setCurrentCaseId(clinicalCase.id);
                          setCurrentStage(CaseStage.Introduction);
                          toast({
                            title: "Chargement du cas",
                            description: `Chargement du cas clinique #${clinicalCase.id}`,
                          });
                        }}
                      >
                        Démarrer ce cas
                      </div>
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
  
  // If case data is loading, show loading state
  if (isLoading) {
    return (
      <div className="flex flex-col min-h-screen bg-pattern">
        <DesktopNavigation />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
            <h2 className="text-xl font-medium mb-2">Chargement du cas clinique...</h2>
            <p className="text-neutral-600">Veuillez patienter pendant que nous préparons votre cas.</p>
          </div>
        </div>
        <MobileNavigation />
      </div>
    );
  }
  
  // If case data is not found, show error state
  if (!caseData || !detailedCase) {
    return (
      <div className="flex flex-col min-h-screen bg-pattern">
        <DesktopNavigation />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Cas non trouvé</h2>
            <p className="mb-6 text-neutral-600">Le cas que vous recherchez n'existe pas ou n'est pas disponible.</p>
            <Button onClick={() => setCurrentCaseId(null)}>Retour aux cas</Button>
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
                <h1 className="text-2xl md:text-3xl font-heading font-bold text-neutral-900">Cas #{caseData.id}: {caseData.title}</h1>
                <p className="mt-1 text-neutral-600">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    caseData.difficulty === "Facile" ? "bg-green-100 text-green-800" :
                    caseData.difficulty === "Moyen" ? "bg-amber-100 text-amber-800" :
                    "bg-red-100 text-red-800"
                  }`}>
                    {caseData.difficulty}
                  </span>
                  <span className="ml-2">{caseData.patientDetails}</span>
                </p>
              </div>
              
              <div className="mt-4 md:mt-0">
                <div className="px-3 py-1 rounded-md bg-accent bg-opacity-10 text-accent text-sm flex items-center">
                  <BadgePlus className="h-4 w-4 mr-1" />
                  <span>+{caseData.xpReward} XP</span>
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
                      
                      <div className="mt-8 p-4 bg-yellow-50 border border-yellow-100 rounded-md">
                        <h4 className="font-medium text-yellow-800 mb-2 flex items-center">
                          <InfoIcon className="h-5 w-5 mr-2" />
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
                        {detailedCase.quizData.questions
                          .filter(q => q.id.startsWith('h'))
                          .map((question) => (
                          <div key={question.id} className="mb-4">
                            <div className="bg-neutral-50 p-3 rounded-md mb-3">
                              <h4 className="font-medium text-sm">{question.text}</h4>
                            </div>
                            <RadioGroup 
                              value={answers[question.id] || ''} 
                              onValueChange={(value) => handleSelectAnswer(question.id, value)}
                              className="space-y-2"
                            >
                              {question.options?.map((option) => (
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
                      <CardTitle>Examen Clinique</CardTitle>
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
                    </CardContent>
                  </Card>
                  
                  {/* Quiz sur l'examen physique */}
                  {detailedCase.quizData && (
                    <div className="mt-6 bg-white border border-primary/10 rounded-md overflow-hidden shadow-sm">
                      <div className="p-4 bg-primary/5 border-b border-primary/10">
                        <h3 className="font-medium text-primary flex items-center">
                          <Stethoscope className="h-5 w-5 mr-2" />
                          Vérifiez vos connaissances sur l'examen clinique
                        </h3>
                      </div>
                      <div className="p-4">
                        {detailedCase.quizData.questions
                          .filter(q => q.id.startsWith('e'))
                          .map((question) => (
                          <div key={question.id} className="mb-4">
                            <div className="bg-neutral-50 p-3 rounded-md mb-3">
                              <h4 className="font-medium text-sm">{question.text}</h4>
                            </div>
                            <RadioGroup 
                              value={answers[question.id] || ''} 
                              onValueChange={(value) => handleSelectAnswer(question.id, value)}
                              className="space-y-2"
                            >
                              {question.options?.map((option) => (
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
                      <CardTitle>Examens Complémentaires</CardTitle>
                    </CardHeader>
                    <CardContent className="p-5">
                      <div className="flex items-start space-x-4 mb-6">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Microscope className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-medium">Résultats des investigations</h4>
                          <p className="text-neutral-600 mt-2 whitespace-pre-line">
                            {detailedCase.investigations}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  {/* Quiz sur les examens complémentaires */}
                  {detailedCase.quizData && (
                    <div className="mt-6 bg-white border border-primary/10 rounded-md overflow-hidden shadow-sm">
                      <div className="p-4 bg-primary/5 border-b border-primary/10">
                        <h3 className="font-medium text-primary flex items-center">
                          <ClipboardList className="h-5 w-5 mr-2" />
                          Vérifiez vos connaissances sur les examens complémentaires
                        </h3>
                      </div>
                      <div className="p-4">
                        {detailedCase.quizData.questions
                          .filter(q => q.id.startsWith('i'))
                          .map((question) => (
                          <div key={question.id} className="mb-4">
                            <div className="bg-neutral-50 p-3 rounded-md mb-3">
                              <h4 className="font-medium text-sm">{question.text}</h4>
                            </div>
                            <RadioGroup 
                              value={answers[question.id] || ''} 
                              onValueChange={(value) => handleSelectAnswer(question.id, value)}
                              className="space-y-2"
                            >
                              {question.options?.map((option) => (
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
                          <Brain className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-medium">Diagnostic retenu</h4>
                          <p className="text-neutral-600 mt-2 whitespace-pre-line">
                            {detailedCase.diagnosis}
                          </p>
                        </div>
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
                        {detailedCase.quizData.questions
                          .filter(q => q.id.startsWith('d'))
                          .map((question) => (
                          <div key={question.id} className="mb-4">
                            <div className="bg-neutral-50 p-3 rounded-md mb-3">
                              <h4 className="font-medium text-sm">{question.text}</h4>
                            </div>
                            <RadioGroup 
                              value={answers[question.id] || ''} 
                              onValueChange={(value) => handleSelectAnswer(question.id, value)}
                              className="space-y-2"
                            >
                              {question.options?.map((option) => (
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
                      
                      <div className="mt-8 p-4 bg-yellow-50 border border-yellow-100 rounded-md">
                        <h4 className="font-medium text-yellow-800 mb-2 flex items-center">
                          <InfoIcon className="h-5 w-5 mr-2" />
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
                        {detailedCase.quizData.questions
                          .filter(q => q.id.startsWith('t'))
                          .map((question) => (
                          <div key={question.id} className="mb-4">
                            <div className="bg-neutral-50 p-3 rounded-md mb-3">
                              <h4 className="font-medium text-sm">{question.text}</h4>
                            </div>
                            <RadioGroup 
                              value={answers[question.id] || ''} 
                              onValueChange={(value) => handleSelectAnswer(question.id, value)}
                              className="space-y-2"
                            >
                              {question.options?.map((option) => (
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
                      
                      <div className="mt-8 p-4 bg-blue-50 border border-blue-100 rounded-md">
                        <h4 className="font-medium text-blue-800 mb-2 flex items-center">
                          <InfoIcon className="h-5 w-5 mr-2" />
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
                        {detailedCase.quizData.questions
                          .filter(q => q.id.startsWith('f'))
                          .map((question) => (
                          <div key={question.id} className="mb-4">
                            <div className="bg-neutral-50 p-3 rounded-md mb-3">
                              <h4 className="font-medium text-sm">{question.text}</h4>
                            </div>
                            <RadioGroup 
                              value={answers[question.id] || ''} 
                              onValueChange={(value) => handleSelectAnswer(question.id, value)}
                              className="space-y-2"
                            >
                              {question.options?.map((option) => (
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
                      
                      <div className="flex justify-center mt-8">
                        <Button
                          variant="outline"
                          onClick={() => setCurrentCaseId(null)}
                        >
                          <ChevronLeft className="mr-2 h-4 w-4" />
                          Retour aux cas cliniques
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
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