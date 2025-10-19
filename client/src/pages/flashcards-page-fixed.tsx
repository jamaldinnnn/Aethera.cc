import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/use-auth";
import { DesktopNavigation } from "@/components/ui/DesktopNavigation";
import { MobileNavigation } from "@/components/ui/MobileNavigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Plus, Calendar, Clock, Brain, BookOpen, CheckCircle } from "lucide-react";
import Flashcard, { FlashcardData } from "@/components/ui/flashcard";
import { useSpacedRepetition } from "@/hooks/use-spaced-repetition";
import { flashcardsData } from "@/data/flashcards-data";

export default function FlashcardsPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("due");
  const [selectedModule, setSelectedModule] = useState("all");
  
  // Fusionner toutes les flashcards de tous les modules
  const allFlashcards = Object.values(flashcardsData).flat();
  
  // État pour suivre toutes les flashcards
  const [savedFlashcards, setSavedFlashcards] = useState<FlashcardData[]>(allFlashcards);
  
  // Filtrer les flashcards selon le module sélectionné
  const filteredFlashcards = selectedModule === "all" 
    ? savedFlashcards 
    : savedFlashcards.filter(card => flashcardsData[selectedModule]?.some(moduleCard => moduleCard.id === card.id));
  
  // Utiliser le hook de répétition espacée
  const {
    dueCards,
    currentCard,
    isLast,
    isFirst,
    nextCard,
    previousCard,
    updateCardDifficulty
  } = useSpacedRepetition(filteredFlashcards);
  
  // Mise à jour de la difficulté et enregistrement des flashcards
  const handleDifficultyChange = (id: string, difficulty: "easy" | "medium" | "hard") => {
    updateCardDifficulty(id, difficulty);
    
    // Mise à jour des flashcards sauvegardées
    setSavedFlashcards(cards => 
      cards.map(card => {
        if (card.id !== id) return card;
        const updatedCard = { ...card, difficulty };
        return updatedCard;
      })
    );
    
    toast({
      title: "Flashcard mise à jour",
      description: `Carte marquée comme "${difficulty === 'easy' ? 'facile' : difficulty === 'medium' ? 'moyenne' : 'difficile'}"`,
      duration: 3000,
    });
  };
  
  // Nombre de cartes par catégorie
  const dueTodayCount = dueCards.length;
  const totalCount = filteredFlashcards.length;
  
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
            
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 mr-3">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-neutral-500">Temps moyen par carte</p>
                    <p className="text-xl font-bold">30 sec</p>
                  </div>
                </div>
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
                          <p className="text-sm text-neutral-600 mb-6">
                            Vous avez {dueTodayCount} carte(s) à réviser aujourd'hui. Évaluez votre connaissance après chaque carte.
                          </p>
                          
                          <Flashcard 
                            card={currentCard}
                            onNext={nextCard}
                            onPrevious={previousCard}
                            onDifficultyChange={handleDifficultyChange}
                            isLast={isLast}
                            isFirst={isFirst}
                          />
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