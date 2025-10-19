import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth } from "./auth";
import { badgeService } from "./badge-service";
import { z } from "zod";
import { db } from "./db";
import { quizSessions } from "@shared/schema";
import { eq, and, count, isNotNull } from "drizzle-orm";

export async function registerRoutes(app: Express): Promise<Server> {
  // Setup authentication routes
  setupAuth(app);

  // ==== Modules API ====
  app.get("/api/modules", async (req, res) => {
    try {
      const modules = await storage.getModules();
      res.json(modules);
    } catch (error) {
      res.status(500).json({ message: "Erreur lors de la récupération des modules" });
    }
  });

  app.get("/api/modules/:id", async (req, res) => {
    try {
      const moduleId = parseInt(req.params.id);
      const module = await storage.getModuleById(moduleId);
      
      if (!module) {
        return res.status(404).json({ message: "Module non trouvé" });
      }
      
      // S'assurer que la définition des modules est correctement récupérée du client
      if (moduleId === 1) {
        // Pour le module 1, définir les chapitres disponibles
        const moduleData = {
          ...module,
          chapitres: [
            { id: "chapitre1", title: "Bases fondamentales", order: 1 },
            { id: "chapitre2", title: "Mécanismes inflammatoires", order: 2 },
            { id: "chapitre3", title: "Facteurs de risque et déclenchants", order: 3 },
            { id: "chapitre4", title: "Classification de la sévérité", order: 4 }
          ]
        };
        return res.json(moduleData);
      } else if (moduleId === 2) {
        // Pour le module 2, définir les chapitres disponibles
        const moduleData = {
          ...module,
          chapitres: [
            { id: "m2_chapitre1", title: "Symptômes et présentation clinique", order: 1 },
            { id: "m2_chapitre2", title: "Explorations et critères diagnostiques", order: 2 },
            { id: "m2_chapitre3", title: "Tests de provocation et explorations complémentaires", order: 3 }
          ]
        };
        return res.json(moduleData);
      } else if (moduleId === 3) {
        // Pour le module 3, définir les chapitres disponibles
        const moduleData = {
          ...module,
          chapitres: [
            { id: "m3_chapitre1", title: "Classes thérapeutiques et mécanismes d'action", order: 1 },
            { id: "m3_chapitre2", title: "Stratégies thérapeutiques et recommandations", order: 2 }
          ]
        };
        return res.json(moduleData);
      } else if (moduleId === 4) {
        // Pour le module 4, définir les chapitres disponibles
        const moduleData = {
          ...module,
          chapitres: [
            { id: "m4_chapitre1", title: "Exacerbations et prise en charge d'urgence", order: 1 },
            { id: "m4_chapitre2", title: "Surveillance et suivi du patient asthmatique", order: 2 }
          ]
        };
        return res.json(moduleData);
      } else if (moduleId === 5) {
        // Pour le module 5, définir les chapitres disponibles
        const moduleData = {
          ...module,
          chapitres: [
            { id: "m5_chapitre1", title: "Asthme et comorbidités", order: 1 },
            { id: "m5_chapitre2", title: "Populations spéciales et cas particuliers", order: 2 }
          ]
        };
        return res.json(moduleData);
      }
      
      res.json(module);
    } catch (error) {
      res.status(500).json({ message: "Erreur lors de la récupération du module" });
    }
  });

  // ==== User Progress API ====
  app.get("/api/user-progress", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const userId = req.user!.id;
      const progress = await storage.getUserProgress(userId);
      res.json(progress);
    } catch (error) {
      res.status(500).json({ message: "Erreur lors de la récupération de votre progression" });
    }
  });

  // Ajout de l'endpoint PATCH pour la mise à jour de la progression par moduleId
  app.get("/api/progress/:moduleId", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const moduleId = parseInt(req.params.moduleId);
      const userId = req.user!.id;
      
      const allProgress = await storage.getUserProgress(userId);
      const moduleProgress = allProgress.find(p => p.moduleId === moduleId);
      
      res.json(moduleProgress || { userId, moduleId, progress: 0, completed: false });
    } catch (error) {
      console.error("Erreur récupération progress:", error);
      res.status(500).json({ message: "Erreur lors de la récupération de la progression du module" });
    }
  });
  
  app.patch("/api/progress/:moduleId", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const moduleId = parseInt(req.params.moduleId);
      const schema = z.object({
        progress: z.number().min(0).max(100),
      });
      
      const { progress } = schema.parse(req.body);
      const userId = req.user!.id;
      
      console.log(`Mise à jour de la progression: userId=${userId}, moduleId=${moduleId}, progress=${progress}`);
      const updatedProgress = await storage.updateUserProgress(userId, moduleId, progress);
      res.json(updatedProgress);
    } catch (error) {
      console.error("Erreur mise à jour progress:", error);
      res.status(400).json({ message: "Données invalides pour la mise à jour de la progression" });
    }
  });

  app.post("/api/user-progress", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const schema = z.object({
        moduleId: z.number(),
        progress: z.number().min(0).max(100),
      });
      
      const { moduleId, progress } = schema.parse(req.body);
      const userId = req.user!.id;
      
      const updatedProgress = await storage.updateUserProgress(userId, moduleId, progress);
      res.json(updatedProgress);
    } catch (error) {
      res.status(400).json({ message: "Données invalides pour la mise à jour de la progression" });
    }
  });

  // Route pour marquer un module comme terminé (ancienne version)
  app.post("/api/complete-module", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const schema = z.object({
        moduleId: z.number(),
      });
      
      const { moduleId } = schema.parse(req.body);
      const userId = req.user!.id;
      
      const completedProgress = await storage.completeModule(userId, moduleId);
      
      // Award XP for completing the module
      const module = await storage.getModuleById(moduleId);
      if (module) {
        const xpReward = module.quizCount * 20; // Each quiz gives 20 XP on average
        await storage.updateUserXP(userId, xpReward);
      }
      
      res.json(completedProgress);
    } catch (error) {
      res.status(400).json({ message: "Données invalides pour marquer le module comme terminé" });
    }
  });
  
  // Route pour marquer un module comme terminé (nouvelle version)
  app.post("/api/modules/:moduleId/complete", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const moduleId = parseInt(req.params.moduleId);
      if (isNaN(moduleId)) {
        return res.status(400).json({ message: "ID de module invalide" });
      }
      
      const userId = req.user!.id;
      console.log(`Tentative de compléter le module: userId=${userId}, moduleId=${moduleId}`);
      
      const completedProgress = await storage.completeModule(userId, moduleId);
      
      // Award XP for completing the module
      const module = await storage.getModuleById(moduleId);
      if (module) {
        const xpReward = module.quizCount * 20; // Each quiz gives 20 XP on average
        await storage.updateUserXP(userId, xpReward);
      }
      
      // Le client doit invalider ses requêtes lui-même
      
      res.json(completedProgress);
    } catch (error) {
      console.error("Erreur lors de la complétion du module:", error);
      res.status(500).json({ message: "Erreur lors de la complétion du module" });
    }
  });

  // ==== Badges API ====
  app.get("/api/badges", async (req, res) => {
    try {
      const badges = await storage.getBadges();
      res.json(badges);
    } catch (error) {
      res.status(500).json({ message: "Erreur lors de la récupération des badges" });
    }
  });

  app.get("/api/user-badges", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const userId = req.user!.id;
      const badges = await storage.getUserBadges(userId);
      res.json(badges);
    } catch (error) {
      res.status(500).json({ message: "Erreur lors de la récupération de vos badges" });
    }
  });

  app.get("/api/quiz-sessions-count", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const userId = req.user!.id;
      
      // Compter les sessions de quiz terminées avec une requête SQL simple
      const result = await db.select({ count: count() })
        .from(quizSessions)
        .where(and(eq(quizSessions.userId, userId), isNotNull(quizSessions.completedAt)));
      
      const quizCount = result[0]?.count || 0;
      
      res.json({ count: quizCount });
    } catch (error) {
      console.error("Error counting quiz sessions:", error);
      res.status(500).json({ message: "Erreur lors du comptage des quiz" });
    }
  });

  app.post("/api/award-badge", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const schema = z.object({
        badgeId: z.number(),
      });
      
      const { badgeId } = schema.parse(req.body);
      const userId = req.user!.id;
      
      const userBadge = await storage.awardBadge(userId, badgeId);
      res.json(userBadge);
    } catch (error) {
      res.status(400).json({ message: "Données invalides pour l'attribution du badge" });
    }
  });

  app.get("/api/badges-with-progress", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const userId = req.user!.id;
      const badgesWithProgress = await badgeService.getBadgesWithProgress(userId);
      res.json(badgesWithProgress);
    } catch (error) {
      console.error("Erreur lors de la récupération des badges avec progression:", error);
      res.status(500).json({ message: "Erreur lors de la récupération des badges" });
    }
  });

  app.post("/api/badges/special", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const schema = z.object({
        action: z.string(),
        moduleId: z.number().optional(),
      });
      
      const { action, moduleId } = schema.parse(req.body);
      const userId = req.user!.id;
      
      const newBadges = await badgeService.checkSpecialBadges(userId, action, moduleId);
      res.json(newBadges);
    } catch (error) {
      console.error("Erreur lors de la vérification des badges spéciaux:", error);
      res.status(500).json({ message: "Erreur lors de la vérification des badges spéciaux" });
    }
  });

  // ==== Clinical Cases API ====
  app.get("/api/clinical-cases", async (req, res) => {
    try {
      const cases = await storage.getClinicalCases();
      res.json(cases);
    } catch (error) {
      res.status(500).json({ message: "Erreur lors de la récupération des cas cliniques" });
    }
  });

  app.get("/api/clinical-cases/:id", async (req, res) => {
    try {
      const caseId = parseInt(req.params.id);
      const clinicalCase = await storage.getClinicalCaseById(caseId);
      
      if (!clinicalCase) {
        return res.status(404).json({ message: "Cas clinique non trouvé" });
      }
      
      res.json(clinicalCase);
    } catch (error) {
      res.status(500).json({ message: "Erreur lors de la récupération du cas clinique" });
    }
  });
  
  app.get("/api/detailed-clinical-cases/:id", async (req, res) => {
    try {
      const caseId = parseInt(req.params.id);
      const detailedCase = await storage.getDetailedClinicalCase(caseId);
      
      if (!detailedCase) {
        return res.status(404).json({ message: "Cas clinique détaillé non trouvé" });
      }
      
      res.json(detailedCase);
    } catch (error) {
      res.status(500).json({ message: "Erreur lors de la récupération du cas clinique détaillé" });
    }
  });
  
  // ==== User Case Progress API ====
  app.get("/api/user-case-progress", async (req, res) => {
    if (!req.isAuthenticated()) {
      return res.status(401).json({ message: "Utilisateur non authentifié" });
    }
    
    try {
      const userId = req.user.id;
      const progress = await storage.getUserCaseProgress(userId);
      res.json(progress);
    } catch (error) {
      res.status(500).json({ message: "Erreur lors de la récupération des progrès des cas cliniques" });
    }
  });
  
  app.post("/api/clinical-cases/:id/complete", async (req, res) => {
    if (!req.isAuthenticated()) {
      return res.status(401).json({ message: "Utilisateur non authentifié" });
    }
    
    try {
      const userId = req.user.id;
      const caseId = parseInt(req.params.id);
      
      // Vérifier si le cas existe
      const clinicalCase = await storage.getClinicalCaseById(caseId);
      if (!clinicalCase) {
        return res.status(404).json({ message: "Cas clinique non trouvé" });
      }
      
      // Enregistrer la complétion du cas
      const progress = await storage.completeClinicalCase(userId, caseId);
      
      // Accorder des XP pour la complétion du cas
      const xpAmount = clinicalCase.xpReward;
      const updatedUser = await storage.updateUserXP(userId, xpAmount);
      
      // Vérifier et attribuer les badges éligibles
      const newBadges = await badgeService.checkAndAwardBadges(userId);
      
      res.json({ 
        progress,
        xpAwarded: xpAmount,
        user: updatedUser,
        newBadges
      });
    } catch (error) {
      console.error("Erreur de complétion du cas clinique:", error);
      res.status(500).json({ message: "Erreur lors de la complétion du cas clinique" });
    }
  });

  // ==== Auscultation Sounds API ====
  app.get("/api/auscultation-sounds", async (req, res) => {
    try {
      const sounds = await storage.getAuscultationSounds();
      res.json(sounds);
    } catch (error) {
      res.status(500).json({ message: "Erreur lors de la récupération des sons d'auscultation" });
    }
  });

  app.get("/api/auscultation-sounds/:id", async (req, res) => {
    try {
      const soundId = parseInt(req.params.id);
      const sound = await storage.getAuscultationSoundById(soundId);
      
      if (!sound) {
        return res.status(404).json({ message: "Son d'auscultation non trouvé" });
      }
      
      res.json(sound);
    } catch (error) {
      res.status(500).json({ message: "Erreur lors de la récupération du son d'auscultation" });
    }
  });
  
  // Route pour les fichiers audio d'auscultation et chapitres
  app.get("/api/sounds/:soundName", (req, res) => {
    try {
      const soundName = req.params.soundName;
      const validSoundNames = ['sibilants-expiratoires', 'respiration-normale', 'wheezing-severe', 'crepitants-fins', 'Ronchi', 'Stridor', 'Frottement-pleural'];
      const validOverviewNames = ['M1C1', 'M1C2', 'M1C3', 'M1C4', 'M2C1', 'M2C2', 'M2C3', 'M3C1', 'M3C2', 'M4C1', 'M4C2', 'M5C1', 'M5C2'];
      
      if (validSoundNames.includes(soundName)) {
        return res.sendFile(`public/sounds/${soundName}.mp3`, { root: '.' });
      } else if (validOverviewNames.includes(soundName)) {
        // Pour les aperçus audio des chapitres
        // Note: Pour configurer les sons des chapitres, il faudra ajouter le fichier MP3 manuellement dans
        // le dossier public/sounds/overviews/ avec le nom M1C1.mp3 pour le chapitre 1 du module 1
        
        // Chemin vers le fichier audio d'aperçu
        const filePath = `public/sounds/overviews/${soundName}.mp3`;
        
        // Essayer d'envoyer le fichier directement - Express gère les erreurs si le fichier n'existe pas
        return res.sendFile(filePath, { 
          root: '.',
          // Gérer l'erreur si le fichier n'existe pas
          headers: {
            'Content-Type': 'audio/mpeg'
          }
        }, (err) => {
          if (err) {
            // Si le fichier n'existe pas encore, renvoyer un message JSON
            console.log(`Fichier audio ${filePath} non trouvé:`, err.message);
            return res.status(200).json({ 
              message: "Fichier audio non disponible", 
              status: "pending",
              info: "Pour ajouter le fichier audio, placez-le dans public/sounds/overviews/"
            });
          }
        });
      } else {
        return res.status(404).json({ message: "Fichier audio non trouvé" });
      }
    } catch (error) {
      console.error("Erreur lors de la récupération du fichier audio:", error);
      res.status(500).json({ message: "Erreur lors de la récupération du fichier audio" });
    }
  });

  // ==== Leaderboard API ====
  app.get("/api/leaderboard", async (req, res) => {
    try {
      const topUsers = await storage.getTopUsers(10);
      res.json(topUsers);
    } catch (error) {
      res.status(500).json({ message: "Erreur lors de la récupération du classement" });
    }
  });

  // ==== XP Points API ====
  app.post("/api/award-xp", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const schema = z.object({
        xpAmount: z.number().positive(),
      });
      
      const { xpAmount } = schema.parse(req.body);
      const userId = req.user!.id;
      
      console.log(`[XP] Attribution de ${xpAmount} points XP à l'utilisateur ${userId}`);
      const updatedUser = await storage.updateUserXP(userId, xpAmount);
      
      // Check if user should level up
      if (updatedUser) {
        let newLevel = updatedUser.level;
        
        if (updatedUser.xpPoints >= 5000) {
          newLevel = "Expert en Asthme";
        } else if (updatedUser.xpPoints >= 2500) {
          newLevel = "Résident";
        } else if (updatedUser.xpPoints >= 1000) {
          newLevel = "Interne";
        } else if (updatedUser.xpPoints >= 500) {
          newLevel = "Externe avancé";
        } else {
          newLevel = "Externe";
        }
        
        if (newLevel !== updatedUser.level) {
          await storage.updateUserLevel(userId, newLevel);
          updatedUser.level = newLevel; // Update the returned user object with new level
        }
      }
      
      // Retourner plus d'informations pour faciliter le débogage
      res.json({ 
        success: true, 
        user: updatedUser,
        xpAdded: xpAmount,
        timestamp: new Date().toISOString(),
        message: `${xpAmount} points XP ont été ajoutés avec succès`
      });
    } catch (error) {
      console.error("Erreur lors de l'attribution d'XP:", error);
      res.status(400).json({ message: "Données invalides pour l'attribution des points XP" });
    }
  });

  // ==== Adaptive Quiz API ====
  app.get("/api/adaptive-quiz-questions", async (req, res) => {
    try {
      const { difficulty = "basic", viewAll = "false" } = req.query;
      // Vérifie que la difficulté est valide
      const validDifficulties = ["basic", "easy", "medium", "hard", "expert"];
      const selectedDifficulty = validDifficulties.includes(difficulty as string) 
        ? difficulty as string 
        : "basic";
      
      // Récupère les questions correspondant à la difficulté spécifiée
      const questions = await storage.getAdaptiveQuizQuestions(selectedDifficulty);
      
      // Si viewAll est à true, renvoyer toutes les questions sans mélange
      if (viewAll === "true") {
        // Trier par ID pour assurer un ordre cohérent
        const sortedQuestions = [...questions].sort((a, b) => a.id - b.id);
        return res.json(sortedQuestions);
      }
      
      // Sinon, sélectionne aléatoirement 10 questions pour le quiz
      // Pour assurer la variété à chaque fois
      const shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);
      const selectedQuestions = shuffledQuestions.slice(0, 10);
      
      res.json(selectedQuestions);
    } catch (error) {
      console.error("Erreur quiz questions:", error);
      res.status(500).json({ message: "Erreur lors de la récupération des questions du quiz" });
    }
  });

  app.post("/api/quiz-sessions", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const schema = z.object({
        difficulty: z.string(),
      });
      
      const { difficulty } = schema.parse(req.body);
      const userId = req.user!.id;
      
      const session = await storage.createQuizSession(userId, difficulty);
      res.json(session);
    } catch (error) {
      console.error("Erreur création session quiz:", error);
      res.status(400).json({ message: "Données invalides pour la création de la session de quiz", error: JSON.stringify(error) });
    }
  });

  app.post("/api/quiz-session-answers", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const schema = z.object({
        sessionId: z.number(),
        questionId: z.number(),
        userAnswer: z.string(),
        isCorrect: z.boolean(),
      });
      
      const { sessionId, questionId, userAnswer, isCorrect } = schema.parse(req.body);
      
      // Ensure the session belongs to the current user
      const session = await storage.getQuizSession(sessionId);
      if (!session || session.userId !== req.user!.id) {
        return res.status(403).json({ message: "Session de quiz non accessible" });
      }
      
      const answer = await storage.saveQuizAnswer(sessionId, questionId, userAnswer, isCorrect);
      res.json(answer);
    } catch (error) {
      res.status(400).json({ message: "Données invalides pour l'enregistrement de la réponse" });
    }
  });

  app.patch("/api/quiz-sessions/:id", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const sessionId = parseInt(req.params.id);
      
      // Ensure the session belongs to the current user
      const session = await storage.getQuizSession(sessionId);
      if (!session || session.userId !== req.user!.id) {
        return res.status(403).json({ message: "Session de quiz non accessible" });
      }
      
      const schema = z.object({
        questionsAnswered: z.number(),
        correctAnswers: z.number(),
        score: z.number(),
        xpEarned: z.number(),
      });
      
      const data = schema.parse(req.body);
      
      const updatedSession = await storage.completeQuizSession(
        sessionId, 
        data.questionsAnswered, 
        data.correctAnswers, 
        data.score
      );
      
      // Award XP to the user
      if (data.xpEarned > 0) {
        const updatedUser = await storage.updateUserXP(req.user!.id, data.xpEarned);
        
        // Check and award badges after quiz completion
        await badgeService.checkAndAwardBadges(req.user!.id);
        
        // Check if user should level up
        if (updatedUser) {
          let newLevel = updatedUser.level;
          
          if (updatedUser.xpPoints >= 5000) {
            newLevel = "Expert en Asthme";
          } else if (updatedUser.xpPoints >= 2500) {
            newLevel = "Résident";
          } else if (updatedUser.xpPoints >= 1000) {
            newLevel = "Interne";
          } else if (updatedUser.xpPoints >= 500) {
            newLevel = "Externe avancé";
          } else {
            newLevel = "Externe";
          }
          
          if (newLevel !== updatedUser.level) {
            await storage.updateUserLevel(req.user!.id, newLevel);
            
            // Notify front-end about level change
            // TypeScript ne connaît pas la propriété levelUp, donc on utilise une assertion de type
            (updatedSession as any).levelUp = {
              newLevel,
              previousLevel: updatedUser.level
            };
          }
        }
      }
      
      res.json(updatedSession);
    } catch (error) {
      res.status(400).json({ message: "Données invalides pour la complétion du quiz" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
