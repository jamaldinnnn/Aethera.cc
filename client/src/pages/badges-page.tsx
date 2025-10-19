import { DesktopNavigation } from "@/components/ui/DesktopNavigation";
import { MobileNavigation } from "@/components/ui/MobileNavigation";
import { ComprehensiveBadgeDisplay } from "@/components/ui/comprehensive-badge-display";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, Award, Star, Crown } from "lucide-react";
import { motion } from "framer-motion";

export default function BadgesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-blue-50 to-indigo-50">
      <DesktopNavigation />

      <div className="flex-1 pt-6 pb-20 md:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <motion.div
            className="mb-8 text-center"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mb-4">
              🏆 Système de Badges
            </h1>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              Découvrez et collectionnez des badges en progressant dans votre
              apprentissage de l'asthme. Chaque accomplissement est récompensé !
            </p>
          </motion.div>

          {/* Badge Explanation Cards */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="mx-auto w-12 h-12 bg-gradient-to-r from-gray-400 to-gray-600 rounded-full flex items-center justify-center mb-2">
                  <Award className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-lg">Commun</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  Badges de base pour débuter votre parcours d'apprentissage
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="mx-auto w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mb-2">
                  <Star className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-lg">Rare</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  Récompenses pour vos efforts soutenus et votre progression
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="mx-auto w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mb-2">
                  <Trophy className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-lg">Épique</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  Badges d'excellence pour les accomplissements majeurs
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="mx-auto w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mb-2">
                  <Crown className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-lg">Légendaire</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  Les plus hautes distinctions pour les maîtres d'Aethera
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Main Badge Display */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <ComprehensiveBadgeDisplay />
          </motion.div>
        </div>
      </div>

      <MobileNavigation />
    </div>
  );
}
