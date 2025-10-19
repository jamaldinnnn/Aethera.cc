import { 
  users, modules, userProgress, badges, userBadges, clinicalCases, 
  auscultationSounds, moduleContent, moduleQuizzes, detailedClinicalCases,
  adaptiveQuizQuestions, quizSessions, quizSessionQuestions, userCaseProgress, ContentType
} from "@shared/schema";
import { badgeService } from "./badge-service";
import type { 
  User, InsertUser, Module, UserProgress, Badge, 
  UserBadge, ClinicalCase, AuscultationSound,
  ModuleContentData, ModuleQuiz, DetailedClinicalCaseData,
  ModuleSection, QuizData, DetailedClinicalCase,
  AdaptiveQuizQuestion, QuizSession, QuizSessionQuestion, UserCaseProgress
} from "@shared/schema";
import { IStorage } from "./storage";
import session from "express-session";
import MemoryStore from "memorystore";
import { db } from "./db";
import { eq, and, desc, asc } from "drizzle-orm";

const MemoryStoreConstructor = MemoryStore(session);

export class DatabaseStorage implements IStorage {
  sessionStore: session.Store;

  constructor() {
    // Use memory store since we're using HTTP connection for Neon
    this.sessionStore = new MemoryStoreConstructor({
      checkPeriod: 86400000 // prune expired entries every 24h
    });
  }

