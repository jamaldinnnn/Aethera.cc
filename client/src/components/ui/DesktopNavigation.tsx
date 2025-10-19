import { useLocation } from 'wouter';
import { Link } from 'wouter';
import { useAuth } from '@/hooks/use-auth';
import { Button } from './button';
import { LogOut, User, Layers, Box, BrainCircuit, Award, Pill, Trophy } from 'lucide-react';

export function DesktopNavigation() {
  const [location] = useLocation();
  const { user, logoutMutation } = useAuth();
  
  const handleLogout = () => {
    logoutMutation.mutate();
  };
  
  return (
    <header className="hidden md:block bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center">
              <img src="/images/aethera.svg" alt="Aethera Logo" className="h-10 w-10" />
              <span className="ml-2 font-heading font-bold text-primary text-xl">Aethera</span>
            </div>
            <nav className="ml-10 flex items-center space-x-8" data-onboarding="nav">
              <Link href="/" className={`px-1 py-2 text-sm font-medium ${location === '/' ? 'text-primary border-b-2 border-primary' : 'text-neutral-600 hover:text-primary'}`}>
                Accueil
              </Link>
              <Link href="/modules" data-onboarding="modules-link" className={`px-1 py-2 text-sm font-medium ${location.startsWith('/modules') ? 'text-primary border-b-2 border-primary' : 'text-neutral-600 hover:text-primary'}`}>
                Modules
              </Link>
              <Link href="/outils-interactifs" data-onboarding="auscultation-link" className={`px-1 py-2 text-sm font-medium ${location.startsWith('/outils-interactifs') ? 'text-primary border-b-2 border-primary' : 'text-neutral-600 hover:text-primary'}`}>
                Pratique
              </Link>

              <Link href="/quiz-adaptatif" data-onboarding="quiz-link" className={`flex items-center px-1 py-2 text-sm font-medium ${location === '/quiz-adaptatif' ? 'text-primary border-b-2 border-primary' : 'text-neutral-600 hover:text-primary'}`}>
                <BrainCircuit className="mr-1 h-4 w-4" />
                Quiz Adaptatif
              </Link>
              <Link href="/flashcards" className={`flex items-center px-1 py-2 text-sm font-medium ${location === '/flashcards' ? 'text-primary border-b-2 border-primary' : 'text-neutral-600 hover:text-primary'}`}>
                <Layers className="mr-1 h-4 w-4" />
                Flashcards
              </Link>
              <Link href="/badges" data-onboarding="badges-link" className={`flex items-center px-1 py-2 text-sm font-medium ${location === '/badges' ? 'text-primary border-b-2 border-primary' : 'text-neutral-600 hover:text-primary'}`}>
                <Award className="mr-1 h-4 w-4" />
                Badges
              </Link>
              <Link href="/classement" className={`flex items-center px-1 py-2 text-sm font-medium ${location === '/classement' ? 'text-primary border-b-2 border-primary' : 'text-neutral-600 hover:text-primary'}`}>
                <Trophy className="mr-1 h-4 w-4" />
                Classement
              </Link>

            </nav>
          </div>
          {user ? (
            <div className="flex items-center">
              <Link href="/profil" data-onboarding="profile-link" className="flex items-center mr-4 text-sm text-neutral-600 hover:text-primary">
                <User className="mr-2 h-4 w-4" />
                {user.firstName} {user.lastName}
              </Link>
              <Button variant="outline" size="sm" onClick={handleLogout} className="flex items-center">
                <LogOut className="mr-1 h-4 w-4" />
                Déconnexion
              </Button>
            </div>
          ) : (
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Link href="/auth">
                  <Button variant="default" size="sm" className="mr-3">
                    Connexion
                  </Button>
                </Link>
                <Link href="/auth">
                  <Button variant="outline" size="sm">
                    Inscription
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
