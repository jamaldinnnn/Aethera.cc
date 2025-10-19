import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { DesktopNavigation } from "@/components/ui/DesktopNavigation";
import { MobileNavigation } from "@/components/ui/MobileNavigation";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Module, UserProgress } from "@shared/schema";
import { useParams, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Loader2, ChevronLeft, ChevronRight, CheckCircle, BookOpen, Timer, HelpCircle, Award } from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function ImprovedModulePage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const { toast } = useToast();
  const moduleId = parseInt(id);
  const [activeTab, setActiveTab] = useState("content");
  const [currentSlide, setCurrentSlide] = useState(1);
  const totalSlides = 5;

  // Fetch module details
  const { data: module, isLoading: isLoadingModule } = useQuery<Module>({
    queryKey: [`/api/modules/${moduleId}`],
    enabled: !isNaN(moduleId),
  });
  
  // Fetch user progress for this module
  const { data: allProgress, isLoading: isLoadingProgress } = useQuery<UserProgress[]>({
    queryKey: ["/api/user-progress"],
  });
  
  const moduleProgress = allProgress?.find(p => p.moduleId === moduleId);
  
  // Update progress mutation
  const updateProgressMutation = useMutation({
    mutationFn: async ({ progress }: { progress: number }) => {
      const res = await apiRequest("POST", "/api/user-progress", {
        moduleId,
        progress,
      });
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/user-progress"] });
      toast({
        title: "Progression mise à jour",
        description: "Votre progression a été sauvegardée.",
      });
    },
  });
  
  // Complete module mutation
  const completeModuleMutation = useMutation({
    mutationFn: async () => {
      const res = await apiRequest("POST", "/api/complete-module", {
        moduleId,
      });
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/user-progress"] });
      queryClient.invalidateQueries({ queryKey: ["/api/user"] });
      
      toast({
        title: "Module complété !",
        description: "Félicitations ! Vous avez terminé ce module et gagné des points XP.",
      });
    },
  });
  
  const isLoading = isLoadingModule || isLoadingProgress;
  
  // Function to handle navigation between slides
  const goToNextSlide = () => {
    if (currentSlide < totalSlides) {
      setCurrentSlide(currentSlide + 1);
      
      // Update progress on slide change
      const newProgress = Math.min((moduleProgress?.progress || 0) + 20, 100);
      updateProgressMutation.mutate({ progress: newProgress });
      
      // If last slide, mark module as completed
      if (currentSlide === totalSlides - 1) {
        completeModuleMutation.mutate();
      }
    }
  };
  
  const goToPrevSlide = () => {
    if (currentSlide > 1) {
      setCurrentSlide(currentSlide - 1);
    }
  };
  
  const markAsComplete = () => {
    completeModuleMutation.mutate();
  };
  
  if (isLoading) {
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
  
  if (!module) {
    return (
      <div className="flex flex-col min-h-screen bg-pattern">
        <DesktopNavigation />
        <div className="flex-1 flex flex-col items-center justify-center p-4">
          <h2 className="text-2xl font-bold mb-4">Module non trouvé</h2>
          <p className="mb-6 text-neutral-600">Le module que vous recherchez n'existe pas ou n'est pas disponible.</p>
          <Link href="/modules">
            <Button variant="default">Retour aux modules</Button>
          </Link>
        </div>
        <MobileNavigation />
      </div>
    );
  }
  
  return (
    <div className="flex flex-col min-h-screen bg-pattern text-neutral-800">
      <DesktopNavigation />
      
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
                <div className="flex items-center">
                  <h1 className="text-2xl md:text-3xl font-heading font-bold text-neutral-900">{module.title}</h1>
                  <span className="ml-3 px-2 py-1 bg-primary-light text-primary text-xs rounded-full">Module {module.order}</span>
                </div>
                <p className="mt-2 text-neutral-600">{module.description}</p>
              </div>
              <div className="mt-4 md:mt-0 flex items-center md:ml-4">
                {moduleProgress?.progress === 100 ? (
                  <div className="flex items-center text-green-600">
                    <CheckCircle className="h-5 w-5 mr-1" />
                    <span className="text-sm font-medium">Complété</span>
                  </div>
                ) : (
                  <div className="text-sm text-neutral-600">
                    <span>Module éducatif</span>
                    <span className="mx-2">•</span>
                    <span>En cours</span>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
            <div className="p-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                <div className="flex items-center">
                  <div className="w-14 h-14 bg-gradient-primary rounded-xl flex items-center justify-center text-white shadow-md">
                    <BookOpen className="h-7 w-7" />
                  </div>
                  <div className="ml-4">
                    <h2 className="text-lg font-medium text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Votre progression</h2>
                    <div className="flex items-center mt-2">
                      <Progress value={moduleProgress?.progress || 0} className="w-40 h-2.5 bg-gray-100" />
                      <span className="ml-3 text-sm font-medium">{moduleProgress?.progress || 0}%</span>
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 md:mt-0">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center bg-primary/5 px-3 py-1.5 rounded-full">
                      <Timer className="h-4 w-4 text-primary mr-2" />
                      <span className="text-sm font-medium">{module.duration || "30 min"}</span>
                    </div>
                    <div className="flex items-center bg-secondary/5 px-3 py-1.5 rounded-full">
                      <HelpCircle className="h-4 w-4 text-secondary mr-2" />
                      <span className="text-sm font-medium">{module.quizCount || 2} quiz</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="mb-6">
                  <TabsTrigger value="content">Contenu</TabsTrigger>
                  <TabsTrigger value="resources">Ressources</TabsTrigger>
                  <TabsTrigger value="notes">Mes notes</TabsTrigger>
                </TabsList>
                
                <TabsContent value="content">
                  <div className="space-y-6">
                    <div className="flex justify-between items-center mb-2">
                      <div className="text-sm text-neutral-500">Slide {currentSlide} sur {totalSlides}</div>
                      <div className="flex gap-2">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={goToPrevSlide}
                          disabled={currentSlide === 1}
                        >
                          <ChevronLeft className="mr-1 h-4 w-4" />
                          Précédent
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={goToNextSlide}
                          disabled={currentSlide === totalSlides}
                        >
                          Suivant
                          <ChevronRight className="ml-1 h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    
                    {/* Slide 1 - Introduction */}
                    {currentSlide === 1 && (
                      <div className="bg-white border border-neutral-200 rounded-lg p-6 shadow-sm">
                        <h3 className="text-xl font-medium mb-4">Qu'est-ce que l'asthme ?</h3>
                        <p className="text-neutral-600 mb-4">
                          L'asthme est une maladie chronique inflammatoire des voies respiratoires caractérisée par des épisodes récurrents de respiration sifflante, d'essoufflement, d'oppression thoracique et de toux. Ces symptômes sont associés à une obstruction variable du flux d'air qui est souvent réversible spontanément ou avec traitement.
                        </p>
                        
                        <h4 className="font-medium mt-5 mb-2">Caractéristiques clés de l'asthme :</h4>
                        <ul className="list-disc list-inside space-y-1 text-neutral-600 mb-4">
                          <li>Inflammation des voies respiratoires</li>
                          <li>Obstruction intermittente du flux d'air</li>
                          <li>Hyperréactivité bronchique</li>
                          <li>Remodelage des voies respiratoires</li>
                        </ul>
                        
                        <p className="text-neutral-600 mb-4">
                          L'asthme affecte environ 300 millions de personnes dans le monde, ce qui en fait l'une des maladies chroniques les plus courantes. Il touche des personnes de tous âges mais débute souvent dans l'enfance.
                        </p>
                        
                        <p className="text-neutral-600 mb-4">
                          La prévalence de l'asthme varie considérablement selon les régions, avec des taux plus élevés généralement observés dans les pays développés. Aux États-Unis, environ 8% des adultes et 7% des enfants sont touchés, tandis que dans certains pays comme l'Australie et le Royaume-Uni, les taux peuvent atteindre 10-12%.
                        </p>
                        
                        <div className="mt-6 flex justify-center">
                          <div className="relative w-full max-w-2xl aspect-video bg-neutral-100 rounded-lg flex items-center justify-center">
                            <div className="text-center text-neutral-500">
                              <p className="mb-2">[Image: Comparaison des voies respiratoires normales et asthmatiques]</p>
                              <p className="text-xs">Illustration montrant la différence entre une bronche normale et une bronche pendant une crise d'asthme</p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="mt-6 flex justify-center">
                          <Button variant="secondary" size="sm">
                            Revoir ce concept
                          </Button>
                        </div>
                      </div>
                    )}
                    
                    {/* Slide 2 - Pathophysiology */}
                    {currentSlide === 2 && (
                      <div className="bg-white border border-neutral-200 rounded-lg p-6 shadow-sm">
                        <h3 className="text-xl font-medium mb-4">Phénotypes et endotypes de l'asthme</h3>
                        <p className="text-neutral-600 mb-4">
                          L'asthme est de plus en plus reconnu comme une condition hétérogène avec de multiples phénotypes (caractéristiques observables) et endotypes (mécanismes pathophysiologiques sous-jacents).
                        </p>
                        
                        <h4 className="font-medium mt-5 mb-2">Phénotypes courants :</h4>
                        <ul className="list-disc list-inside space-y-1 text-neutral-600 mb-4">
                          <li><span className="font-medium">Asthme allergique à début précoce</span> - Souvent débute dans l'enfance, associé aux allergies</li>
                          <li><span className="font-medium">Asthme à début tardif</span> - Apparaît à l'âge adulte, souvent non-allergique ou moins atopique</li>
                          <li><span className="font-medium">Asthme induit par l'exercice</span> - Symptômes principalement déclenchés par l'activité physique</li>
                          <li><span className="font-medium">Asthme associé à l'obésité</span> - Peu réactif aux traitements standards, souvent moins éosinophilique</li>
                          <li><span className="font-medium">Asthme neutrophilique</span> - Associé à des maladies sévères, souvent cortico-résistant</li>
                        </ul>
                        
                        <p className="text-neutral-600 mb-4">
                          Comprendre les phénotypes et endotypes de l'asthme est crucial pour développer des traitements ciblés, particulièrement pour l'asthme sévère qui ne répond pas aux thérapies conventionnelles.
                        </p>
                        
                        <h4 className="font-medium mt-5 mb-2">Biomarqueurs clés utilisés pour définir les endotypes de l'asthme :</h4>
                        <ul className="list-disc list-inside space-y-1 text-neutral-600 mb-4">
                          <li>Numération des éosinophiles sanguins et dans les expectorations</li>
                          <li>Taux d'IgE sériques</li>
                          <li>Oxyde nitrique expiré (FeNO)</li>
                          <li>Niveaux de périostine</li>
                          <li>Polymorphismes génétiques</li>
                        </ul>
                        
                        <div className="mt-6 flex justify-center">
                          <div className="relative w-full max-w-2xl aspect-video bg-neutral-100 rounded-lg flex items-center justify-center">
                            <div className="text-center text-neutral-500">
                              <p className="mb-2">[Image: Classification des phénotypes d'asthme]</p>
                              <p className="text-xs">Illustration montrant les différents phénotypes et leurs caractéristiques</p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="mt-6 flex justify-center space-x-2">
                          <Button variant="secondary" size="sm">
                            Revoir ce concept
                          </Button>
                          <Button variant="default" size="sm">
                            Tester vos connaissances
                          </Button>
                        </div>
                      </div>
                    )}
                    
                    {/* Slide 3 - Triggers */}
                    {currentSlide === 3 && (
                      <div className="bg-white border border-neutral-200 rounded-lg p-6 shadow-sm">
                        <h3 className="text-xl font-medium mb-4">Facteurs déclenchants de l'asthme</h3>
                        <p className="text-neutral-600 mb-4">
                          L'identification et l'évitement des facteurs déclenchants sont essentiels à la gestion de l'asthme. Ces déclencheurs peuvent varier considérablement d'un patient à l'autre.
                        </p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                          <div className="bg-neutral-50 p-4 rounded-lg">
                            <h4 className="font-medium mb-2">Allergènes</h4>
                            <ul className="list-disc list-inside space-y-1 text-neutral-600">
                              <li>Acariens</li>
                              <li>Pollens</li>
                              <li>Squames d'animaux</li>
                              <li>Moisissures</li>
                              <li>Blattes</li>
                            </ul>
                          </div>
                          
                          <div className="bg-neutral-50 p-4 rounded-lg">
                            <h4 className="font-medium mb-2">Irritants</h4>
                            <ul className="list-disc list-inside space-y-1 text-neutral-600">
                              <li>Fumée de tabac</li>
                              <li>Pollution atmosphérique</li>
                              <li>Produits chimiques et parfums</li>
                              <li>Fumées</li>
                              <li>Particules fines</li>
                            </ul>
                          </div>
                          
                          <div className="bg-neutral-50 p-4 rounded-lg">
                            <h4 className="font-medium mb-2">Facteurs physiologiques</h4>
                            <ul className="list-disc list-inside space-y-1 text-neutral-600">
                              <li>Exercice physique</li>
                              <li>Hyperventilation</li>
                              <li>Rire ou pleurs intenses</li>
                              <li>Stress et émotions fortes</li>
                              <li>Reflux gastro-œsophagien</li>
                            </ul>
                          </div>
                          
                          <div className="bg-neutral-50 p-4 rounded-lg">
                            <h4 className="font-medium mb-2">Autres facteurs</h4>
                            <ul className="list-disc list-inside space-y-1 text-neutral-600">
                              <li>Infections respiratoires</li>
                              <li>Médicaments (AINS, aspirine, bêta-bloquants)</li>
                              <li>Air froid et sec</li>
                              <li>Changements météorologiques</li>
                              <li>Certains aliments et additifs</li>
                            </ul>
                          </div>
                        </div>
                        
                        <p className="text-neutral-600 mb-4">
                          La sensibilité aux déclencheurs peut varier avec le temps et selon les circonstances. Tenir un journal des symptômes peut aider à identifier les déclencheurs spécifiques pour chaque patient.
                        </p>
                        
                        <div className="p-4 bg-blue-50 border border-blue-100 rounded-lg">
                          <h4 className="font-medium text-blue-800 mb-2">En pratique clinique</h4>
                          <p className="text-sm text-blue-700">
                            Pour les patients marocains, il est important de tenir compte des facteurs environnementaux locaux comme les périodes de pollinisation spécifiques (olivier, cyprès), la poussière du désert, les changements saisonniers marqués, et les habitudes culturelles comme l'utilisation d'encens ou de préparations traditionnelles.
                          </p>
                        </div>
                      </div>
                    )}
                    
                    {/* Slide 4 - Diagnostic */}
                    {currentSlide === 4 && (
                      <div className="bg-white border border-neutral-200 rounded-lg p-6 shadow-sm">
                        <h3 className="text-xl font-medium mb-4">Diagnostic de l'asthme</h3>
                        <p className="text-neutral-600 mb-4">
                          Le diagnostic de l'asthme repose sur l'identification de symptômes respiratoires caractéristiques et la mise en évidence d'une limitation variable du débit expiratoire.
                        </p>
                        
                        <h4 className="font-medium mt-5 mb-2">Éléments clés du diagnostic :</h4>
                        <div className="space-y-3 mb-6">
                          <div className="bg-neutral-50 p-3 rounded-lg border-l-4 border-primary">
                            <h5 className="font-medium text-sm">1. Histoire clinique</h5>
                            <p className="text-sm text-neutral-600 mt-1">
                              Présence de symptômes respiratoires typiques : respiration sifflante, essoufflement, oppression thoracique et toux, particulièrement si ces symptômes sont variables dans le temps et en intensité.
                            </p>
                          </div>
                          
                          <div className="bg-neutral-50 p-3 rounded-lg border-l-4 border-primary">
                            <h5 className="font-medium text-sm">2. Confirmation de la limitation variable du débit expiratoire</h5>
                            <ul className="list-disc list-inside text-sm text-neutral-600 mt-1">
                              <li>Test de réversibilité aux bronchodilatateurs (augmentation du VEMS ≥ 12% et ≥ 200 ml)</li>
                              <li>Variabilité excessive du débit expiratoire de pointe (DEP)</li>
                              <li>Test de provocation bronchique positif (métacholine, exercice)</li>
                              <li>Variation significative de la fonction pulmonaire entre les visites</li>
                            </ul>
                          </div>
                          
                          <div className="bg-neutral-50 p-3 rounded-lg border-l-4 border-primary">
                            <h5 className="font-medium text-sm">3. Évaluation de l'allergène</h5>
                            <p className="text-sm text-neutral-600 mt-1">
                              Tests cutanés d'allergie ou dosage des IgE spécifiques pour identifier les sensibilisations pertinentes.
                            </p>
                          </div>
                        </div>
                        
                        <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-100 mb-6">
                          <h4 className="font-medium text-yellow-800 mb-2">Attention</h4>
                          <p className="text-sm text-yellow-700">
                            Un test normal de la fonction pulmonaire n'exclut pas l'asthme. Chez les patients présentant une probabilité clinique d'asthme mais des tests spirométriques normaux, envisagez des tests supplémentaires comme la mesure du FeNO ou un test de provocation bronchique.
                          </p>
                        </div>
                        
                        <div className="overflow-x-auto">
                          <table className="min-w-full border-collapse">
                            <thead>
                              <tr className="bg-neutral-100">
                                <th className="p-2 text-left text-sm border">Test</th>
                                <th className="p-2 text-left text-sm border">Critères positifs</th>
                                <th className="p-2 text-left text-sm border">Notes</th>
                              </tr>
                            </thead>
                            <tbody className="text-sm">
                              <tr>
                                <td className="p-2 border">Réversibilité aux bronchodilatateurs</td>
                                <td className="p-2 border">Augmentation du VEMS ≥ 12% et ≥ 200 ml</td>
                                <td className="p-2 border">Plus la réversibilité est grande, plus le diagnostic d'asthme est probable</td>
                              </tr>
                              <tr>
                                <td className="p-2 border">Variabilité du DEP</td>
                                <td className="p-2 border">Variabilité quotidienne &gt; 10% (chez l'adulte)</td>
                                <td className="p-2 border">Mesurer sur 1-2 semaines, 2 fois par jour</td>
                              </tr>
                              <tr>
                                <td className="p-2 border">Test de provocation à la métacholine</td>
                                <td className="p-2 border">PC20 &lt; 8 mg/ml</td>
                                <td className="p-2 border">Sensible mais peu spécifique</td>
                              </tr>
                              <tr>
                                <td className="p-2 border">FeNO</td>
                                <td className="p-2 border">&gt; 40 ppb chez l'adulte</td>
                                <td className="p-2 border">Indique une inflammation éosinophilique</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
                    
                    {/* Slide 5 - Treatment */}
                    {currentSlide === 5 && (
                      <div className="bg-white border border-neutral-200 rounded-lg p-6 shadow-sm">
                        <h3 className="text-xl font-medium mb-4">Traitement de l'asthme</h3>
                        <p className="text-neutral-600 mb-4">
                          L'approche thérapeutique de l'asthme vise à contrôler les symptômes et réduire le risque d'exacerbations, tout en minimisant les effets secondaires des traitements.
                        </p>
                        
                        <h4 className="font-medium mt-5 mb-3">Principes de traitement :</h4>
                        <div className="space-y-4 mb-6">
                          <div className="p-3 bg-primary/5 rounded-lg">
                            <h5 className="font-medium mb-1">Traitement de fond</h5>
                            <p className="text-sm text-neutral-600">Pris régulièrement pour réduire l'inflammation et prévenir les symptômes et les exacerbations.</p>
                            <ul className="list-disc list-inside text-sm text-neutral-600 mt-1">
                              <li>Corticostéroïdes inhalés (CSI) - traitement de première ligne</li>
                              <li>Béta-2 agonistes à longue durée d'action (LABA) en combinaison avec CSI</li>
                              <li>Antagonistes des récepteurs aux leucotriènes (montélukast)</li>
                              <li>Anticorps monoclonaux pour l'asthme sévère (anti-IgE, anti-IL5, anti-IL4/IL13)</li>
                            </ul>
                          </div>
                          
                          <div className="p-3 bg-secondary/5 rounded-lg">
                            <h5 className="font-medium mb-1">Traitement de secours</h5>
                            <p className="text-sm text-neutral-600">Utilisé en cas de besoin pour soulager rapidement les symptômes.</p>
                            <ul className="list-disc list-inside text-sm text-neutral-600 mt-1">
                              <li>Béta-2 agonistes à courte durée d'action (SABA) comme le salbutamol</li>
                              <li>Formotérol (LABA à action rapide) en combinaison avec CSI</li>
                            </ul>
                          </div>
                          
                          <div className="p-3 bg-accent/5 rounded-lg">
                            <h5 className="font-medium mb-1">Approche par étapes</h5>
                            <p className="text-sm text-neutral-600">Le traitement est ajusté selon le niveau de contrôle de l'asthme, en augmentant (step-up) ou diminuant (step-down) l'intensité du traitement.</p>
                          </div>
                        </div>
                        
                        <div className="bg-white border rounded-lg overflow-hidden mb-6">
                          <div className="bg-primary/10 p-3">
                            <h4 className="font-medium">Étapes thérapeutiques selon GINA 2023</h4>
                          </div>
                          <div className="p-3">
                            <div className="overflow-x-auto">
                              <table className="min-w-full text-sm">
                                <thead>
                                  <tr className="bg-neutral-100">
                                    <th className="p-2 text-left border">Étape</th>
                                    <th className="p-2 text-left border">Traitement préféré</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  <tr>
                                    <td className="p-2 border">Étape 1</td>
                                    <td className="p-2 border">CSI-formotérol à la demande (faible dose)</td>
                                  </tr>
                                  <tr>
                                    <td className="p-2 border">Étape 2</td>
                                    <td className="p-2 border">CSI quotidien (faible dose) + SABA à la demande<br />OU<br />CSI-formotérol à la demande</td>
                                  </tr>
                                  <tr>
                                    <td className="p-2 border">Étape 3</td>
                                    <td className="p-2 border">CSI-LABA (faible dose)</td>
                                  </tr>
                                  <tr>
                                    <td className="p-2 border">Étape 4</td>
                                    <td className="p-2 border">CSI-LABA (dose moyenne)</td>
                                  </tr>
                                  <tr>
                                    <td className="p-2 border">Étape 5</td>
                                    <td className="p-2 border">Référer pour phénotypage et traitement additionnels<br />(anti-IgE, anti-IL5/5R, anti-IL4R)</td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </div>
                        
                        <div className="p-4 bg-green-50 border border-green-100 rounded-lg">
                          <h4 className="font-medium text-green-800 mb-2">Points importants</h4>
                          <ul className="list-disc list-inside text-sm text-green-700 space-y-1">
                            <li>Vérifier régulièrement la technique d'inhalation du patient</li>
                            <li>Évaluer l'adhérence au traitement à chaque visite</li>
                            <li>Élaborer un plan d'action écrit pour l'asthme</li>
                            <li>Réviser le traitement tous les 3-12 mois selon le contrôle</li>
                            <li>Considérer les facteurs culturels et les préférences du patient dans la prise de décision thérapeutique</li>
                          </ul>
                        </div>
                        
                        <div className="mt-6 flex justify-center">
                          <Button onClick={markAsComplete} disabled={updateProgressMutation.isPending} variant="default">
                            {updateProgressMutation.isPending ? (
                              <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Enregistrement...
                              </>
                            ) : (
                              <>
                                Marquer comme terminé
                                <CheckCircle className="ml-2 h-4 w-4" />
                              </>
                            )}
                          </Button>
                        </div>
                      </div>
                    )}
                    
                    <div className="flex justify-center">
                      <div className="flex space-x-2">
                        {Array.from({ length: totalSlides }).map((_, index) => (
                          <div 
                            key={index}
                            className={`w-2 h-2 rounded-full ${
                              currentSlide === index + 1 ? 'bg-primary' : 'bg-neutral-300'
                            }`}
                          ></div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="mt-6 flex justify-between">
                      <Button 
                        variant="outline" 
                        onClick={goToPrevSlide}
                        disabled={currentSlide === 1}
                      >
                        <ChevronLeft className="mr-2 h-4 w-4" />
                        Précédent
                      </Button>
                      
                      <Button 
                        onClick={goToNextSlide} 
                        disabled={updateProgressMutation.isPending || currentSlide === totalSlides}
                      >
                        {updateProgressMutation.isPending ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Enregistrement...
                          </>
                        ) : (
                          <>
                            Suivant
                            <ChevronRight className="ml-2 h-4 w-4" />
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="resources">
                  <div className="space-y-6">
                    <h3 className="text-xl font-medium mb-4">Ressources additionnelles</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Card className="overflow-hidden hover:shadow-md transition-shadow">
                        <div className="p-4 flex items-start space-x-4">
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                          </div>
                          <div>
                            <h4 className="font-medium text-base">GINA 2023 - Guide pour l'asthme</h4>
                            <p className="text-sm text-neutral-600 mt-1">Directives internationales pour le diagnostic et la prise en charge de l'asthme</p>
                            <Button className="mt-3" size="sm" variant="outline">Voir la ressource</Button>
                          </div>
                        </div>
                      </Card>
                      
                      <Card className="overflow-hidden hover:shadow-md transition-shadow">
                        <div className="p-4 flex items-start space-x-4">
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
                            </svg>
                          </div>
                          <div>
                            <h4 className="font-medium text-base">Technique d'inhalation vidéo</h4>
                            <p className="text-sm text-neutral-600 mt-1">Démonstration de la technique correcte d'utilisation des inhalateurs chez les enfants</p>
                            <Button className="mt-3" size="sm" variant="outline">Voir la vidéo</Button>
                          </div>
                        </div>
                      </Card>
                      
                      <Card className="overflow-hidden hover:shadow-md transition-shadow">
                        <div className="p-4 flex items-start space-x-4">
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                            </svg>
                          </div>
                          <div>
                            <h4 className="font-medium text-base">Outil d'évaluation de risque</h4>
                            <p className="text-sm text-neutral-600 mt-1">Calculateur pour évaluer le risque d'exacerbations de l'asthme</p>
                            <Button className="mt-3" size="sm" variant="outline">Accéder à l'outil</Button>
                          </div>
                        </div>
                      </Card>
                      
                      <Card className="overflow-hidden hover:shadow-md transition-shadow">
                        <div className="p-4 flex items-start space-x-4">
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                          </div>
                          <div>
                            <h4 className="font-medium text-base">Plan d'action pour l'asthme</h4>
                            <p className="text-sm text-neutral-600 mt-1">Modèle de plan d'action écrit pour la gestion de l'asthme</p>
                            <Button className="mt-3" size="sm" variant="outline">Télécharger</Button>
                          </div>
                        </div>
                      </Card>
                    </div>
                    
                    <div className="mt-8">
                      <h3 className="text-lg font-medium mb-4">Modules associés</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Card className="bg-primary/5 hover:bg-primary/10 transition-colors">
                          <CardContent className="p-4">
                            <div className="flex justify-between items-start">
                              <div>
                                <h4 className="font-medium">Asthme pédiatrique</h4>
                                <p className="text-sm text-neutral-600 mt-1">Considérations spéciales dans la gestion de l'asthme chez l'enfant</p>
                              </div>
                              <span className="bg-primary-light text-primary text-xs px-2 py-1 rounded-full">Niveau 2</span>
                            </div>
                            <Button className="mt-4" size="sm" variant="secondary">Accéder au module</Button>
                          </CardContent>
                        </Card>
                        
                        <Card className="bg-primary/5 hover:bg-primary/10 transition-colors">
                          <CardContent className="p-4">
                            <div className="flex justify-between items-start">
                              <div>
                                <h4 className="font-medium">Traitement pharmacologique de l'asthme</h4>
                                <p className="text-sm text-neutral-600 mt-1">Approfondissement des médicaments et de leurs mécanismes d'action</p>
                              </div>
                              <span className="bg-primary-light text-primary text-xs px-2 py-1 rounded-full">Niveau 2</span>
                            </div>
                            <Button className="mt-4" size="sm" variant="secondary">Accéder au module</Button>
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="notes">
                  <div className="space-y-6">
                    <h3 className="text-xl font-medium mb-4">Mes notes personnelles</h3>
                    
                    <div className="border rounded-lg overflow-hidden">
                      <textarea 
                        className="w-full h-64 p-4 focus:outline-none resize-none"
                        placeholder="Écrivez vos notes personnelles sur ce module ici. Ces notes ne sont visibles que par vous."
                      ></textarea>
                      <div className="bg-neutral-50 p-3 flex justify-between items-center">
                        <div className="text-neutral-500 text-sm">
                          Dernière modification: Jamais
                        </div>
                        <Button size="sm">Enregistrer</Button>
                      </div>
                    </div>
                    
                    <div className="p-4 bg-blue-50 border border-blue-100 rounded-lg">
                      <h4 className="font-medium text-blue-800 mb-2">Conseils pour la prise de notes</h4>
                      <ul className="list-disc list-inside text-sm text-blue-700 space-y-1">
                        <li>Notez les points clés à retenir</li>
                        <li>Résumez les concepts dans vos propres mots</li>
                        <li>Posez-vous des questions pour vérifier votre compréhension</li>
                        <li>Établissez des liens avec d'autres modules ou connaissances</li>
                        <li>Notez les aspects qui vous semblent confus pour les revoir plus tard</li>
                      </ul>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </main>
      
      <MobileNavigation />
    </div>
  );
}