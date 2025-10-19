import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './button';
import { Card, CardContent } from './card';
import { Progress } from './progress';
import { 
  X, 
  ArrowRight, 
  ArrowLeft, 
  BookOpen, 
  Award, 
  BrainCircuit, 
  Stethoscope,
  User,
  CheckCircle,
  Star,
  Menu
} from 'lucide-react';

interface OnboardingStep {
  id: string;
  title: string;
  description: string;
  target?: string;
  icon: React.ReactNode;
  position: 'center' | 'top' | 'bottom' | 'left' | 'right';
  action?: string;
}

const desktopOnboardingSteps: OnboardingStep[] = [
  {
    id: 'welcome',
    title: 'Bienvenue sur Aethera !',
    description: 'Découvrez la plateforme d\'apprentissage interactive dédiée à l\'asthme. Suivez ce guide rapide pour commencer votre parcours d\'apprentissage.',
    icon: <Star className="h-8 w-8" />,
    position: 'center'
  },
  {
    id: 'navigation',
    title: 'Navigation principale',
    description: 'Utilisez la barre de navigation pour accéder aux différentes sections : modules, cas cliniques, quiz adaptatifs et plus encore.',
    target: 'nav',
    icon: <BookOpen className="h-6 w-6" />,
    position: 'bottom'
  },
  {
    id: 'modules',
    title: 'Modules d\'apprentissage',
    description: 'Commencez par explorer nos modules structurés qui couvrent tous les aspects de l\'asthme, de la physiopathologie au traitement.',
    target: 'modules-link',
    icon: <BookOpen className="h-6 w-6" />,
    position: 'bottom'
  },
  {
    id: 'quiz',
    title: 'Quiz adaptatifs',
    description: 'Testez vos connaissances avec nos quiz qui s\'adaptent à votre niveau. Plus vous progressez, plus les questions deviennent pertinentes.',
    target: 'quiz-link',
    icon: <BrainCircuit className="h-6 w-6" />,
    position: 'bottom'
  },
  {
    id: 'practice',
    title: 'Section Pratique',
    description: 'Accédez aux outils interactifs : cas cliniques, auscultation, et simulateur de dispositifs d\'inhalation pour une pratique immersive.',
    target: 'auscultation-link',
    icon: <Stethoscope className="h-6 w-6" />,
    position: 'bottom'
  },
  {
    id: 'badges',
    title: 'Système de badges',
    description: 'Gagnez des badges en complétant des modules, réussissant des quiz et atteignant des objectifs. Suivez votre progression !',
    target: 'badges-link',
    icon: <Award className="h-6 w-6" />,
    position: 'bottom'
  },
  {
    id: 'profile',
    title: 'Votre profil',
    description: 'Consultez votre progression, vos statistiques et vos accomplissements dans votre espace personnel.',
    target: 'profile-link',
    icon: <User className="h-6 w-6" />,
    position: 'bottom'
  },
  {
    id: 'complete',
    title: 'Prêt à commencer !',
    description: 'Vous connaissez maintenant les fonctionnalités principales. Commencez votre apprentissage dès maintenant !',
    icon: <CheckCircle className="h-8 w-8" />,
    position: 'center'
  }
];

const mobileOnboardingSteps: OnboardingStep[] = [
  {
    id: 'welcome',
    title: 'Bienvenue sur Aethera !',
    description: 'Découvrez la plateforme d\'apprentissage interactive dédiée à l\'asthme. Commencez votre parcours d\'apprentissage dès maintenant !',
    icon: <Star className="h-8 w-8" />,
    position: 'center'
  },
  {
    id: 'modules-mobile',
    title: 'Modules d\'apprentissage',
    description: 'Explorez les modules structurés ci-dessous. Chaque module couvre un aspect spécifique de l\'asthme avec du contenu interactif.',
    target: 'modules-section',
    icon: <BookOpen className="h-6 w-6" />,
    position: 'bottom'
  },
  {
    id: 'activity-mobile',
    title: 'Activités recommandées',
    description: 'Découvrez les différentes activités : quiz adaptatifs, cas cliniques, et outils d\'auscultation pour une pratique complète.',
    target: 'activity-section',
    icon: <BrainCircuit className="h-6 w-6" />,
    position: 'bottom'
  },
  {
    id: 'navigation-mobile',
    title: 'Navigation mobile',
    description: 'Utilisez le menu en bas de l\'écran pour naviguer entre les différentes sections de la plateforme.',
    target: 'mobile-nav',
    icon: <Menu className="h-6 w-6" />,
    position: 'top'
  },
  {
    id: 'complete-mobile',
    title: 'Tout est prêt !',
    description: 'Vous pouvez maintenant commencer votre apprentissage. Explorez les modules et testez vos connaissances !',
    icon: <CheckCircle className="h-8 w-8" />,
    position: 'center'
  }
];

interface OnboardingOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
}

