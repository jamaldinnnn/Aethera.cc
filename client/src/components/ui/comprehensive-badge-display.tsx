import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Award, Star, Crown, Sparkles, Trophy, Target, Zap } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import confetti from 'canvas-confetti';

interface BadgeWithProgress {
  id: number;
  name: string;
  description: string;
  imageUrl: string;
  category: string;
  xpRequired: number;
  modulesRequired: number;
  casesRequired: number;
  quizzesRequired: number;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  isActive: boolean;
  earned: boolean;
  progress: number;
}

export function ComprehensiveBadgeDisplay() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [newBadgesCount, setNewBadgesCount] = useState(0);

  // Fetch badges with progress from API
  const { data: badgesWithProgress = [], isLoading } = useQuery<BadgeWithProgress[]>({
    queryKey: ['/api/badges-with-progress'],
  });

  // Trigger confetti for newly earned badges
  useEffect(() => {
    const earnedBadges = badgesWithProgress.filter((badge: BadgeWithProgress) => badge.earned);
    const newEarnedCount = earnedBadges.length;
    
    if (newEarnedCount > newBadgesCount && newBadgesCount > 0) {
      // New badge earned!
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
    
    setNewBadgesCount(newEarnedCount);
  }, [badgesWithProgress, newBadgesCount]);

  const getRarityIcon = (rarity: string) => {
    switch (rarity) {
      case 'legendary': return <Crown className="h-4 w-4 text-purple-600" />;
      case 'epic': return <Star className="h-4 w-4 text-orange-500" />;
      case 'rare': return <Sparkles className="h-4 w-4 text-blue-500" />;
      default: return <Award className="h-4 w-4 text-gray-500" />;
    }
  };

  const getRarityText = (rarity: string) => {
    switch (rarity) {
      case 'legendary': return 'Légendaire';
      case 'epic': return 'Épique';
      case 'rare': return 'Rare';
      default: return 'Commun';
    }
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'legendary': return 'from-purple-500 to-pink-500';
      case 'epic': return 'from-orange-500 to-red-500';
      case 'rare': return 'from-blue-500 to-cyan-500';
      default: return 'from-gray-400 to-gray-600';
    }
  };

  const getRarityGradient = (rarity: string) => {
    switch (rarity) {
      case 'legendary': return 'linear-gradient(90deg, #a855f7, #ec4899)';
      case 'epic': return 'linear-gradient(90deg, #f97316, #ef4444)';
      case 'rare': return 'linear-gradient(90deg, #3b82f6, #06b6d4)';
      default: return 'linear-gradient(90deg, #9ca3af, #6b7280)';
    }
  };

  const getRarityTextColor = (rarity: string) => {
    switch (rarity) {
      case 'legendary': return 'text-purple-600 border-purple-300';
      case 'epic': return 'text-orange-600 border-orange-300';
      case 'rare': return 'text-blue-600 border-blue-300';
      default: return 'text-gray-600 border-gray-300';
    }
  };

  const categories = [
    { id: 'all', label: 'Tous', icon: Trophy },
    { id: 'progression', label: 'Progression', icon: Target },
    { id: 'connaissance', label: 'Connaissance', icon: Star },
    { id: 'clinique', label: 'Clinique', icon: Award },
    { id: 'excellence', label: 'Excellence', icon: Crown },
    { id: 'legendary', label: 'Légendaire', icon: Zap },
  ];

  const filterBadges = (badges: BadgeWithProgress[]) => {
    if (selectedCategory === 'all') return badges;
    return badges.filter(badge => badge.category === selectedCategory);
  };

  const BadgeCard = ({ badge }: { badge: BadgeWithProgress }) => (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      whileHover={{ scale: 1.05, y: -5 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <Card className={`relative overflow-hidden transition-all duration-300 ${
        badge.earned 
          ? 'ring-2 ring-green-400 shadow-xl bg-gradient-to-br from-green-50 to-emerald-50' 
          : 'hover:shadow-lg bg-gradient-to-br from-white to-gray-50'
      }`}>
        {badge.earned && (
          <motion.div 
            className="absolute top-3 right-3 z-10"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          >
            <Badge className="bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg">
              <Trophy className="h-3 w-3 mr-1" />
              Obtenu
            </Badge>
          </motion.div>
        )}
        
        <div className={`absolute inset-0 bg-gradient-to-br ${getRarityColor(badge.rarity)} opacity-20`} />
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r" style={{
          background: badge.earned ? 'linear-gradient(90deg, #10b981, #059669)' : (() => {
            switch (badge.rarity) {
              case 'legendary': return 'linear-gradient(90deg, #a855f7, #ec4899)';
              case 'epic': return 'linear-gradient(90deg, #f97316, #ef4444)';
              case 'rare': return 'linear-gradient(90deg, #3b82f6, #06b6d4)';
              default: return 'linear-gradient(90deg, #9ca3af, #6b7280)';
            }
          })()
        }} />
        
        <CardHeader className="relative pb-3">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-full ${badge.earned ? 'bg-green-100' : 'bg-gray-100'} transition-colors duration-300`}>
                <span className="text-3xl filter drop-shadow-sm">{badge.imageUrl}</span>
              </div>
              <div className="flex items-center space-x-1">
                {getRarityIcon(badge.rarity)}
                <Badge variant="outline" className={`text-xs font-medium ${(() => {
                  switch (badge.rarity) {
                    case 'legendary': return 'text-purple-600 border-purple-300 bg-purple-50';
                    case 'epic': return 'text-orange-600 border-orange-300 bg-orange-50';
                    case 'rare': return 'text-blue-600 border-blue-300 bg-blue-50';
                    default: return 'text-gray-600 border-gray-300 bg-gray-50';
                  }
                })()}`}>
                  {getRarityText(badge.rarity)}
                </Badge>
              </div>
            </div>
          </div>
          <CardTitle className="text-xl font-bold text-gray-800 leading-tight">
            {badge.name}
          </CardTitle>
        </CardHeader>
        
        <CardContent className="relative pt-0">
          <p className="text-sm text-gray-600 mb-4 leading-relaxed">
            {badge.description}
          </p>
          
          {!badge.earned && (
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500 font-medium">Progression</span>
                <span className="font-bold text-primary">{Math.round(badge.progress)}%</span>
              </div>
              <div className="relative">
                <Progress value={badge.progress} className="h-3 bg-gray-200" />
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full opacity-80" 
                     style={{ width: `${badge.progress}%` }} />
              </div>
              
              <div className="flex flex-wrap gap-2 mt-3">
                {badge.xpRequired > 0 && (
                  <Badge variant="secondary" className="text-xs">
                    <Zap className="h-3 w-3 mr-1" />
                    {badge.xpRequired} XP
                  </Badge>
                )}
                {badge.modulesRequired > 0 && (
                  <Badge variant="secondary" className="text-xs">
                    <Target className="h-3 w-3 mr-1" />
                    {badge.modulesRequired} modules
                  </Badge>
                )}
                {badge.casesRequired > 0 && (
                  <Badge variant="secondary" className="text-xs">
                    <Award className="h-3 w-3 mr-1" />
                    {badge.casesRequired} cas
                  </Badge>
                )}
                {badge.quizzesRequired > 0 && (
                  <Badge variant="secondary" className="text-xs">
                    <Star className="h-3 w-3 mr-1" />
                    {badge.quizzesRequired} quiz
                  </Badge>
                )}
              </div>
            </div>
          )}
          
          {badge.earned && (
            <motion.div 
              className="flex items-center justify-center p-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg shadow-md"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Trophy className="h-5 w-5 mr-2" />
              <span className="font-semibold">Badge obtenu !</span>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  const filteredBadges = filterBadges(badgesWithProgress);
  const earnedCount = badgesWithProgress.filter((badge: BadgeWithProgress) => badge.earned).length;

  return (
    <div className="space-y-8">
      {/* Statistics Header */}
      <motion.div 
        className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, staggerChildren: 0.1 }}
      >
        <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} transition={{ delay: 0.1 }}>
          <Card className="bg-gradient-to-br from-blue-50 to-indigo-100 border-blue-200 hover:shadow-lg transition-all duration-300">
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center mb-2">
                <Trophy className="h-6 w-6 text-blue-600 mr-2" />
                <div className="text-3xl font-bold text-blue-600">{earnedCount}</div>
              </div>
              <div className="text-sm font-medium text-blue-700">Badges obtenus</div>
              <div className="text-xs text-blue-500 mt-1">
                {Math.round((earnedCount / badgesWithProgress.length) * 100)}% de progression totale
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} transition={{ delay: 0.2 }}>
          <Card className="bg-gradient-to-br from-emerald-50 to-green-100 border-emerald-200 hover:shadow-lg transition-all duration-300">
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center mb-2">
                <Sparkles className="h-6 w-6 text-emerald-600 mr-2" />
                <div className="text-3xl font-bold text-emerald-600">{badgesWithProgress.filter((b: BadgeWithProgress) => b.rarity === 'rare' && b.earned).length}</div>
              </div>
              <div className="text-sm font-medium text-emerald-700">Badges rares</div>
              <div className="text-xs text-emerald-500 mt-1">Compétences spécialisées</div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} transition={{ delay: 0.3 }}>
          <Card className="bg-gradient-to-br from-orange-50 to-red-100 border-orange-200 hover:shadow-lg transition-all duration-300">
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center mb-2">
                <Star className="h-6 w-6 text-orange-600 mr-2" />
                <div className="text-3xl font-bold text-orange-600">{badgesWithProgress.filter((b: BadgeWithProgress) => b.rarity === 'epic' && b.earned).length}</div>
              </div>
              <div className="text-sm font-medium text-orange-700">Badges épiques</div>
              <div className="text-xs text-orange-500 mt-1">Accomplissements majeurs</div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} transition={{ delay: 0.4 }}>
          <Card className="bg-gradient-to-br from-purple-50 to-pink-100 border-purple-200 hover:shadow-lg transition-all duration-300">
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center mb-2">
                <Crown className="h-6 w-6 text-purple-600 mr-2" />
                <div className="text-3xl font-bold text-purple-600">{badgesWithProgress.filter((b: BadgeWithProgress) => b.rarity === 'legendary' && b.earned).length}</div>
              </div>
              <div className="text-sm font-medium text-purple-700">Badges légendaires</div>
              <div className="text-xs text-purple-500 mt-1">Maîtrise exceptionnelle</div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      {/* Badge Categories */}
      <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
        <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => (
            <TabsTrigger
              key={category.id}
              value={category.id}
              className="flex items-center space-x-1 text-xs"
            >
              <category.icon className="h-3 w-3" />
              <span className="hidden sm:inline">{category.label}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value={selectedCategory} className="mt-6">
          <AnimatePresence>
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ staggerChildren: 0.1 }}
            >
              {filteredBadges.map((badge: BadgeWithProgress) => (
                <BadgeCard key={badge.id} badge={badge} />
              ))}
            </motion.div>
          </AnimatePresence>
          
          {filteredBadges.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              <Award className="h-16 w-16 mx-auto mb-4 text-gray-300" />
              <p>Aucun badge dans cette catégorie</p>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}