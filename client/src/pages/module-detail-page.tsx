import { useAuth } from "@/hooks/use-auth";
import { DesktopNavigation } from "@/components/ui/DesktopNavigation";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Module, UserProgress, ModuleSection } from "@shared/schema";
import { useParams, Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { ChevronLeft, ChevronRight, Loader2, CheckCircle, BookOpen, FileText, PenTool, AlertTriangle } from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { ModuleContentRenderer } from "@/components/ui/ModuleContentRenderer";
import { ChapterAudioOverview } from "@/components/ui/chapter-audio-overview";
import { moduleContent } from "@/data/module-content";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
// Déclaration de type utilitaire pour accéder aux modules de manière dynamique
type ModuleContentType = typeof moduleContent;
import { MobileMenuDrawer } from "@/components/ui/MobileMenuDrawer";

export default function ModuleDetailPage() {
  // State for flashcards
  const [currentFlashcardIndex, setCurrentFlashcardIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [spacedRepetitionScores, setSpacedRepetitionScores] = useState<Record<string, number>>({});
  // Sample flashcard data
  const flashcards = [
    {
      id: "card1",
      question: "Quelle est la définition de l'asthme selon GINA ?",
      answer: "L'asthme est une maladie hétérogène caractérisée par une inflammation chronique des voies respiratoires, définie par l'histoire de symptômes respiratoires variables associés à une limitation variable du débit expiratoire.",
      difficulty: 1,
      lastReviewed: null,
      nextReview: null
    },
    {
      id: "card2",
      question: "Quels sont les 4 principaux symptômes de l'asthme ?",
      answer: "1. Respiration sifflante (wheezing)\n2. Toux, surtout la nuit ou tôt le matin\n3. Oppression thoracique\n4. Essoufflement (dyspnée)",
      difficulty: 1,
      lastReviewed: null,
      nextReview: null
    },
    {
      id: "card3",
      question: "Quelles sont les principales cellules inflammatoires impliquées dans l'asthme ?",
      answer: "1. Mastocytes\n2. Éosinophiles\n3. Lymphocytes T (particulièrement Th2)\n4. Cellules dendritiques",
      difficulty: 2,
      lastReviewed: null,
      nextReview: null
    }
  ];

  // Module page state
  const { id } = useParams();
  const moduleId = Number(id);
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("apercu");

  // Fonction d'aide pour accéder au contenu du module en toute sécurité
  const getModuleContent = (moduleId: number, index: number) => {
    console.log(`Récupération du contenu pour moduleId=${moduleId}, index=${index}`);

    // Les IDs dans l'API commencent à 1, mais dans moduleContent l'ID du module 1 est "module1", etc.
    const moduleKey = `module${moduleId}` as keyof ModuleContentType;
    console.log(`Clé du module: ${moduleKey}`);

    if (moduleContent[moduleKey]) {
      console.log(`Contenu du module trouvé: ${moduleKey}`);

      if (Array.isArray(moduleContent[moduleKey])) {
        console.log(`Format valide pour ${moduleKey}, il contient ${moduleContent[moduleKey].length} chapitres`);

        if (moduleContent[moduleKey][index]) {
          console.log(`Chapitre ${index} trouvé dans ${moduleKey}`);
          return moduleContent[moduleKey][index];
        } else {
          console.log(`Chapitre ${index} non trouvé dans ${moduleKey}`);
        }
      } else {
        console.log(`Format invalide pour ${moduleKey}, ce n'est pas un tableau`);
      }
    } else {
      console.log(`Aucun contenu trouvé pour ${moduleKey}`);
    }

    return null;
  };

  // Récupération des données du module
  const { data: module, isLoading: isLoadingModule } = useQuery<Module>({
    queryKey: [`/api/modules/${moduleId}`],
    enabled: !isNaN(moduleId)
  });

  // Récupération de la progression de l'utilisateur
  const { data: moduleProgress, isLoading: isLoadingProgress } = useQuery<UserProgress>({
    queryKey: [`/api/progress/${moduleId}`],
    enabled: !isNaN(moduleId)
  });

  // Mutation pour mettre à jour la progression
  const updateProgressMutation = useMutation({
    mutationFn: async (data: { progress: number }) => {
      console.log(`Mutation en cours: PATCH /api/progress/${moduleId}`, data);
      try {
        const res = await apiRequest("PATCH", `/api/progress/${moduleId}`, data);
        const jsonData = await res.json();
        console.log("Réponse de la mutation:", jsonData);
        return jsonData;
      } catch (error) {
        console.error("Erreur lors de la requête PATCH:", error);
        throw error;
      }
    },
    onSuccess: (data) => {
      console.log("Mutation réussie, mise à jour du cache", data);
      queryClient.setQueryData([`/api/progress/${moduleId}`], data);
    },
    onError: (error) => {
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Impossible de mettre à jour votre progression."
      });
    }
  });

  // Mutation pour marquer le module comme terminé
  const completeModuleMutation = useMutation({
    mutationFn: async () => {
      const res = await apiRequest("POST", `/api/modules/${moduleId}/complete`, {});
      return await res.json();
    },
    onSuccess: (data) => {
      queryClient.setQueryData([`/api/progress/${moduleId}`], data);
      // Également invalider la requête pour les progrès de l'utilisateur pour mettre à jour le dashboard
      queryClient.invalidateQueries({ queryKey: ['/api/user-progress'] });
      toast({
        title: "Module complété !",
        description: "Félicitations ! Vous avez terminé ce module.",
      });
    },
    onError: (error) => {
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Impossible de marquer le module comme terminé."
      });
    }
  });

  const handleContinueModule = () => {
    if (moduleProgress?.progress && moduleProgress.progress > 0) {
      // Continuer à partir du dernier point
      setActiveTab("contenu");
    } else {
      // Démarrer le module avec une progression initiale
      try {
        updateProgressMutation.mutate(
          { progress: 5 },
          {
            onSuccess: () => {
              // Invalidate the query to refresh the data
              queryClient.invalidateQueries({ queryKey: [`/api/progress/${moduleId}`] });
              toast({
                title: "Progression initialisée",
                description: "Votre progression a été enregistrée"
              });
            },
            onError: (error) => {
              console.error("Erreur lors de la mise à jour de la progression:", error);
              toast({
                variant: "destructive",
                title: "Erreur",
                description: "Impossible de mettre à jour votre progression. Veuillez réessayer."
              });
            }
          }
        );
      } catch (error) {
        console.error("Exception lors de la mise à jour de la progression:", error);
      }
      setActiveTab("contenu");
    }
  };

  // Gestion des flashcards
  const nextFlashcard = () => {
    if (currentFlashcardIndex < flashcards.length - 1) {
      setCurrentFlashcardIndex(prev => prev + 1);
      setShowAnswer(false);
    }
  };

  const prevFlashcard = () => {
    if (currentFlashcardIndex > 0) {
      setCurrentFlashcardIndex(prev => prev - 1);
      setShowAnswer(false);
    }
  };

  const handleDifficultyRating = (cardId: string, difficulty: number) => {
    setSpacedRepetitionScores(prev => ({...prev, [cardId]: difficulty}));
    nextFlashcard();
  };

  // Affichage du chargement
  if (isLoadingModule || isLoadingProgress) {
    return (
      <div className="flex flex-col min-h-screen bg-pattern">
        <DesktopNavigation />
        <MobileMenuDrawer />

        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="h-10 w-10 animate-spin mx-auto text-primary" />
            <p className="mt-4 text-lg text-neutral-600">Chargement du module...</p>
          </div>
        </div>
      </div>
    );
  }

  // Gestion du cas où le module n'existe pas
  if (!module) {
    return (
      <div className="flex flex-col min-h-screen bg-pattern">
        <DesktopNavigation />
        <MobileMenuDrawer />

        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-2">Module non trouvé</h2>
            <p className="mb-6 text-neutral-600">Le module que vous recherchez n'existe pas.</p>
            <Link href="/modules">
              <Button>Retour aux modules</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-pattern text-neutral-800">
      <DesktopNavigation />
      <MobileMenuDrawer />

      <main className="flex-1 pt-6 pb-20 md:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <Link href="/modules">
              <Button variant="ghost" className="flex items-center text-neutral-600 hover:text-neutral-900 mb-4">
                <ChevronLeft className="mr-1 h-4 w-4" />
                Retour aux modules
              </Button>
            </Link>

            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <h1 className="text-2xl md:text-3xl font-heading font-bold text-neutral-900">{module.title}</h1>
                <p className="mt-2 text-neutral-600">{module.description}</p>
              </div>
              <div className="mt-4 md:mt-0 flex items-center md:ml-4">
                <span className="bg-primary-light text-primary px-3 py-1.5 rounded text-sm font-medium">
                  Module {module.order}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
            <div className="p-6">

              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-primary-light rounded-full flex items-center justify-center text-primary">
                    <BookOpen className="h-6 w-6" />
                  </div>
                  <div className="ml-4">
                    <h2 className="text-lg font-medium">Votre progression</h2>
                    <div className="flex items-center mt-1">
                      <Progress value={moduleProgress?.progress || 0} className="w-32 h-2" />
                      <span className="ml-2 text-sm font-medium">{moduleProgress?.progress || 0}%</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 md:mt-0">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center">
                      <span className="material-icons text-neutral-400 text-sm mr-1">timer</span>
                      <span className="text-sm text-neutral-600">{module.duration}</span>
                    </div>
                    <div className="flex items-center">
                      <span className="material-icons text-neutral-400 text-sm mr-1">quiz</span>
                      <span className="text-sm text-neutral-600">{module.quizCount} quiz</span>
                    </div>
                  </div>
                </div>
              </div>

              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="mb-6">
                  <TabsTrigger value="apercu">Aperçu</TabsTrigger>
                  <TabsTrigger value="contenu">Contenu</TabsTrigger>
                </TabsList>

                <TabsContent value="apercu">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-medium mb-2">Objectifs d'apprentissage</h3>
                      <ul className="list-disc list-inside space-y-1 text-neutral-600">
                        {moduleId === 1 && (
                          <>
                            <li>Comprendre les mécanismes fondamentaux de l'asthme</li>
                            <li>Identifier les facteurs déclenchants et de risque</li>
                            <li>Maîtriser les concepts clés de la physiopathologie</li>
                            <li>Appliquer les connaissances dans des contextes cliniques</li>
                          </>
                        )}
                        {moduleId === 2 && (
                          <>
                            <li>Reconnaître les signes cliniques de l'asthme</li>
                            <li>Effectuer un examen clinique et une auscultation appropriés</li>
                            <li>Interpréter les examens complémentaires</li>
                            <li>Établir un diagnostic différentiel précis</li>
                          </>
                        )}
                        {moduleId === 3 && (
                          <>
                            <li>Comprendre les différentes classes thérapeutiques</li>
                            <li>Maîtriser les mécanismes d'action des traitements</li>
                            <li>Élaborer des stratégies thérapeutiques adaptées</li>
                            <li>Assurer un suivi efficace des patients asthmatiques</li>
                          </>
                        )}
                        {moduleId === 4 && (
                          <>
                            <li>Reconnaître et évaluer les exacerbations asthmatiques</li>
                            <li>Maîtriser les protocoles de prise en charge d'urgence</li>
                            <li>Gérer les crises d'asthme sévères</li>
                            <li>Organiser le suivi post-exacerbation</li>
                          </>
                        )}
                        {moduleId === 5 && (
                          <>
                            <li>Identifier les comorbidités associées à l'asthme</li>
                            <li>Comprendre les interactions entre l'asthme et ses comorbidités</li>
                            <li>Mettre en place un contrôle et suivi à long terme</li>
                            <li>Améliorer la qualité de vie des patients asthmatiques</li>
                          </>
                        )}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-lg font-medium mb-2">Ce que vous apprendrez</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Card>
                          <CardContent className="p-4 flex items-start">
                            <div className="w-8 h-8 bg-primary bg-opacity-10 rounded-full flex items-center justify-center mr-3 mt-1">
                              <FileText className="h-4 w-4 text-primary" />
                            </div>
                            <div>
                              <h4 className="font-medium">Concepts théoriques</h4>
                              <p className="text-sm text-neutral-600 mt-1">
                                {moduleId === 1 && "Les fondements scientifiques et mécanismes pathophysiologiques de l'asthme."}
                                {moduleId === 2 && "Les manifestations cliniques et diagnostiques de l'asthme en pratique."}
                                {moduleId === 3 && "Les principes thérapeutiques et pharmacologiques du traitement de l'asthme."}
                                {moduleId === 4 && "Les mécanismes et la prise en charge des exacerbations asthmatiques."}
                                {moduleId === 5 && "Les interactions entre l'asthme et d'autres pathologies chroniques."}
                              </p>
                            </div>
                          </CardContent>
                        </Card>

                        <Card>
                          <CardContent className="p-4 flex items-start">
                            <div className="w-8 h-8 bg-secondary bg-opacity-10 rounded-full flex items-center justify-center mr-3 mt-1">
                              <PenTool className="h-4 w-4 text-secondary" />
                            </div>
                            <div>
                              <h4 className="font-medium">Exercices pratiques</h4>
                              <p className="text-sm text-neutral-600 mt-1">
                                {moduleId === 1 && "Des exercices interactifs sur les mécanismes physiopathologiques et les facteurs de risque."}
                                {moduleId === 2 && "Des cas cliniques simulés pour maîtriser l'examen physique et les tests diagnostiques."}
                                {moduleId === 3 && "Des exercices de formulation de stratégies thérapeutiques adaptées à chaque patient."}
                                {moduleId === 4 && "Des simulations d'urgence pour développer les réflexes face aux crises d'asthme sévères."}
                                {moduleId === 5 && "Des cas complexes impliquant l'asthme et ses comorbidités fréquentes."}
                              </p>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-200">
                      <Button 
                        className="w-full md:w-auto bg-primary hover:bg-primary-dark"
                        onClick={handleContinueModule}
                        disabled={updateProgressMutation.isPending || completeModuleMutation.isPending || (moduleProgress?.completed && moduleProgress?.progress === 100)}
                      >
                        {updateProgressMutation.isPending || completeModuleMutation.isPending ? (
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : moduleProgress?.completed ? (
                          <CheckCircle className="mr-2 h-4 w-4" />
                        ) : null}

                        {moduleProgress?.completed ? 'Module complété' : moduleProgress?.progress ? 'Continuer le module' : 'Commencer le module'}
                      </Button>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="contenu">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-medium mb-3">Chapitres du module</h3>
                      <div className="space-y-3">
                        {/* Génération dynamique des chapitres basée sur le contenu réel du module */}
                        {moduleId === 1 && (
                          <>
                            <div className="border border-gray-200 rounded-md">
                              <div className="p-4 flex items-center justify-between cursor-pointer" 
                                  onClick={() => setActiveTab("chapitre1")}>
                                <div className="flex items-center">
                                  <div className="w-8 h-8 bg-primary bg-opacity-10 rounded-full flex items-center justify-center">
                                    <span className="text-primary font-medium">1</span>
                                  </div>
                                  <span className="ml-3 font-medium">Introduction à l'asthme</span>
                                </div>
                                <span className="text-sm text-neutral-500">15 min</span>
                              </div>
                            </div>

                            <div className="border border-gray-200 rounded-md">
                              <div className="p-4 flex items-center justify-between cursor-pointer"
                                  onClick={() => setActiveTab("chapitre2")}>
                                <div className="flex items-center">
                                  <div className="w-8 h-8 bg-primary bg-opacity-10 rounded-full flex items-center justify-center">
                                    <span className="text-primary font-medium">2</span>
                                  </div>
                                  <span className="ml-3 font-medium">Physiopathologie de l'asthme</span>
                                </div>
                                <span className="text-sm text-neutral-500">25 min</span>
                              </div>
                            </div>

                            <div className="border border-gray-200 rounded-md">
                              <div className="p-4 flex items-center justify-between cursor-pointer"
                                  onClick={() => setActiveTab("chapitre3")}>
                                <div className="flex items-center">
                                  <div className="w-8 h-8 bg-primary bg-opacity-10 rounded-full flex items-center justify-center">
                                    <span className="text-primary font-medium">3</span>
                                  </div>
                                  <span className="ml-3 font-medium">Facteurs déclenchants</span>
                                </div>
                                <span className="text-sm text-neutral-500">20 min</span>
                              </div>
                            </div>

                            <div className="border border-gray-200 rounded-md">
                              <div className="p-4 flex items-center justify-between cursor-pointer"
                                  onClick={() => setActiveTab("chapitre4")}>
                                <div className="flex items-center">
                                  <div className="w-8 h-8 bg-primary bg-opacity-10 rounded-full flex items-center justify-center">
                                    <span className="text-primary font-medium">4</span>
                                  </div>
                                  <span className="ml-3 font-medium">Classification de la sévérité</span>
                                </div>
                                <span className="text-sm text-neutral-500">30 min</span>
                              </div>
                            </div>
                          </>
                        )}

                        {moduleId === 2 && (
                          <>
                            <div className="border border-gray-200 rounded-md">
                              <div className="p-4 flex items-center justify-between cursor-pointer" 
                                  onClick={() => setActiveTab("chapitre1")}>
                                <div className="flex items-center">
                                  <div className="w-8 h-8 bg-primary bg-opacity-10 rounded-full flex items-center justify-center">
                                    <span className="text-primary font-medium">1</span>
                                  </div>
                                  <span className="ml-3 font-medium">Signes cliniques de l'asthme</span>
                                </div>
                                <span className="text-sm text-neutral-500">20 min</span>
                              </div>
                            </div>

                            <div className="border border-gray-200 rounded-md">
                              <div className="p-4 flex items-center justify-between cursor-pointer"
                                  onClick={() => setActiveTab("chapitre2")}>
                                <div className="flex items-center">
                                  <div className="w-8 h-8 bg-primary bg-opacity-10 rounded-full flex items-center justify-center">
                                    <span className="text-primary font-medium">2</span>
                                  </div>
                                  <span className="ml-3 font-medium">Examen clinique et auscultation</span>
                                </div>
                                <span className="text-sm text-neutral-500">25 min</span>
                              </div>
                            </div>

                            <div className="border border-gray-200 rounded-md">
                              <div className="p-4 flex items-center justify-between cursor-pointer"
                                  onClick={() => setActiveTab("chapitre3")}>
                                <div className="flex items-center">
                                  <div className="w-8 h-8 bg-primary bg-opacity-10 rounded-full flex items-center justify-center">
                                    <span className="text-primary font-medium">3</span>
                                  </div>
                                  <span className="ml-3 font-medium">Examens complémentaires</span>
                                </div>
                                <span className="text-sm text-neutral-500">20 min</span>
                              </div>
                            </div>
                          </>
                        )}

                        {moduleId === 3 && (
                          <>
                            <div className="border border-gray-200 rounded-md">
                              <div className="p-4 flex items-center justify-between cursor-pointer" 
                                  onClick={() => setActiveTab("chapitre1")}>
                                <div className="flex items-center">
                                  <div className="w-8 h-8 bg-primary bg-opacity-10 rounded-full flex items-center justify-center">
                                    <span className="text-primary font-medium">1</span>
                                  </div>
                                  <span className="ml-3 font-medium">Classes thérapeutiques et mécanismes d'action</span>
                                </div>
                                <span className="text-sm text-neutral-500">25 min</span>
                              </div>
                            </div>

                            <div className="border border-gray-200 rounded-md">
                              <div className="p-4 flex items-center justify-between cursor-pointer"
                                  onClick={() => setActiveTab("chapitre2")}>
                                <div className="flex items-center">
                                  <div className="w-8 h-8 bg-primary bg-opacity-10 rounded-full flex items-center justify-center">
                                    <span className="text-primary font-medium">2</span>
                                  </div>
                                  <span className="ml-3 font-medium">Stratégies thérapeutiques et suivi</span>
                                </div>
                                <span className="text-sm text-neutral-500">30 min</span>
                              </div>
                            </div>
                          </>
                        )}

                        {moduleId === 4 && (
                          <>
                            <div className="border border-gray-200 rounded-md">
                              <div className="p-4 flex items-center justify-between cursor-pointer" 
                                  onClick={() => setActiveTab("chapitre1")}>
                                <div className="flex items-center">
                                  <div className="w-8 h-8 bg-primary bg-opacity-10 rounded-full flex items-center justify-center">
                                    <span className="text-primary font-medium">1</span>
                                  </div>
                                  <span className="ml-3 font-medium">Exacerbations et prise en charge d'urgence</span>
                                </div>
                                <span className="text-sm text-neutral-500">35 min</span>
                              </div>
                            </div>

                            <div className="border border-gray-200 rounded-md">
                              <div className="p-4 flex items-center justify-between cursor-pointer"
                                  onClick={() => setActiveTab("chapitre2")}>
                                <div className="flex items-center">
                                  <div className="w-8 h-8 bg-primary bg-opacity-10 rounded-full flex items-center justify-center">
                                    <span className="text-primary font-medium">2</span>
                                  </div>
                                  <span className="ml-3 font-medium">Suivi post-exacerbation et prévention</span>
                                </div>
                                <span className="text-sm text-neutral-500">25 min</span>
                              </div>
                            </div>
                          </>
                        )}

                        {moduleId === 5 && (
                          <>
                            <div className="border border-gray-200 rounded-md">
                              <div className="p-4 flex items-center justify-between cursor-pointer" 
                                  onClick={() => setActiveTab("chapitre1")}>
                                <div className="flex items-center">
                                  <div className="w-8 h-8 bg-primary bg-opacity-10 rounded-full flex items-center justify-center">
                                    <span className="text-primary font-medium">1</span>
                                  </div>
                                  <span className="ml-3 font-medium">Asthme et comorbidités</span>
                                </div>
                                <span className="text-sm text-neutral-500">30 min</span>
                              </div>
                            </div>

                            <div className="border border-gray-200 rounded-md">
                              <div className="p-4 flex items-center justify-between cursor-pointer"
                                  onClick={() => setActiveTab("chapitre2")}>
                                <div className="flex items-center">
                                  <div className="w-8 h-8 bg-primary bg-opacity-10 rounded-full flex items-center justify-center">
                                    <span className="text-primary font-medium">2</span>
                                  </div>
                                  <span className="ml-3 font-medium">Suivi à long terme et perspectives</span>
                                </div>
                                <span className="text-sm text-neutral-500">25 min</span>
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-200">
                      <Button 
                        className="w-full md:w-auto bg-primary hover:bg-primary-dark"
                        onClick={handleContinueModule}
                        disabled={updateProgressMutation.isPending || completeModuleMutation.isPending || (moduleProgress?.completed && moduleProgress?.progress === 100)}
                      >
                        {moduleProgress?.progress ? 'Continuer l\'apprentissage' : 'Commencer l\'apprentissage'}
                      </Button>
                    </div>
                  </div>
                </TabsContent>

                {/* Contenu détaillé du chapitre 1 */}
                <TabsContent value="chapitre1">
                  <div className="space-y-6">
                    <div className="flex items-center mb-6">
                      <Button variant="ghost" onClick={() => setActiveTab("contenu")} className="mr-2">
                        <ChevronLeft className="h-4 w-4 mr-1" />
                        Retour
                      </Button>
                      <h3 className="text-lg font-medium">
                        {moduleId === 1 && "1. Introduction à l'asthme"}
                        {moduleId === 2 && "1. Signes cliniques de l'asthme"}
                        {moduleId === 3 && "1. Classes thérapeutiques et mécanismes d'action"}
                        {moduleId === 4 && "1. Exacerbations et prise en charge d'urgence"}
                        {moduleId === 5 && "1. Asthme et comorbidités"}
                      </h3>
                    </div>
                    
                    {/* Audio overview component for module 1, chapter 1 */}
                    {moduleId === 1 && (
                      <ChapterAudioOverview 
                        title="Introduction à l'asthme"
                        chapterId="chapter1"
                        className="mb-6"
                      />
                    )}
                    
                    {/* Audio overview component for module 3, chapter 1 */}
                    {moduleId === 3 && (
                      <ChapterAudioOverview 
                        title="Classes thérapeutiques et mécanismes d'action"
                        chapterId="module3chapter1"
                        className="mb-6"
                      />
                    )}
                    
                    {/* Audio overview component for module 4, chapter 1 */}
                    {moduleId === 4 && (
                      <ChapterAudioOverview 
                        title="Exacerbations et prise en charge d'urgence"
                        chapterId="module4chapter1"
                        className="mb-6"
                      />
                    )}
                    
                    {/* Audio overview component for module 5, chapter 1 */}
                    {moduleId === 5 && (
                      <ChapterAudioOverview 
                        title="Asthme et comorbidités"
                        chapterId="module5chapter1"
                        className="mb-6"
                      />
                    )}
                    
                    {/* Audio overview component for module 2, chapter 1 */}
                    {moduleId === 2 && (
                      <ChapterAudioOverview 
                        title="Signes cliniques de l'asthme"
                        chapterId="module2chapter1"
                        className="mb-6"
                      />
                    )}

                    {getModuleContent(moduleId, 0) && (
                      <ModuleContentRenderer 
                        section={getModuleContent(moduleId, 0)!} 
                        onComplete={() => {
                          // Update progress when module content is completed
                          const newProgress = Math.min((moduleProgress?.progress || 0) + 25, 100);
                          updateProgressMutation.mutate({ progress: newProgress });

                          // If progress reaches 100%, mark module as completed
                          if (newProgress === 100) {
                            completeModuleMutation.mutate();
                          }

                          // Go back to module content overview
                          setActiveTab("contenu");

                          toast({
                            title: "Chapitre terminé !",
                            description: "Félicitations ! Vous avez terminé ce chapitre. Votre progression a été sauvegardée.",
                          });
                        }}
                        onScoreUpdate={(score) => {
                          // Handle quiz score updates
                          toast({
                            title: "Quiz complété",
                            description: `Vous avez obtenu ${score} points dans ce quiz.`,
                          });
                        }}
                      />
                    )}

                    <div className="border-t border-gray-200 pt-6 mt-8">
                      <div className="flex flex-col sm:flex-row gap-3 sm:justify-between">
                        <Button variant="outline" onClick={() => setActiveTab("contenu")} className="w-full sm:w-auto">
                          <ChevronLeft className="mr-1 h-4 w-4" /> Retour aux chapitres
                        </Button>
                        <Button className="bg-primary hover:bg-primary-dark w-full sm:w-auto" onClick={() => setActiveTab("chapitre2")}>
                          Chapitre suivant <ChevronRight className="ml-1 h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                {/* Contenu détaillé du chapitre 2 */}
                <TabsContent value="chapitre2">
                  <div className="space-y-6">
                    <div className="flex items-center mb-6">
                      <Button variant="ghost" onClick={() => setActiveTab("contenu")} className="mr-2">
                        <ChevronLeft className="h-4 w-4 mr-1" />
                        Retour
                      </Button>
                      <h3 className="text-lg font-medium">
                        {moduleId === 1 && "2. Physiopathologie de l'asthme"}
                        {moduleId === 2 && "2. Examen clinique et auscultation"}
                        {moduleId === 3 && "2. Stratégies thérapeutiques et suivi"}
                        {moduleId === 4 && "2. Suivi post-exacerbation et prévention"}
                        {moduleId === 5 && "2. Suivi à long terme et perspectives"}
                      </h3>
                    </div>
                    
                    {/* Audio overview component for module 1, chapter 2 */}
                    {moduleId === 1 && (
                      <ChapterAudioOverview 
                        chapterId="chapter2"
                        title="Physiopathologie de l'asthme"
                        className="mb-6"
                      />
                    )}
                    
                    {/* Audio overview component for module 3, chapter 2 */}
                    {moduleId === 3 && (
                      <ChapterAudioOverview 
                        chapterId="module3chapter2"
                        title="Stratégies thérapeutiques et suivi"
                        className="mb-6"
                      />
                    )}
                    
                    {/* Audio overview component for module 4, chapter 2 */}
                    {moduleId === 4 && (
                      <ChapterAudioOverview 
                        chapterId="module4chapter2"
                        title="Suivi post-exacerbation et prévention"
                        className="mb-6"
                      />
                    )}
                    
                    {/* Audio overview component for module 5, chapter 2 */}
                    {moduleId === 5 && (
                      <ChapterAudioOverview 
                        chapterId="module5chapter2"
                        title="Suivi à long terme et perspectives"
                        className="mb-6"
                      />
                    )}
                    
                    {/* Audio overview component for module 2, chapter 2 */}
                    {moduleId === 2 && (
                      <ChapterAudioOverview 
                        chapterId="module2chapter2"
                        title="Examen clinique et auscultation"
                        className="mb-6"
                      />
                    )}

                    {getModuleContent(moduleId, 1) && (
                      <ModuleContentRenderer 
                        section={getModuleContent(moduleId, 1)!} 
                        onComplete={() => {
                          // Update progress when module content is completed
                          const newProgress = Math.min((moduleProgress?.progress || 0) + 25, 100);
                          updateProgressMutation.mutate({ progress: newProgress });

                          // If progress reaches 100%, mark module as completed
                          if (newProgress === 100) {
                            completeModuleMutation.mutate();
                          }

                          // Go back to module content overview
                          setActiveTab("contenu");

                          toast({
                            title: "Chapitre terminé !",
                            description: "Félicitations ! Vous avez terminé ce chapitre. Votre progression a été sauvegardée.",
                          });
                        }}
                        onScoreUpdate={(score) => {
                          // Handle quiz score updates
                          toast({
                            title: "Quiz complété",
                            description: `Vous avez obtenu ${score} points dans ce quiz.`,
                          });
                        }}
                      />
                    )}

                    <div className="border-t border-gray-200 pt-6 mt-8">
                      <div className="flex flex-col sm:flex-row gap-3 sm:justify-between">
                        <Button variant="outline" onClick={() => setActiveTab("chapitre1")} className="w-full sm:w-auto">
                          <ChevronLeft className="mr-1 h-4 w-4" /> Chapitre précédent
                        </Button>
                        {moduleId === 1 && (
                          <Button className="bg-primary hover:bg-primary-dark w-full sm:w-auto" onClick={() => setActiveTab("chapitre3")}>
                            Chapitre suivant <ChevronRight className="ml-1 h-4 w-4" />
                          </Button>
                        )}
                        {moduleId === 2 && (
                          <Button className="bg-primary hover:bg-primary-dark w-full sm:w-auto" onClick={() => setActiveTab("chapitre3")}>
                            Chapitre suivant <ChevronRight className="ml-1 h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="chapitre3">
                  <div className="space-y-6">
                    <div className="flex items-center mb-6">
                      <Button variant="ghost" onClick={() => setActiveTab("contenu")} className="mr-2">
                        <ChevronLeft className="h-4 w-4 mr-1" />
                        Retour
                      </Button>
                      <h3 className="text-lg font-medium">
                        {moduleId === 1 && "3. Facteurs déclenchants"}
                        {moduleId === 2 && "3. Examens complémentaires"}
                      </h3>
                    </div>
                    
                    {/* Audio overview component for module 1, chapter 3 */}
                    {moduleId === 1 && (
                      <ChapterAudioOverview 
                        chapterId="chapter3"
                        title="Facteurs déclenchants"
                        className="mb-6"
                      />
                    )}
                    
                    {/* Audio overview component for module 2, chapter 3 */}
                    {moduleId === 2 && (
                      <ChapterAudioOverview 
                        chapterId="module2chapter3"
                        title="Examens complémentaires"
                        className="mb-6"
                      />
                    )}

                    {getModuleContent(moduleId, 2) && (
                      <ModuleContentRenderer 
                        section={getModuleContent(moduleId, 2)!} 
                        onComplete={() => {
                          // Update progress when module content is completed
                          const newProgress = Math.min((moduleProgress?.progress || 0) + 25, 100);
                          updateProgressMutation.mutate({ progress: newProgress });

                          // If progress reaches 100%, mark module as completed
                          if (newProgress === 100) {
                            completeModuleMutation.mutate();
                          }

                          // Go back to module content overview
                          setActiveTab("contenu");

                          toast({
                            title: "Chapitre terminé !",
                            description: "Félicitations ! Vous avez terminé ce chapitre. Votre progression a été sauvegardée.",
                          });
                        }}
                        onScoreUpdate={(score) => {
                          // Handle quiz score updates
                          toast({
                            title: "Quiz complété",
                            description: `Vous avez obtenu ${score} points dans ce quiz.`,
                          });
                        }}
                      />
                    )}

                    <div className="border-t border-gray-200 pt-6 mt-8">
                      <div className="flex flex-col sm:flex-row gap-3 sm:justify-between">
                        <Button variant="outline" onClick={() => setActiveTab("chapitre2")} className="w-full sm:w-auto">
                          <ChevronLeft className="mr-1 h-4 w-4" /> Chapitre précédent
                        </Button>
                        {moduleId === 1 && (
                          <Button className="bg-primary hover:bg-primary-dark w-full sm:w-auto" onClick={() => setActiveTab("chapitre4")}>
                            Chapitre suivant <ChevronRight className="ml-1 h-4 w-4" />
                          </Button>
                        )}

                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="chapitre4">
                  <div className="space-y-6">
                    <div className="flex items-center mb-6">
                      <Button variant="ghost" onClick={() => setActiveTab("contenu")} className="mr-2">
                        <ChevronLeft className="h-4 w-4 mr-1" />
                        Retour
                      </Button>
                      <h3 className="text-lg font-medium">
                        {moduleId === 1 && "4. Classification de la sévérité"}
                      </h3>
                    </div>
                    
                    {/* Audio overview component for module 1, chapter 4 */}
                    {moduleId === 1 && (
                      <ChapterAudioOverview 
                        chapterId="chapter4"
                        title="Classification de la sévérité"
                        className="mb-6"
                      />
                    )}

                    {getModuleContent(moduleId, 3) && (
                      <ModuleContentRenderer 
                        section={getModuleContent(moduleId, 3)!} 
                        onComplete={() => {
                          // Update progress when module content is completed
                          const newProgress = Math.min((moduleProgress?.progress || 0) + 25, 100);
                          updateProgressMutation.mutate({ progress: newProgress });

                          // If progress reaches 100%, mark module as completed
                          if (newProgress === 100) {
                            completeModuleMutation.mutate();
                          }

                          // Go back to module content overview
                          setActiveTab("contenu");

                          toast({
                            title: "Chapitre terminé !",
                            description: "Félicitations ! Vous avez terminé ce chapitre. Votre progression a été sauvegardée.",
                          });
                        }}
                        onScoreUpdate={(score) => {
                          // Handle quiz score updates
                          toast({
                            title: "Quiz complété",
                            description: `Vous avez obtenu ${score} points dans ce quiz.`,
                          });
                        }}
                      />
                    )}

                    <div className="border-t border-gray-200 pt-6 mt-8">
                      <div className="flex justify-start">
                        <Button variant="outline" onClick={() => setActiveTab("chapitre3")}>
                          <ChevronLeft className="mr-1 h-4 w-4" /> Chapitre précédent
                        </Button>
                      </div>
                    </div>
                  </div>
                </TabsContent>


              </Tabs>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}