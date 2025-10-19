import { useAuth } from "@/hooks/use-auth";
import { DesktopNavigation } from "@/components/ui/DesktopNavigation";
import { MobileNavigation } from "@/components/ui/MobileNavigation";
import { useQuery } from "@tanstack/react-query";
import { Module, UserProgress } from "@shared/schema";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Loader2, Clock, MessageSquareText, CheckCircle } from "lucide-react";

export default function ModulesPage() {
  const { user } = useAuth();
  
  const { data: modules, isLoading: isLoadingModules } = useQuery<Module[]>({
    queryKey: ["/api/modules"],
  });
  
  const { data: progress, isLoading: isLoadingProgress } = useQuery<UserProgress[]>({
    queryKey: ["/api/user-progress"],
    refetchOnMount: true,
    staleTime: 0, // Toujours récupérer les données fraîches
  });
  
  const isLoading = isLoadingModules || isLoadingProgress;
  
  return (
    <div className="flex flex-col min-h-screen bg-gradient-modules text-neutral-800 mobile-nav-padding">
      <DesktopNavigation />
      
      <main className="flex-1 pt-6 pb-20 md:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-heading font-bold text-neutral-900">Modules d'apprentissage</h1>
            <p className="mt-2 text-lg text-neutral-600">Explorez nos modules complets sur l'asthme, de la physiopathologie à la gestion clinique.</p>
          </div>
          
          {isLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {modules?.map((module) => {
                const moduleProgress = progress?.find(p => p.moduleId === module.id);
                const progressValue = moduleProgress?.progress || 0;
                const isCompleted = moduleProgress?.completed || false;
                
                return (
                  <div key={module.id} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
                    <div className="h-3 bg-primary"></div>
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="font-heading font-semibold text-xl">{module.title}</h3>
                        <span className="bg-primary-light text-primary px-2 py-1 rounded text-xs">Module {module.order}</span>
                      </div>
                      <p className="text-neutral-600 mb-6">{module.description}</p>
                      
                      <div className="flex justify-between items-center text-sm mb-4">
                        <span className="flex items-center text-neutral-500">
                          <Clock className="h-4 w-4 mr-1" />
                          {module.duration} de contenu
                        </span>
                        <span className="flex items-center text-neutral-500">
                          <MessageSquareText className="h-4 w-4 mr-1" />
                          {module.quizCount} quiz
                        </span>
                      </div>
                      
                      <div className="mb-2 flex justify-between text-xs">
                        <span>Progression</span>
                        <span className="font-medium">{progressValue}%</span>
                      </div>
                      <div className="mb-5 bg-neutral-100 rounded-full h-2.5">
                        <div 
                          className={`h-2.5 rounded-full ${isCompleted ? 'bg-secondary' : 'bg-primary'}`} 
                          style={{ width: `${progressValue}%` }}
                        ></div>
                      </div>
                      
                      <div className="mt-6">
                        <Link href={`/modules/${module.id}`}>
                          <Button className="w-full bg-primary hover:bg-primary-dark text-white py-2 rounded-md text-sm font-medium transition duration-300">
                            {isCompleted ? 'Revisite' : progressValue > 0 ? 'Continuer' : 'Commencer'}
                          </Button>
                        </Link>
                      </div>
                      
                      {isCompleted && (
                        <div className="mt-3 text-center">
                          <span className="inline-flex items-center text-sm text-secondary">
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Module complété
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          
          <div className="mt-12 bg-neutral-100 rounded-lg p-6">
            <h2 className="text-xl font-heading font-semibold mb-4">Votre progression globale</h2>
            
            {isLoading ? (
              <div className="flex justify-center py-4">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : (
              <>
                <div className="mb-2 flex justify-between">
                  <span className="text-sm font-medium">Modules complétés</span>
                  <span className="text-sm font-medium">
                    {progress?.filter(p => p.completed).length || 0} / {modules?.length || 0}
                  </span>
                </div>
                <div className="mb-6 bg-white rounded-full h-2.5">
                  <div 
                    className="bg-secondary h-2.5 rounded-full" 
                    style={{ 
                      width: `${modules && modules.length > 0 ? 
                        ((progress?.filter(p => p.completed).length || 0) / modules.length) * 100 : 0}%` 
                    }}
                  ></div>
                </div>
                
                <p className="text-sm text-neutral-600">
                  Continuez à apprendre pour débloquer des badges et monter en niveau dans votre parcours sur l'asthme.
                </p>
              </>
            )}
          </div>
        </div>
      </main>
      
      <MobileNavigation />
    </div>
  );
}
