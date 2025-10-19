import { DesktopNavigation } from "@/components/ui/DesktopNavigation";
import { MobileNavigation } from "@/components/ui/MobileNavigation";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  ChevronLeft, 
  BookOpen, 
  BrainCircuit, 
  Stethoscope, 
  Trophy, 
  Users, 
  Gamepad2,
  Heart,
  GraduationCap,
  Star,
  Shield,
  Zap
} from "lucide-react";
import { motion } from "framer-motion";

export default function PresentationPage() {
  const features = [
    {
      icon: <BookOpen className="h-8 w-8 text-primary" />,
      title: "Modules d'apprentissage interactifs",
      description: "Explorez les concepts fondamentaux de l'asthme à travers des modules structurés avec contenu multimédia riche"
    },
    {
      icon: <BrainCircuit className="h-8 w-8 text-secondary" />,
      title: "Cas cliniques réalistes",
      description: "Pratiquez avec des scénarios cliniques authentiques pour développer vos compétences diagnostiques"
    },
    {
      icon: <Stethoscope className="h-8 w-8 text-accent" />,
      title: "Galerie d'auscultation",
      description: "Écoutez et apprenez à reconnaître les différents sons respiratoires pathologiques"
    },
    {
      icon: <Gamepad2 className="h-8 w-8 text-purple-600" />,
      title: "Quiz adaptatifs",
      description: "Testez vos connaissances avec des quiz qui s'adaptent à votre niveau de progression"
    },
    {
      icon: <Trophy className="h-8 w-8 text-yellow-600" />,
      title: "Système de gamification",
      description: "Gagnez des points XP, débloquez des badges et suivez votre progression"
    },
    {
      icon: <Users className="h-8 w-8 text-green-600" />,
      title: "Classement interactif",
      description: "Comparez vos performances avec d'autres étudiants et restez motivé"
    }
  ];

  const technologies = [
    { name: "React.js", description: "Interface utilisateur moderne et réactive" },
    { name: "TypeScript", description: "Développement sécurisé et maintenable" },
    { name: "Tailwind CSS", description: "Design responsive et élégant" },
    { name: "Express.js", description: "Backend robuste et performant" },
    { name: "PostgreSQL", description: "Base de données fiable et scalable" },
    { name: "Drizzle ORM", description: "Gestion optimisée des données" }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-pattern text-neutral-800">
      <DesktopNavigation />
      
      <main className="flex-1 pt-6 pb-20 md:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <Link href="/">
              <Button variant="ghost" className="flex items-center text-neutral-600 hover:text-neutral-900">
                <ChevronLeft className="mr-1 h-4 w-4" />
                Retour à l'accueil
              </Button>
            </Link>
          </div>

          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="flex justify-center mb-6">
              <img 
                src="/images/aethera.svg" 
                alt="Aethera Logo" 
                className="w-24 h-24"
              />
            </div>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-neutral-900 mb-4">
              Présentation d'<span className="text-primary">Aethera</span>
            </h1>
            <p className="text-xl text-neutral-700 max-w-3xl mx-auto leading-relaxed">
              Une plateforme éducative révolutionnaire dédiée à l'apprentissage interactif de l'asthme, 
              conçue spécialement pour les étudiants en médecine de Marrakech.
            </p>
          </motion.div>

          {/* Mission Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-16"
          >
            <Card className="bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <Star className="h-6 w-6 text-primary mr-2" />
                  <h2 className="text-2xl font-heading font-bold text-neutral-900">Notre Mission</h2>
                </div>
                <p className="text-lg text-neutral-700 leading-relaxed">
                  Transformer l'enseignement médical traditionnel en une expérience immersive et engageante. 
                  Aethera combine pédagogie moderne, gamification et technologies avancées pour offrir aux 
                  futurs médecins les outils nécessaires à une compréhension approfondie de l'asthme et de 
                  ses manifestations cliniques.
                </p>
              </CardContent>
            </Card>
          </motion.section>

          {/* Features Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-16"
          >
            <h2 className="text-3xl font-heading font-bold text-neutral-900 mb-8 text-center">
              Fonctionnalités Principales
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <CardContent className="p-6">
                      <div className="flex items-center mb-4">
                        <div className="p-3 bg-neutral-100 rounded-lg mr-4">
                          {feature.icon}
                        </div>
                        <h3 className="font-heading font-semibold text-lg">{feature.title}</h3>
                      </div>
                      <p className="text-neutral-600">{feature.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Technologies Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mb-16"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-heading font-bold text-neutral-900 mb-4">
                Technologies Utilisées
              </h2>
              <p className="text-lg text-neutral-600">
                Stack technologique moderne pour une expérience optimale
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {technologies.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  className="bg-white rounded-lg p-4 border border-neutral-200 hover:border-primary/30 transition-colors"
                >
                  <div className="flex items-center">
                    <Zap className="h-5 w-5 text-primary mr-3" />
                    <div>
                      <h4 className="font-medium text-neutral-900">{tech.name}</h4>
                      <p className="text-sm text-neutral-600">{tech.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Team Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mb-16"
          >
            <h2 className="text-3xl font-heading font-bold text-neutral-900 mb-8 text-center">
              Équipe du Projet
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
                <CardContent className="p-8 text-center">
                  <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <GraduationCap className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-xl font-heading font-bold text-neutral-900 mb-2">
                    DARDARI Jamal Eddine
                  </h3>
                  <p className="text-primary font-medium mb-3">Créateur & Développeur</p>
                  <p className="text-neutral-600">
                    Étudiant en médecine passionné par l'innovation pédagogique et le développement 
                    de solutions technologiques pour l'éducation médicale.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-secondary/5 to-secondary/10 border-secondary/20">
                <CardContent className="p-8 text-center">
                  <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-xl font-heading font-bold text-neutral-900 mb-2">
                    Pr. BENJELLOUN HARZIMI Amine
                  </h3>
                  <p className="text-secondary font-medium mb-3">Encadrant Académique</p>
                  <p className="text-neutral-600">
                    Professeur expérimenté en Pneumologie, superviseur et guide expert 
                    pour la validation du contenu médical et pédagogique.
                  </p>
                </CardContent>
              </Card>
            </div>
          </motion.section>

          {/* Impact Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="text-center"
          >
            <Card className="bg-gradient-to-r from-accent/5 to-primary/5 border-accent/20">
              <CardContent className="p-8">
                <h2 className="text-2xl font-heading font-bold text-neutral-900 mb-4">
                  Impact et Vision
                </h2>
                <p className="text-lg text-neutral-700 leading-relaxed max-w-4xl mx-auto">
                  Aethera représente l'avenir de l'éducation médicale, où la technologie rencontre 
                  la pédagogie pour créer des expériences d'apprentissage mémorables et efficaces. 
                  Notre objectif est de former la prochaine génération de médecins avec des outils 
                  innovants qui favorisent une compréhension profonde et durable des pathologies respiratoires.
                </p>
                <div className="mt-6">
                  <Link href="/auth">
                    <Button className="bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-md text-lg font-medium">
                      Rejoindre l'Aventure
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </motion.section>
        </div>
      </main>

      <MobileNavigation />
    </div>
  );
}