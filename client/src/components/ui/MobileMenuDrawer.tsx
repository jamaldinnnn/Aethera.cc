import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/use-auth";
import { Link, useLocation } from "wouter";
import { 
  Home, 
  BookOpen, 
  BrainCircuit, 
  Stethoscope, 
  Trophy, 
  User, 
  FlaskConical, 
  GraduationCap, 
  ChevronRight, 
  X, 
  LogOut,
  Menu,
  Pill
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type MenuItemProps = {
  icon: React.ReactNode;
  label: string;
  href: string;
  isActive: boolean;
  onClick: () => void;
};

const MenuItem = ({ icon, label, href, isActive, onClick }: MenuItemProps) => (
  <div 
    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
      isActive ? "bg-primary text-white" : "hover:bg-primary/10"
    }`}
    onClick={() => {
      onClick();
      window.location.href = href;
    }}
  >
    <div className="flex-shrink-0">
      {icon}
    </div>
    <span className="font-medium">{label}</span>
    {isActive && (
      <ChevronRight className="ml-auto h-5 w-5" />
    )}
  </div>
);

export function MobileMenuDrawer() {
  const [location] = useLocation();
  const { user, logoutMutation } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  
  // Empêcher le défilement du corps lorsque le tiroir est ouvert
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);
  
  const handleLogout = () => {
    logoutMutation.mutate();
    setIsOpen(false);
  };
  
  const closeDrawer = () => setIsOpen(false);
  
  const menu = [
    { 
      icon: <Home className={`h-5 w-5 ${location === "/" ? "text-white" : ""}`} />, 
      label: "Accueil", 
      href: "/" 
    },
    { 
      icon: <BookOpen className={`h-5 w-5 ${location.includes("/modules") ? "text-white" : ""}`} />, 
      label: "Modules", 
      href: "/modules" 
    },
    { 
      icon: <BrainCircuit className={`h-5 w-5 ${location === "/etudes-de-cas" ? "text-white" : ""}`} />, 
      label: "Cas cliniques", 
      href: "/etudes-de-cas" 
    },
    { 
      icon: <Stethoscope className={`h-5 w-5 ${location === "/auscultation" ? "text-white" : ""}`} />, 
      label: "Auscultation", 
      href: "/auscultation" 
    },
    { 
      icon: <FlaskConical className={`h-5 w-5 ${location === "/quiz-adaptatif" ? "text-white" : ""}`} />, 
      label: "Quiz adaptatif", 
      href: "/quiz-adaptatif" 
    },
    { 
      icon: <GraduationCap className={`h-5 w-5 ${location === "/flashcards" ? "text-white" : ""}`} />, 
      label: "Flashcards", 
      href: "/flashcards" 
    },
    { 
      icon: <Pill className={`h-5 w-5 ${location === "/dispositifs-inhalation" ? "text-white" : ""}`} />, 
      label: "Dispositifs d'inhalation", 
      href: "/dispositifs-inhalation" 
    },
    { 
      icon: <Trophy className={`h-5 w-5 ${location === "/classement" ? "text-white" : ""}`} />, 
      label: "Classement", 
      href: "/classement" 
    },
    { 
      icon: <User className={`h-5 w-5 ${location === "/profil" ? "text-white" : ""}`} />, 
      label: "Profil", 
      href: "/profil" 
    }
  ];

  return (
    <>
      {/* Bouton fixe pour ouvrir le menu */}
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 rounded-full bg-primary shadow-lg p-3 text-white hover:bg-primary-dark transition-colors duration-200"
        aria-label="Ouvrir le menu"
        data-onboarding="mobile-nav"
      >
        <Menu className="h-6 w-6" />
      </button>
      
      {/* Overlay + Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={closeDrawer}
              className="fixed inset-0 bg-black z-40"
            />
            
            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 w-3/4 max-w-xs bg-white z-50 shadow-2xl overflow-y-auto flex flex-col"
            >
              <div className="flex items-center justify-between p-4 border-b">
                <div className="flex items-center">
                  <img src="/images/aethera.svg" alt="Aethera Logo" className="h-8 w-8" />
                  <span className="ml-2 font-heading font-bold">Aethera</span>
                </div>
                <button
                  onClick={closeDrawer}
                  className="p-2 rounded-full hover:bg-gray-100"
                  aria-label="Fermer le menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              
              {user && (
                <div className="p-4 border-b bg-gray-50">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-medium">
                      {user.firstName?.substring(0, 1) || 'U'}
                    </div>
                    <div>
                      <p className="font-medium">{user.firstName} {user.lastName}</p>
                      <p className="text-sm text-gray-500">{user.level}</p>
                    </div>
                  </div>
                </div>
              )}
              
              <div className="flex-1 p-2">
                <nav className="space-y-1">
                  {menu.map((item) => (
                    <MenuItem
                      key={item.href}
                      icon={item.icon}
                      label={item.label}
                      href={item.href}
                      isActive={location === item.href || (item.href !== "/" && location.includes(item.href))}
                      onClick={closeDrawer}
                    />
                  ))}
                </nav>
              </div>
              
              {user && (
                <div className="p-4 border-t mt-auto">
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-4 py-3 w-full text-left rounded-lg text-red-600 hover:bg-red-50 transition-colors duration-200"
                  >
                    <LogOut className="h-5 w-5" />
                    <span className="font-medium">Déconnexion</span>
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}