export function OnboardingOverlay({ isOpen, onClose, onComplete }: OnboardingOverlayProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [targetElement, setTargetElement] = useState<HTMLElement | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  const onboardingSteps = isMobile ? mobileOnboardingSteps : desktopOnboardingSteps;
  const step = onboardingSteps[currentStep];
  const progress = ((currentStep + 1) / onboardingSteps.length) * 100;

  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);
    
    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);

  useEffect(() => {
    if (step.target) {
      const element = document.querySelector(`[data-onboarding="${step.target}"]`) as HTMLElement;
      setTargetElement(element);
      
      if (element) {
        const isMobile = window.innerWidth < 768;
        if (isMobile) {
          // On mobile, scroll to show the element with more space for tooltip
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    } else {
      setTargetElement(null);
      // For center-positioned steps on mobile, scroll to top for immediate visibility
      if (step.position === 'center' && window.innerWidth < 768) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }, [currentStep, step.target, step.position]);

  const handleNext = () => {
    const steps = isMobile ? mobileOnboardingSteps : desktopOnboardingSteps;
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = () => {
    onComplete();
    onClose();
  };

  const handleSkip = () => {
    onClose();
  };

  const getTooltipPosition = () => {
    if (!targetElement || step.position === 'center') return {};

    const rect = targetElement.getBoundingClientRect();
    const scrollY = window.scrollY;
    const scrollX = window.scrollX;
    const isMobile = window.innerWidth < 768;
    const viewportHeight = window.innerHeight;
    const viewportWidth = window.innerWidth;

    let position = {};

    switch (step.position) {
      case 'bottom':
        if (isMobile) {
          // On mobile, position below target with full width
          position = {
            top: rect.bottom + scrollY + 20,
            left: 16,
            right: 16,
            transform: 'none'
          };
        } else {
          position = {
            top: rect.bottom + scrollY + 20,
            left: rect.left + scrollX + (rect.width / 2),
            transform: 'translateX(-50%)'
          };
        }
        break;
      case 'top':
        if (isMobile) {
          // On mobile, position above target with full width
          position = {
            top: Math.max(rect.top + scrollY - 200, 20),
            left: 16,
            right: 16,
            transform: 'none'
          };
        } else {
          position = {
            top: rect.top + scrollY - 20,
            left: rect.left + scrollX + (rect.width / 2),
            transform: 'translateX(-50%) translateY(-100%)'
          };
        }
        break;
      case 'left':
        position = {
          top: rect.top + scrollY + (rect.height / 2),
          left: isMobile ? 16 : rect.left + scrollX - 20,
          right: isMobile ? 16 : 'auto',
          transform: isMobile ? 'translateY(-50%)' : 'translateX(-100%) translateY(-50%)'
        };
        break;
      case 'right':
        position = {
          top: rect.top + scrollY + (rect.height / 2),
          left: isMobile ? 16 : rect.right + scrollX + 20,
          right: isMobile ? 16 : 'auto',
          transform: isMobile ? 'translateY(-50%)' : 'translateY(-50%)'
        };
        break;
      default:
        return {};
    }

    return position;
  };

  const getHighlightStyle = () => {
    if (!targetElement) return {};

    const rect = targetElement.getBoundingClientRect();
    const scrollY = window.scrollY;
    const scrollX = window.scrollX;

    return {
      top: rect.top + scrollY - 8,
      left: rect.left + scrollX - 8,
      width: rect.width + 16,
      height: rect.height + 16
    };
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50"
      >
        {/* Highlight target element */}
        {targetElement && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute bg-transparent border-2 border-blue-400 rounded-lg shadow-2xl"
            style={{
              ...getHighlightStyle(),
              boxShadow: '0 0 0 9999px rgba(0, 0, 0, 0.5), 0 0 20px rgba(59, 130, 246, 0.5)',
              zIndex: 51
            }}
          />
        )}

        {/* Tooltip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className={`absolute ${step.position === 'center' ? (window.innerWidth < 768 ? 'inset-x-0 top-0 flex justify-center pt-4' : 'inset-0 flex items-center justify-center') : ''} z-[60]`}
          style={step.position !== 'center' ? getTooltipPosition() : {}}
        >
          <Card className={`bg-white shadow-2xl border-0 ${step.position === 'center' ? 'w-full max-w-md mx-4' : window.innerWidth < 768 ? 'w-auto' : 'w-80'} relative z-[60]`}>
            <CardContent className="p-6">
              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-neutral-600">
                    Étape {currentStep + 1} sur {onboardingSteps.length}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleSkip}
                    className="h-8 w-8 p-0"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                <Progress value={progress} className="h-2" />
              </div>

              {/* Content */}
              <div className="text-center mb-6">
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-full">
                    {step.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-neutral-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-neutral-600 leading-relaxed">
                  {step.description}
                </p>
              </div>



              {/* Navigation */}
              <div className="flex justify-between items-center">
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={currentStep === 0}
                  className="flex items-center"
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Précédent
                </Button>

                <Button
                  onClick={handleNext}
                  className="flex items-center bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                >
                  {currentStep === (isMobile ? mobileOnboardingSteps : desktopOnboardingSteps).length - 1 ? (
                    <>
                      Terminer
                      <CheckCircle className="h-4 w-4 ml-2" />
                    </>
                  ) : (
                    <>
                      Suivant
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </>
                  )}
                </Button>
              </div>

              {/* Skip option */}
              {currentStep < (isMobile ? mobileOnboardingSteps : desktopOnboardingSteps).length - 1 && (
                <div className="text-center mt-4">
                  <Button
                    variant="link"
                    onClick={handleSkip}
                    className="text-neutral-500 text-sm"
                  >
                    Passer le tutoriel
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}