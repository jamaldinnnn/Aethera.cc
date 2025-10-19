import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import HomePage from "@/pages/home-page";
import AuthPage from "@/pages/auth-page";
import ModulesPage from "@/pages/modules-page";
import ModuleDetailPage from "@/pages/module-detail-page";
import ImprovedModulePage from "@/pages/improved-module-page";
import InteractiveToolsPage from "@/pages/interactive-tools-page";
import AuscultationPage from "@/pages/auscultation-page";
import CaseSimulatorPage from "@/pages/case-simulator-page";
import ImprovedCasePage from "@/pages/improved-case-page";
import CaseStudyPage from "@/pages/case-study-page";
import SimpleCaseStudy from "@/pages/simple-case-study";
import ProfilePage from "@/pages/profile-page";
import LeaderboardPage from "@/pages/leaderboard-page";
import FlashcardsPage from "@/pages/flashcards-page";
import BadgesPage from "@/pages/badges-page";
import AdaptiveQuizPage from "@/pages/adaptive-quiz-page";
import InhalationDevicesPage from "@/pages/inhalation-devices-page";
import PresentationPage from "@/pages/presentation-page";
import { ProtectedRoute } from "./lib/protected-route";
import { AuthProvider } from "./hooks/use-auth";
import { MobileMenuDrawer } from "./components/ui/MobileMenuDrawer";

function Router() {
  return (
    <Switch>
      <Route path="/auth" component={AuthPage} />
      
      <ProtectedRoute path="/" component={() => (
        <div className="page-transition">
          <HomePage />
        </div>
      )} />
      
      <ProtectedRoute path="/modules" component={() => (
        <div className="page-transition">
          <ModulesPage />
        </div>
      )} />
      
      <ProtectedRoute path="/modules/:id" component={() => (
        <div className="page-transition">
          <ModuleDetailPage />
        </div>
      )} />
      
      <ProtectedRoute path="/modules-new/:id" component={() => (
        <div className="page-transition">
          <ImprovedModulePage />
        </div>
      )} />
      
      <ProtectedRoute path="/outils-interactifs" component={() => (
        <div className="page-transition">
          <InteractiveToolsPage />
        </div>
      )} />
      
      <ProtectedRoute path="/auscultation" component={() => (
        <div className="page-transition">
          <AuscultationPage />
        </div>
      )} />
      
      <ProtectedRoute path="/cas-cliniques" component={() => (
        <div className="page-transition">
          <SimpleCaseStudy />
        </div>
      )} />
      
      <ProtectedRoute path="/cas-cliniques-new" component={() => (
        <div className="page-transition">
          <ImprovedCasePage />
        </div>
      )} />
      
      <ProtectedRoute path="/etudes-de-cas" component={() => (
        <div className="page-transition">
          <SimpleCaseStudy />
        </div>
      )} />
      
      <ProtectedRoute path="/profil" component={() => (
        <div className="page-transition">
          <ProfilePage />
        </div>
      )} />
      
      <ProtectedRoute path="/classement" component={() => (
        <div className="page-transition">
          <LeaderboardPage />
        </div>
      )} />
      
      <ProtectedRoute path="/flashcards" component={() => (
        <div className="page-transition">
          <FlashcardsPage />
        </div>
      )} />
      
      <ProtectedRoute path="/badges" component={() => (
        <div className="page-transition">
          <BadgesPage />
        </div>
      )} />
      
      

      
      <ProtectedRoute path="/quiz-adaptatif" component={() => (
        <div className="page-transition">
          <AdaptiveQuizPage />
        </div>
      )} />
      
      <ProtectedRoute path="/dispositifs-inhalation" component={() => (
        <div className="page-transition">
          <InhalationDevicesPage />
        </div>
      )} />
      
      <Route path="/presentation" component={() => (
        <div className="page-transition">
          <PresentationPage />
        </div>
      )} />
      
      <Route>
        <div className="page-transition">
          <NotFound />
        </div>
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Router />
        <MobileMenuDrawer />
        <Toaster />
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
