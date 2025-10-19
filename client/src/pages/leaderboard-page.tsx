import { DesktopNavigation } from "@/components/ui/DesktopNavigation";
import { MobileNavigation } from "@/components/ui/MobileNavigation";
import { useAuth } from "@/hooks/use-auth";
import { useQuery } from "@tanstack/react-query";
import { User } from "@shared/schema";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Loader2, Trophy, Users, BookOpen } from "lucide-react";

export default function LeaderboardPage() {
  const { user } = useAuth();
  
  // Fetch top users
  const { data: topUsers, isLoading } = useQuery<User[]>({
    queryKey: ["/api/leaderboard"],
  });
  
  // Find the current user's rank
  const currentUserRank = topUsers?.findIndex(u => u.id === user?.id) ?? -1;
  
  return (
    <div className="flex flex-col min-h-screen bg-pattern text-neutral-800">
      <DesktopNavigation />
      
      <main className="flex-1 pt-6 pb-20 md:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-heading font-bold text-neutral-900">Classement</h1>
            <p className="mt-2 text-lg text-neutral-600">Découvrez les meilleurs étudiants d'Aethera</p>
          </div>
          
          <div className="mb-8"></div>
            
            {isLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
          ) : topUsers && topUsers.length > 0 ? (
            <>
              {/* Top 3 users podium */}
              <div className="flex flex-col md:flex-row justify-center items-end mb-12 gap-4">
                {/* 2nd place */}
                {topUsers.length > 1 && (
                  <div className="flex flex-col items-center order-2 md:order-1">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-secondary text-white flex items-center justify-center text-xl font-bold mb-2">
                      {topUsers[1].firstName.charAt(0)}{topUsers[1].lastName.charAt(0)}
                    </div>
                    <div className="w-full bg-secondary h-28 rounded-t-lg px-4 pt-6 pb-4 flex flex-col items-center">
                      <Badge className="bg-white text-secondary mb-1">2ème</Badge>
                      <span className="font-medium text-white text-center">{topUsers[1].firstName} {topUsers[1].lastName}</span>
                      <span className="text-white text-sm opacity-90">{topUsers[1].xpPoints} XP</span>
                    </div>
                  </div>
                )}
                
                {/* 1st place */}
                <div className="flex flex-col items-center order-1 md:order-2 z-10">
                  <div className="w-14 h-14 bg-accent text-white rounded-full flex items-center justify-center mb-1">
                    <Trophy className="w-8 h-8" />
                  </div>
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-primary text-white flex items-center justify-center text-2xl font-bold mb-2">
                    {topUsers[0].firstName.charAt(0)}{topUsers[0].lastName.charAt(0)}
                  </div>
                  <div className="w-full bg-primary h-36 rounded-t-lg px-4 pt-6 pb-4 flex flex-col items-center">
                    <Badge className="bg-white text-primary mb-1">1er</Badge>
                    <span className="font-medium text-white text-center">{topUsers[0].firstName} {topUsers[0].lastName}</span>
                    <span className="text-white text-sm opacity-90">{topUsers[0].xpPoints} XP</span>
                    <span className="text-xs text-white opacity-75 mt-1">{topUsers[0].level}</span>
                  </div>
                </div>
                
                {/* 3rd place */}
                {topUsers.length > 2 && (
                  <div className="flex flex-col items-center order-3">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-accent text-white flex items-center justify-center text-xl font-bold mb-2">
                      {topUsers[2].firstName.charAt(0)}{topUsers[2].lastName.charAt(0)}
                    </div>
                    <div className="w-full bg-accent h-24 rounded-t-lg px-4 pt-6 pb-4 flex flex-col items-center">
                      <Badge className="bg-white text-accent mb-1">3ème</Badge>
                      <span className="font-medium text-white text-center">{topUsers[2].firstName} {topUsers[2].lastName}</span>
                      <span className="text-white text-sm opacity-90">{topUsers[2].xpPoints} XP</span>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Leaderboard table */}
              <Card>
                <CardContent className="p-0">
                  <div className="divide-y divide-neutral-200">
                    <div className="grid grid-cols-12 p-4 bg-neutral-50 font-medium text-sm text-neutral-500">
                      <div className="col-span-1 text-center">Rang</div>
                      <div className="col-span-5 md:col-span-6">Étudiant</div>
                      <div className="col-span-3 md:col-span-2 text-center">Niveau</div>
                      <div className="col-span-3 text-center">XP</div>
                    </div>
                    
                    {topUsers.slice(0, 10).map((leaderUser, index) => (
                      <div 
                        key={leaderUser.id} 
                        className={`grid grid-cols-12 p-4 ${leaderUser.id === user?.id ? 'bg-primary bg-opacity-5' : ''}`}
                      >
                        <div className="col-span-1 flex justify-center">
                          {index < 3 ? (
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                              index === 0 ? 'bg-primary text-white' : 
                              index === 1 ? 'bg-secondary text-white' : 
                              'bg-accent text-white'
                            }`}>
                              {index + 1}
                            </div>
                          ) : (
                            <span className="text-neutral-500">{index + 1}</span>
                          )}
                        </div>
                        <div className="col-span-5 md:col-span-6 flex items-center">
                          <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold mr-3">
                            {leaderUser.firstName.charAt(0)}{leaderUser.lastName.charAt(0)}
                          </div>
                          <div>
                            <span className="font-medium">{leaderUser.firstName} {leaderUser.lastName}</span>
                            <p className="text-xs text-neutral-500">{leaderUser.yearOfStudy === 8 ? 'Médecin' : `${leaderUser.yearOfStudy}ème année`}</p>
                          </div>
                          {leaderUser.id === user?.id && (
                            <Badge className="ml-2 bg-primary bg-opacity-10 text-primary">Vous</Badge>
                          )}
                        </div>
                        <div className="col-span-3 md:col-span-2 flex items-center justify-center">
                          <Badge variant="outline" className="bg-neutral-50">
                            {leaderUser.level}
                          </Badge>
                        </div>
                        <div className="col-span-3 flex items-center justify-center font-medium">
                          {leaderUser.xpPoints} XP
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
              
              {/* Current user position if not in top 10 */}
              {currentUserRank > 9 && user && (
                <div className="mt-6">
                  <div className="text-center text-sm text-neutral-500 mb-4">⋯</div>
                  <Card>
                    <CardContent className="p-0">
                      <div className="grid grid-cols-12 p-4 bg-primary bg-opacity-5">
                        <div className="col-span-1 text-center">{currentUserRank + 1}</div>
                        <div className="col-span-5 md:col-span-6 flex items-center">
                          <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold mr-3">
                            {user.firstName.charAt(0)}{user.lastName.charAt(0)}
                          </div>
                          <div>
                            <span className="font-medium">{user.firstName} {user.lastName}</span>
                            <p className="text-xs text-neutral-500">{user.yearOfStudy === 8 ? 'Médecin' : `${user.yearOfStudy}ème année`}</p>
                          </div>
                          <Badge className="ml-2 bg-primary bg-opacity-10 text-primary">Vous</Badge>
                        </div>
                        <div className="col-span-3 md:col-span-2 flex items-center justify-center">
                          <Badge variant="outline" className="bg-neutral-50">
                            {user.level}
                          </Badge>
                        </div>
                        <div className="col-span-3 flex items-center justify-center font-medium">
                          {user.xpPoints} XP
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </>
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <Users className="h-12 w-12 mx-auto text-neutral-400 mb-4" />
                <h3 className="text-lg font-medium mb-2">Aucun classement disponible</h3>
                <p className="text-neutral-600 mb-6">Le classement sera disponible une fois que plus d'étudiants seront actifs sur la plateforme.</p>
                <Button>Inviter des camarades</Button>
              </CardContent>
            </Card>
          )}
          
          <div className="bg-white rounded-lg p-6 shadow-md mt-8">
            <h2 className="text-xl font-heading font-semibold mb-4">Comment améliorer votre classement ?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col">
                <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-full flex items-center justify-center mb-3">
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-medium mb-2">Terminez les modules</h3>
                <p className="text-sm text-neutral-600">Complétez tous les modules disponibles pour gagner un maximum de points XP.</p>
              </div>
              
              <div className="flex flex-col">
                <div className="w-12 h-12 bg-secondary bg-opacity-10 rounded-full flex items-center justify-center mb-3">
                  <span className="material-icons text-secondary">psychology</span>
                </div>
                <h3 className="font-medium mb-2">Résolvez des cas cliniques</h3>
                <p className="text-sm text-neutral-600">Les cas cliniques complexes offrent davantage de points XP lorsqu'ils sont résolus avec succès.</p>
              </div>
              
              <div className="flex flex-col">
                <div className="w-12 h-12 bg-accent bg-opacity-10 rounded-full flex items-center justify-center mb-3">
                  <span className="material-icons text-accent">emoji_events</span>
                </div>
                <h3 className="font-medium mb-2">Participez activement</h3>
<p className="text-sm text-neutral-600">Restez actif sur la plateforme pour maximiser vos points XP et améliorer votre classement.</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <MobileNavigation />
    </div>
  );
}
