import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@shared/schema';
import Lottie from 'lottie-react';
import { Award } from 'lucide-react';

// Animations pour différents types de badges
import achievementAnimation from '../../assets/achievement-animation.json';
import knowledgeAnimation from '../../assets/knowledge-animation.json';
import progressAnimation from '../../assets/progress-animation.json';

interface AnimatedBadgeProps {
  badge: Badge;
  isNew?: boolean;
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
}

export function AnimatedBadge({ badge, isNew = false, size = 'md', onClick }: AnimatedBadgeProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [showAnimation, setShowAnimation] = useState(isNew);

  // Déterminer quelle animation utiliser selon le type de badge
  const getAnimationSource = () => {
    const category = badge.category || 'achievement';
    if (category === 'achievement') return achievementAnimation;
    if (category === 'knowledge') return knowledgeAnimation;
    return progressAnimation; // Par défaut, utiliser progressAnimation
  };

  // Effets de taille
  const getSizeClass = () => {
    switch (size) {
      case 'sm': return 'w-16 h-16';
      case 'lg': return 'w-32 h-32';
      default: return 'w-24 h-24';
    }
  };

  // Effet pour montrer l'animation pendant 3 secondes pour les nouveaux badges
  useEffect(() => {
    if (isNew) {
      const timer = setTimeout(() => {
        setShowAnimation(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isNew]);

  return (
    <motion.div
      initial={{ scale: 1 }}
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 400, damping: 10 }}
    >
      <Card 
        className={`relative overflow-hidden cursor-pointer ${isHovered ? 'shadow-md' : 'shadow-sm'}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={onClick}
      >
        <CardContent className="p-4 flex flex-col items-center">
          <div className={`relative ${getSizeClass()} flex items-center justify-center`}>
            {/* Icône de badge statique */}
            <div 
              className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
                showAnimation || isHovered ? 'opacity-0' : 'opacity-100'
              }`}
            >
              {badge.imageUrl ? (
                <img 
                  src={badge.imageUrl} 
                  alt={badge.name} 
                  className="object-contain max-w-full max-h-full rounded-full" 
                />
              ) : (
                <div className={`rounded-full bg-primary-light p-3 text-primary`}>
                  <Award className="w-8 h-8" />
                </div>
              )}
            </div>

            {/* Animation en survol ou pour les nouveaux badges */}
            <AnimatePresence>
              {(showAnimation || isHovered) && (
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ opacity: 0, scale: 0.8, rotateY: 0 }}
                  animate={{ 
                    opacity: 1, 
                    scale: 1,
                    rotateY: isHovered ? [0, 180, 360] : 0,
                    transition: {
                      rotateY: {
                        duration: 1.5,
                        ease: "easeInOut"
                      }
                    }
                  }}
                  exit={{ opacity: 0, scale: 0.8 }}
                >
                  <Lottie
                    animationData={getAnimationSource()}
                    loop={isHovered}
                    autoplay
                    style={{ width: '100%', height: '100%' }}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Badge "Nouveau" */}
            {isNew && (
              <motion.div 
                className="absolute -top-2 -right-2 bg-accent text-white text-xs font-bold px-2 py-1 rounded-full"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5, type: 'spring', stiffness: 500, damping: 15 }}
              >
                Nouveau
              </motion.div>
            )}
          </div>

          {/* Titre et description */}
          <motion.div 
            className="mt-2 text-center"
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-medium text-sm">{badge.name}</h4>
            {isHovered && (
              <motion.p 
                className="text-xs text-neutral-600 mt-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                {badge.description}
              </motion.p>
            )}
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  );
}