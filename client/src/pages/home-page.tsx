import { useAuth } from "@/hooks/use-auth";
import { DesktopNavigation } from "@/components/ui/DesktopNavigation";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Module, UserProgress, ClinicalCase } from "@shared/schema";
import {
  Loader2,
  Award,
  BookOpen,
  Stethoscope,
  BrainCircuit,
  Trophy,
  ArrowRight,
  Clock,
  MessageSquareText,
  HelpCircle,
} from "lucide-react";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useOnboarding } from "@/hooks/use-onboarding";
import { OnboardingOverlay } from "@/components/ui/onboarding-overlay";

export default function HomePage() {
  const { user } = useAuth();
  const [animate, setAnimate] = useState(false);
  const { 
    isOnboardingOpen, 
    hasCompletedOnboarding, 
    startOnboarding, 
    completeOnboarding, 
    closeOnboarding 
  } = useOnboarding();

  const { data: modules, isLoading: isLoadingModules } = useQuery<Module[]>({
    queryKey: ["/api/modules"],
  });

  const { data: progress, isLoading: isLoadingProgress } = useQuery<
    UserProgress[]
  >({
    queryKey: ["/api/user-progress"],
  });

  const { data: cases } = useQuery<ClinicalCase[]>({
    queryKey: ["/api/clinical-cases"],
  });

  // Get available modules to start learning
  const availableModules =
    modules?.filter((m) => m.isAvailable).slice(0, 3) || [];

  // Get completed modules count
  const completedModulesCount = progress ? progress.filter((p) => p.completed).length : 0;
  const totalModulesCount = modules ? modules.length : 0;

  // Get user XP points
  const userXP = user?.xpPoints || 0;

  // Calculer le niveau fictif pour le cercle de progression (un cadre visuel)
  const level = Math.min(Math.floor(userXP / 100) + 1, 10);
  const nextLevelXP = level * 100;
  const prevLevelXP = (level - 1) * 100;
  const levelProgress =
    ((userXP - prevLevelXP) / (nextLevelXP - prevLevelXP)) * 100;

  useEffect(() => {
    setAnimate(true);
  }, []);

  // Les différentes activités disponibles
  const activities = [
    {
      title: "Modules d'apprentissage",
      icon: <BookOpen className="h-8 w-8 text-white" />,
      description:
        "Explorez les concepts fondamentaux de la gestion de l'asthme à travers des modules interactifs",
      path: "/modules",
      bgGradient: "from-purple-800 to-purple-700",
      count: totalModulesCount,
      completed: completedModulesCount,
    },
    {
      title: "Cas cliniques",
      icon: <BrainCircuit className="h-8 w-8 text-white" />,
      description:
        "Affrontez des cas cliniques réels pour tester vos connaissances",
      path: "/etudes-de-cas",
      bgGradient: "from-purple-600 to-purple-500",
      count: cases?.length || 0,
      completed: 0,
    },
    {
      title: "Pratique",
      icon: <Stethoscope className="h-8 w-8 text-white" />,
      description:
        "Accédez aux outils interactifs pour une pratique immersive",
      path: "/outils-interactifs",
      bgGradient: "from-purple-400 to-purple-300",
      count: 0,
      completed: 0,
    },

  ];

  return (
    <div className="flex flex-col min-h-screen bg-pattern text-neutral-800 mobile-nav-padding">
      <DesktopNavigation />
      
      {/* Onboarding Overlay */}
      <OnboardingOverlay 
        isOpen={isOnboardingOpen}
        onClose={closeOnboarding}
        onComplete={completeOnboarding}
      />

      {/* Help Button for Restarting Tutorial */}
      {user && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={startOnboarding}
          className="fixed bottom-6 left-6 z-40 bg-gradient-to-r from-blue-500 to-purple-600 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200"
          title="Voir le tutoriel"
        >
          <HelpCircle className="h-6 w-6" />
        </motion.button>
      )}

      {/* Hero Section - Tableau de bord ludifié */}
      <section className="pt-8 pb-12 bg-gradient-to-b from-primary/5 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {user && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: animate ? 1 : 0, y: animate ? 0 : 20 }}
              transition={{ duration: 0.5 }}
              className="mb-10 flex flex-col md:flex-row items-center gap-6"
            >
              <div className="relative w-32 h-32">
                <svg className="w-full h-full" viewBox="0 0 100 100">
                  <circle
                    className="text-gray-200"
                    strokeWidth="8"
                    stroke="currentColor"
                    fill="transparent"
                    r="44"
                    cx="50"
                    cy="50"
                  />
                  <circle
                    className="text-primary"
                    strokeWidth="8"
                    stroke="currentColor"
                    fill="transparent"
                    r="44"
                    cx="50"
                    cy="50"
                    strokeDasharray={2 * Math.PI * 44}
                    strokeDashoffset={
                      2 * Math.PI * 44 * (1 - levelProgress / 100)
                    }
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold text-primary">
                    {level}
                  </span>
                  <span className="text-xs text-neutral-600">Niveau</span>
                </div>
              </div>

              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div className="text-center md:text-left flex-1">
                    <h1 className="text-2xl font-heading font-bold">
                      Bonjour,{" "}
                      <span className="text-primary">
                        {user?.firstName || "Étudiant"}
                      </span>{" "}
                      👋
                    </h1>
                    <p className="text-neutral-600 mt-1">
                      Continuez votre aventure d'apprentissage!
                    </p>
                  </div>

                  <div className="mt-4 md:mt-0 flex items-center gap-4">
                    <div className="flex items-center gap-2 bg-primary/10 px-3 py-2 rounded-lg">
                      <Award className="h-5 w-5 text-primary" />
                      <div>
                        <span className="text-sm font-medium text-neutral-700">
                          {userXP}
                        </span>
                        <span className="text-xs text-neutral-500 ml-1">
                          XP
                        </span>
                      </div>
                    </div>
                    <Link href="/classement">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex items-center gap-1"
                      >
                        <Trophy className="h-4 w-4" />
                        <span>Classement</span>
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {!user && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: animate ? 1 : 0, y: animate ? 0 : 20 }}
              transition={{ duration: 0.5 }}
              className="mb-8 text-center"
            >
              <h1 className="text-4xl md:text-5xl font-heading font-bold text-neutral-900 leading-tight">
                Bienvenue sur <span className="text-primary">Aethera</span>
              </h1>
              <p className="mt-4 text-xl text-neutral-700 max-w-3xl mx-auto">
                Une plateforme interactive pour apprendre la gestion de la
                respiration
              </p>
              <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
                <Link href="/auth">
                  <Button className="bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-md text-md font-medium shadow-md transition duration-300">
                    Commencer l'aventure
                  </Button>
                </Link>
              </div>
            </motion.div>
          )}

          {/* Activités */}
          <h2 className="text-2xl font-heading font-bold text-neutral-900 mb-6" data-onboarding="activity-section">
            Vos activités
          </h2>

          <div className="flex flex-col lg:flex-row items-center gap-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 flex-1">
              {activities.map((activity, index) => (
                <motion.div
                  key={activity.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: animate ? 1 : 0, y: animate ? 0 : 20 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <div
                    className={`h-24 bg-gradient-to-r ${activity.bgGradient} p-4 flex items-end`}
                  >
                    <div className="p-3 bg-white/20 backdrop-blur-sm rounded-lg">
                      {activity.icon}
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-heading font-semibold text-lg mb-2">
                      {activity.title}
                    </h3>
                    <p className="text-neutral-600 text-sm h-12">
                      {activity.description}
                    </p>

                    

                    <div className="mt-4">
                      <Link href={activity.path}>
                        <Button className="w-full bg-white hover:bg-neutral-50 border border-neutral-200 text-neutral-800 py-2 rounded-md text-sm font-medium shadow-sm transition duration-300">
                          Commencer
                        </Button>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            
            {/* Character image - shows on all screen sizes */}
            <div className="flex items-center justify-center mt-6 lg:mt-0">
              <img 
                src="/images/idle.png" 
                alt="Character" 
                className="w-40 h-40 sm:w-56 sm:h-56 lg:w-80 lg:h-80 object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Modules récents */}
      <section className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-heading font-bold text-neutral-900" data-onboarding="modules-section">
              Modules recommandés
            </h2>
            <Link href="/modules">
              <span className="text-primary text-sm font-medium flex items-center hover:underline">
                Voir tous
                <ArrowRight className="h-4 w-4 ml-1" />
              </span>
            </Link>
          </div>

          {isLoadingModules ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {availableModules.map((module, index) => {
                const moduleProgress = progress?.find(
                  (p) => p.moduleId === module.id,
                );
                const progressValue = moduleProgress?.progress || 0;

                return (
                  <motion.div
                    key={module.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: animate ? 1 : 0, y: animate ? 0 : 20 }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    className="bg-white rounded-lg overflow-hidden shadow-md border border-neutral-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="h-3 bg-gradient-to-r from-primary to-secondary"></div>
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="font-heading font-semibold text-lg">
                          {module.title}
                        </h3>
                        <span className="bg-primary/10 text-primary px-2 py-1 rounded text-xs font-medium">
                          Module {module.order}
                        </span>
                      </div>
                      <p className="text-neutral-600 text-sm mb-4">
                        {module.description}
                      </p>
                      <div className="flex justify-between items-center text-sm">
                        <span className="flex items-center text-neutral-500">
                          <Clock className="h-4 w-4 mr-1" />
                          {module.duration}
                        </span>
                        <span className="flex items-center text-neutral-500">
                          <MessageSquareText className="h-4 w-4 mr-1" />
                          {module.quizCount} quiz
                        </span>
                      </div>
                      
                      <div className="mt-4">
                        <Link href={`/modules/${module.id}`}>
                          <Button className="w-full bg-primary hover:bg-primary-dark text-white py-2 rounded-md text-sm font-medium transition duration-300">
                            {progressValue > 0 ? "Continuer" : "Commencer"}
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>



      {/* Footer */}
      <footer className="bg-neutral-800 text-neutral-300">
        <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center">
                <img src="/images/aethera.svg" alt="Aethera Logo" className="h-8 w-8" />
                <span className="ml-2 font-heading font-bold text-white text-lg">
                  Aethera
                </span>
              </div>
              <p className="mt-4 text-sm">
                Plateforme éducative interactive sur la gestion de l'asthme
                pour les étudiants en médecine de Marrakech.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white tracking-wider uppercase">
                Plateforme
              </h3>
              <ul className="mt-4 space-y-2">
                <li>
                  <Link href="/">
                    <span className="text-neutral-400 hover:text-white text-sm">
                      Accueil
                    </span>
                  </Link>
                </li>
                <li>
                  <Link href="/modules">
                    <span className="text-neutral-400 hover:text-white text-sm">
                      Modules
                    </span>
                  </Link>
                </li>
                <li>
                  <Link href="/outils-interactifs">
                    <span className="text-neutral-400 hover:text-white text-sm">
                      Outils interactifs
                    </span>
                  </Link>
                </li>
                <li>
                  <Link href="/classement">
                    <span className="text-neutral-400 hover:text-white text-sm">
                      Classements
                    </span>
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white tracking-wider uppercase">
                Ressources
              </h3>
              <ul className="mt-4 space-y-2">
                <li>
                  <Link href="/auscultation">
                    <span className="text-neutral-400 hover:text-white text-sm">
                      Bibliothèque d'auscultation
                    </span>
                  </Link>
                </li>
                <li>
                  <Link href="/flashcards">
                    <span className="text-neutral-400 hover:text-white text-sm">
                      Flashcards
                    </span>
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white tracking-wider uppercase">
                À propos
              </h3>
              <ul className="mt-4 space-y-2">
                <li>
                  <Link href="/presentation">
                    <span className="text-neutral-400 hover:text-white text-sm">
                      Présentation
                    </span>
                  </Link>
                </li>
                <li>
                  <a
                    href="https://www.google.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neutral-400 hover:text-white text-sm"
                  >
                    Projet de thèse
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.fmpm.uca.ma/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neutral-400 hover:text-white text-sm"
                  >
                    Faculté de Médecine et de Pharmacie de Marrakech
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.uca.ma/fr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neutral-400 hover:text-white text-sm"
                  >
                    Université Cadi Ayyad
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-neutral-700">
            <p className="text-neutral-400 text-sm text-center">
              &copy; 2025 Aethera. Tous droits réservés.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
