import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle, Home, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { DesktopNavigation } from "@/components/ui/DesktopNavigation";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex flex-col bg-gradient-modules text-neutral-800 mobile-nav-padding">
      <DesktopNavigation />
      
      <div className="flex-1 flex items-center justify-center p-4">
        <Card className="w-full max-w-md mx-4 border-none shadow-lg">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center mb-6">
              <AlertCircle className="h-16 w-16 text-red-500 mb-4" />
              <h1 className="text-3xl font-heading font-bold text-neutral-900">Page introuvable</h1>
              <p className="mt-2 text-neutral-600">
                La page que vous cherchez n'existe pas ou a été déplacée.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 mt-6">
              <Link href="/">
                <Button className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white">
                  <Home className="h-4 w-4" />
                  <span>Retour à l'accueil</span>
                </Button>
              </Link>
              <Button variant="outline" className="w-full flex items-center justify-center gap-2" onClick={() => window.history.back()}>
                <ArrowLeft className="h-4 w-4" />
                <span>Retour en arrière</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
      
    </div>
  );
}
