import { useState, useEffect, useMemo } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/use-auth";
import { DesktopNavigation } from "@/components/ui/DesktopNavigation";
import { MobileNavigation } from "@/components/ui/MobileNavigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { 
  Loader2, Plus, Calendar, Clock, Brain, BookOpen, CheckCircle, 
  Filter, Eye, EyeOff, SlidersHorizontal, RefreshCw
} from "lucide-react";
import Flashcard, { FlashcardData } from "@/components/ui/flashcard";
import { useSpacedRepetition } from "@/hooks/use-spaced-repetition";
import { flashcardsData } from "@/data/flashcards-data";
import { 
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, 
  DropdownMenuTrigger, DropdownMenuLabel, DropdownMenuSeparator 
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Type pour les options de filtrage
type FilterOption = "all" | "easy" | "medium" | "hard" | "reviewed" | "unreviewed";

export default function FlashcardsPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("due");
  const [selectedModule, setSelectedModule] = useState("all");
  const [filterOption, setFilterOption] = useState<FilterOption>("all");
  const [sortOrder, setSortOrder] = useState<"default" | "difficulty">("default");
  
  // Mutation pour mettre à jour l'XP de l'utilisateur
  const updateUserXP = useMutation({
    mutationFn: async (data: { amount: number }) => {
      console.log("Envoi requête XP:", data);
      const res = await apiRequest("POST", "/api/award-xp", { xpAmount: data.amount });
      const jsonResult = await res.json();
      console.log("Réponse XP du serveur:", jsonResult);
      return jsonResult;
    },
    onSuccess: (data) => {
      console.log("XP mise à jour avec succès:", data);
      // Invalider la requête pour l'utilisateur pour forcer une mise à jour des données
      queryClient.invalidateQueries({queryKey: ["/api/user"]});
    },
    onError: (error: Error) => {
      console.error("Erreur lors de la mise à jour XP:", error);
      toast({
        title: "Erreur de synchronisation XP",
        description: "Impossible de mettre à jour vos points d'expérience.",
        variant: "destructive",
      });
    }
  });
  
  // Fusionner toutes les flashcards de tous les modules
  const allFlashcards = useMemo(() => Object.values(flashcardsData).flat(), []);
  
  // État pour suivre toutes les flashcards
  const [savedFlashcards, setSavedFlashcards] = useState<FlashcardData[]>(() => {
    // Essayer de récupérer les données sauvegardées dans le localStorage
    const savedData = localStorage.getItem('flashcards');
    if (savedData) {
      try {
        return JSON.parse(savedData);
      } catch (e) {
        console.error('Erreur lors de la récupération des flashcards:', e);
      }
    }
    return allFlashcards;
  });
  
  // Enregistrer les données dans le localStorage à chaque modification
  useEffect(() => {
    localStorage.setItem('flashcards', JSON.stringify(savedFlashcards));
  }, [savedFlashcards]);
  
  // Filtrer les flashcards selon le module sélectionné et l'option de filtrage
  const filteredFlashcards = useMemo(() => {
    // D'abord filtrer par module
    let cards = selectedModule === "all" 
      ? savedFlashcards 
      : savedFlashcards.filter(card => 
          flashcardsData[selectedModule]?.some(moduleCard => moduleCard.id === card.id)
        );
    
    // Ensuite filtrer selon l'option sélectionnée
    switch (filterOption) {
      case "easy":
        cards = cards.filter(card => card.difficulty === "easy");
        break;
      case "medium":
        cards = cards.filter(card => card.difficulty === "medium");
        break;
      case "hard":
        cards = cards.filter(card => card.difficulty === "hard");
        break;
      case "reviewed":
        cards = cards.filter(card => card.repetitionCount && card.repetitionCount > 0);
        break;
      case "unreviewed":
        cards = cards.filter(card => !card.repetitionCount || card.repetitionCount === 0);
        break;
      default:
        // Ne pas filtrer davantage
        break;
    }
    
    // Trier selon l'option de tri
    if (sortOrder === "difficulty") {
      return [...cards].sort((a, b) => {
        const difficultyOrder = { hard: 0, medium: 1, easy: 2 };
        return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty];
      });
    }
    
    return cards;
  }, [savedFlashcards, selectedModule, filterOption, sortOrder]);
  
  // State pour suivre les cartes de la session
  const [sessionReviewedCount, setSessionReviewedCount] = useState(0);
  
  // Utiliser le hook de répétition espacée
  const {
    cards,
    dueCards,
    currentCard,
    currentCardIndex,
    isLast,
    isFirst,
    nextCard,
    previousCard,
    updateCardDifficulty,
    getReviewedCards
  } = useSpacedRepetition(filteredFlashcards);
  
  // Obtenir les cartes révisées
  const reviewedCards = getReviewedCards();
  
  // État pour indiquer si on doit afficher la popup XP
  const [showXpPopup, setShowXpPopup] = useState(false);
  const [earnedXp, setEarnedXp] = useState(0);
  
  // Réinitialiser la session
  const resetSession = () => {
    setSessionReviewedCount(0);
    
    // Charger une nouvelle série de cartes en mélangeant les cartes disponibles
    // (Cette fonction est déjà gérée par useSpacedRepetition qui limite à MAX_CARDS_PER_DAY)
    // Il faudrait recharger la page ou simplement informer l'utilisateur
    window.location.reload();
  };
  
  // Mise à jour de la difficulté et enregistrement des flashcards
  const handleDifficultyChange = (id: string, difficulty: "easy" | "medium" | "hard") => {
    console.log("handleDifficultyChange appelé avec id:", id, "difficulté:", difficulty);
    updateCardDifficulty(id, difficulty);
    setSessionReviewedCount(prev => prev + 1);
    
    // Attribution de XP selon la difficulté (une seule fois par carte)
    let xpToAdd = 0;
    let isFirstReview = false;
    
    // Mise à jour des flashcards sauvegardées
    setSavedFlashcards(cards => {
      // Trouver la carte actuelle
      const currentCard = cards.find(card => card.id === id);
      console.log("Carte actuelle:", currentCard);
      
      // Vérifier si c'est la première révision
      if (currentCard && (!currentCard.repetitionCount || currentCard.repetitionCount === 0)) {
        isFirstReview = true;
      }
      
      return cards.map(card => {
        if (card.id !== id) return card;
        
        // Calculer la prochaine date de révision
        const nextDate = new Date();
        const intervals = { easy: 7, medium: 3, hard: 1 };
        const xpValues = { easy: 5, medium: 10, hard: 15 };
        nextDate.setDate(nextDate.getDate() + intervals[difficulty]);
        
        // Attribuer de l'XP si c'est la première révision de cette carte
        if (isFirstReview) {
          xpToAdd = xpValues[difficulty];
          console.log("Première révision, XP à attribuer:", xpToAdd);
        } else {
          console.log("Ce n'est pas la première révision, pas d'XP");
        }
        
        const updatedCard = { 
          ...card, 
          difficulty,
          lastReviewed: new Date(),
          nextReview: nextDate,
          repetitionCount: (card.repetitionCount || 0) + 1
        };
        return updatedCard;
      });
    });
    
    // Afficher popup XP si des points ont été gagnés
    if (xpToAdd > 0) {
      console.log("Attribution de", xpToAdd, "points XP...");
      setEarnedXp(xpToAdd);
      setShowXpPopup(true);
      
      // Mettre à jour l'XP de l'utilisateur si connecté
      if (user) {
        // Utiliser la mutation React Query au lieu du fetch natif
        console.log("Envoi de la mutation avec", xpToAdd, "points");
        updateUserXP.mutate({ amount: xpToAdd });
      }
      
      // Masquer après quelques secondes
      setTimeout(() => {
        setShowXpPopup(false);
      }, 3000);
    }
    
    toast({
      title: "Flashcard mise à jour",
      description: `Carte marquée comme "${difficulty === 'easy' ? 'facile' : difficulty === 'medium' ? 'moyenne' : 'difficile'}"`,
      duration: 3000,
    });
  };
  
  // Nombre de cartes par catégorie
  const dueTodayCount = dueCards.length;
  const totalCount = filteredFlashcards.length;
  // Ne compter que les cartes révisées dans les flashcards filtrées actuellement
  const reviewedCount = filteredFlashcards.filter(card => card.repetitionCount && card.repetitionCount > 0).length;
  
  if (!user) {
    return (
      <div className="flex flex-col min-h-screen bg-pattern">
        <DesktopNavigation />
        <div className="flex-1 flex items-center justify-center">
          <p>Veuillez vous connecter pour accéder aux flashcards.</p>
        </div>
        <MobileNavigation />
      </div>
    );
  }
  
  return (
    <div className="flex flex-col min-h-screen bg-pattern">
      <DesktopNavigation />
      
      <main className="flex-1 pt-6 pb-20 md:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-2xl md:text-3xl font-heading font-bold text-neutral-900">Flashcards</h1>
            <p className="mt-2 text-neutral-600">Utilisez les flashcards avec répétition espacée pour mémoriser efficacement les concepts clés.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mr-3">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-neutral-500">À réviser aujourd'hui</p>
                    <p className="text-xl font-bold">{dueTodayCount}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 mr-3">
                    <Brain className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-neutral-500">Total des flashcards</p>
                    <p className="text-xl font-bold">{totalCount}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Compteur gamifié des cartes révisées */}
            <Card className="overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-20 animate-gradient-x"></div>
              <CardContent className="p-4 relative">
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 mr-3 animate-pulse">
                    <CheckCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-neutral-500">Cartes maîtrisées</p>
                    <div className="flex items-center gap-2">
                      <p className="text-xl font-bold">{reviewedCount}</p>
                      <div className="text-xs px-1.5 py-0.5 bg-indigo-100 text-indigo-800 rounded-full font-medium">
                        {Math.round((reviewedCount / totalCount) * 100)}%
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Barre de progression animée */}
                <div className="mt-2 h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${(reviewedCount / totalCount) * 100}%` }}
                  ></div>
                </div>
                
                {/* Messages d'encouragement */}
                <p className="text-xs text-right mt-1 text-indigo-600 font-medium">
                  {reviewedCount === 0 
                    ? "Commencez à réviser !" 
                    : reviewedCount < totalCount / 4
                      ? "Bon début !"
                      : reviewedCount < totalCount / 2
                        ? "Continuez !"
                        : reviewedCount < (totalCount / 4) * 3
                          ? "Belle progression !"
                          : reviewedCount < totalCount
                            ? "Presque terminé !"
                            : "Félicitations ! 🎉"}
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 mr-3">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-neutral-500">Modules couverts</p>
                    <p className="text-xl font-bold">{Object.keys(flashcardsData).length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
            <div className="p-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                <div>
                  <Tabs value={activeTab} onValueChange={setActiveTab}>
                    <TabsList>
                      <TabsTrigger value="due">À réviser</TabsTrigger>
                      <TabsTrigger value="all">Toutes les cartes</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="due" className="mt-6">
                      {dueTodayCount > 0 ? (
                        <div>
                          <div className="flex justify-between items-center mb-4">
                            <p className="text-sm text-neutral-600">
                              Vous avez {dueTodayCount} carte(s) à réviser aujourd'hui. Évaluez votre connaissance après chaque carte.
                            </p>
                            
                            {/* Compteur de session */}
                            <div className="bg-indigo-50 px-3 py-1.5 rounded-full flex items-center gap-2">
                              <span className="text-xs font-semibold text-indigo-700">Session:</span>
                              <div className="text-sm font-bold text-indigo-700 flex gap-1">
                                <span>{sessionReviewedCount}</span>
                                <span>/</span>
                                <span>20</span>
                              </div>
                              <div className="ml-2">
                                <Button variant="outline" size="sm" className="h-7 px-2 bg-white" onClick={resetSession}>
                                  <RefreshCw className="h-3.5 w-3.5 mr-1" /> Réinitialiser
                                </Button>
                              </div>
                            </div>
                          </div>
                          
                          <Flashcard 
                            card={currentCard}
                            onNext={nextCard}
                            onPrevious={previousCard}
                            onDifficultyChange={handleDifficultyChange}
                            isLast={isLast}
                            isFirst={isFirst}
                          />
                          
                          {/* Popup d'XP */}
                          {showXpPopup && (
                            <div className="fixed top-24 right-4 z-50 bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-4 rounded-lg shadow-lg animate-fade-in-down">
                              <div className="flex items-center gap-3">
                                <div className="text-3xl font-bold">+{earnedXp}</div>
                                <div>
                                  <p className="font-semibold">Points XP gagnés!</p>
                                  <p className="text-xs opacity-90">Continuez à réviser pour gagner plus d'XP</p>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="text-center py-12">
                          <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
                            <CheckCircle className="h-8 w-8 text-green-600" />
                          </div>
                          <h3 className="text-lg font-medium mb-2">Toutes les cartes ont été révisées !</h3>
                          <p className="text-neutral-600 mb-4">Vous êtes à jour avec vos révisions. Revenez plus tard ou consultez toutes vos cartes.</p>
                          <Button variant="outline" onClick={() => setActiveTab("all")}>
                            Voir toutes les cartes
                          </Button>
                        </div>
                      )}
                    </TabsContent>
                    
                    <TabsContent value="all" className="mt-6">
                      <div className="flex flex-wrap gap-4 mb-6">
                        <Button 
                          variant={selectedModule === "all" ? "default" : "outline"} 
                          size="sm"
                          onClick={() => setSelectedModule("all")}
                        >
                          Tous les modules
                        </Button>
                        <Button 
                          variant={selectedModule === "physiopathologie" ? "default" : "outline"} 
                          size="sm"
                          onClick={() => setSelectedModule("physiopathologie")}
                          className="bg-blue-500 hover:bg-blue-600 text-white"
                        >
                          Physiopathologie
                        </Button>
                        <Button 
                          variant={selectedModule === "diagnostic" ? "default" : "outline"} 
                          size="sm"
                          onClick={() => setSelectedModule("diagnostic")}
                          className="bg-green-500 hover:bg-green-600 text-white"
                        >
                          Diagnostic
                        </Button>
                        <Button 
                          variant={selectedModule === "traitement" ? "default" : "outline"} 
                          size="sm"
                          onClick={() => setSelectedModule("traitement")}
                          className="bg-purple-500 hover:bg-purple-600 text-white"
                        >
                          Traitement
                        </Button>
                        <Button 
                          variant={selectedModule === "cas-particuliers" ? "default" : "outline"} 
                          size="sm"
                          onClick={() => setSelectedModule("cas-particuliers")}
                          className="bg-amber-500 hover:bg-amber-600 text-white"
                        >
                          Cas particuliers
                        </Button>
                      </div>
                      
                      {/* Contrôles de filtrage et tri */}
                      <div className="mb-6 flex flex-wrap gap-4 items-center">
                        <div className="flex items-center gap-2">
                          <Filter className="h-4 w-4 text-neutral-500" />
                          <span className="text-sm font-medium">Filtrer par :</span>
                        </div>
                        
                        {/* Filtres de difficulté */}
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="sm" className="h-8">
                              <SlidersHorizontal className="h-3.5 w-3.5 mr-2" />
                              Difficulté
                              {filterOption !== "all" && 
                                filterOption !== "reviewed" && 
                                filterOption !== "unreviewed" && 
                                <span className="ml-1 rounded-full bg-primary w-2 h-2"></span>
                              }
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Niveau de difficulté</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => setFilterOption("all")}>
                              Toutes les difficultés
                              {filterOption === "all" && <CheckCircle className="ml-2 h-4 w-4" />}
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setFilterOption("easy")}>
                              <span className="text-green-600 font-medium">Facile</span>
                              {filterOption === "easy" && <CheckCircle className="ml-2 h-4 w-4 text-green-600" />}
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setFilterOption("medium")}>
                              <span className="text-yellow-600 font-medium">Moyen</span>
                              {filterOption === "medium" && <CheckCircle className="ml-2 h-4 w-4 text-yellow-600" />}
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setFilterOption("hard")}>
                              <span className="text-red-600 font-medium">Difficile</span>
                              {filterOption === "hard" && <CheckCircle className="ml-2 h-4 w-4 text-red-600" />}
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                        
                        {/* Filtre révision */}
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="sm" className="h-8">
                              <Clock className="h-3.5 w-3.5 mr-2" />
                              État de révision
                              {(filterOption === "reviewed" || filterOption === "unreviewed") && 
                                <span className="ml-1 rounded-full bg-primary w-2 h-2"></span>
                              }
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => setFilterOption("all")}>
                              Toutes les cartes
                              {filterOption === "all" && <CheckCircle className="ml-2 h-4 w-4" />}
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setFilterOption("reviewed")}>
                              <Eye className="h-4 w-4 mr-2 text-blue-600" />
                              Cartes déjà révisées
                              {filterOption === "reviewed" && <CheckCircle className="ml-2 h-4 w-4 text-blue-600" />}
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setFilterOption("unreviewed")}>
                              <EyeOff className="h-4 w-4 mr-2 text-purple-600" />
                              Cartes à réviser
                              {filterOption === "unreviewed" && <CheckCircle className="ml-2 h-4 w-4 text-purple-600" />}
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                        
                        {/* Option de tri */}
                        <Select
                          value={sortOrder}
                          onValueChange={(value) => setSortOrder(value as "default" | "difficulty")}
                        >
                          <SelectTrigger className="w-[180px] h-8">
                            <SelectValue placeholder="Trier par" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="default">Ordre par défaut</SelectItem>
                            <SelectItem value="difficulty">Par difficulté</SelectItem>
                          </SelectContent>
                        </Select>
                        
                        {/* Badge montrant le nombre de cartes filtrées */}
                        <div className="px-2 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium">
                          {filteredFlashcards.length} cartes
                        </div>
                      </div>
                      
                      {filteredFlashcards.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {filteredFlashcards.map((card) => (
                            <Card key={card.id} className="cursor-pointer hover:shadow-md transition-shadow">
                              <CardContent className="p-4">
                                <div className="flex items-center justify-between mb-2">
                                  <div className="text-xs text-neutral-500">
                                    {card.id.startsWith('phys-') && 'Physiopathologie'}
                                    {card.id.startsWith('diag-') && 'Diagnostic'}
                                    {card.id.startsWith('trt-') && 'Traitement'}
                                    {card.id.startsWith('cas-') && 'Cas particuliers'}
                                  </div>
                                  <div 
                                    className={`px-2 py-0.5 rounded-full text-xs ${
                                      card.difficulty === 'easy' 
                                        ? 'bg-green-100 text-green-800' 
                                        : card.difficulty === 'medium'
                                          ? 'bg-yellow-100 text-yellow-800'
                                          : 'bg-red-100 text-red-800'
                                    }`}
                                  >
                                    {card.difficulty === 'easy' ? 'Facile' : card.difficulty === 'medium' ? 'Moyen' : 'Difficile'}
                                  </div>
                                </div>
                                <p className="text-sm font-medium line-clamp-3 mb-2">{card.question}</p>
                                <div className="text-xs text-neutral-500 flex justify-between">
                                  <span>Révisé {card.repetitionCount || 0} fois</span>
                                  <span>{card.nextReview ? new Date(card.nextReview).toLocaleDateString() : 'Pas encore révisé'}</span>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-12 bg-gray-50 rounded-lg">
                          <div className="w-12 h-12 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                            <Filter className="h-6 w-6 text-blue-600" />
                          </div>
                          <h3 className="text-lg font-medium mb-2">Aucune carte ne correspond à vos filtres</h3>
                          <p className="text-neutral-600 mb-4">Essayez de modifier vos critères de filtrage pour voir plus de flashcards.</p>
                          <Button variant="outline" onClick={() => setFilterOption("all")}>
                            Réinitialiser les filtres
                          </Button>
                        </div>
                      )}
                    </TabsContent>
                  </Tabs>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <MobileNavigation />
    </div>
  );
}