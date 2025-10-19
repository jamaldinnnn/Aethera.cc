import { useLocation } from 'wouter';
import { Link } from 'wouter';
import { Home, Book, Layers, User, Trophy, BrainCircuit, Library, Pill } from 'lucide-react';

export function MobileNavigation() {
  const [location] = useLocation();
  
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white shadow-lg border-t border-neutral-200 z-50">
      <div className="grid grid-cols-5 py-1">
        <Link href="/" className={`flex flex-col items-center py-2 px-1 ${location === '/' ? 'text-primary' : 'text-neutral-600'}`}>
          <Home className="h-5 w-5" />
          <span className="text-xs mt-1">Accueil</span>
        </Link>
        
        <Link href="/modules" className={`flex flex-col items-center py-2 px-1 ${location.startsWith('/modules') ? 'text-primary' : 'text-neutral-600'}`}>
          <Book className="h-5 w-5" />
          <span className="text-xs mt-1">Modules</span>
        </Link>

        <Link href="/flashcards" className={`flex flex-col items-center py-2 px-1 ${location === '/flashcards' ? 'text-primary' : 'text-neutral-600'}`}>
          <Layers className="h-5 w-5" />
          <span className="text-xs mt-1">Cartes</span>
        </Link>
        
        <Link href="/quiz-adaptatif" className={`flex flex-col items-center py-2 px-1 ${location === '/quiz-adaptatif' ? 'text-primary' : 'text-neutral-600'}`}>
          <BrainCircuit className="h-5 w-5" />
          <span className="text-xs mt-1">Quiz</span>
        </Link>
        
        <Link href="/profil" className={`flex flex-col items-center py-2 px-1 ${location === '/profil' ? 'text-primary' : 'text-neutral-600'}`}>
          <User className="h-5 w-5" />
          <span className="text-xs mt-1">Profil</span>
        </Link>
      </div>
    </nav>
  );
}
