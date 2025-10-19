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
import { ChevronLeft, ChevronRight, Loader2, BrainCircuit, User, BadgePlus, Stethoscope, Microscope, ClipboardList, Brain, Pill, Calendar } from "lucide-react";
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

export default function CaseSimulatorPage() {
  const { toast } = useToast();
  const [currentCaseId, setCurrentCaseId] = useState<number | null>(null);
  const [currentStage, setCurrentStage] = useState<CaseStage>(CaseStage.Introduction);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [score, setScore] = useState<number>(0);
  const [completed, setCompleted] = useState<boolean>(false);
  
  // Fetch all clinical cases
  const { data: cases, isLoading: isLoadingCases } = useQuery<ClinicalCase[]>({
    queryKey: ["/api/clinical-cases"],
  });
  
  // Fetch specific case details
  const { data: currentCase, isLoading: isLoadingCurrentCase } = useQuery<ClinicalCase>({
    queryKey: [`/api/clinical-cases/${currentCaseId}`],
    enabled: !!currentCaseId,
  });
  
  // Fetch detailed clinical case data
  const { data: detailedCase, isLoading: isLoadingDetailedCase } = useQuery<DetailedClinicalCase>({
    queryKey: [`/api/detailed-clinical-cases/${currentCaseId}`],
    enabled: !!currentCaseId,
  });
  
  // Award XP mutation
  const awardXpMutation = useMutation({
    mutationFn: async ({ xpAmount }: { xpAmount: number }) => {
      const res = await apiRequest("POST", "/api/award-xp", { xpAmount });
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/user"] });
      toast({
        title: "Points XP accordés",
        description: `Vous avez gagné ${currentCase?.xpReward || 0} points XP pour avoir complété ce cas.`,
      });
    },
  });
  
  // Award badge mutation (for "Maître du diagnostic" badge)
  const awardBadgeMutation = useMutation({
    mutationFn: async ({ badgeId }: { badgeId: number }) => {
      const res = await apiRequest("POST", "/api/award-badge", { badgeId });
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/user-badges"] });
      toast({
        title: "Badge débloqué !",
        description: "Vous avez débloqué le badge Maître du diagnostic.",
      });
    },
  });
  
  const startCase = (caseId: number) => {
    setCurrentCaseId(caseId);
    setCurrentStage(CaseStage.Introduction);
    setAnswers({});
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
      // Calculate score based on correct answers (simplified for this example)
      const newScore = Object.keys(answers).length * 20;
      setScore(newScore);
      setCompleted(true);
      
      // Award XP for completing the case
      if (currentCase) {
        awardXpMutation.mutate({ xpAmount: currentCase.xpReward });
        
        // Award badge if score is high enough
        if (newScore >= 80) {
          awardBadgeMutation.mutate({ badgeId: 3 }); // Maître du diagnostic badge
        }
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
  };
  
  // Show loader if loading initial cases
  if (isLoadingCases) {
    return (
      <div className="flex flex-col min-h-screen bg-pattern">
        <DesktopNavigation />
        <div className="flex-1 flex items-center justify-center">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
        <MobileNavigation />
      </div>
    );
  }
  
  // If no case is selected, show case selection screen
  if (!currentCaseId || !currentCase) {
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
              
              <h1 className="text-3xl font-heading font-bold text-neutral-900 mt-4">Simulateur de cas cliniques</h1>
              <p className="mt-2 text-lg text-neutral-600">Prenez en charge des patients virtuels présentant différents tableaux d'asthme et suivez leur évolution en fonction de vos décisions cliniques.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cases?.map(clinicalCase => (
                <Card key={clinicalCase.id} className="overflow-hidden hover:shadow-md transition-shadow">
                  <CardHeader className="bg-secondary bg-opacity-10 pb-2">
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-lg font-heading">{clinicalCase.title}</CardTitle>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        clinicalCase.difficulty === "Facile" ? "bg-green-100 text-green-800" :
                        clinicalCase.difficulty === "Moyen" ? "bg-amber-100 text-amber-800" :
                        "bg-red-100 text-red-800"
                      }`}>
                        {clinicalCase.difficulty}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-4">
                    <div className="flex items-start mb-4">
                      <div className="h-12 w-12 rounded-full bg-secondary text-white flex items-center justify-center text-xl font-bold">
                        {clinicalCase.patientDetails.charAt(0)}
                      </div>
                      <div className="ml-4">
                        <h4 className="font-medium">{clinicalCase.patientDetails.split(',')[0]}</h4>
                        <p className="text-sm text-neutral-600">{clinicalCase.patientDetails.split(',').slice(1).join(',').trim()}</p>
                      </div>
                    </div>
                    <p className="text-neutral-600 text-sm">{clinicalCase.description}</p>
                    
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
                    >
                      Démarrer ce cas
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
            
            <div className="mt-8 bg-white rounded-lg p-6 shadow-md">
              <h2 className="text-xl font-heading font-semibold mb-4">À propos du simulateur de cas cliniques</h2>
              <div className="space-y-4">
                <p className="text-neutral-600">Ce simulateur vous permet de pratiquer votre raisonnement clinique sur des cas d'asthme de différentes complexités. Vous serez guidé à travers les étapes typiques de la prise en charge :</p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card className="bg-neutral-50">
                    <CardContent className="p-4">
                      <div className="flex items-center mb-2">
                        <div className="w-8 h-8 rounded-full bg-primary bg-opacity-10 flex items-center justify-center mr-2">
                          <span className="material-icons text-primary text-sm">fact_check</span>
                        </div>
                        <h3 className="font-medium">Anamnèse</h3>
                      </div>
                      <p className="text-sm text-neutral-600">Recueillez les antécédents et les symptômes du patient</p>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-neutral-50">
                    <CardContent className="p-4">
                      <div className="flex items-center mb-2">
                        <div className="w-8 h-8 rounded-full bg-secondary bg-opacity-10 flex items-center justify-center mr-2">
                          <span className="material-icons text-secondary text-sm">stethoscope</span>
                        </div>
                        <h3 className="font-medium">Examen clinique</h3>
                      </div>
                      <p className="text-sm text-neutral-600">Réalisez l'examen physique pour collecter des signes cliniques</p>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-neutral-50">
                    <CardContent className="p-4">
                      <div className="flex items-center mb-2">
                        <div className="w-8 h-8 rounded-full bg-accent bg-opacity-10 flex items-center justify-center mr-2">
                          <span className="material-icons text-accent text-sm">medication</span>
                        </div>
                        <h3 className="font-medium">Traitement</h3>
                      </div>
                      <p className="text-sm text-neutral-600">Prescrivez le traitement adapté à la situation du patient</p>
                    </CardContent>
                  </Card>
                </div>
                
                <p className="text-neutral-600">Chaque cas permet de gagner des points XP en fonction de la pertinence de vos décisions. Les cas sont inspirés de situations cliniques réelles adaptées au contexte marocain.</p>
              </div>
            </div>
          </div>
        </main>
        
        <MobileNavigation />
      </div>
    );
  }
  
  // If case is selected but details are loading
  if (isLoadingCurrentCase || isLoadingDetailedCase) {
    return (
      <div className="flex flex-col min-h-screen bg-pattern">
        <DesktopNavigation />
        <div className="flex-1 flex items-center justify-center">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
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
              Retour à la liste des cas
            </Button>
            
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mt-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-heading font-bold text-neutral-900">{currentCase.title}</h1>
                <p className="mt-1 text-neutral-600">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    currentCase.difficulty === "Facile" ? "bg-green-100 text-green-800" :
                    currentCase.difficulty === "Moyen" ? "bg-amber-100 text-amber-800" :
                    "bg-red-100 text-red-800"
                  }`}>
                    {currentCase.difficulty}
                  </span>
                  <span className="ml-2">{currentCase.patientDetails}</span>
                </p>
              </div>
              
              <div className="mt-4 md:mt-0 flex items-center space-x-2">
                <div className="px-3 py-1 rounded-md bg-accent bg-opacity-10 text-accent text-sm flex items-center">
                  <BadgePlus className="h-4 w-4 mr-1" />
                  <span>{currentCase.xpReward} XP</span>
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
              
              {/* Introduction Stage */}
              {currentStage === CaseStage.Introduction && (
                <div className="space-y-6">
                  <div className="flex items-start">
                    <User className="h-10 w-10 text-secondary mt-1" />
                    <div className="ml-4">
                      <h3 className="font-medium text-lg mb-2">Présentation du cas</h3>
                      <p className="text-neutral-600">
                        {currentCase.description}
                      </p>
                      <div className="mt-4 p-4 bg-neutral-50 rounded-md">
                        <h4 className="font-medium mb-2">Information patient :</h4>
                        <p className="text-neutral-600">{currentCase.patientDetails}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              {/* History Stage */}
              {currentStage === CaseStage.History && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-medium text-lg mb-4">Anamnèse</h3>
                    
                    <Card className="mb-4">
                      <CardContent className="p-4">
                        <h4 className="font-medium mb-2">Questions importantes à poser :</h4>
                        <RadioGroup value={answers["history_question_1"]} onValueChange={(value) => handleSelectAnswer("history_question_1", value)}>
                          <div className="space-y-2">
                            <div>
                              <RadioGroupItem value="symptoms" id="history_q1_option1" />
                              <Label htmlFor="history_q1_option1" className="ml-2">Demander des précisions sur les symptômes respiratoires</Label>
                            </div>
                            <div>
                              <RadioGroupItem value="unrelated" id="history_q1_option2" />
                              <Label htmlFor="history_q1_option2" className="ml-2">S'enquérir de problèmes digestifs récents</Label>
                            </div>
                            <div>
                              <RadioGroupItem value="family" id="history_q1_option3" />
                              <Label htmlFor="history_q1_option3" className="ml-2">Explorer les antécédents familiaux d'asthme ou d'allergies</Label>
                            </div>
                          </div>
                        </RadioGroup>
                      </CardContent>
                    </Card>
                    
                    <Card className="mb-4">
                      <CardContent className="p-4">
                        <h4 className="font-medium mb-2">Facteurs déclenchants potentiels :</h4>
                        <RadioGroup value={answers["history_question_2"]} onValueChange={(value) => handleSelectAnswer("history_question_2", value)}>
                          <div className="space-y-2">
                            <div>
                              <RadioGroupItem value="environment" id="history_q2_option1" />
                              <Label htmlFor="history_q2_option1" className="ml-2">Rechercher des facteurs environnementaux (poussière, pollens, etc.)</Label>
                            </div>
                            <div>
                              <RadioGroupItem value="stress" id="history_q2_option2" />
                              <Label htmlFor="history_q2_option2" className="ml-2">Évaluer le niveau de stress et les facteurs psychologiques</Label>
                            </div>
                            <div>
                              <RadioGroupItem value="both" id="history_q2_option3" />
                              <Label htmlFor="history_q2_option3" className="ml-2">Explorer à la fois les facteurs environnementaux et psychologiques</Label>
                            </div>
                          </div>
                        </RadioGroup>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              )}
              
              {/* Examination Stage */}
              {currentStage === CaseStage.Examination && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-medium text-lg mb-4">Examen clinique</h3>
                    
                    <Card className="mb-4">
                      <CardContent className="p-4">
                        <h4 className="font-medium mb-2">Examen respiratoire :</h4>
                        <RadioGroup value={answers["exam_question_1"]} onValueChange={(value) => handleSelectAnswer("exam_question_1", value)}>
                          <div className="space-y-2">
                            <div>
                              <RadioGroupItem value="auscultation" id="exam_q1_option1" />
                              <Label htmlFor="exam_q1_option1" className="ml-2">Réaliser une auscultation pulmonaire complète</Label>
                            </div>
                            <div>
                              <RadioGroupItem value="partial" id="exam_q1_option2" />
                              <Label htmlFor="exam_q1_option2" className="ml-2">Ausculter uniquement la partie antérieure du thorax</Label>
                            </div>
                            <div>
                              <RadioGroupItem value="skip" id="exam_q1_option3" />
                              <Label htmlFor="exam_q1_option3" className="ml-2">Passer l'auscultation car les symptômes sont évidents</Label>
                            </div>
                          </div>
                        </RadioGroup>
                      </CardContent>
                    </Card>
                    
                    <Card className="mb-4">
                      <CardContent className="p-4">
                        <h4 className="font-medium mb-2">Signes vitaux :</h4>
                        <RadioGroup value={answers["exam_question_2"]} onValueChange={(value) => handleSelectAnswer("exam_question_2", value)}>
                          <div className="space-y-2">
                            <div>
                              <RadioGroupItem value="complete" id="exam_q2_option1" />
                              <Label htmlFor="exam_q2_option1" className="ml-2">Vérifier tous les signes vitaux (TA, FC, FR, SpO2, T°)</Label>
                            </div>
                            <div>
                              <RadioGroupItem value="basic" id="exam_q2_option2" />
                              <Label htmlFor="exam_q2_option2" className="ml-2">Mesurer uniquement la fréquence respiratoire et la SpO2</Label>
                            </div>
                            <div>
                              <RadioGroupItem value="minimal" id="exam_q2_option3" />
                              <Label htmlFor="exam_q2_option3" className="ml-2">Se contenter d'une évaluation visuelle</Label>
                            </div>
                          </div>
                        </RadioGroup>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              )}
              
              {/* Investigations Stage */}
              {currentStage === CaseStage.Investigations && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-medium text-lg mb-4">Examens complémentaires</h3>
                    
                    <Card className="mb-4">
                      <CardContent className="p-4">
                        <h4 className="font-medium mb-2">Fonction respiratoire :</h4>
                        <RadioGroup value={answers["invest_question_1"]} onValueChange={(value) => handleSelectAnswer("invest_question_1", value)}>
                          <div className="space-y-2">
                            <div>
                              <RadioGroupItem value="spirometry" id="invest_q1_option1" />
                              <Label htmlFor="invest_q1_option1" className="ml-2">Réaliser une spirométrie avec test de réversibilité</Label>
                            </div>
                            <div>
                              <RadioGroupItem value="peakflow" id="invest_q1_option2" />
                              <Label htmlFor="invest_q1_option2" className="ml-2">Mesurer uniquement le débit expiratoire de pointe (DEP)</Label>
                            </div>
                            <div>
                              <RadioGroupItem value="none" id="invest_q1_option3" />
                              <Label htmlFor="invest_q1_option3" className="ml-2">Pas nécessaire à ce stade</Label>
                            </div>
                          </div>
                        </RadioGroup>
                      </CardContent>
                    </Card>
                    
                    <Card className="mb-4">
                      <CardContent className="p-4">
                        <h4 className="font-medium mb-2">Imagerie :</h4>
                        <RadioGroup value={answers["invest_question_2"]} onValueChange={(value) => handleSelectAnswer("invest_question_2", value)}>
                          <div className="space-y-2">
                            <div>
                              <RadioGroupItem value="chest_xray" id="invest_q2_option1" />
                              <Label htmlFor="invest_q2_option1" className="ml-2">Prescrire une radiographie thoracique</Label>
                            </div>
                            <div>
                              <RadioGroupItem value="ct_scan" id="invest_q2_option2" />
                              <Label htmlFor="invest_q2_option2" className="ml-2">Réaliser un scanner thoracique</Label>
                            </div>
                            <div>
                              <RadioGroupItem value="no_imaging" id="invest_q2_option3" />
                              <Label htmlFor="invest_q2_option3" className="ml-2">Aucune imagerie n'est nécessaire à ce stade</Label>
                            </div>
                          </div>
                        </RadioGroup>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              )}
              
              {/* Diagnosis Stage */}
              {currentStage === CaseStage.Diagnosis && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-medium text-lg mb-4">Diagnostic</h3>
                    
                    <Card className="mb-4">
                      <CardContent className="p-4">
                        <h4 className="font-medium mb-2">Diagnostic principal :</h4>
                        <RadioGroup value={answers["diagnosis_question"]} onValueChange={(value) => handleSelectAnswer("diagnosis_question", value)}>
                          <div className="space-y-2">
                            <div>
                              <RadioGroupItem value="asthma" id="diag_option1" />
                              <Label htmlFor="diag_option1" className="ml-2">Asthme bronchique</Label>
                            </div>
                            <div>
                              <RadioGroupItem value="bronchitis" id="diag_option2" />
                              <Label htmlFor="diag_option2" className="ml-2">Bronchite aiguë</Label>
                            </div>
                            <div>
                              <RadioGroupItem value="pneumonia" id="diag_option3" />
                              <Label htmlFor="diag_option3" className="ml-2">Pneumonie</Label>
                            </div>
                            <div>
                              <RadioGroupItem value="copd" id="diag_option4" />
                              <Label htmlFor="diag_option4" className="ml-2">Bronchopneumopathie chronique obstructive (BPCO)</Label>
                            </div>
                          </div>
                        </RadioGroup>
                      </CardContent>
                    </Card>
                    
                    <Card className="mb-4">
                      <CardContent className="p-4">
                        <h4 className="font-medium mb-2">Évaluation de la sévérité :</h4>
                        <RadioGroup value={answers["severity_question"]} onValueChange={(value) => handleSelectAnswer("severity_question", value)}>
                          <div className="space-y-2">
                            <div>
                              <RadioGroupItem value="mild" id="severity_option1" />
                              <Label htmlFor="severity_option1" className="ml-2">Légère</Label>
                            </div>
                            <div>
                              <RadioGroupItem value="moderate" id="severity_option2" />
                              <Label htmlFor="severity_option2" className="ml-2">Modérée</Label>
                            </div>
                            <div>
                              <RadioGroupItem value="severe" id="severity_option3" />
                              <Label htmlFor="severity_option3" className="ml-2">Sévère</Label>
                            </div>
                            <div>
                              <RadioGroupItem value="life_threatening" id="severity_option4" />
                              <Label htmlFor="severity_option4" className="ml-2">Mise en jeu du pronostic vital</Label>
                            </div>
                          </div>
                        </RadioGroup>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              )}
              
              {/* Treatment Stage */}
              {currentStage === CaseStage.Treatment && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-medium text-lg mb-4">Plan de traitement</h3>
                    
                    <Card className="mb-4">
                      <CardContent className="p-4">
                        <h4 className="font-medium mb-2">Traitement initial :</h4>
                        <RadioGroup value={answers["treatment_question_1"]} onValueChange={(value) => handleSelectAnswer("treatment_question_1", value)}>
                          <div className="space-y-2">
                            <div>
                              <RadioGroupItem value="saba" id="treatment_q1_option1" />
                              <Label htmlFor="treatment_q1_option1" className="ml-2">Bêta-2 mimétique de courte durée d'action (SABA) seul</Label>
                            </div>
                            <div>
                              <RadioGroupItem value="saba_ics" id="treatment_q1_option2" />
                              <Label htmlFor="treatment_q1_option2" className="ml-2">SABA + corticostéroïde inhalé (CSI)</Label>
                            </div>
                            <div>
                              <RadioGroupItem value="saba_ics_laba" id="treatment_q1_option3" />
                              <Label htmlFor="treatment_q1_option3" className="ml-2">SABA + CSI/LABA (bêta-2 mimétique de longue durée d'action)</Label>
                            </div>
                            <div>
                              <RadioGroupItem value="oral_steroids" id="treatment_q1_option4" />
                              <Label htmlFor="treatment_q1_option4" className="ml-2">Corticostéroïdes oraux + bronchodilatateurs</Label>
                            </div>
                          </div>
                        </RadioGroup>
                      </CardContent>
                    </Card>
                    
                    <Card className="mb-4">
                      <CardContent className="p-4">
                        <h4 className="font-medium mb-2">Éducation thérapeutique :</h4>
                        <RadioGroup value={answers["treatment_question_2"]} onValueChange={(value) => handleSelectAnswer("treatment_question_2", value)}>
                          <div className="space-y-2">
                            <div>
                              <RadioGroupItem value="minimal" id="treatment_q2_option1" />
                              <Label htmlFor="treatment_q2_option1" className="ml-2">Instructions basiques sur la prise des médicaments</Label>
                            </div>
                            <div>
                              <RadioGroupItem value="device" id="treatment_q2_option2" />
                              <Label htmlFor="treatment_q2_option2" className="ml-2">Formation à la technique d'inhalation</Label>
                            </div>
                            <div>
                              <RadioGroupItem value="comprehensive" id="treatment_q2_option3" />
                              <Label htmlFor="treatment_q2_option3" className="ml-2">Programme complet (technique d'inhalation, reconnaissance des symptômes, plan d'action, éviction des facteurs déclenchants)</Label>
                            </div>
                          </div>
                        </RadioGroup>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              )}
              
              {/* Follow-up Stage */}
              {currentStage === CaseStage.Followup && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-medium text-lg mb-4">Plan de suivi</h3>
                    
                    <Card className="mb-4">
                      <CardContent className="p-4">
                        <h4 className="font-medium mb-2">Délai de la prochaine consultation :</h4>
                        <RadioGroup value={answers["followup_question_1"]} onValueChange={(value) => handleSelectAnswer("followup_question_1", value)}>
                          <div className="space-y-2">
                            <div>
                              <RadioGroupItem value="1_week" id="followup_q1_option1" />
                              <Label htmlFor="followup_q1_option1" className="ml-2">Dans 1 semaine</Label>
                            </div>
                            <div>
                              <RadioGroupItem value="1_month" id="followup_q1_option2" />
                              <Label htmlFor="followup_q1_option2" className="ml-2">Dans 1 mois</Label>
                            </div>
                            <div>
                              <RadioGroupItem value="3_months" id="followup_q1_option3" />
                              <Label htmlFor="followup_q1_option3" className="ml-2">Dans 3 mois</Label>
                            </div>
                            <div>
                              <RadioGroupItem value="prn" id="followup_q1_option4" />
                              <Label htmlFor="followup_q1_option4" className="ml-2">Uniquement si les symptômes s'aggravent</Label>
                            </div>
                          </div>
                        </RadioGroup>
                      </CardContent>
                    </Card>
                    
                    <Card className="mb-4">
                      <CardContent className="p-4">
                        <h4 className="font-medium mb-2">Plan d'action en cas d'exacerbation :</h4>
                        <RadioGroup value={answers["followup_question_2"]} onValueChange={(value) => handleSelectAnswer("followup_question_2", value)}>
                          <div className="space-y-2">
                            <div>
                              <RadioGroupItem value="written" id="followup_q2_option1" />
                              <Label htmlFor="followup_q2_option1" className="ml-2">Fournir un plan d'action écrit personnalisé</Label>
                            </div>
                            <div>
                              <RadioGroupItem value="verbal" id="followup_q2_option2" />
                              <Label htmlFor="followup_q2_option2" className="ml-2">Donner des instructions verbales</Label>
                            </div>
                            <div>
                              <RadioGroupItem value="none" id="followup_q2_option3" />
                              <Label htmlFor="followup_q2_option3" className="ml-2">Pas nécessaire à ce stade</Label>
                            </div>
                          </div>
                        </RadioGroup>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              )}
              
              {/* Summary Stage */}
              {currentStage === CaseStage.Summary && detailedCase && (
                <div className="space-y-6">
                  <div className="text-center mb-6">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary text-white mb-4">
                      <span className="material-icons text-3xl">check_circle</span>
                    </div>
                    <h3 className="text-xl font-bold">Cas clinique complété !</h3>
                    <p className="text-neutral-600 mt-2">Vous avez terminé ce cas clinique. Voici un résumé détaillé de votre prise en charge.</p>
                    {score >= 80 && <ConfettiEffect active={completed} duration={3000} />}
                  </div>
                  
                  <Card className="mb-4">
                    <CardContent className="p-4">
                      <h4 className="font-medium mb-4 text-center">Votre score : {score}%</h4>
                      <div className="h-2 bg-neutral-100 rounded-full mb-4">
                        <div 
                          className={`h-2 rounded-full ${
                            score >= 80 ? 'bg-green-500' : 
                            score >= 60 ? 'bg-yellow-500' : 
                            'bg-red-500'
                          }`} 
                          style={{ width: `${score}%` }}
                        ></div>
                      </div>
                      
                      <div className="mt-6 space-y-4">
                        <div className="p-3 bg-neutral-50 rounded-md">
                          <h5 className="font-medium mb-2">Diagnostic correct</h5>
                          <p className="text-sm text-neutral-600">{detailedCase.diagnosis}</p>
                        </div>
                        
                        <div className="p-3 bg-neutral-50 rounded-md">
                          <h5 className="font-medium mb-2">Traitement recommandé</h5>
                          <p className="text-sm text-neutral-600 whitespace-pre-line">{detailedCase.treatment.split('\n')[0]}</p>
                        </div>
                        
                        <Tabs defaultValue="case_details" className="mt-6">
                          <TabsList className="w-full grid grid-cols-2">
                            <TabsTrigger value="case_details">Détails du cas</TabsTrigger>
                            <TabsTrigger value="quiz">Quiz</TabsTrigger>
                          </TabsList>
                          
                          <TabsContent value="case_details" className="mt-4 space-y-4">
                            <Card>
                              <CardHeader className="pb-2">
                                <CardTitle className="text-sm">Histoire complète</CardTitle>
                              </CardHeader>
                              <CardContent className="pt-2">
                                <p className="text-sm text-neutral-600 whitespace-pre-line">{detailedCase.history}</p>
                              </CardContent>
                            </Card>
                            
                            <Card>
                              <CardHeader className="pb-2">
                                <CardTitle className="text-sm">Examen physique</CardTitle>
                              </CardHeader>
                              <CardContent className="pt-2">
                                <p className="text-sm text-neutral-600 whitespace-pre-line">{detailedCase.physicalExam}</p>
                              </CardContent>
                            </Card>
                            
                            <Card>
                              <CardHeader className="pb-2">
                                <CardTitle className="text-sm">Investigations</CardTitle>
                              </CardHeader>
                              <CardContent className="pt-2">
                                <p className="text-sm text-neutral-600 whitespace-pre-line">{detailedCase.investigations}</p>
                              </CardContent>
                            </Card>
                          </TabsContent>
                          
                          <TabsContent value="quiz" className="mt-4 space-y-4">
                            {detailedCase.quizData && detailedCase.quizData.questions.map((question: QuizQuestion) => (
                              <Card key={question.id}>
                                <CardHeader className="pb-2">
                                  <CardTitle className="text-sm">{question.text}</CardTitle>
                                </CardHeader>
                                <CardContent className="pt-2">
                                  <RadioGroup value={answers[question.id] || ""} onValueChange={(value) => handleSelectAnswer(question.id, value)}>
                                    <div className="space-y-2">
                                      {question.options?.map((option) => (
                                        <div key={option.id} className="flex items-start">
                                          <RadioGroupItem value={option.id} id={`${question.id}-${option.id}`} />
                                          <Label htmlFor={`${question.id}-${option.id}`} className="ml-2">{option.text}</Label>
                                        </div>
                                      ))}
                                    </div>
                                  </RadioGroup>
                                  
                                  {answers[question.id] && (
                                    <div className={`mt-4 p-3 rounded-md ${
                                      answers[question.id] === question.correctAnswer 
                                        ? "bg-green-50 text-green-700 border border-green-200" 
                                        : "bg-red-50 text-red-700 border border-red-200"
                                    }`}>
                                      <p className="text-sm font-medium">
                                        {answers[question.id] === question.correctAnswer 
                                          ? "Correct ! " 
                                          : "Incorrect. "}
                                        {question.explanation}
                                      </p>
                                    </div>
                                  )}
                                </CardContent>
                              </Card>
                            ))}
                          </TabsContent>
                        </Tabs>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <div className="flex justify-center">
                    <Button 
                      className="bg-primary hover:bg-primary-dark"
                      onClick={() => setCurrentCaseId(null)}
                    >
                      Retour à la liste des cas
                    </Button>
                  </div>
                </div>
              )}
              
              {/* Navigation Buttons */}
              {currentStage !== CaseStage.Summary && (
                <div className="flex justify-between mt-6 pt-4 border-t border-gray-200">
                  <Button 
                    variant="outline" 
                    onClick={prevStage}
                    disabled={currentStage === CaseStage.Introduction}
                  >
                    <ChevronLeft className="mr-1 h-4 w-4" />
                    Précédent
                  </Button>
                  
                  <Button 
                    className="bg-primary hover:bg-primary-dark"
                    onClick={nextStage}
                  >
                    {currentStage === Object.values(CaseStage)[Object.values(CaseStage).length - 2] ? (
                      "Terminer"
                    ) : (
                      <>
                        Suivant
                        <ChevronRight className="ml-1 h-4 w-4" />
                      </>
                    )}
                  </Button>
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
