import { DesktopNavigation } from "@/components/ui/DesktopNavigation";
import { MobileNavigation } from "@/components/ui/MobileNavigation";
import { AdaptiveQuiz } from "@/components/ui/AdaptiveQuiz";
import { motion } from "framer-motion";

export default function AdaptiveQuizPage() {
  return (
    <div className="flex flex-col min-h-screen bg-pattern text-neutral-800">
      <DesktopNavigation />
      
      <main className="flex-1 pt-6 pb-20 md:pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-3xl font-heading font-bold text-neutral-900">Quiz Adaptatif</h1>
            <p className="mt-2 text-lg text-neutral-600">
              Testez vos connaissances sur l'asthme avec un quiz qui s'adapte à votre niveau.
              Plus vous répondez correctement, plus les questions deviennent difficiles.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <AdaptiveQuiz />
          </motion.div>
        </div>
      </main>
      
      <MobileNavigation />
    </div>
  );
}