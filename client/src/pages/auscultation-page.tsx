import { DesktopNavigation } from "@/components/ui/DesktopNavigation";
import { MobileNavigation } from "@/components/ui/MobileNavigation";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AudioPlayer } from "@/components/ui/audio-player";
import { ChevronLeft, Search, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { AuscultationSound } from "@shared/schema";
import { useState, useEffect } from "react";
import { apiRequest } from "@/lib/queryClient";

export default function AuscultationPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const { data: sounds, isLoading } = useQuery<AuscultationSound[]>({
    queryKey: ["/api/auscultation-sounds"],
  });

  // Award "Auscultateur" badge when visiting the auscultation page
  const awardAuscultationBadge = useMutation({
    mutationFn: () => apiRequest("POST", "/api/badges/special", { action: "auscultation_completed" }),
    onSuccess: () => {
      console.log("Badge Auscultateur awarded for visiting auscultation page");
    },
    onError: (error) => {
      console.error("Error awarding auscultation badge:", error);
    }
  });

  // Award badge on component mount
  useEffect(() => {
    awardAuscultationBadge.mutate();
  }, []);

  // Filter sounds based on search term
  const filteredSounds = sounds?.filter(sound => 
    sound.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    sound.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Helper function to get key points for each sound
  const getKeyPoints = (title: string) => {
    switch (title) {
      case "Sibilants expiratoires":
        return {
          characteristics: "Sons sifflants aigus audibles principalement en expiration",
          mechanism: "Obstruction bronchique partielle avec rétrécissement des voies aériennes",
          clinical: "Asthme léger à modéré, bronchite asthmatiforme"
        };
      case "Wheezing sévère":
        return {
          characteristics: "Sifflements bilatéraux intenses audibles sans stéthoscope",
          mechanism: "Obstruction bronchique sévère avec spasme bronchique marqué",
          clinical: "Crise d'asthme sévère nécessitant une prise en charge urgente"
        };
      case "Respiration normale":
        return {
          characteristics: "Sons respiratoires réguliers et symétriques",
          mechanism: "Fonctionnement normal des voies respiratoires et des poumons",
          clinical: "Absence de pathologie pulmonaire détectable"
        };
      case "Crépitants fins":
        return {
          characteristics: "Sons fins, humides, discontinus comme du papier froissé",
          mechanism: "Présence de liquide dans les alvéoles ou réouverture alvéolaire",
          clinical: "Œdème pulmonaire, pneumonie, fibrose pulmonaire"
        };
      case "Ronchi":
        return {
          characteristics: "Sons graves, rauques et continus, modifiés par la toux",
          mechanism: "Sécrétions dans les voies aériennes de gros calibre",
          clinical: "Bronchite chronique, BPCO, surinfection bronchique"
        };
      case "Stridor":
        return {
          characteristics: "Son musical aigu audible à distance, inspiratoire ou mixte",
          mechanism: "Obstruction fixe des voies aériennes supérieures",
          clinical: "Sténose laryngée, corps étranger, œdème laryngé"
        };
      case "Frottement pleural":
        return {
          characteristics: "Sons rugueux superficiels, comme du cuir qui frotte",
          mechanism: "Frottement entre les feuillets pleuraux inflammés",
          clinical: "Pleurésie, pneumonie avec atteinte pleurale"
        };
      default:
        return {
          characteristics: "Caractéristiques non définies",
          mechanism: "Mécanisme non spécifié",
          clinical: "Signification clinique à déterminer"
        };
    }
  };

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

            <h1 className="text-3xl font-heading font-bold text-neutral-900 mt-4">Galerie d'auscultation</h1>
            <p className="mt-2 text-lg text-neutral-600">Écoutez et apprenez à reconnaître les différents sons respiratoires associés à l'asthme et autres pathologies pulmonaires.</p>
          </div>

          <div className="mb-6">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-neutral-400" />
              </div>
              <Input
                type="text"
                placeholder="Rechercher des sons d'auscultation..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <Tabs defaultValue="tous" className="mb-8">
            <TabsList>
              <TabsTrigger value="tous">Tous les sons</TabsTrigger>
              <TabsTrigger value="asthme">Asthme</TabsTrigger>
              <TabsTrigger value="normal">Normal</TabsTrigger>
              <TabsTrigger value="pathologique">Autres pathologies</TabsTrigger>
            </TabsList>

            <TabsContent value="tous" className="mt-6">
              {isLoading ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="h-12 w-12 animate-spin text-primary" />
                </div>
              ) : filteredSounds && filteredSounds.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredSounds.map(sound => (
                    <Card key={sound.id} className="overflow-hidden">
                      <CardContent className="p-0">
                        <div className="p-6">
                          <h3 className="font-heading font-semibold text-lg mb-2">{sound.title}</h3>
                          <p className="text-neutral-600 text-sm mb-4">{sound.description}</p>
                          <AudioPlayer 
                            title={sound.title} 
                            audioUrl={`/api/sounds/${sound.soundUrl}`} 
                          />

                          <div className="mt-4 pt-4 border-t border-gray-200">
                            <div className="text-sm text-neutral-600">
                              <h4 className="font-medium mb-2">Points clés :</h4>
                              <ul className="list-disc list-inside space-y-1">
                                <li>Caractéristiques principales : {getKeyPoints(sound.title).characteristics}</li>
                                <li>Mécanisme : {getKeyPoints(sound.title).mechanism}</li>
                                <li>Signification clinique : {getKeyPoints(sound.title).clinical}</li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card>
                  <CardContent className="p-12 text-center">
                    <h3 className="text-lg font-medium mb-2">Aucun son trouvé</h3>
                    <p className="text-neutral-600">Aucun son d'auscultation ne correspond à votre recherche.</p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="asthme" className="mt-6">
              {isLoading ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="h-12 w-12 animate-spin text-primary" />
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {sounds?.filter(sound => 
                    (sound.title.includes("Sibilants") || sound.title.includes("Wheezing")) &&
                    (searchTerm === "" || sound.title.toLowerCase().includes(searchTerm.toLowerCase()) || sound.description.toLowerCase().includes(searchTerm.toLowerCase()))
                  ).map(sound => (
                    <Card key={sound.id} className="overflow-hidden">
                      <CardContent className="p-0">
                        <div className="p-6">
                          <h3 className="font-heading font-semibold text-lg mb-2">{sound.title}</h3>
                          <p className="text-neutral-600 text-sm mb-4">{sound.description}</p>
                          <AudioPlayer 
                            title={sound.title} 
                            audioUrl={`/api/sounds/${sound.soundUrl}`} 
                          />

                          <div className="mt-4 pt-4 border-t border-gray-200">
                            <div className="text-sm text-neutral-600">
                              <h4 className="font-medium mb-2">Points clés :</h4>
                              <ul className="list-disc list-inside space-y-1">
                                <li>Caractéristiques principales : {getKeyPoints(sound.title).characteristics}</li>
                                <li>Mécanisme : {getKeyPoints(sound.title).mechanism}</li>
                                <li>Signification clinique : {getKeyPoints(sound.title).clinical}</li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="normal" className="mt-6">
              {isLoading ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="h-12 w-12 animate-spin text-primary" />
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {sounds?.filter(sound => 
                    sound.title.includes("normale") &&
                    (searchTerm === "" || sound.title.toLowerCase().includes(searchTerm.toLowerCase()) || sound.description.toLowerCase().includes(searchTerm.toLowerCase()))
                  ).map(sound => (
                    <Card key={sound.id} className="overflow-hidden">
                      <CardContent className="p-0">
                        <div className="p-6">
                          <h3 className="font-heading font-semibold text-lg mb-2">{sound.title}</h3>
                          <p className="text-neutral-600 text-sm mb-4">{sound.description}</p>
                          <AudioPlayer 
                            title={sound.title} 
                            audioUrl={`/api/sounds/${sound.soundUrl}`} 
                          />

                          <div className="mt-4 pt-4 border-t border-gray-200">
                            <div className="text-sm text-neutral-600">
                              <h4 className="font-medium mb-2">Points clés :</h4>
                              <ul className="list-disc list-inside space-y-1">
                                <li>Caractéristiques principales : {getKeyPoints(sound.title).characteristics}</li>
                                <li>Mécanisme : {getKeyPoints(sound.title).mechanism}</li>
                                <li>Signification clinique : {getKeyPoints(sound.title).clinical}</li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="pathologique" className="mt-6">
              {isLoading ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="h-12 w-12 animate-spin text-primary" />
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {sounds?.filter(sound => 
                    (sound.title.includes("Crépitants") || sound.title.includes("Ronchi") || sound.title.includes("Stridor") || sound.title.includes("Frottement")) &&
                    (searchTerm === "" || sound.title.toLowerCase().includes(searchTerm.toLowerCase()) || sound.description.toLowerCase().includes(searchTerm.toLowerCase()))
                  ).map(sound => (
                    <Card key={sound.id} className="overflow-hidden">
                      <CardContent className="p-0">
                        <div className="p-6">
                          <h3 className="font-heading font-semibold text-lg mb-2">{sound.title}</h3>
                          <p className="text-neutral-600 text-sm mb-4">{sound.description}</p>
                          <AudioPlayer 
                            title={sound.title} 
                            audioUrl={`/api/sounds/${sound.soundUrl}`} 
                          />

                          <div className="mt-4 pt-4 border-t border-gray-200">
                            <div className="text-sm text-neutral-600">
                              <h4 className="font-medium mb-2">Points clés :</h4>
                              <ul className="list-disc list-inside space-y-1">
                                <li>Caractéristiques principales : {getKeyPoints(sound.title).characteristics}</li>
                                <li>Mécanisme : {getKeyPoints(sound.title).mechanism}</li>
                                <li>Signification clinique : {getKeyPoints(sound.title).clinical}</li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>

          <div className="bg-white rounded-lg p-6 shadow-md mt-8">
            <h2 className="text-xl font-heading font-semibold mb-4">Guide d'auscultation pulmonaire</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-medium text-lg mb-2">Technique d'auscultation</h3>
                <ul className="list-disc list-inside space-y-2 text-neutral-600 text-sm">
                  <li>Utilisez le diaphragme du stéthoscope pour les sons à haute fréquence</li>
                  <li>Auscultez de manière symétrique en comparant les deux côtés</li>
                  <li>Demandez au patient de respirer profondément par la bouche</li>
                  <li>Écoutez au moins un cycle respiratoire complet à chaque point</li>
                  <li>Couvrez tous les champs pulmonaires, antérieurs et postérieurs</li>
                </ul>
              </div>

              <div>
                <h3 className="font-medium text-lg mb-2">Sons pathologiques à reconnaître</h3>
                <ul className="list-disc list-inside space-y-2 text-neutral-600 text-sm">
                  <li><span className="font-medium text-primary">Sibilants/Wheezing</span> : Sons musicaux, aigus, entendus principalement en expiration, caractéristiques de l'asthme</li>
                  <li><span className="font-medium text-secondary">Crépitants</span> : Sons brefs, non musicaux, discontinus, comme des "crépitations"</li>
                  <li><span className="font-medium text-accent">Ronchi</span> : Sons graves, ronflants, modifiés par la toux, indicateurs de sécrétions bronchiques</li>
                  <li><span className="font-medium text-neutral-700">Stridor</span> : Son musical aigu audible à distance, indique une obstruction des voies aériennes supérieures</li>
                  <li><span className="font-medium text-purple-600">Frottements pleuraux</span> : Sons rudes, superficiels, non modifiés par la toux, signalent une inflammation pleurale</li>
                </ul>
              </div>
            </div>

            
          </div>
        </div>
      </main>

      <MobileNavigation />
    </div>
  );
}