  // USER METHODS
  async getUser(id: number): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username)).limit(1);
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await db.insert(users).values({
      ...insertUser,
      xpPoints: 0,
      level: "Externe"
    }).returning();
    
    const newUser = result[0];
    
    // Attribuer automatiquement le badge de bienvenue
    try {
      await badgeService.awardWelcomeBadge(newUser.id);
    } catch (error) {
      console.log("Badge de bienvenue non attribué:", error);
    }
    
    return newUser;
  }
  
  async updateUserXP(userId: number, xpAmount: number): Promise<User | undefined> {
    const user = await this.getUser(userId);
    if (!user) return undefined;
    
    const result = await db.update(users)
      .set({ xpPoints: user.xpPoints + xpAmount })
      .where(eq(users.id, userId))
      .returning();
      
    return result[0];
  }
  
  async updateUserLevel(userId: number, level: string): Promise<User | undefined> {
    const result = await db.update(users)
      .set({ level })
      .where(eq(users.id, userId))
      .returning();
      
    return result[0];
  }
  
  async getTopUsers(limit: number): Promise<User[]> {
    return await db.select().from(users).orderBy(desc(users.xpPoints)).limit(limit);
  }
  
  // MODULE METHODS
  async getModules(): Promise<Module[]> {
    return await db.select().from(modules).orderBy(asc(modules.order));
  }
  
  async getModuleById(id: number): Promise<Module | undefined> {
    const result = await db.select().from(modules).where(eq(modules.id, id)).limit(1);
    return result[0];
  }
  
  // PROGRESS METHODS
  async getUserProgress(userId: number): Promise<UserProgress[]> {
    return await db.select().from(userProgress).where(eq(userProgress.userId, userId));
  }
  
  async updateUserProgress(userId: number, moduleId: number, progress: number): Promise<UserProgress> {
    // Vérifier si une entrée de progression existe déjà
    const existingProgress = await db.select()
      .from(userProgress)
      .where(
        and(
          eq(userProgress.userId, userId),
          eq(userProgress.moduleId, moduleId)
        )
      )
      .limit(1);
    
    if (existingProgress.length > 0) {
      // Mettre à jour l'entrée existante
      const result = await db.update(userProgress)
        .set({ progress, lastAccessed: new Date() })
        .where(
          and(
            eq(userProgress.userId, userId),
            eq(userProgress.moduleId, moduleId)
          )
        )
        .returning();
        
      return result[0];
    } else {
      // Créer une nouvelle entrée
      const result = await db.insert(userProgress)
        .values({
          userId,
          moduleId,
          progress,
          completed: false,
          lastAccessed: new Date()
        })
        .returning();
        
      return result[0];
    }
  }
  
  async completeModule(userId: number, moduleId: number): Promise<UserProgress> {
    // Vérifier si une entrée de progression existe déjà
    const existingProgress = await db.select()
      .from(userProgress)
      .where(
        and(
          eq(userProgress.userId, userId),
          eq(userProgress.moduleId, moduleId)
        )
      )
      .limit(1);
    
    let result;
    
    if (existingProgress.length > 0) {
      // Mettre à jour l'entrée existante
      const updateResult = await db.update(userProgress)
        .set({ progress: 100, completed: true, lastAccessed: new Date() })
        .where(
          and(
            eq(userProgress.userId, userId),
            eq(userProgress.moduleId, moduleId)
          )
        )
        .returning();
        
      result = updateResult[0];
    } else {
      // Créer une nouvelle entrée
      const insertResult = await db.insert(userProgress)
        .values({
          userId,
          moduleId,
          progress: 100,
          completed: true,
          lastAccessed: new Date()
        })
        .returning();
        
      result = insertResult[0];
      
      // Vérifier et attribuer des badges seulement pour les nouveaux modules terminés
      try {
        await badgeService.checkSpecialBadges(userId, 'module_completed', moduleId);
      } catch (error) {
        console.log("Erreur lors de l'attribution des badges:", error);
      }
    }
    
    return result;
  }
  
  // BADGE METHODS
  async getBadges(): Promise<Badge[]> {
    return await db.select().from(badges);
  }
  
  async getUserBadges(userId: number): Promise<Badge[]> {
    // Utiliser un join pour obtenir les badges d'un utilisateur
    const result = await db.select({ 
      id: badges.id,
      name: badges.name,
      description: badges.description,
      imageUrl: badges.imageUrl,
      category: badges.category
    })
    .from(badges)
    .innerJoin(userBadges, eq(userBadges.badgeId, badges.id))
    .where(eq(userBadges.userId, userId));
    
    return result;
  }
  
  async awardBadge(userId: number, badgeId: number): Promise<UserBadge> {
    // Vérifier si le badge a déjà été attribué
    const existingBadge = await db.select()
      .from(userBadges)
      .where(
        and(
          eq(userBadges.userId, userId),
          eq(userBadges.badgeId, badgeId)
        )
      )
      .limit(1);
    
    if (existingBadge.length > 0) {
      return existingBadge[0];
    } else {
      // Attribuer le badge
      const result = await db.insert(userBadges)
        .values({
          userId,
          badgeId,
          earnedAt: new Date()
        })
        .returning();
        
      return result[0];
    }
  }
  
  // CLINICAL CASES METHODS
  async getClinicalCases(): Promise<ClinicalCase[]> {
    return await db.select().from(clinicalCases);
  }
  
  async getClinicalCaseById(id: number): Promise<ClinicalCase | undefined> {
    const result = await db.select().from(clinicalCases).where(eq(clinicalCases.id, id)).limit(1);
    return result[0];
  }
  
  // AUSCULTATION SOUNDS METHODS
  async getAuscultationSounds(): Promise<AuscultationSound[]> {
    return await db.select().from(auscultationSounds);
  }
  
  async getAuscultationSoundById(id: number): Promise<AuscultationSound | undefined> {
    const result = await db.select().from(auscultationSounds).where(eq(auscultationSounds.id, id)).limit(1);
    return result[0];
  }
  
  // MODULE CONTENT METHODS
  async getModuleContent(moduleId: number): Promise<ModuleSection[] | undefined> {
    const result = await db.select().from(moduleContent).where(eq(moduleContent.moduleId, moduleId)).limit(1);
    if (result.length === 0) return undefined;
    return result[0].content;
  }
  
  async getModuleQuizzes(moduleId: number): Promise<QuizData | undefined> {
    const result = await db.select().from(moduleQuizzes).where(eq(moduleQuizzes.moduleId, moduleId));
    if (result.length === 0) return undefined;
    
    return {
      questions: result.map(quiz => quiz.questions).flat()
    };
  }
  
  // DETAILED CLINICAL CASE METHODS
  async getDetailedClinicalCase(caseId: number): Promise<DetailedClinicalCase | undefined> {
    // Combiner les données de base du cas clinique avec les détails
    const baseCase = await this.getClinicalCaseById(caseId);
    if (!baseCase) return undefined;
    
    const detailedCase = await db.select().from(detailedClinicalCases).where(eq(detailedClinicalCases.caseId, caseId)).limit(1);
    if (detailedCase.length === 0) return undefined;
    
    const detailedCaseData = detailedCase[0];
    
    // Utiliser les données de quiz déjà formatées
    const quizData = detailedCaseData.quizData || undefined;
    
    return {
      id: baseCase.id,
      title: baseCase.title,
      description: baseCase.description,
      patientDetails: baseCase.patientDetails,
      difficulty: baseCase.difficulty,
      xpReward: baseCase.xpReward,
      history: detailedCaseData.history,
      physicalExam: detailedCaseData.physicalExam,
      investigations: detailedCaseData.investigations,
      diagnosis: detailedCaseData.diagnosis,
      treatment: detailedCaseData.treatment,
      followUp: detailedCaseData.followUp,
      imageUrls: detailedCaseData.imageUrls ?? undefined,
      quizData: quizData
    };
  }
  
  // USER CASE PROGRESS METHODS
  async getUserCaseProgress(userId: number): Promise<UserCaseProgress[]> {
    return await db.select()
      .from(userCaseProgress)
      .where(eq(userCaseProgress.userId, userId));
  }
  
  async completeClinicalCase(userId: number, caseId: number): Promise<UserCaseProgress> {
    // Vérifier si une entrée de progression existe déjà
    const existingProgress = await db.select()
      .from(userCaseProgress)
      .where(
        and(
          eq(userCaseProgress.userId, userId),
          eq(userCaseProgress.caseId, caseId)
        )
      )
      .limit(1);
    
    if (existingProgress.length > 0) {
      // Retourner l'entrée existante sans modification
      return existingProgress[0];
    } else {
      // Créer une nouvelle entrée
      const result = await db.insert(userCaseProgress)
        .values({
          userId,
          caseId,
          completed: true,
          completedAt: new Date()
        })
        .returning();
        
      return result[0];
    }
  }

  // ADAPTIVE QUIZ METHODS
  async getAdaptiveQuizQuestions(difficulty: string): Promise<AdaptiveQuizQuestion[]> {
    return await db.select()
      .from(adaptiveQuizQuestions)
      .where(eq(adaptiveQuizQuestions.difficulty, difficulty));
  }

  async createQuizSession(userId: number, difficulty: string): Promise<QuizSession> {
    const result = await db.insert(quizSessions)
      .values({
        userId,
        startedAt: new Date(),
        completedAt: null,
        score: null,
        questionsAnswered: 0,
        correctAnswers: 0,
        difficulty,
        xpEarned: 0
      })
      .returning();
    
    return result[0];
  }

  async getQuizSession(sessionId: number): Promise<QuizSession | undefined> {
    const result = await db.select()
      .from(quizSessions)
      .where(eq(quizSessions.id, sessionId))
      .limit(1);
    
    return result[0];
  }

  async saveQuizAnswer(
    sessionId: number, 
    questionId: number, 
    userAnswer: string, 
    isCorrect: boolean
  ): Promise<QuizSessionQuestion> {
    const result = await db.insert(quizSessionQuestions)
      .values({
        sessionId,
        questionId,
        userAnswer,
        isCorrect,
        answeredAt: new Date()
      })
      .returning();
    
    // Mettre à jour le compteur de questions et de réponses correctes
    const session = await this.getQuizSession(sessionId);
    if (session) {
      await db.update(quizSessions)
        .set({
          questionsAnswered: session.questionsAnswered + 1,
          correctAnswers: session.correctAnswers + (isCorrect ? 1 : 0)
        })
        .where(eq(quizSessions.id, sessionId));
    }
    
    return result[0];
  }

  async completeQuizSession(
    sessionId: number, 
    questionsAnswered: number, 
    correctAnswers: number, 
    score: number
  ): Promise<QuizSession> {
    // Calculer les points XP gagnés
    const session = await this.getQuizSession(sessionId);
    if (!session) {
      throw new Error("Session not found");
    }
    
    let xpEarned = 0;
    switch (session.difficulty) {
      case 'basic':
        xpEarned = correctAnswers * 10;
        break;
      case 'easy':
        xpEarned = correctAnswers * 15;
        break;
      case 'medium':
        xpEarned = correctAnswers * 20;
        break;
      case 'hard':
        xpEarned = correctAnswers * 30;
        break;
      case 'expert':
        xpEarned = correctAnswers * 50;
        break;
    }
    
    const result = await db.update(quizSessions)
      .set({
        completedAt: new Date(),
        questionsAnswered,
        correctAnswers,
        score,
        xpEarned
      })
      .where(eq(quizSessions.id, sessionId))
      .returning();
    
    return result[0];
  }

  // Helper pour seed initial data
  async seedInitialData() {
    // Vérifier si des données existent déjà dans la base
    const existingModules = await db.select().from(modules).limit(1);
    if (existingModules.length > 0) {
      console.log("Base de données déjà initialisée.");
      return;
    }
    
    console.log("Initialisation de la base de données avec des données de test...");
    
    // Seed modules
    await db.insert(modules).values([
      {
        title: "Physiopathologie de l'asthme",
        description: "Découvrez les mécanismes fondamentaux de l'asthme, l'inflammation bronchique et les facteurs de risque.",
        duration: "3h",
        quizCount: 4,
        order: 1,
        isAvailable: true
      },
      {
        title: "Diagnostic clinique",
        description: "Maîtrisez l'examen clinique, la spirométrie et les autres examens complémentaires pour diagnostiquer l'asthme.",
        duration: "4h",
        quizCount: 5,
        order: 2,
        isAvailable: true
      },
      {
        title: "Traitements et prise en charge",
        description: "Apprenez les stratégies thérapeutiques modernes et les recommandations pour le traitement de l'asthme.",
        duration: "5h",
        quizCount: 6,
        order: 3,
        isAvailable: true
      },
      {
        title: "Cas particuliers et urgences",
        description: "Gérez les situations complexes et les urgences liées à l'asthme.",
        duration: "4h",
        quizCount: 5,
        order: 4,
        isAvailable: true
      },
      {
        title: "Suivi et éducation thérapeutique",
        description: "Maîtrisez le suivi des patients et l'éducation thérapeutique pour améliorer l'adhérence au traitement.",
        duration: "3h",
        quizCount: 4,
        order: 5,
        isAvailable: true
      }
    ]);
    
    // Seed badges
    await db.insert(badges).values([
      {
        name: "Débutant",
        description: "A complété son inscription",
        imageUrl: "badge-beginner",
        category: "achievement"
      },
      {
        name: "Expert en spirométrie",
        description: "A maîtrisé l'interprétation des résultats de spirométrie",
        imageUrl: "badge-spirometry",
        category: "knowledge"
      },
      {
        name: "Maître du diagnostic",
        description: "A diagnostiqué correctement 10 cas cliniques",
        imageUrl: "badge-diagnostics",
        category: "achievement"
      },
      {
        name: "Spécialiste du traitement",
        description: "A prescrit le traitement optimal pour 5 cas complexes",
        imageUrl: "badge-treatment",
        category: "progress"
      }
    ]);
    
    // Seed clinical cases
    await db.insert(clinicalCases).values([
      {
        title: "Crise d'asthme légère",
        description: "Un patient présentant des symptômes d'asthme léger à modéré",
        patientDetails: "Fatima, 19 ans, étudiante présentant une toux nocturne depuis 2 semaines avec dyspnée à l'effort",
        difficulty: "Facile",
        xpReward: 50
      },
      {
        title: "Asthme sévère non contrôlé",
        description: "Un cas complexe d'asthme sévère avec facteurs de risque multiples",
        patientDetails: "Ahmed, 45 ans, présentant une aggravation progressive des symptômes malgré le traitement",
        difficulty: "Difficile",
        xpReward: 100
      },
      {
        title: "Asthme chez l'enfant",
        description: "Diagnostic et prise en charge de l'asthme chez un enfant de 6 ans",
        patientDetails: "Youssef, 6 ans, présentant des épisodes récurrents de respiration sifflante et de toux",
        difficulty: "Moyen",
        xpReward: 75
      }
    ]);
    
    // Seed auscultation sounds
    await db.insert(auscultationSounds).values([
      {
        title: "Sibilants expiratoires",
        description: "Sons de sifflement caractéristiques lors de l'expiration, typiques de l'asthme",
        soundUrl: "sibilants-expiratoires",
        duration: "0:48"
      },
      {
        title: "Respiration normale",
        description: "Sons respiratoires normaux pour comparaison",
        soundUrl: "respiration-normale",
        duration: "0:52"
      },
      {
        title: "Wheezing sévère",
        description: "Sifflements bilatéraux audibles sans stéthoscope, indiquant une obstruction sévère",
        soundUrl: "wheezing-severe",
        duration: "0:45"
      },
      {
        title: "Crépitants fins",
        description: "Sons crépitants fins typiques de l'œdème pulmonaire ou pathologies interstitielles",
        soundUrl: "crepitants-fins",
        duration: "0:50"
      }
    ]);
    
    // Seed detailed clinical cases
    await db.insert(detailedClinicalCases).values([
      {
        caseId: 1,
        history: "Fatima, étudiante de 19 ans, présente une toux sèche nocturne depuis 2 semaines, avec une dyspnée à l'effort modérée. Elle n'a pas d'antécédents médicaux notables, mais signale que son père est asthmatique. Elle pratique la course à pied régulièrement et a remarqué une diminution de ses performances ces derniers temps.",
        physicalExam: "Examen clinique : FR 20/min, FC 85/min, SpO2 98% en air ambiant. Auscultation pulmonaire : quelques sibilants en fin d'expiration. Absence de signes de lutte respiratoire au repos. Examen ORL : légère rhinite allergique.",
        investigations: "DEP : 350 L/min (80% de la valeur théorique). Spirométrie : VEMS/CVF = 75%, réversibilité après bronchodilatateurs de +12%. Radiographie thoracique : normale, sans foyer infectieux ni autre anomalie.",
        diagnosis: "Asthme léger intermittent, probablement à composante allergique. Le diagnostic repose sur les symptômes typiques (toux nocturne, dyspnée d'effort), la présence de sibilants à l'auscultation, et la réversibilité significative sous bronchodilatateurs lors de l'EFR.",
        treatment: "Traitement de crise : β2-mimétique de courte durée d'action (Salbutamol) à la demande. Pas de traitement de fond à ce stade. Éviction des facteurs déclenchants identifiés : allergènes, effort intense par temps froid.",
        followUp: "Contrôle clinique dans 1 mois avec tenue d'un journal des symptômes. Éducation sur la technique d'utilisation de l'inhalateur. Prescription d'un DEP pour auto-surveillance à domicile.",
        imageUrls: ["asthme-leger-radiographie.jpg", "asthme-technique-inhalation.jpg"],
        quizData: { 
          questions: [
            {
              id: "case1-q1",
              text: "Parmi les éléments suivants, lequel n'est PAS évocateur d'asthme ?",
              type: "multiple-choice",
              options: [
                { id: "a", text: "Dyspnée sifflante" },
                { id: "b", text: "Toux spasmodique nocturne" },
                { id: "c", text: "Expectorations purulentes abondantes" },
                { id: "d", text: "Réversibilité sous bronchodilatateurs" }
              ],
              correctAnswer: "c",
              explanation: "Les expectorations purulentes abondantes sont plus évocatrices d'une bronchite ou d'une infection respiratoire. L'asthme se caractérise typiquement par une toux sèche, une dyspnée sifflante et une réversibilité des symptômes sous bronchodilatateurs.",
              points: 10
            },
            {
              id: "case1-q2",
              text: "Quelle est la conduite à tenir initiale la plus adaptée pour cette patiente ?",
              type: "multiple-choice",
              options: [
                { id: "a", text: "Corticothérapie inhalée à forte dose + LABA" },
                { id: "b", text: "Β2-mimétique de courte durée d'action à la demande" },
                { id: "c", text: "Antileucotriènes en monothérapie" },
                { id: "d", text: "Corticothérapie orale de 5 jours" }
              ],
              correctAnswer: "b",
              explanation: "Pour un asthme léger intermittent, le traitement initial recommandé est un β2-mimétique de courte durée d'action (SABA) à la demande. Les traitements de fond (corticoïdes inhalés, LABA, antileucotriènes) ne sont pas indiqués d'emblée dans cette situation.",
              points: 10
            }
          ]
        }
      },
      {
        caseId: 2,
        history: "Ahmed, 45 ans, chauffeur de taxi, présente un asthme connu depuis 15 ans avec une aggravation progressive des symptômes depuis 6 mois malgré un traitement par corticoïde inhalé et β2-mimétique de longue durée d'action. Il se plaint de réveils nocturnes quotidiens, d'une dyspnée au moindre effort et utilise son inhalateur de secours plusieurs fois par jour. Il est fumeur (20 paquets-année) et vit dans un logement humide.",
        physicalExam: "Examen clinique : FR 22/min, FC 95/min, SpO2 94% en air ambiant. Auscultation : sibilants diffus aux deux champs pulmonaires. Légère distension thoracique. Utilisation des muscles accessoires à l'inspiration.",
        investigations: "DEP : 250 L/min (45% de la valeur théorique). Spirométrie : VEMS = 55% de la valeur prédite, VEMS/CVF = 65%, réversibilité partielle après bronchodilatateurs. NFS : hyperéosinophilie à 600/mm3. IgE totales élevées. Test de contrôle de l'asthme (ACT) : score de 12/25.",
        diagnosis: "Asthme sévère non contrôlé avec probable composante professionnelle (exposition aux polluants), aggravé par le tabagisme actif et des facteurs environnementaux (logement humide). L'observance thérapeutique semble insuffisante.",
        treatment: "Intensification du traitement : corticothérapie inhalée à forte dose + LABA. Ajout d'un anticholinergique de longue durée d'action (tiotropium). β2-mimétique de courte durée d'action en traitement de secours. Sevrage tabagique urgent. Conseils sur l'amélioration de l'environnement domestique.",
        followUp: "Contrôle clinique et fonctionnel dans 15 jours. Vérification de la technique d'inhalation et de l'observance. Évaluation pour biothérapie si absence d'amélioration. Consultation spécialisée en pathologie professionnelle. Proposition d'un programme d'éducation thérapeutique.",
        imageUrls: ["asthme-severe-test-controle.jpg", "asthme-severe-technique-inhalation.jpg"],
        quizData: { 
          questions: [
            {
              id: "case2-q1",
              text: "Parmi les facteurs suivants, lequel contribue le plus à la sévérité de l'asthme de ce patient ?",
              type: "multiple-choice",
              options: [
                { id: "a", text: "Son âge (45 ans)" },
                { id: "b", text: "Le tabagisme actif" },
                { id: "c", text: "Sa profession de chauffeur de taxi" },
                { id: "d", text: "La durée d'évolution de son asthme (15 ans)" }
              ],
              correctAnswer: "b",
              explanation: "Le tabagisme actif est un facteur majeur de mauvais contrôle de l'asthme. Il diminue l'efficacité des corticoïdes inhalés, augmente l'inflammation bronchique et accélère le déclin de la fonction respiratoire. Le sevrage tabagique est une priorité absolue dans la prise en charge.",
              points: 15
            },
            {
              id: "case2-q2",
              text: "Quelle modification thérapeutique est la plus appropriée pour ce patient ?",
              type: "multiple-choice",
              options: [
                { id: "a", text: "Doubler la dose de corticoïdes inhalés" },
                { id: "b", text: "Associer un anticholinergique de longue durée d'action" },
                { id: "c", text: "Prescrire une corticothérapie orale au long cours" },
                { id: "d", text: "Remplacer le traitement actuel par un antileucotriène" }
              ],
              correctAnswer: "b",
              explanation: "L'ajout d'un anticholinergique de longue durée d'action (LAMA) comme le tiotropium est recommandé en cas d'asthme sévère non contrôlé malgré l'association CSI+LABA à dose optimale. Cette trithérapie permet souvent d'améliorer le contrôle avant d'envisager des traitements plus lourds (biothérapies).",
              points: 15
            },
            {
              id: "case2-q3",
              text: "Quel élément de surveillance est essentiel dans le suivi immédiat de ce patient ?",
              type: "multiple-choice",
              options: [
                { id: "a", text: "Dosage des IgE spécifiques" },
                { id: "b", text: "Scanner thoracique" },
                { id: "c", text: "Évaluation de l'observance et de la technique d'inhalation" },
                { id: "d", text: "Test de provocation bronchique" }
              ],
              correctAnswer: "c",
              explanation: "L'évaluation de l'observance et de la technique d'inhalation est primordiale dans le suivi immédiat d'un asthmatique sévère non contrôlé. Une mauvaise technique d'inhalation ou une observance insuffisante sont des causes fréquentes de mauvais contrôle, à corriger avant d'intensifier le traitement.",
              points: 15
            }
          ]
        }
      },
      {
        caseId: 3,
        history: "Youssef, 6 ans, est amené aux urgences par ses parents pour une gêne respiratoire progressive depuis 2 jours, apparue dans un contexte d'infection virale des voies aériennes supérieures. L'enfant présente des antécédents d'épisodes récurrents de toux sèche nocturne et de respiration sifflante lors des infections hivernales ou à l'effort intense. Il n'a jamais été hospitalisé pour problème respiratoire.",
        physicalExam: "Examen clinique : FR 28/min, FC 110/min, SpO2 95% en air ambiant. Température 37,8°C. Tirage intercostal modéré. Auscultation : sibilants expiratoires diffus. Rhinorrhée claire. Wheezing audible sans stéthoscope.",
        investigations: "Pas d'examen complémentaire réalisé en urgence. L'anamnèse révèle des antécédents familiaux d'atopie (mère asthmatique, frère aîné allergique aux acariens). Les parents rapportent que l'enfant tousse régulièrement la nuit et après des activités sportives, notamment en période hivernale.",
        diagnosis: "Crise d'asthme d'intensité modérée chez un enfant présentant un asthme intermittent probable non diagnostiqué auparavant. Les éléments évocateurs sont la récurrence des épisodes, le contexte atopique familial, et le déclenchement par les infections virales et l'effort.",
        treatment: "Traitement de la crise : β2-mimétique en chambre d'inhalation (4 bouffées, répétées si nécessaire) + prednisolone orale (1 mg/kg/jour pendant 3 jours). Traitement de fond : Introduction d'une corticothérapie inhalée à faible dose par chambre d'inhalation.",
        followUp: "Consultation avec un pédiatre dans les 7 jours. Éducation des parents sur la technique d'utilisation de la chambre d'inhalation, la reconnaissance des signes d'aggravation, et les mesures préventives. Programmation d'une exploration fonctionnelle respiratoire adaptée à l'âge.",
        imageUrls: ["asthme-pediatrique-inhalation.jpg", "asthme-pediatrique-dea.jpg"],
        quizData: { 
          questions: [
            {
              id: "case3-q1",
              text: "Quelle spécificité caractérise l'asthme chez l'enfant de moins de 6 ans ?",
              type: "multiple-choice",
              options: [
                { id: "a", text: "Il est toujours d'origine allergique" },
                { id: "b", text: "Il ne nécessite jamais de traitement de fond" },
                { id: "c", text: "Le diagnostic repose essentiellement sur la clinique et l'anamnèse" },
                { id: "d", text: "Il disparaît systématiquement à l'adolescence" }
              ],
              correctAnswer: "c",
              explanation: "Le diagnostic d'asthme chez l'enfant de moins de 6 ans repose essentiellement sur la clinique et l'anamnèse car les explorations fonctionnelles respiratoires ne sont pas réalisables de façon fiable à cet âge. Les épisodes récurrents de sifflements, la toux nocturne et les antécédents familiaux d'atopie sont des éléments clés.",
              points: 10
            },
            {
              id: "case3-q2",
              text: "Quelle est la prise en charge optimale pour cet enfant après la crise ?",
              type: "multiple-choice",
              options: [
                { id: "a", text: "Montelukast en monothérapie" },
                { id: "b", text: "Corticothérapie inhalée à faible dose" },
                { id: "c", text: "SABA (β2-mimétique courte durée) à la demande uniquement" },
                { id: "d", text: "Association CSI+LABA d'emblée" }
              ],
              correctAnswer: "b",
              explanation: "La corticothérapie inhalée à faible dose est le traitement de fond de première intention chez l'enfant présentant un asthme. Elle permet de contrôler l'inflammation bronchique et de réduire la fréquence des exacerbations. Le montelukast peut être une alternative mais est généralement moins efficace. L'association CSI+LABA n'est pas recommandée en première intention chez l'enfant.",
              points: 10
            },
            {
              id: "case3-q3",
              text: "Quel est l'intérêt de la chambre d'inhalation chez l'enfant asthmatique ?",
              type: "multiple-choice",
              options: [
                { id: "a", text: "Elle remplace la corticothérapie orale lors des crises" },
                { id: "b", text: "Elle améliore le dépôt pulmonaire du médicament" },
                { id: "c", text: "Elle permet d'administrer des doses plus faibles de médicament" },
                { id: "d", text: "Elle évite la survenue d'effets indésirables" }
              ],
              correctAnswer: "b",
              explanation: "La chambre d'inhalation améliore significativement le dépôt pulmonaire du médicament chez l'enfant qui ne maîtrise pas parfaitement la coordination main-poumon nécessaire avec un aérosol-doseur simple. Elle réduit également le dépôt oropharyngé, limitant ainsi certains effets indésirables locaux des corticoïdes inhalés.",
              points: 10
            }
          ]
        }
      }
    ]);
    
    console.log("Initialisation de la base de données terminée.");
  }
}