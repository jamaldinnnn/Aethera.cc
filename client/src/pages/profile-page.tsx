import { DesktopNavigation } from "@/components/ui/DesktopNavigation";
import { MobileNavigation } from "@/components/ui/MobileNavigation";
import { useAuth } from "@/hooks/use-auth";
import { useQuery } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Badge as BadgeIcon,
  User,
  BookOpen,
  Award,
  Clock,
  FileText,
  LineChart,
  Loader2,
} from "lucide-react";
import { Module, UserProgress, Badge as BadgeType } from "@shared/schema";
import { AnimatedBadge } from "@/components/ui/animated-badge";
import { useState } from "react";
import { motion } from "framer-motion";

export default function ProfilePage() {
  const { user } = useAuth();

  // Fetch modules, progress and badges
  const { data: modules, isLoading: isLoadingModules } = useQuery<Module[]>({
    queryKey: ["/api/modules"],
  });

  const { data: progress, isLoading: isLoadingProgress } = useQuery<
    UserProgress[]
  >({
    queryKey: ["/api/user-progress"],
  });

  // Fetch badges with progress from API (same as badges page)
  const { data: badgesWithProgress = [], isLoading: isLoadingBadges } = useQuery({
    queryKey: ['/api/badges-with-progress'],
  });

  // Get earned badges from API data
  const earnedBadges = (badgesWithProgress as any[]).filter((badge: any) => badge.earned);

  // Calculate earned badges based on actual user achievements
  const completedModulesCount =
    progress?.filter((p) => p.completed).length || 0;
  const userXP = user?.xpPoints || 0;

  const isLoading = isLoadingModules || isLoadingProgress || isLoadingBadges;

  // Hooks pour les notifications et la mise à jour de la requête
  const { toast } = useToast();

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

  // Calculate progress statistics
  const completedModules = progress?.filter((p) => p.completed).length || 0;
  const totalModules = modules?.length || 0;
  const completionPercentage =
    totalModules > 0 ? Math.round((completedModules / totalModules) * 100) : 0;

  // Calculate XP needed for next level
  const getNextLevelXP = () => {
    if (!user) return 0;

    if (user.level === "Externe") return 500;
    if (user.level === "Externe avancé") return 1000;
    if (user.level === "Interne") return 2500;
    if (user.level === "Résident") return 5000;
    return 10000; // For "Expert en Asthme"
  };

  const getXPForCurrentLevel = () => {
    if (!user) return 0;

    if (user.level === "Externe") return 0;
    if (user.level === "Externe avancé") return 500;
    if (user.level === "Interne") return 1000;
    if (user.level === "Résident") return 2500;
    return 5000; // For "Expert en Asthme"
  };

  const currentLevelXP = getXPForCurrentLevel();
  const nextLevelXP = getNextLevelXP();

  // Calculer la progression en pourcentage
  const xpProgress = (() => {
    // Si l'utilisateur n'est pas défini, renvoyer 0
    if (!user) return 0;

    // Calculer les XP nécessaires pour passer au niveau suivant
    const xpNeeded = nextLevelXP - currentLevelXP;

    // Calculer les XP accumulées par l'utilisateur depuis son dernier niveau
    const xpAccumulated = user.xpPoints - currentLevelXP;

    // Si l'utilisateur est au niveau maximum ou si xpNeeded est 0, renvoyer 100%
    if (user.level === "Expert en Asthme" || xpNeeded <= 0) return 100;

    // Calculer le pourcentage (limité à 100%)
    return Math.min(Math.round((xpAccumulated / xpNeeded) * 100), 100);
  })();

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 text-neutral-800">
      <DesktopNavigation />

      <main className="flex-1 pt-6 pb-20 md:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <h1 className="text-4xl font-heading font-bold text-neutral-900 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Mon Profil
            </h1>
            <p className="mt-3 text-lg text-neutral-600">
              Suivez votre progression et vos accomplissements dans votre parcours d'apprentissage
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - User Profile */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-1"
            >
              <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
                <CardContent className="p-8">
                  <div className="flex flex-col items-center">
                    <motion.div 
                      whileHover={{ scale: 1.05 }}
                      className="h-28 w-28 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white flex items-center justify-center text-2xl font-bold mb-6 shadow-lg relative overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-purple-500/20"></div>
                      <span className="relative z-10">
                        {user?.firstName?.charAt(0)}
                        {user?.lastName?.charAt(0)}
                      </span>
                    </motion.div>
                    <h2 className="text-2xl font-bold text-neutral-900">
                      {user?.firstName} {user?.lastName}
                    </h2>
                    <p className="text-neutral-500 mt-2 text-sm">{user?.email}</p>

                    <motion.div 
                      whileHover={{ scale: 1.02 }}
                      className="mt-6 px-6 py-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-medium shadow-md"
                    >
                      {user?.level}
                    </motion.div>

                    <div className="w-full mt-8 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-100">
                      <div className="flex justify-between text-sm mb-3 font-medium">
                        <span className="text-blue-600">{user?.xpPoints} XP</span>
                        <span className="text-purple-600">{nextLevelXP} XP</span>
                      </div>
                      <Progress value={xpProgress} className="h-3 bg-white/50" />
                      <div className="text-xs text-center mt-2">
                        {user && user.xpPoints >= nextLevelXP ? (
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-2 rounded-full font-medium text-sm shadow-md hover:shadow-lg transition-all duration-200"
                            onClick={() => {
                              if (user && user.xpPoints >= nextLevelXP) {
                                // Appeler l'API pour mettre à jour le niveau
                                fetch("/api/user/level-up", {
                                  method: "POST",
                                  headers: {
                                    "Content-Type": "application/json",
                                  },
                                })
                                  .then((response) => response.json())
                                  .then((data) => {
                                    // Rafraîchir les données utilisateur
                                    queryClient.invalidateQueries({
                                      queryKey: ["/api/user"],
                                    });
                                    toast({
                                      title: "Félicitations !",
                                      description: `Vous êtes maintenant ${data.level} !`,
                                      variant: "default",
                                    });
                                  })
                                  .catch((error) => {
                                    console.error("Error:", error);
                                    toast({
                                      title: "Erreur",
                                      description:
                                        "Impossible de passer au niveau suivant pour le moment.",
                                      variant: "destructive",
                                    });
                                  });
                              }
                            }}
                          >
                            🎉 Passer au niveau suivant !
                          </motion.button>
                        ) : (
                          <span className="text-neutral-600 font-medium">
                            {Math.max(0, nextLevelXP - (user?.xpPoints || 0))}{" "}
                            XP pour le niveau suivant
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 space-y-5">
                    <motion.div 
                      whileHover={{ x: 4 }}
                      className="flex items-center p-3 rounded-lg bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100"
                    >
                      <User className="h-5 w-5 text-blue-500 mr-3" />
                      <span className="text-neutral-700 font-medium">
                        Année d'étude: {user?.yearOfStudy === 8 ? 'Médecin' : `${user?.yearOfStudy}ème année`}
                      </span>
                    </motion.div>
                    <motion.div 
                      whileHover={{ x: 4 }}
                      className="flex items-center p-3 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 border border-green-100"
                    >
                      <BookOpen className="h-5 w-5 text-green-500 mr-3" />
                      <span className="text-neutral-700 font-medium">
                        Modules complétés: {completedModules}/{totalModules}
                      </span>
                    </motion.div>
                    <motion.div 
                      whileHover={{ x: 4 }}
                      className="flex items-center p-3 rounded-lg bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-100"
                    >
                      <Award className="h-5 w-5 text-purple-500 mr-3" />
                      <span className="text-neutral-700 font-medium">
                        Badges obtenus: {earnedBadges?.length || 0}
                      </span>
                    </motion.div>
                  </div>

                  
                </CardContent>
              </Card>

              {/* Badges */}
              <Card className="mt-6 shadow-xl border-0 bg-white/80 backdrop-blur-sm">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold mb-4 flex items-center bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    <BadgeIcon className="h-5 w-5 mr-2 text-purple-500" />
                    Mes badges récents
                  </h3>

                  {earnedBadges && earnedBadges.length > 0 ? (
                    <div className="grid grid-cols-1 gap-3">
                      {earnedBadges.slice(0, 4).map((badge: any, index: number) => (
                        <motion.div 
                          key={badge.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          whileHover={{ scale: 1.02 }}
                          className="flex items-center space-x-3 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200 hover:shadow-md transition-all duration-200"
                        >
                          <div className="text-2xl flex-shrink-0">{badge.imageUrl}</div>
                          <div className="flex-1 min-w-0">
                            <div className="font-semibold text-sm text-gray-800 truncate">{badge.name}</div>
                            <div className="text-xs text-gray-600 line-clamp-2 break-words">{badge.description}</div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-neutral-500">
                      <motion.div
                        initial={{ opacity: 0.5, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          repeat: Infinity,
                          repeatType: "reverse",
                          duration: 1.5,
                        }}
                      >
                        <Award className="h-16 w-16 text-neutral-400 mx-auto mb-3" />
                      </motion.div>
                      <p className="font-medium">Vous n'avez pas encore obtenu de badges</p>
                      <p className="text-sm mt-1">Continuez à apprendre pour débloquer vos premiers badges !</p>
                    </div>
                  )}

                  <div className="mt-6">
                    <Link href="/badges">
                      <Button variant="outline" className="w-full border-purple-200 text-purple-600 hover:bg-purple-50">
                        Voir tous les badges disponibles
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Right Column - Progress & Activity */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="lg:col-span-2"
            >
              <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
                <CardContent className="p-8">
                  <Tabs defaultValue="progress">
                    <TabsList className="mb-6 bg-gradient-to-r from-blue-100 to-purple-100">
                      <TabsTrigger value="progress" className="data-[state=active]:bg-white data-[state=active]:text-blue-600">Ma progression</TabsTrigger>
                      <TabsTrigger value="activity" className="data-[state=active]:bg-white data-[state=active]:text-purple-600">
                        Activité récente
                      </TabsTrigger>
                      <TabsTrigger value="stats" className="data-[state=active]:bg-white data-[state=active]:text-green-600">Statistiques</TabsTrigger>
                    </TabsList>

                    <TabsContent value="progress">
                      <div>
                        <div className="flex items-center justify-between mb-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-100">
                          <h3 className="text-xl font-bold text-neutral-900">
                            Progression globale
                          </h3>
                          <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                            {completionPercentage}%
                          </span>
                        </div>

                        <Progress
                          value={completionPercentage}
                          className="h-4 mb-8 bg-gradient-to-r from-blue-100 to-purple-100"
                        />

                        <h3 className="text-lg font-bold mb-6 text-neutral-900">
                          Progression par module
                        </h3>
                        <div className="space-y-6">
                          {modules?.map((module, index) => {
                            const moduleProgress = progress?.find(
                              (p) => p.moduleId === module.id,
                            );
                            const progressValue = moduleProgress?.progress || 0;

                            return (
                              <motion.div
                                key={module.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-gradient-to-r from-neutral-50 to-blue-50 p-6 rounded-xl border border-blue-100 hover:shadow-md transition-all duration-200"
                              >
                                <div className="flex justify-between mb-3">
                                  <span className="font-semibold text-neutral-900">
                                    {module.title}
                                  </span>
                                  <span
                                    className={`text-lg font-bold ${moduleProgress?.completed ? "text-green-600" : "text-blue-600"}`}
                                  >
                                    {progressValue}%
                                  </span>
                                </div>
                                <Progress
                                  value={progressValue}
                                  className={`h-3 mb-4 ${moduleProgress?.completed ? "bg-green-100" : "bg-blue-100"}`}
                                />
                                <div className="flex justify-between items-center">
                                  <div className="flex items-center text-sm text-neutral-600">
                                    <Clock className="h-4 w-4 mr-2 text-blue-500" />
                                    <span className="font-medium">{module.duration}</span>
                                  </div>
                                  <Link href={`/modules/${module.id}`}>
                                    <Button
                                      variant="default"
                                      size="sm"
                                      className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
                                    >
                                      {moduleProgress?.completed
                                        ? "Revisiter"
                                        : progressValue > 0
                                          ? "Continuer"
                                          : "Commencer"}
                                    </Button>
                                  </Link>
                                </div>
                              </motion.div>
                            );
                          })}
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="activity">
                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold mb-4">
                          Activité récente
                        </h3>
                        <div className="space-y-4">
                          {earnedBadges?.slice(0, 5).map((badge: any, index: number) => (
                            <motion.div
                              key={`activity-${badge.id}`}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.1 }}
                              className="flex items-center space-x-3 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-100"
                            >
                              <Award className="h-6 w-6 text-green-500" />
                              <div>
                                <p className="font-medium text-neutral-900">
                                  Badge "{badge.name}" obtenu !
                                </p>
                                <p className="text-sm text-neutral-600">
                                  {badge.description}
                                </p>
                              </div>
                            </motion.div>
                          ))}
                          {(!earnedBadges || earnedBadges.length === 0) && (
                            <div className="text-center py-8 text-neutral-500">
                              <FileText className="h-12 w-12 text-neutral-400 mx-auto mb-3" />
                              <p>Aucune activité récente à afficher</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="stats">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <motion.div 
                          whileHover={{ scale: 1.02 }}
                          className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl border border-blue-200"
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium text-blue-600">
                                Points d'expérience
                              </p>
                              <p className="text-3xl font-bold text-blue-700">
                                {user?.xpPoints || 0}
                              </p>
                            </div>
                            <LineChart className="h-8 w-8 text-blue-500" />
                          </div>
                        </motion.div>

                        <motion.div 
                          whileHover={{ scale: 1.02 }}
                          className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl border border-green-200"
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium text-green-600">
                                Modules terminés
                              </p>
                              <p className="text-3xl font-bold text-green-700">
                                {completedModules}
                              </p>
                            </div>
                            <BookOpen className="h-8 w-8 text-green-500" />
                          </div>
                        </motion.div>

                        <motion.div 
                          whileHover={{ scale: 1.02 }}
                          className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl border border-purple-200"
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium text-purple-600">
                                Badges obtenus
                              </p>
                              <p className="text-3xl font-bold text-purple-700">
                                {earnedBadges?.length || 0}
                              </p>
                            </div>
                            <Award className="h-8 w-8 text-purple-500" />
                          </div>
                        </motion.div>

                        <motion.div 
                          whileHover={{ scale: 1.02 }}
                          className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-xl border border-orange-200"
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium text-orange-600">
                                Niveau actuel
                              </p>
                              <p className="text-xl font-bold text-orange-700">
                                {user?.level}
                              </p>
                            </div>
                            <User className="h-8 w-8 text-orange-500" />
                          </div>
                        </motion.div>
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </main>

      <MobileNavigation />
    </div>
  );
}