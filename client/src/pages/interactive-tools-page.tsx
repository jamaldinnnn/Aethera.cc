import { DesktopNavigation } from "@/components/ui/DesktopNavigation";
import { MobileNavigation } from "@/components/ui/MobileNavigation";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useQuery } from "@tanstack/react-query";
import { ClinicalCase } from "@shared/schema";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function InteractiveToolsPage() {
  // Fetch real cases data from API
  const { data: cases = [] } = useQuery<ClinicalCase[]>({
    queryKey: ['/api/clinical-cases'],
  });

  return (
    <div className="flex flex-col min-h-screen bg-pattern text-neutral-800">
      <DesktopNavigation />

      <main className="flex-1 pt-6 pb-20 md:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-heading font-bold text-neutral-900">Outils interactifs</h1>
            <p className="mt-2 text-lg text-neutral-600">Pratiquez vos connaissances avec des outils cliniques immersifs</p>
          </div>

          <Tabs defaultValue="tous" className="mb-8">
            <TabsList>
              <TabsTrigger value="tous">Tous les outils</TabsTrigger>
              <TabsTrigger value="cas-cliniques">Cas cliniques</TabsTrigger>
              <TabsTrigger value="auscultation">Auscultation</TabsTrigger>
              <TabsTrigger value="dispositifs">Dispositifs d'inhalation</TabsTrigger>
            </TabsList>

            <TabsContent value="tous" className="mt-6">
              <div className="grid grid-cols-1 gap-8">
                {/* Interactive Case Study - Full Width */}
                <div className="bg-neutral-100 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
                  <div className="p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 rounded-full bg-teal-500 bg-opacity-10 flex items-center justify-center">
                        <span className="material-icons text-teal-500">medical_information</span>
                      </div>
                      <h3 className="ml-4 font-heading font-semibold text-lg">Étude de cas intéractive</h3>
                    </div>
                    <p className="text-neutral-600 mb-4">Explorez des études de cas cliniques interactives avec des quizzes étape par étape et un suivi détaillé des patients à différents stades de leur maladie.</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {cases.slice(0, 2).map((caseItem, index) => (
                        <div key={caseItem.id} className="bg-white p-4 rounded-lg shadow-sm">
                          <div className="flex items-start">
                            <div className={`h-16 w-16 rounded-full bg-gradient-to-br ${
                              index === 0 ? "from-teal-500 to-blue-500" : "from-purple-500 to-pink-500"
                            } text-white flex items-center justify-center text-xl font-bold`}>
                              {caseItem.patientDetails.charAt(0)}
                            </div>
                            <div className="ml-4">
                              <h4 className="font-medium text-neutral-900">{caseItem.patientDetails}</h4>
                              <p className="text-sm text-neutral-600 mt-1">{caseItem.description}</p>
                              <span className={`mt-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                caseItem.difficulty === "Facile" 
                                  ? "bg-green-100 text-green-800" 
                                  : caseItem.difficulty === "Moyen" 
                                  ? "bg-amber-100 text-amber-800" 
                                  : "bg-red-100 text-red-800"
                              }`}>
                                {caseItem.difficulty}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6">
                      <Link href="/etudes-de-cas">
                        <Button className="w-full bg-teal-500 hover:bg-teal-600 text-white py-3 rounded-md text-sm font-medium transition duration-300">
                          Accéder aux études de cas interactives
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Auscuation Gallery */}
                <div className="bg-neutral-100 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
                  <div className="p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 rounded-full bg-primary bg-opacity-10 flex items-center justify-center">
                        <span className="material-icons text-primary">hearing</span>
                      </div>
                      <h3 className="ml-4 font-heading font-semibold text-lg">Galerie d'auscultation</h3>
                    </div>
                    <p className="text-neutral-600 mb-4">Écoutez et apprenez à reconnaître les différents sons respiratoires associés à l'asthme et autres pathologies pulmonaires.</p>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="bg-white p-3 rounded-lg shadow-sm">
                        <h4 className="text-sm font-medium text-neutral-800 mb-2">Sibilants expiratoires</h4>
                        <div className="flex items-center">
                          <Button variant="default" size="icon" className="w-8 h-8 rounded-full flex items-center justify-center bg-primary text-white">
                            <span className="material-icons text-sm">play_arrow</span>
                          </Button>
                          <div className="ml-3 flex-1">
                            <div className="h-2 bg-neutral-200 rounded-full">
                              <div className="h-2 bg-primary rounded-full w-1/3"></div>
                            </div>
                            <div className="mt-1 flex justify-between text-xs text-neutral-500">
                              <span>0:16</span>
                              <span>0:48</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-white p-3 rounded-lg shadow-sm">
                        <h4 className="text-sm font-medium text-neutral-800 mb-2">Respiration normale</h4>
                        <div className="flex items-center">
                          <Button variant="default" size="icon" className="w-8 h-8 rounded-full flex items-center justify-center bg-primary text-white">
                            <span className="material-icons text-sm">play_arrow</span>
                          </Button>
                          <div className="ml-3 flex-1">
                            <div className="h-2 bg-neutral-200 rounded-full">
                              <div className="h-2 bg-primary rounded-full w-1/4"></div>
                            </div>
                            <div className="mt-1 flex justify-between text-xs text-neutral-500">
                              <span>0:12</span>
                              <span>0:52</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <Link href="/auscultation">
                      <Button className="w-full bg-primary hover:bg-primary-dark text-white py-2 rounded-md text-sm font-medium transition duration-300">
                        Accéder à la bibliothèque sonore
                      </Button>
                    </Link>
                  </div>
                </div>

                {/* Inhaler Devices Simulator */}
                <div className="bg-neutral-100 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
                  <div className="p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 rounded-full bg-accent bg-opacity-10 flex items-center justify-center">
                        <span className="material-icons text-accent">air</span>
                      </div>
                      <h3 className="ml-4 font-heading font-semibold text-lg">Simulateur de dispositifs d'inhalation</h3>
                    </div>
                    <p className="text-neutral-600 mb-4">Explorez et apprenez à utiliser différents types d'inhalateurs avec nos tutoriels vidéo interactifs et découvrez leurs caractéristiques principales.</p>
                    <div className="grid grid-cols-3 gap-3 mb-4">
                      <div className="bg-white p-2 rounded-lg shadow-sm flex flex-col items-center">
                        <div className="h-12 w-12 flex items-center justify-center mb-2">
                          <span className="material-icons text-primary text-2xl">coronavirus</span>
                        </div>
                        <span className="text-xs text-center">Aérosol-doseur</span>
                      </div>

                      <div className="bg-white p-2 rounded-lg shadow-sm flex flex-col items-center">
                        <div className="h-12 w-12 flex items-center justify-center mb-2">
                          <span className="material-icons text-secondary text-2xl">coronavirus</span>
                        </div>
                        <span className="text-xs text-center">Inhalateur à poudre</span>
                      </div>

                      <div className="bg-white p-2 rounded-lg shadow-sm flex flex-col items-center">
                        <div className="h-12 w-12 flex items-center justify-center mb-2">
                          <span className="material-icons text-accent text-2xl">coronavirus</span>
                        </div>
                        <span className="text-xs text-center">Chambre d'inhalation</span>
                      </div>
                    </div>
                    <Link href="/dispositifs-inhalation">
                      <Button className="w-full bg-accent hover:bg-accent-dark text-white py-2 rounded-md text-sm font-medium transition duration-300">
                        Accéder au simulateur
                      </Button>
                    </Link>
                  </div>
                </div>

                {/* Interactive Quiz */}
                <div className="bg-neutral-100 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
                  <div className="p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 rounded-full bg-primary bg-opacity-10 flex items-center justify-center">
                        <span className="material-icons text-primary">quiz</span>
                      </div>
                      <h3 className="ml-4 font-heading font-semibold text-lg">Quiz interactifs</h3>
                    </div>
                    <p className="text-neutral-600 mb-4">Testez vos connaissances avec des quiz interactifs à difficulté progressive, de débutant à expert.</p>
                    <div className="bg-white p-4 rounded-lg shadow-sm mb-4">
                      <h4 className="font-medium text-neutral-900 mb-2">Quiz disponibles :</h4>
                      <ul className="space-y-1 text-sm">
                        <li className="flex justify-between">
                          <span>• Physiopathologie de base</span>
                          <span className="text-secondary">Débutant</span>
                        </li>
                        <li className="flex justify-between">
                          <span>• Diagnostic différentiel</span>
                          <span className="text-primary">Intermédiaire</span>
                        </li>
                        <li className="flex justify-between">
                          <span>• Gestion de cas complexes</span>
                          <span className="text-accent">Avancé</span>
                        </li>
                      </ul>
                    </div>
                    <Link href="/quiz-adaptatif">
                      <Button className="w-full bg-primary hover:bg-primary-dark text-white py-2 rounded-md text-sm font-medium transition duration-300">
                        Accéder aux quiz
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="cas-cliniques" className="mt-6">
              <div className="grid grid-cols-1 gap-8">
                {/* Interactive Case Study - Full Width */}
                <div className="bg-neutral-100 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
                  <div className="p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 rounded-full bg-teal-500 bg-opacity-10 flex items-center justify-center">
                        <span className="material-icons text-teal-500">medical_information</span>
                      </div>
                      <h3 className="ml-4 font-heading font-semibold text-lg">Études de cas interactives</h3>
                    </div>
                    <p className="text-neutral-600 mb-4">Explorez des études de cas cliniques interactives avec des quizzes étape par étape et un suivi détaillé des patients à différents stades de leur maladie.</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {cases.map((caseItem, index) => (
                        <motion.div 
                          key={caseItem.id} 
                          className="bg-white p-4 rounded-lg shadow-sm"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4, delay: index * 0.1 }}
                        >
                          <div className="flex items-start">
                            <div className={`h-16 w-16 rounded-full bg-gradient-to-br ${
                              index % 3 === 0 ? "from-teal-500 to-blue-500" : 
                              index % 3 === 1 ? "from-purple-500 to-pink-500" : 
                              "from-orange-500 to-red-500"
                            } text-white flex items-center justify-center text-xl font-bold`}>
                              {caseItem.patientDetails.charAt(0)}
                            </div>
                            <div className="ml-4">
                              <h4 className="font-medium text-neutral-900">{caseItem.patientDetails}</h4>
                              <p className="text-sm text-neutral-600 mt-1">{caseItem.description}</p>
                              <span className={`mt-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                caseItem.difficulty === "Facile" 
                                  ? "bg-green-100 text-green-800" 
                                  : caseItem.difficulty === "Moyen" 
                                  ? "bg-amber-100 text-amber-800" 
                                  : "bg-red-100 text-red-800"
                              }`}>
                                {caseItem.difficulty}
                              </span>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    <div className="mt-6">
                      <Link href="/etudes-de-cas">
                        <Button className="w-full bg-teal-500 hover:bg-teal-600 text-white py-3 rounded-md text-sm font-medium transition duration-300">
                          Accéder aux études de cas interactives
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="auscultation" className="mt-6">
              <div className="bg-neutral-100 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 rounded-full bg-primary bg-opacity-10 flex items-center justify-center">
                      <span className="material-icons text-primary">hearing</span>
                    </div>
                    <h3 className="ml-4 font-heading font-semibold text-lg">Galerie d'auscultation</h3>
                  </div>
                  <p className="text-neutral-600 mb-4">Écoutez et apprenez à reconnaître les différents sons respiratoires associés à l'asthme et autres pathologies pulmonaires.</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="bg-white p-3 rounded-lg shadow-sm">
                      <h4 className="text-sm font-medium text-neutral-800 mb-2">Sibilants expiratoires</h4>
                      <div className="flex items-center">
                        <Button variant="default" size="icon" className="w-8 h-8 rounded-full flex items-center justify-center bg-primary text-white">
                          <span className="material-icons text-sm">play_arrow</span>
                        </Button>
                        <div className="ml-3 flex-1">
                          <div className="h-2 bg-neutral-200 rounded-full">
                            <div className="h-2 bg-primary rounded-full w-1/3"></div>
                          </div>
                          <div className="mt-1 flex justify-between text-xs text-neutral-500">
                            <span>0:16</span>
                            <span>0:48</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white p-3 rounded-lg shadow-sm">
                      <h4 className="text-sm font-medium text-neutral-800 mb-2">Respiration normale</h4>
                      <div className="flex items-center">
                        <Button variant="default" size="icon" className="w-8 h-8 rounded-full flex items-center justify-center bg-primary text-white">
                          <span className="material-icons text-sm">play_arrow</span>
                        </Button>
                        <div className="ml-3 flex-1">
                          <div className="h-2 bg-neutral-200 rounded-full">
                            <div className="h-2 bg-primary rounded-full w-1/4"></div>
                          </div>
                          <div className="mt-1 flex justify-between text-xs text-neutral-500">
                            <span>0:12</span>
                            <span>0:52</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white p-3 rounded-lg shadow-sm">
                      <h4 className="text-sm font-medium text-neutral-800 mb-2">Wheezing sévère</h4>
                      <div className="flex items-center">
                        <Button variant="default" size="icon" className="w-8 h-8 rounded-full flex items-center justify-center bg-primary text-white">
                          <span className="material-icons text-sm">play_arrow</span>
                        </Button>
                        <div className="ml-3 flex-1">
                          <div className="h-2 bg-neutral-200 rounded-full">
                            <div className="h-2 bg-primary rounded-full w-1/5"></div>
                          </div>
                          <div className="mt-1 flex justify-between text-xs text-neutral-500">
                            <span>0:09</span>
                            <span>0:45</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white p-3 rounded-lg shadow-sm">
                      <h4 className="text-sm font-medium text-neutral-800 mb-2">Crépitants fins</h4>
                      <div className="flex items-center">
                        <Button variant="default" size="icon" className="w-8 h-8 rounded-full flex items-center justify-center bg-primary text-white">
                          <span className="material-icons text-sm">play_arrow</span>
                        </Button>
                        <div className="ml-3 flex-1">
                          <div className="h-2 bg-neutral-200 rounded-full">
                            <div className="h-2 bg-primary rounded-full w-1/6"></div>
                          </div>
                          <div className="mt-1 flex justify-between text-xs text-neutral-500">
                            <span>0:08</span>
                            <span>0:50</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <Link href="/auscultation">
                    <Button className="w-full bg-primary hover:bg-primary-dark text-white py-2 rounded-md text-sm font-medium transition duration-300">
                      Accéder à la bibliothèque sonore complète
                    </Button>
                  </Link>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="dispositifs" className="mt-6">
              <div className="bg-neutral-100 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 rounded-full bg-accent bg-opacity-10 flex items-center justify-center">
                      <span className="material-icons text-accent">air</span>
                    </div>
                    <h3 className="ml-4 font-heading font-semibold text-lg">Simulateur de dispositifs d'inhalation</h3>
                  </div>
                  <p className="text-neutral-600 mb-4">Explorez et apprenez à utiliser différents types d'inhalateurs avec nos tutoriels vidéo interactifs et découvrez leurs caractéristiques principales.</p>
                  <div className="grid grid-cols-3 gap-3 mb-6">
                    <div className="bg-white p-2 rounded-lg shadow-sm flex flex-col items-center">
                      <div className="h-12 w-12 flex items-center justify-center mb-2">
                        <span className="material-icons text-primary text-2xl">coronavirus</span>
                      </div>
                      <span className="text-xs text-center">Aérosol-doseur</span>
                    </div>

                    <div className="bg-white p-2 rounded-lg shadow-sm flex flex-col items-center">
                      <div className="h-12 w-12 flex items-center justify-center mb-2">
                        <span className="material-icons text-secondary text-2xl">coronavirus</span>
                      </div>
                      <span className="text-xs text-center">Inhalateur à poudre</span>
                    </div>

                    <div className="bg-white p-2 rounded-lg shadow-sm flex flex-col items-center">
                      <div className="h-12 w-12 flex items-center justify-center mb-2">
                        <span className="material-icons text-accent text-2xl">coronavirus</span>
                      </div>
                      <span className="text-xs text-center">Chambre d'inhalation</span>
                    </div>
                  </div>

                  <Card className="mb-4">
                    <CardContent className="p-4">
                      <h4 className="font-medium mb-2">Dispositifs disponibles dans le simulateur :</h4>
                      <ul className="space-y-3">
                        <li className="flex items-center text-sm">
                          <span className="material-icons text-primary text-sm mr-2">check_circle</span>
                          Aérosol-doseur simple
                        </li>
                        <li className="flex items-center text-sm">
                          <span className="material-icons text-primary text-sm mr-2">check_circle</span>
                          Aérosol-doseur avec chambre d'inhalation
                        </li>
                        <li className="flex items-center text-sm">
                          <span className="material-icons text-primary text-sm mr-2">check_circle</span>
                          Inhalateur à poudre sèche (Neohaler)
                        </li>
                        <li className="flex items-center text-sm">
                          <span className="material-icons text-primary text-sm mr-2">check_circle</span>
                          Inhalateur à poudre sèche (Diskus)
                        </li>
                        <li className="flex items-center text-sm">
                          <span className="material-icons text-primary text-sm mr-2">check_circle</span>
                          Ellipta
                        </li>
                        <li className="flex items-center text-sm text-neutral-500 italic">
                          <span className="material-icons text-neutral-400 text-sm mr-2">more_horiz</span>
                          et plus...
                        </li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Link href="/dispositifs-inhalation">
                    <Button className="w-full bg-accent hover:bg-accent-dark text-white py-2 rounded-md text-sm font-medium transition duration-300">
                      Accéder au simulateur
                    </Button>
                  </Link>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          <div className="bg-white rounded-lg p-6 shadow-md mt-8">
            <h2 className="text-xl font-heading font-semibold mb-4">Outils recommandés pour vous</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center mb-3">
                    <div className="w-10 h-10 rounded-full bg-secondary bg-opacity-10 flex items-center justify-center">
                      <span className="material-icons text-secondary text-sm">personal_injury</span>
                    </div>
                    <h3 className="ml-3 font-medium text-neutral-800">Cas clinique du jour</h3>
                  </div>
                  <p className="text-sm text-neutral-600 mb-4">Explorez le nouveau cas clinique disponible aujourd'hui.</p>
                  <Link href="/etudes-de-cas">
                    <Button variant="outline" size="sm" className="w-full">
                      Voir le cas
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center mb-3">
                    <div className="w-10 h-10 rounded-full bg-primary bg-opacity-10 flex items-center justify-center">
                      <span className="material-icons text-primary text-sm">hearing</span>
                    </div>
                    <h3 className="ml-3 font-medium text-neutral-800">Sons respiratoires</h3>
                  </div>
                  <p className="text-sm text-neutral-600 mb-4">Entraînez-vous à différencier les différents sons pulmonaires.</p>
                  <Link href="/auscultation">
                    <Button variant="outline" size="sm" className="w-full">
                      S'entraîner
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center mb-3">
                    <div className="w-10 h-10 rounded-full bg-accent bg-opacity-10 flex items-center justify-center">
                      <span className="material-icons text-accent text-sm">quiz</span>
                    </div>
                    <h3 className="ml-3 font-medium text-neutral-800">Quiz interactif</h3>
                  </div>
                  <p className="text-sm text-neutral-600 mb-4">Testez vos connaissances sur les concepts clés de l'asthme.</p>
                  <Button variant="outline" size="sm" className="w-full">
                    Accéder au quiz
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <MobileNavigation />
    </div>
  );
}