import { 
  users, modules, userProgress, badges, userBadges, clinicalCases, 
  auscultationSounds, moduleContent, moduleQuizzes, detailedClinicalCases,
  adaptiveQuizQuestions, quizSessions, quizSessionQuestions, ContentType,
  userCaseProgress
} from "@shared/schema";
import type { 
  User, InsertUser, Module, UserProgress, Badge, 
  UserBadge, ClinicalCase, AuscultationSound,
  ModuleContentData, ModuleQuiz, DetailedClinicalCaseData,
  ModuleSection, QuizData, DetailedClinicalCase,
  AdaptiveQuizQuestion, QuizSession, QuizSessionQuestion,
  UserCaseProgress
} from "@shared/schema";
import session from "express-session";
import createMemoryStore from "memorystore";
import { DatabaseStorage } from "./database-storage";

const MemoryStore = createMemoryStore(session);

// modify the interface with any CRUD methods
// you might need
export interface IStorage {
  // User methods
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUserXP(userId: number, xpAmount: number): Promise<User | undefined>;
  updateUserLevel(userId: number, level: string): Promise<User | undefined>;
  getTopUsers(limit: number): Promise<User[]>;
  
  // Module methods
  getModules(): Promise<Module[]>;
  getModuleById(id: number): Promise<Module | undefined>;
  
  // Progress methods
  getUserProgress(userId: number): Promise<UserProgress[]>;
  updateUserProgress(userId: number, moduleId: number, progress: number): Promise<UserProgress>;
  completeModule(userId: number, moduleId: number): Promise<UserProgress>;
  
  // Badge methods
  getBadges(): Promise<Badge[]>;
  getUserBadges(userId: number): Promise<Badge[]>;
  awardBadge(userId: number, badgeId: number): Promise<UserBadge>;
  
  // Clinical cases methods
  getClinicalCases(): Promise<ClinicalCase[]>;
  getClinicalCaseById(id: number): Promise<ClinicalCase | undefined>;
  getDetailedClinicalCase(caseId: number): Promise<DetailedClinicalCase | undefined>;
  getUserCaseProgress(userId: number): Promise<UserCaseProgress[]>;
  completeClinicalCase(userId: number, caseId: number): Promise<UserCaseProgress>;
  
  // Auscultation sounds methods
  getAuscultationSounds(): Promise<AuscultationSound[]>;
  getAuscultationSoundById(id: number): Promise<AuscultationSound | undefined>;
  
  // Module content methods
  getModuleContent(moduleId: number): Promise<ModuleSection[] | undefined>;
  getModuleQuizzes(moduleId: number): Promise<QuizData | undefined>;
  
  // Adaptive Quiz methods
  getAdaptiveQuizQuestions(difficulty: string): Promise<AdaptiveQuizQuestion[]>;
  createQuizSession(userId: number, difficulty: string): Promise<QuizSession>;
  getQuizSession(sessionId: number): Promise<QuizSession | undefined>;
  saveQuizAnswer(sessionId: number, questionId: number, userAnswer: string, isCorrect: boolean): Promise<QuizSessionQuestion>;
  completeQuizSession(sessionId: number, questionsAnswered: number, correctAnswers: number, score: number): Promise<QuizSession>;

  // Session store
  sessionStore: session.Store;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private modules: Map<number, Module>;
  private progress: Map<string, UserProgress>;
  private badges: Map<number, Badge>;
  private userBadges: Map<string, UserBadge>;
  private clinicalCases: Map<number, ClinicalCase>;
  private auscultationSounds: Map<number, AuscultationSound>;
  private moduleContents: Map<number, ModuleSection[]>;
  private moduleQuizData: Map<number, QuizData>;
  private detailedCases: Map<number, DetailedClinicalCase>;
  private adaptiveQuestions: Map<number, AdaptiveQuizQuestion>;
  private quizSessions: Map<number, QuizSession>;
  private sessionQuestions: Map<number, QuizSessionQuestion>;
  private userCaseProgresses: Map<string, UserCaseProgress>;
  
  sessionStore: session.Store;
  currentId: number;
  currentModuleId: number;
  currentProgressId: number;
  currentBadgeId: number;
  currentUserBadgeId: number;
  currentCaseId: number;
  currentSoundId: number;
  currentModuleContentId: number;
  currentDetailedCaseId: number;
  currentQuestionId: number;
  currentSessionId: number;
  currentSessionQuestionId: number;
  currentCaseProgressId: number;

  constructor() {
    this.users = new Map();
    this.modules = new Map();
    this.progress = new Map();
    this.badges = new Map();
    this.userBadges = new Map();
    this.clinicalCases = new Map();
    this.auscultationSounds = new Map();
    this.moduleContents = new Map();
    this.moduleQuizData = new Map();
    this.detailedCases = new Map();
    this.adaptiveQuestions = new Map();
    this.quizSessions = new Map();
    this.sessionQuestions = new Map();
    this.userCaseProgresses = new Map();
    
    this.currentId = 1;
    this.currentModuleId = 1;
    this.currentProgressId = 1;
    this.currentBadgeId = 1;
    this.currentUserBadgeId = 1;
    this.currentCaseId = 1;
    this.currentSoundId = 1;
    this.currentModuleContentId = 1;
    this.currentDetailedCaseId = 1;
    this.currentQuestionId = 1;
    this.currentSessionId = 1;
    this.currentSessionQuestionId = 1;
    this.currentCaseProgressId = 1;
    
    this.sessionStore = new MemoryStore({
      checkPeriod: 86400000,
    });
    
    // Seed some initial data
    this.seedModules();
    this.seedBadges();
    this.seedClinicalCases();
    this.seedAuscultationSounds();
    this.seedModuleContents();
    this.seedDetailedCases();
  }
  
  // USER METHODS
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentId++;
    const user: User = { 
      ...insertUser, 
      id, 
      xpPoints: 0, 
      level: "Externe" 
    };
    this.users.set(id, user);
    return user;
  }
  
  async updateUserXP(userId: number, xpAmount: number): Promise<User | undefined> {
    const user = await this.getUser(userId);
    if (!user) return undefined;
    
    const updatedUser = { 
      ...user, 
      xpPoints: user.xpPoints + xpAmount 
    };
    this.users.set(userId, updatedUser);
    return updatedUser;
  }
  
  async updateUserLevel(userId: number, level: string): Promise<User | undefined> {
    const user = await this.getUser(userId);
    if (!user) return undefined;
    
    const updatedUser = { 
      ...user, 
      level 
    };
    this.users.set(userId, updatedUser);
    return updatedUser;
  }
  
  async getTopUsers(limit: number): Promise<User[]> {
    return Array.from(this.users.values())
      .sort((a, b) => b.xpPoints - a.xpPoints)
      .slice(0, limit);
  }
  
  // MODULE METHODS
  async getModules(): Promise<Module[]> {
    return Array.from(this.modules.values())
      .sort((a, b) => a.order - b.order);
  }
  
  async getModuleById(id: number): Promise<Module | undefined> {
    return this.modules.get(id);
  }
  
  // PROGRESS METHODS
  async getUserProgress(userId: number): Promise<UserProgress[]> {
    return Array.from(this.progress.values())
      .filter(progress => progress.userId === userId);
  }
  
  async updateUserProgress(userId: number, moduleId: number, progress: number): Promise<UserProgress> {
    const key = `${userId}-${moduleId}`;
    const existingProgress = this.progress.get(key);
    
    if (existingProgress) {
      const updated = { 
        ...existingProgress, 
        progress,
        lastAccessed: new Date() 
      };
      this.progress.set(key, updated);
      return updated;
    } else {
      const newProgress: UserProgress = {
        id: this.currentProgressId++,
        userId,
        moduleId,
        progress,
        completed: false,
        lastAccessed: new Date()
      };
      this.progress.set(key, newProgress);
      return newProgress;
    }
  }
  
  async completeModule(userId: number, moduleId: number): Promise<UserProgress> {
    const key = `${userId}-${moduleId}`;
    const existingProgress = this.progress.get(key);
    
    if (existingProgress) {
      const updated = { 
        ...existingProgress, 
        progress: 100,
        completed: true,
        lastAccessed: new Date()
      };
      this.progress.set(key, updated);
      return updated;
    } else {
      const newProgress: UserProgress = {
        id: this.currentProgressId++,
        userId,
        moduleId,
        progress: 100,
        completed: true,
        lastAccessed: new Date()
      };
      this.progress.set(key, newProgress);
      return newProgress;
    }
  }
  
  // BADGE METHODS
  async getBadges(): Promise<Badge[]> {
    return Array.from(this.badges.values());
  }
  
  async getUserBadges(userId: number): Promise<Badge[]> {
    const userBadgeIds = new Set(
      Array.from(this.userBadges.values())
        .filter(ub => ub.userId === userId)
        .map(ub => ub.badgeId)
    );
    
    return Array.from(this.badges.values())
      .filter(badge => userBadgeIds.has(badge.id));
  }
  
  async awardBadge(userId: number, badgeId: number): Promise<UserBadge> {
    const key = `${userId}-${badgeId}`;
    const existingBadge = this.userBadges.get(key);
    
    if (existingBadge) {
      return existingBadge;
    } else {
      const newUserBadge: UserBadge = {
        id: this.currentUserBadgeId++,
        userId,
        badgeId,
        earnedAt: new Date()
      };
      this.userBadges.set(key, newUserBadge);
      return newUserBadge;
    }
  }
  
  // CLINICAL CASES METHODS
  async getClinicalCases(): Promise<ClinicalCase[]> {
    return Array.from(this.clinicalCases.values());
  }
  
  async getClinicalCaseById(id: number): Promise<ClinicalCase | undefined> {
    return this.clinicalCases.get(id);
  }
  
  // AUSCULTATION SOUNDS METHODS
  async getAuscultationSounds(): Promise<AuscultationSound[]> {
    return Array.from(this.auscultationSounds.values());
  }
  
  async getAuscultationSoundById(id: number): Promise<AuscultationSound | undefined> {
    return this.auscultationSounds.get(id);
  }
  
  // MODULE CONTENT METHODS
  async getModuleContent(moduleId: number): Promise<ModuleSection[] | undefined> {
    return this.moduleContents.get(moduleId);
  }
  
  async getModuleQuizzes(moduleId: number): Promise<QuizData | undefined> {
    return this.moduleQuizData.get(moduleId);
  }
  
  // DETAILED CLINICAL CASE METHODS
  async getDetailedClinicalCase(caseId: number): Promise<DetailedClinicalCase | undefined> {
    return this.detailedCases.get(caseId);
  }
  
  // USER CASE PROGRESS METHODS
  async getUserCaseProgress(userId: number): Promise<UserCaseProgress[]> {
    return Array.from(this.userCaseProgresses.values())
      .filter(progress => progress.userId === userId);
  }
  
  async completeClinicalCase(userId: number, caseId: number): Promise<UserCaseProgress> {
    const key = `${userId}-${caseId}`;
    const existingProgress = this.userCaseProgresses.get(key);
    
    if (existingProgress) {
      return existingProgress;
    } else {
      const newProgress: UserCaseProgress = {
        id: this.currentCaseProgressId++,
        userId,
        caseId,
        completed: true,
        completedAt: new Date()
      };
      this.userCaseProgresses.set(key, newProgress);
      return newProgress;
    }
  }
  
  // Méthode pour initialiser les données
  // ADAPTIVE QUIZ METHODS
  async getAdaptiveQuizQuestions(difficulty: string): Promise<AdaptiveQuizQuestion[]> {
    const allQuestions = Array.from(this.adaptiveQuestions.values());
    return allQuestions.filter(q => q.difficulty === difficulty);
  }
  
  async createQuizSession(userId: number, difficulty: string): Promise<QuizSession> {
    const sessionId = this.currentSessionId++;
    const newSession: QuizSession = {
      id: sessionId,
      userId,
      startedAt: new Date(),
      completedAt: null,
      score: null,
      questionsAnswered: 0,
      correctAnswers: 0,
      difficulty,
      xpEarned: 0
    };
    
    this.quizSessions.set(sessionId, newSession);
    return newSession;
  }
  
  async getQuizSession(sessionId: number): Promise<QuizSession | undefined> {
    return this.quizSessions.get(sessionId);
  }
  
  async saveQuizAnswer(
    sessionId: number, 
    questionId: number, 
    userAnswer: string, 
    isCorrect: boolean
  ): Promise<QuizSessionQuestion> {
    const questionAnswerId = this.currentSessionQuestionId++;
    
    const newAnswer: QuizSessionQuestion = {
      id: questionAnswerId,
      sessionId,
      questionId,
      userAnswer,
      isCorrect,
      answeredAt: new Date()
    };
    
    this.sessionQuestions.set(questionAnswerId, newAnswer);
    
    // Update session with the new answer
    const session = this.quizSessions.get(sessionId);
    if (session) {
      const updatedSession = {
        ...session,
        questionsAnswered: session.questionsAnswered + 1,
        correctAnswers: isCorrect ? session.correctAnswers + 1 : session.correctAnswers
      };
      this.quizSessions.set(sessionId, updatedSession);
    }
    
    return newAnswer;
  }
  
  async completeQuizSession(
    sessionId: number, 
    questionsAnswered: number, 
    correctAnswers: number, 
    score: number
  ): Promise<QuizSession> {
    const session = this.quizSessions.get(sessionId);
    if (!session) {
      throw new Error("Session de quiz non trouvée");
    }
    
    // Calculate XP earned based on difficulty and score
    let xpBase = 0;
    switch (session.difficulty) {
      case 'basic':
        xpBase = 10;
        break;
      case 'easy':
        xpBase = 20;
        break;
      case 'medium':
        xpBase = 35;
        break;
      case 'hard':
        xpBase = 50;
        break;
      case 'expert':
        xpBase = 75;
        break;
    }
    
    const xpEarned = Math.round(xpBase * (score / 100));
    
    const updatedSession: QuizSession = {
      ...session,
      completedAt: new Date(),
      questionsAnswered,
      correctAnswers,
      score,
      xpEarned
    };
    
    this.quizSessions.set(sessionId, updatedSession);
    return updatedSession;
  }
  
  async seedInitialData() {
    // Vérifier si des données existent déjà
    if (this.modules.size > 0) {
      console.log("Données déjà initialisées.");
      return;
    }
    
    console.log("Initialisation des données en mémoire...");
    this.seedModules();
    this.seedBadges();
    this.seedClinicalCases();
    this.seedAuscultationSounds();
    this.seedModuleContents();
    this.seedDetailedCases();
    this.seedAdaptiveQuizQuestions();
    console.log("Initialisation terminée.");
  }
  
  // SEED METHODS
  private seedModules() {
    const modulesData: Module[] = [
      {
        id: this.currentModuleId++,
        title: "Physiopathologie de l'asthme",
        description: "Découvrez les mécanismes fondamentaux de l'asthme, l'inflammation bronchique et les facteurs de risque.",
        duration: "3h",
        quizCount: 4,
        order: 1,
        isAvailable: true
      },
      {
        id: this.currentModuleId++,
        title: "Diagnostic clinique",
        description: "Maîtrisez l'examen clinique, la spirométrie et les autres examens complémentaires pour diagnostiquer l'asthme.",
        duration: "4h",
        quizCount: 5,
        order: 2,
        isAvailable: true
      },
      {
        id: this.currentModuleId++,
        title: "Traitements et prise en charge",
        description: "Apprenez les stratégies thérapeutiques modernes et les recommandations pour le traitement de l'asthme.",
        duration: "5h",
        quizCount: 6,
        order: 3,
        isAvailable: true
      },
      {
        id: this.currentModuleId++,
        title: "Cas particuliers et urgences",
        description: "Gérez les situations complexes et les urgences liées à l'asthme.",
        duration: "4h",
        quizCount: 5,
        order: 4,
        isAvailable: true
      },
      {
        id: this.currentModuleId++,
        title: "Suivi et éducation thérapeutique",
        description: "Maîtrisez le suivi des patients et l'éducation thérapeutique pour améliorer l'adhérence au traitement.",
        duration: "3h",
        quizCount: 4,
        order: 5,
        isAvailable: true
      }
    ];
    
    modulesData.forEach(module => {
      this.modules.set(module.id, module);
    });
  }
  
  private seedBadges() {
    const badgesData: Badge[] = [
      {
        id: this.currentBadgeId++,
        name: "Débutant",
        description: "A complété son inscription",
        imageUrl: "badge-beginner",
        category: "achievement"
      },
      {
        id: this.currentBadgeId++,
        name: "Expert en spirométrie",
        description: "A maîtrisé l'interprétation des résultats de spirométrie",
        imageUrl: "badge-spirometry",
        category: "knowledge"
      },
      {
        id: this.currentBadgeId++,
        name: "Maître du diagnostic",
        description: "A diagnostiqué correctement 10 cas cliniques",
        imageUrl: "badge-diagnostics",
        category: "achievement"
      },
      {
        id: this.currentBadgeId++,
        name: "Spécialiste du traitement",
        description: "A prescrit le traitement optimal pour 5 cas complexes",
        imageUrl: "badge-treatment",
        category: "progress"
      }
    ];
    
    badgesData.forEach(badge => {
      this.badges.set(badge.id, badge);
    });
  }
  
  private seedClinicalCases() {
    const casesData: ClinicalCase[] = [
      {
        id: this.currentCaseId++,
        title: "Crise d'asthme légère",
        description: "Un patient présentant des symptômes d'asthme léger à modéré",
        patientDetails: "Fatima, 19 ans, étudiante présentant une toux nocturne depuis 2 semaines avec dyspnée à l'effort",
        difficulty: "Facile",
        xpReward: 50
      },
      {
        id: this.currentCaseId++,
        title: "Asthme sévère non contrôlé",
        description: "Un cas complexe d'asthme sévère avec facteurs de risque multiples",
        patientDetails: "Ahmed, 45 ans, présentant une aggravation progressive des symptômes malgré le traitement",
        difficulty: "Difficile",
        xpReward: 100
      },
      {
        id: this.currentCaseId++,
        title: "Asthme chez l'enfant",
        description: "Diagnostic et prise en charge de l'asthme chez un enfant de 6 ans",
        patientDetails: "Youssef, 6 ans, présentant des épisodes récurrents de respiration sifflante et de toux",
        difficulty: "Moyen",
        xpReward: 75
      },
      {
        id: this.currentCaseId++,
        title: "Asthme et grossesse",
        description: "Cas complexe d'exacerbation d'asthme pendant la grossesse nécessitant une prise en charge spécifique",
        patientDetails: "Salma, 25 ans, enceinte de 20 semaines",
        difficulty: "Difficile",
        xpReward: 100
      }
    ];
    
    casesData.forEach(clinicalCase => {
      this.clinicalCases.set(clinicalCase.id, clinicalCase);
    });
  }
  
  private seedAuscultationSounds() {
    const soundsData: AuscultationSound[] = [
      {
        id: this.currentSoundId++,
        title: "Sibilants expiratoires",
        description: "Sons de sifflement caractéristiques lors de l'expiration, typiques de l'asthme",
        soundUrl: "sibilants-expiratoires",
        duration: "0:48"
      },
      {
        id: this.currentSoundId++,
        title: "Respiration normale",
        description: "Sons respiratoires normaux pour comparaison",
        soundUrl: "respiration-normale",
        duration: "0:52"
      },
      {
        id: this.currentSoundId++,
        title: "Wheezing sévère",
        description: "Sifflements bilatéraux audibles sans stéthoscope, indiquant une obstruction sévère",
        soundUrl: "wheezing-severe",
        duration: "0:45"
      },
      {
        id: this.currentSoundId++,
        title: "Crépitants fins",
        description: "Sons crépitants fins typiques de l'œdème pulmonaire ou pathologies interstitielles",
        soundUrl: "crepitants-fins",
        duration: "0:50"
      }
    ];
    
    soundsData.forEach(sound => {
      this.auscultationSounds.set(sound.id, sound);
    });
  }
  
  private seedModuleContents() {
    // Module 1 : Physiopathologie de l'asthme
    const module1Sections: ModuleSection[] = [
      {
        id: `section-1-1`,
        title: "Introduction à l'asthme",
        order: 1,
        blocks: [
          {
            id: `block-1-1-1`,
            type: 'text',
            title: "Définition de l'asthme",
            content: "L'asthme est une maladie inflammatoire chronique des voies respiratoires caractérisée par une hyperréactivité bronchique, une obstruction variable et réversible des voies aériennes et des exacerbations récurrentes."
          },
          {
            id: `block-1-1-2`,
            type: 'image',
            title: "Vue d'ensemble des voies respiratoires",
            content: "Anatomie des voies respiratoires impliquées dans l'asthme",
            imageUrl: "asthma-airways-overview.svg"
          }
        ]
      },
      {
        id: `section-1-2`,
        title: "Mécanismes inflammatoires",
        order: 2,
        blocks: [
          {
            id: `block-1-2-1`,
            type: 'text',
            title: "Cascade inflammatoire",
            content: "L'asthme implique une activation complexe de cellules immunitaires, notamment les mastocytes, les éosinophiles et les lymphocytes T. Ces cellules libèrent des médiateurs inflammatoires qui contribuent au bronchospasme, à l'œdème et à l'hypersécrétion de mucus."
          },
          {
            id: `block-1-2-2`,
            type: 'diagram',
            title: "Cascade inflammatoire de l'asthme",
            content: "Diagramme illustrant les interactions cellulaires dans l'inflammation asthmatique",
            diagramData: {
              type: "process",
              elements: [
                { id: "e1", x: 10, y: 10, width: 120, height: 60, label: "Allergènes", color: "#a0c4ff" },
                { id: "e2", x: 200, y: 10, width: 120, height: 60, label: "Mastocytes", color: "#ffadad" },
                { id: "e3", x: 200, y: 120, width: 120, height: 60, label: "Éosinophiles", color: "#ffadad" },
                { id: "e4", x: 390, y: 70, width: 120, height: 60, label: "Médiateurs inflammatoires", color: "#ffc6ff" },
                { id: "e5", x: 580, y: 70, width: 120, height: 60, label: "Symptômes d'asthme", color: "#caffbf" }
              ],
              connections: [
                { from: "e1", to: "e2", label: "active" },
                { from: "e2", to: "e4", label: "libèrent" },
                { from: "e3", to: "e4", label: "libèrent" },
                { from: "e4", to: "e5", label: "causent" }
              ]
            }
          }
        ]
      }
    ];
    
    this.moduleContents.set(1, module1Sections);
    
    // Module 2 : Diagnostic clinique
    const module2Sections: ModuleSection[] = [
      {
        id: `section-2-1`,
        title: "Évaluation clinique",
        order: 1,
        blocks: [
          {
            id: `block-2-1-1`,
            type: 'text',
            title: "Symptômes caractéristiques",
            content: "Les symptômes typiques de l'asthme comprennent: toux, respiration sifflante (wheezing), essoufflement (dyspnée) et oppression thoracique. Ces symptômes sont souvent variables, intermittents et s'aggravent la nuit ou tôt le matin."
          }
        ]
      },
      {
        id: `section-2-2`,
        title: "Tests diagnostiques",
        order: 2,
        blocks: [
          {
            id: `block-2-2-1`,
            type: 'text',
            title: "Spirométrie",
            content: "La spirométrie est l'examen de référence pour confirmer le diagnostic d'asthme. Elle mesure le volume expiratoire maximal en 1 seconde (VEMS) et la capacité vitale forcée (CVF). Un rapport VEMS/CVF réduit suggère une obstruction des voies respiratoires."
          },
          {
            id: `block-2-2-2`,
            type: 'image',
            title: "Courbe débit-volume",
            content: "Interprétation d'une courbe débit-volume typique en cas d'asthme",
            imageUrl: "spirometry-flow-volume-curve.svg"
          }
        ]
      }
    ];
    
    this.moduleContents.set(2, module2Sections);
  }
  
  private seedAdaptiveQuizQuestions() {
    // Créer les questions de quiz adaptatif
    const basicQuestions: AdaptiveQuizQuestion[] = [
      {
        id: this.currentQuestionId++,
        question: "Quelle est la définition correcte de l'asthme?",
        options: [
          { id: "opt1", text: "Une maladie inflammatoire chronique des voies respiratoires supérieures" },
          { id: "opt2", text: "Une maladie inflammatoire chronique des voies respiratoires inférieures caractérisée par une hyperréactivité bronchique" },
          { id: "opt3", text: "Une infection bactérienne des poumons" },
          { id: "opt4", text: "Une maladie génétique affectant uniquement les enfants" }
        ],
        correctAnswer: "opt2",
        explanation: "L'asthme est une maladie inflammatoire chronique des voies respiratoires inférieures caractérisée par une hyperréactivité bronchique, une obstruction variable et réversible des voies aériennes et des exacerbations récurrentes.",
        category: "Définition et physiopathologie",
        difficulty: "basic",
        xpReward: 10,
        imageUrl: null
      },
      {
        id: this.currentQuestionId++,
        question: "Quels sont les symptômes typiques de l'asthme?",
        options: [
          { id: "opt1", text: "Fièvre et douleurs musculaires" },
          { id: "opt2", text: "Maux de tête et vertiges" },
          { id: "opt3", text: "Toux, dyspnée, sifflements et oppression thoracique" },
          { id: "opt4", text: "Douleur abdominale et nausées" }
        ],
        correctAnswer: "opt3",
        explanation: "Les symptômes cardinaux de l'asthme sont la toux, la dyspnée (essoufflement), les sifflements respiratoires (wheezing) et l'oppression thoracique.",
        category: "Symptomatologie",
        difficulty: "basic",
        xpReward: 10,
        imageUrl: null
      },
      {
        id: this.currentQuestionId++,
        question: "Quel médicament est utilisé comme traitement de secours (rescue) dans l'asthme?",
        options: [
          { id: "opt1", text: "Corticostéroïdes inhalés" },
          { id: "opt2", text: "Beta-2 agonistes à courte durée d'action (SABA)" },
          { id: "opt3", text: "Antagonistes des leucotriènes" },
          { id: "opt4", text: "Antibiotiques" }
        ],
        correctAnswer: "opt2",
        explanation: "Les beta-2 agonistes à courte durée d'action (SABA), comme le salbutamol, sont utilisés comme traitement de secours pour soulager rapidement les symptômes aigus d'asthme.",
        category: "Traitement",
        difficulty: "basic",
        xpReward: 10,
        imageUrl: null
      },
      {
        id: this.currentQuestionId++,
        question: "Quel test est considéré comme l'examen de référence pour diagnostiquer l'asthme?",
        options: [
          { id: "opt1", text: "Radiographie thoracique" },
          { id: "opt2", text: "Test cutané d'allergie" },
          { id: "opt3", text: "Spirométrie avec test de réversibilité" },
          { id: "opt4", text: "Analyse sanguine" }
        ],
        correctAnswer: "opt3",
        explanation: "La spirométrie avec test de réversibilité est l'examen de référence pour le diagnostic de l'asthme. Une amélioration significative du VEMS après administration d'un bronchodilatateur confirme la réversibilité de l'obstruction bronchique.",
        category: "Diagnostic",
        difficulty: "basic",
        xpReward: 10,
        imageUrl: null
      },
      {
        id: this.currentQuestionId++,
        question: "Quelle cellule inflammatoire joue un rôle clé dans la physiopathologie de l'asthme allergique?",
        options: [
          { id: "opt1", text: "Neutrophile" },
          { id: "opt2", text: "Éosinophile" },
          { id: "opt3", text: "Érythrocyte" },
          { id: "opt4", text: "Plaquette" }
        ],
        correctAnswer: "opt2",
        explanation: "Les éosinophiles jouent un rôle central dans l'inflammation caractéristique de l'asthme allergique, libérant des médiateurs pro-inflammatoires qui contribuent aux lésions des voies respiratoires.",
        category: "Physiopathologie",
        difficulty: "basic",
        xpReward: 10,
        imageUrl: null
      }
    ];
    
    const easyQuestions: AdaptiveQuizQuestion[] = [
      {
        id: this.currentQuestionId++,
        question: "Comment évalue-t-on correctement le contrôle de l'asthme?",
        options: [
          { id: "opt1", text: "Uniquement par les tests de fonction pulmonaire" },
          { id: "opt2", text: "Par la fréquence des consultations d'urgence" },
          { id: "opt3", text: "En évaluant les symptômes diurnes, les limitations d'activité, les symptômes nocturnes et l'utilisation de médicaments de secours" },
          { id: "opt4", text: "Seulement par le nombre d'hospitalisations dans l'année" }
        ],
        correctAnswer: "opt3",
        explanation: "Le contrôle de l'asthme est évalué principalement par les symptômes diurnes, les limitations d'activité, les symptômes nocturnes et l'utilisation de médicaments de secours. Les tests de fonction pulmonaire sont complémentaires.",
        category: "Suivi",
        difficulty: "easy",
        xpReward: 20,
        imageUrl: null
      },
      {
        id: this.currentQuestionId++,
        question: "Quelle est la différence entre les corticostéroïdes inhalés (CSI) et les beta-2 agonistes à longue durée d'action (LABA)?",
        options: [
          { id: "opt1", text: "Les CSI diminuent l'inflammation bronchique, tandis que les LABA provoquent une bronchodilatation prolongée" },
          { id: "opt2", text: "Les CSI agissent rapidement, tandis que les LABA ont un effet retardé" },
          { id: "opt3", text: "Les CSI sont utilisés uniquement en cas d'urgence, tandis que les LABA sont des médicaments de fond" },
          { id: "opt4", text: "Les CSI sont administrés par voie orale, tandis que les LABA sont inhalés" }
        ],
        correctAnswer: "opt1",
        explanation: "Les corticostéroïdes inhalés (CSI) réduisent l'inflammation chronique des voies respiratoires, tandis que les beta-2 agonistes à longue durée d'action (LABA) provoquent une relaxation prolongée des muscles lisses bronchiques, entraînant une bronchodilatation durable.",
        category: "Traitement",
        difficulty: "easy",
        xpReward: 20,
        imageUrl: null
      },
      {
        id: this.currentQuestionId++,
        question: "Quels facteurs déclenchent généralement les exacerbations d'asthme?",
        options: [
          { id: "opt1", text: "Uniquement les allergènes saisonniers" },
          { id: "opt2", text: "Infections respiratoires, allergènes, exercice, air froid, pollution et stress" },
          { id: "opt3", text: "Uniquement les infections bactériennes" },
          { id: "opt4", text: "Uniquement la pollution atmosphérique" }
        ],
        correctAnswer: "opt2",
        explanation: "Les exacerbations d'asthme peuvent être déclenchées par divers facteurs, notamment les infections respiratoires (surtout virales), les allergènes, l'exercice physique, l'air froid, la pollution atmosphérique et le stress émotionnel.",
        category: "Facteurs déclenchants",
        difficulty: "easy",
        xpReward: 20,
        imageUrl: null
      },
      {
        id: this.currentQuestionId++,
        question: "Quelle est l'approche par étapes (step approach) recommandée pour la prise en charge de l'asthme?",
        options: [
          { id: "opt1", text: "Commencer par une corticothérapie systémique puis réduire progressivement" },
          { id: "opt2", text: "Utiliser d'abord des antibiotiques puis ajouter des bronchodilatateurs" },
          { id: "opt3", text: "Ajuster le traitement (intensification ou réduction) selon le niveau de contrôle de l'asthme" },
          { id: "opt4", text: "Toujours maintenir le même traitement quelle que soit l'évolution des symptômes" }
        ],
        correctAnswer: "opt3",
        explanation: "L'approche par étapes dans la prise en charge de l'asthme consiste à ajuster le traitement (intensification ou réduction) selon le niveau de contrôle des symptômes. Si l'asthme n'est pas contrôlé, on monte d'une étape; s'il est bien contrôlé pendant plusieurs mois, on peut envisager de descendre d'une étape.",
        category: "Prise en charge",
        difficulty: "easy",
        xpReward: 20,
        imageUrl: null
      },
      {
        id: this.currentQuestionId++,
        question: "Comment interprète-t-on correctement une spirométrie chez un patient asthmatique?",
        options: [
          { id: "opt1", text: "Un rapport VEMS/CVF normal exclut définitivement l'asthme" },
          { id: "opt2", text: "Une diminution du VEMS avec un rapport VEMS/CVF réduit suggère une obstruction; une amélioration après bronchodilatateur suggère un asthme" },
          { id: "opt3", text: "Une restriction pulmonaire (VEMS et CVF diminués avec rapport VEMS/CVF normal) est caractéristique de l'asthme" },
          { id: "opt4", text: "Seule la mesure du débit expiratoire de pointe est pertinente" }
        ],
        correctAnswer: "opt2",
        explanation: "Dans l'asthme, la spirométrie montre typiquement une obstruction (VEMS diminué avec rapport VEMS/CVF réduit). La réversibilité (amélioration du VEMS ≥12% et ≥200ml après administration d'un bronchodilatateur) est caractéristique de l'asthme.",
        category: "Diagnostic",
        difficulty: "easy",
        xpReward: 20,
        imageUrl: null
      }
    ];
    
    // Add all basic questions to the map
    basicQuestions.forEach(question => {
      this.adaptiveQuestions.set(question.id, question);
    });
    
    // Add all easy questions to the map
    easyQuestions.forEach(question => {
      this.adaptiveQuestions.set(question.id, question);
    });
    
    // Medium difficulty questions
    const mediumQuestions: AdaptiveQuizQuestion[] = [
      {
        id: this.currentQuestionId++,
        question: "Quels sont les principaux médiateurs inflammatoires impliqués dans la pathogénèse de l'asthme?",
        options: [
          { id: "opt1", text: "Histamine, leucotriènes et prostaglandines" },
          { id: "opt2", text: "Interleukines IL-4, IL-5, IL-13 et TNF-alpha" },
          { id: "opt3", text: "Facteurs du complément C3 et C5" },
          { id: "opt4", text: "Immunoglobulines IgG et IgM uniquement" }
        ],
        correctAnswer: "opt2",
        explanation: "Les cytokines de type Th2 comme IL-4, IL-5, IL-13 ainsi que TNF-alpha sont les principaux médiateurs inflammatoires impliqués dans la pathogenèse de l'asthme. Ils déclenchent le recrutement et l'activation des éosinophiles, la production d'IgE et le remodelage des voies respiratoires.",
        category: "Physiopathologie",
        difficulty: "medium",
        xpReward: 20,
        imageUrl: null
      },
      {
        id: this.currentQuestionId++,
        question: "Quel est le mécanisme d'action des corticostéroïdes inhalés dans le traitement de l'asthme?",
        options: [
          { id: "opt1", text: "Inhibition directe de la libération d'histamine par les mastocytes" },
          { id: "opt2", text: "Relaxation de la musculature lisse bronchique" },
          { id: "opt3", text: "Suppression de l'expression des gènes pro-inflammatoires via l'inhibition de facteurs de transcription comme NF-κB" },
          { id: "opt4", text: "Augmentation de la production de surfactant" }
        ],
        correctAnswer: "opt3",
        explanation: "Les corticostéroïdes inhalés agissent principalement en se liant aux récepteurs des glucocorticoïdes dans le cytoplasme, qui sont ensuite transloqués dans le noyau où ils inhibent des facteurs de transcription pro-inflammatoires comme NF-κB. Cela réduit l'expression des cytokines inflammatoires, des chimiokines et des molécules d'adhésion.",
        category: "Pharmacologie",
        difficulty: "medium",
        xpReward: 20,
        imageUrl: null
      },
      {
        id: this.currentQuestionId++,
        question: "Comment l'hyperréactivité bronchique est-elle évaluée cliniquement?",
        options: [
          { id: "opt1", text: "Par test de provocation à la méthacholine" },
          { id: "opt2", text: "Par mesure des IgE sériques totales" },
          { id: "opt3", text: "Par épreuve d'effort standardisée uniquement" },
          { id: "opt4", text: "Par scanner thoracique haute résolution" }
        ],
        correctAnswer: "opt1",
        explanation: "L'hyperréactivité bronchique est typiquement évaluée par le test de provocation à la méthacholine, qui consiste à administrer des concentrations croissantes de méthacholine par inhalation et à mesurer la diminution du VEMS. Une chute du VEMS de 20% pour une faible concentration de méthacholine indique une hyperréactivité bronchique significative.",
        category: "Diagnostic",
        difficulty: "medium",
        xpReward: 20,
        imageUrl: null
      }
    ];

    // Hard difficulty questions
    const hardQuestions: AdaptiveQuizQuestion[] = [
      {
        id: this.currentQuestionId++,
        question: "Quel est le rationnel d'utilisation des anticorps monoclonaux anti-IL-5 (comme le mepolizumab) dans le traitement de l'asthme sévère?",
        options: [
          { id: "opt1", text: "Ils réduisent la production de mucus et d'IgE" },
          { id: "opt2", text: "Ils ciblent l'inflammation neutrophilique des voies respiratoires" },
          { id: "opt3", text: "Ils réduisent l'éosinophilie en bloquant l'action de l'IL-5 sur les éosinophiles" },
          { id: "opt4", text: "Ils améliorent la fonction des récepteurs beta-2 adrénergiques" }
        ],
        correctAnswer: "opt3",
        explanation: "L'IL-5 est une cytokine essentielle pour la différenciation, la maturation, le recrutement et la survie des éosinophiles. Les anticorps anti-IL-5 comme le mepolizumab agissent en bloquant cette cytokine, réduisant ainsi l'éosinophilie sanguine et tissulaire, ce qui est particulièrement bénéfique dans l'asthme sévère à phénotype éosinophilique.",
        category: "Traitement",
        difficulty: "hard",
        xpReward: 30,
        imageUrl: null
      },
      {
        id: this.currentQuestionId++,
        question: "Dans l'asthme allergique, quelle voie de signalisation est principalement activée après exposition à un allergène?",
        options: [
          { id: "opt1", text: "Voie Th1 avec production d'IFN-gamma et d'IL-2" },
          { id: "opt2", text: "Voie Th17 avec production d'IL-17 et d'IL-22" },
          { id: "opt3", text: "Voie Th2 avec production d'IL-4, IL-5 et IL-13" },
          { id: "opt4", text: "Voie Treg avec production d'IL-10 et de TGF-beta" }
        ],
        correctAnswer: "opt3",
        explanation: "Dans l'asthme allergique, l'exposition à un allergène induit principalement une réponse immunitaire de type Th2, caractérisée par la production de cytokines comme IL-4 (qui favorise la commutation isotypique vers la production d'IgE), IL-5 (qui recrute et active les éosinophiles) et IL-13 (qui contribue à l'hyperréactivité bronchique et à l'hypersécrétion de mucus).",
        category: "Immunologie",
        difficulty: "hard",
        xpReward: 30,
        imageUrl: null
      },
      {
        id: this.currentQuestionId++,
        question: "Quelle est la principale différence physiopathologique entre l'asthme à début précoce et l'asthme à début tardif?",
        options: [
          { id: "opt1", text: "L'asthme à début précoce implique principalement une inflammation neutrophilique, contrairement à l'asthme à début tardif" },
          { id: "opt2", text: "L'asthme à début précoce est généralement allergique avec une inflammation éosinophilique de type Th2, tandis que l'asthme à début tardif est souvent non-allergique avec des phénotypes inflammatoires variables" },
          { id: "opt3", text: "L'asthme à début précoce répond mieux aux bronchodilatateurs qu'aux corticostéroïdes" },
          { id: "opt4", text: "L'asthme à début tardif est toujours associé à une BPCO sous-jacente" }
        ],
        correctAnswer: "opt2",
        explanation: "L'asthme à début précoce (généralement avant l'âge de 12 ans) est typiquement associé à une atopie, des antécédents familiaux d'asthme, et présente une inflammation éosinophilique de type Th2 classique. L'asthme à début tardif est plus hétérogène, souvent non allergique, et peut présenter différents phénotypes inflammatoires incluant les phénotypes neutrophilique ou pauci-granulocytaire.",
        category: "Physiopathologie",
        difficulty: "hard",
        xpReward: 30,
        imageUrl: null
      }
    ];

    // Expert difficulty questions
    const expertQuestions: AdaptiveQuizQuestion[] = [
      {
        id: this.currentQuestionId++,
        question: "Un patient asthmatique présente une obstruction persistante malgré un traitement optimal. Parmi les mécanismes suivants, lequel contribue le plus probablement au remodelage bronchique irréversible?",
        options: [
          { id: "opt1", text: "Hypertrophie et hyperplasie du muscle lisse bronchique" },
          { id: "opt2", text: "Bronchoconstriction aiguë induite par les IgE" },
          { id: "opt3", text: "Désensibilisation des récepteurs beta-2 adrénergiques" },
          { id: "opt4", text: "Augmentation transitoire de la perméabilité épithéliale" }
        ],
        correctAnswer: "opt1",
        explanation: "Le remodelage bronchique irréversible dans l'asthme sévère est caractérisé par plusieurs changements structurels, dont l'hypertrophie et l'hyperplasie du muscle lisse bronchique est l'une des plus importantes. Ce processus implique également un épaississement de la membrane basale réticulaire, une fibrose sous-épithéliale, une hyperplasie des cellules caliciformes et une augmentation de la vascularisation, conduisant à une obstruction partiellement irréversible.",
        category: "Physiopathologie avancée",
        difficulty: "expert",
        xpReward: 50,
        imageUrl: null
      },
      {
        id: this.currentQuestionId++,
        question: "Quel est le rôle des cellules lymphoïdes innées de type 2 (ILC2) dans la pathogénèse de l'asthme?",
        options: [
          { id: "opt1", text: "Elles produisent des interférons de type I pour supprimer l'inflammation allergique" },
          { id: "opt2", text: "Elles sécrètent des cytokines de type 2 (IL-5, IL-13) en réponse à des alarmines comme IL-33, TSLP et IL-25, indépendamment de la reconnaissance d'antigènes spécifiques" },
          { id: "opt3", text: "Elles présentent les antigènes aux lymphocytes T naïfs" },
          { id: "opt4", text: "Elles produisent des anticorps IgE sans aide des lymphocytes T" }
        ],
        correctAnswer: "opt2",
        explanation: "Les cellules lymphoïdes innées de type 2 (ILC2) sont une population cellulaire récemment identifiée qui joue un rôle crucial dans l'immunité de type 2 et l'asthme. Contrairement aux lymphocytes T, elles ne possèdent pas de récepteurs spécifiques d'antigènes mais répondent rapidement aux alarmines (IL-33, TSLP, IL-25) libérées par les cellules épithéliales endommagées en produisant de grandes quantités de cytokines de type 2 comme IL-5 et IL-13, contribuant ainsi à l'inflammation allergique indépendamment des mécanismes adaptatifs.",
        category: "Immunologie avancée",
        difficulty: "expert",
        xpReward: 50,
        imageUrl: null
      },
      {
        id: this.currentQuestionId++,
        question: "Dans le contexte de l'asthme sévère réfractaire, quels biomarqueurs peuvent être utilisés pour guider la sélection de la biothérapie la plus appropriée?",
        options: [
          { id: "opt1", text: "Le pH du condensat d'air exhalé et les niveaux de monoxyde d'azote exhalé (FeNO)" },
          { id: "opt2", text: "Les niveaux sériques d'IgG4 et la numération plaquettaire" },
          { id: "opt3", text: "La numération des éosinophiles sanguins, les niveaux de périostine sérique et le FeNO" },
          { id: "opt4", text: "La concentration sérique de protéine C-réactive et le rapport CD4/CD8 dans le lavage broncho-alvéolaire" }
        ],
        correctAnswer: "opt3",
        explanation: "Dans la prise en charge personnalisée de l'asthme sévère, plusieurs biomarqueurs peuvent orienter le choix de la biothérapie. La numération des éosinophiles sanguins (seuil souvent fixé à >300 cellules/µL) est utilisée pour les anti-IL-5 (mepolizumab, reslizumab) et l'anti-IL5R (benralizumab). La périostine sérique est associée à l'activité de l'IL-13 et peut prédire la réponse aux anti-IL-13 (tralokinumab) ou anti-IL-4R (dupilumab). Le FeNO élevé, reflétant l'inflammation de type 2, peut également prédire la réponse au dupilumab ou aux anti-IgE (omalizumab).",
        category: "Médecine de précision",
        difficulty: "expert",
        xpReward: 50,
        imageUrl: null
      }
    ];

    // Add all medium questions to the map
    mediumQuestions.forEach(question => {
      this.adaptiveQuestions.set(question.id, question);
    });
    
    // Add all hard questions to the map
    hardQuestions.forEach(question => {
      this.adaptiveQuestions.set(question.id, question);
    });
    
    // Add all expert questions to the map
    expertQuestions.forEach(question => {
      this.adaptiveQuestions.set(question.id, question);
    });
  }
  
  private seedDetailedCases() {
    // Cas clinique détaillé pour le cas #1
    const detailedCase1: DetailedClinicalCase = {
      id: 1,
      title: "Crise d'asthme légère",
      description: "Un patient présentant des symptômes d'asthme léger à modéré",
      patientDetails: "Fatima, 19 ans, étudiante présentant une toux nocturne depuis 2 semaines avec dyspnée à l'effort",
      history: "Fatima est une étudiante de 19 ans qui se présente avec une toux nocturne persistante depuis 2 semaines. Elle signale également un essoufflement lors d'efforts physiques modérés, comme monter les escaliers. Elle n'a pas d'antécédents médicaux significatifs, mais mentionne des épisodes similaires pendant l'enfance qui se sont résolus spontanément. Elle a récemment déménagé dans un nouvel appartement avec un chat. Elle ne fume pas.",
      physicalExam: "À l'examen physique, Fatima est en bon état général. Signes vitaux: FC 88/min, FR 18/min, TA 120/80 mmHg, SaO2 97% en air ambiant. L'auscultation pulmonaire révèle des sibilants expiratoires légers dans les deux champs pulmonaires. Le reste de l'examen clinique est normal.",
      investigations: "Spirométrie: VEMS 75% de la valeur prédite, CVF 85% de la valeur prédite, rapport VEMS/CVF à 0,82. Test de réversibilité: Amélioration du VEMS de 15% après administration de salbutamol. NFS: légère éosinophilie (500 cellules/µL). IgE totales: élevées à 280 UI/mL.",
      diagnosis: "Asthme léger à modéré, probablement déclenché par une allergie aux acariens ou aux squames de chat dans le nouvel environnement.",
      treatment: "Salbutamol (β2-agoniste à courte durée d'action) en inhalation, 2 bouffées au besoin pour les symptômes aigus.\nCorticostéroïde inhalé à faible dose (béclométasone 100 µg) 2 fois par jour.\nÉviter les allergènes identifiés: mesures contre les acariens, limiter le contact avec le chat.\nPlan d'action écrit pour la gestion des symptômes.",
      followUp: "Contrôle dans 4 semaines pour évaluer la réponse au traitement.\nRévision de la technique d'inhalation.\nConsidérer un test d'allergie cutané si les symptômes persistent.",
      difficulty: "Facile",
      xpReward: 50,
      imageUrls: ["spirometry-asthma-mild.svg"],
      quizData: {
        questions: [
          // Questions pour l'anamnèse
          {
            id: "q1-case1-history",
            text: "Quels symptômes dans l'histoire de Fatima sont les plus évocateurs d'asthme?",
            type: "multiple-choice",
            options: [
              { id: "q1-a", text: "Toux nocturne et dyspnée d'effort" },
              { id: "q1-b", text: "Fièvre et transpiration nocturne" },
              { id: "q1-c", text: "Douleurs thoraciques et palpitations" },
              { id: "q1-d", text: "Maux de tête et fatigue" }
            ],
            correctAnswer: "q1-a",
            explanation: "La toux nocturne et la dyspnée d'effort sont des symptômes classiques de l'asthme. La variabilité temporelle des symptômes (aggravation nocturne) et le déclenchement par l'exercice sont hautement suggestifs d'asthme.",
            points: 10
          },
          {
            id: "q2-case1-history",
            text: "Quel antécédent dans l'histoire de Fatima constitue un facteur de risque pour l'asthme?",
            type: "multiple-choice",
            options: [
              { id: "q2-a", text: "Son genre (féminin)" },
              { id: "q2-b", text: "Son âge (19 ans)" },
              { id: "q2-c", text: "Ses épisodes similaires dans l'enfance" },
              { id: "q2-d", text: "Le fait qu'elle soit étudiante" }
            ],
            correctAnswer: "q2-c",
            explanation: "Des antécédents d'épisodes respiratoires similaires dans l'enfance suggèrent une prédisposition à l'asthme qui peut se réactiver à l'âge adulte, particulièrement en présence de nouveaux facteurs déclenchants.",
            points: 10
          },
          
          // Questions pour l'examen physique
          {
            id: "q3-case1-exam",
            text: "Quelle constatation à l'examen physique est la plus caractéristique de l'asthme?",
            type: "multiple-choice",
            options: [
              { id: "q3-a", text: "FC à 88/min" },
              { id: "q3-b", text: "Sibilants expiratoires bilatéraux" },
              { id: "q3-c", text: "TA à 120/80 mmHg" },
              { id: "q3-d", text: "SaO2 à 97%" }
            ],
            correctAnswer: "q3-b",
            explanation: "Les sibilants expiratoires bilatéraux sont caractéristiques de l'obstruction bronchique dans l'asthme. Ils représentent le bruit produit par l'air circulant à travers des voies aériennes rétrécies.",
            points: 10
          },
          {
            id: "q4-case1-exam",
            text: "Comment interprétez-vous les signes vitaux de Fatima?",
            type: "multiple-choice",
            options: [
              { id: "q4-a", text: "Ils suggèrent une exacerbation sévère" },
              { id: "q4-b", text: "Ils indiquent une détresse respiratoire" },
              { id: "q4-c", text: "Ils sont dans les limites normales" },
              { id: "q4-d", text: "Ils montrent une hypoxémie significative" }
            ],
            correctAnswer: "q4-c",
            explanation: "Les signes vitaux de Fatima sont dans les limites normales, ce qui correspond à un asthme léger à modéré bien compensé. Dans une exacerbation sévère, on s'attendrait à une tachycardie, tachypnée et potentiellement une diminution de la SaO2.",
            points: 10
          },
          
          // Questions pour les investigations
          {
            id: "q5-case1-invest",
            text: "Quel est le critère spirométrique suggérant une réversibilité significative de l'obstruction bronchique?",
            type: "multiple-choice",
            options: [
              { id: "q5-a", text: "Amélioration du VEMS > 5%" },
              { id: "q5-b", text: "Amélioration du VEMS > 12% et > 200 mL" },
              { id: "q5-c", text: "Amélioration de la CVF > 10%" },
              { id: "q5-d", text: "Normalisation complète du rapport VEMS/CVF" }
            ],
            correctAnswer: "q5-b",
            explanation: "Une amélioration du VEMS > 12% et > 200 mL après administration d'un bronchodilatateur indique une réversibilité significative et soutient le diagnostic d'asthme.",
            points: 10
          },
          {
            id: "q6-case1-invest",
            text: "Quelle est la signification de l'éosinophilie légère (500 cellules/µL) chez Fatima?",
            type: "multiple-choice",
            options: [
              { id: "q6-a", text: "Elle suggère une infection parasitaire" },
              { id: "q6-b", text: "Elle est compatible avec un asthme allergique" },
              { id: "q6-c", text: "Elle indique une leucémie débutante" },
              { id: "q6-d", text: "C'est une valeur normale sans signification" }
            ],
            correctAnswer: "q6-b",
            explanation: "Une éosinophilie sanguine légère est fréquente dans l'asthme allergique et reflète l'inflammation éosinophilique des voies respiratoires, caractéristique de la réaction allergique de type Th2.",
            points: 10
          },
          
          // Questions pour le diagnostic
          {
            id: "q7-case1-diag",
            text: "Quel est le diagnostic le plus probable pour Fatima?",
            type: "multiple-choice",
            options: [
              { id: "q7-a", text: "Bronchite aiguë" },
              { id: "q7-b", text: "Asthme léger à modéré d'origine allergique" },
              { id: "q7-c", text: "Bronchopneumopathie chronique obstructive (BPCO)" },
              { id: "q7-d", text: "Infection respiratoire haute persistante" }
            ],
            correctAnswer: "q7-b",
            explanation: "L'ensemble des symptômes (toux nocturne, dyspnée d'effort), les antécédents (épisodes similaires dans l'enfance), l'exposition à un allergène potentiel (chat), l'examen physique (sibilants) et les tests (réversibilité à la spirométrie, éosinophilie) sont très évocateurs d'un asthme léger à modéré d'origine allergique.",
            points: 10
          },
          {
            id: "q8-case1-diag",
            text: "Parmi les éléments suivants, lequel est le plus susceptible d'avoir déclenché les symptômes de Fatima?",
            type: "multiple-choice",
            options: [
              { id: "q8-a", text: "Son âge (19 ans)" },
              { id: "q8-b", text: "Son régime alimentaire" },
              { id: "q8-c", text: "Le déménagement dans un nouvel appartement avec un chat" },
              { id: "q8-d", text: "Le changement de saison" }
            ],
            correctAnswer: "q8-c",
            explanation: "Le contact avec un nouvel allergène, comme les squames de chat, est un facteur déclenchant courant de l'asthme, en particulier chez les personnes ayant des antécédents d'asthme dans l'enfance.",
            points: 10
          },
          
          // Questions pour le traitement
          {
            id: "q9-case1-treat",
            text: "Quel est le traitement de fond le plus approprié pour Fatima, compte tenu de sa présentation clinique?",
            type: "multiple-choice",
            options: [
              { id: "q9-a", text: "Corticostéroïde inhalé à faible dose uniquement" },
              { id: "q9-b", text: "β2-agoniste à courte durée d'action uniquement" },
              { id: "q9-c", text: "Antagoniste des récepteurs des leucotriènes" },
              { id: "q9-d", text: "Corticostéroïde oral à faible dose" }
            ],
            correctAnswer: "q9-a",
            explanation: "Pour un asthme léger à modéré, un corticostéroïde inhalé à faible dose est le traitement de fond de première intention, avec un β2-agoniste à courte durée d'action en cas de besoin pour les symptômes aigus.",
            points: 10
          },
          {
            id: "q10-case1-treat",
            text: "Quelle est la place du β2-agoniste à courte durée d'action (salbutamol) dans le traitement de Fatima?",
            type: "multiple-choice",
            options: [
              { id: "q10-a", text: "Il doit être utilisé régulièrement, matin et soir" },
              { id: "q10-b", text: "Il doit être utilisé uniquement en cas de symptômes aigus" },
              { id: "q10-c", text: "Il n'est pas nécessaire dans son cas" },
              { id: "q10-d", text: "Il doit remplacer le corticostéroïde inhalé" }
            ],
            correctAnswer: "q10-b",
            explanation: "Le β2-agoniste à courte durée d'action (SABA) comme le salbutamol est utilisé comme médicament de secours, à la demande, pour soulager rapidement les symptômes aigus. Il ne doit pas être utilisé régulièrement comme traitement de fond car cela peut masquer une inflammation non contrôlée et augmenter le risque d'exacerbations.",
            points: 10
          },
          
          // Questions pour le suivi
          {
            id: "q11-case1-follow",
            text: "Quel est l'objectif principal du suivi à 4 semaines pour Fatima?",
            type: "multiple-choice",
            options: [
              { id: "q11-a", text: "Renouveler son ordonnance de médicaments" },
              { id: "q11-b", text: "Évaluer la réponse au traitement et ajuster si nécessaire" },
              { id: "q11-c", text: "Réaliser des tests d'allergie cutanés" },
              { id: "q11-d", text: "Vérifier sa technique d'inhalation uniquement" }
            ],
            correctAnswer: "q11-b",
            explanation: "L'objectif principal du suivi à court terme (4 semaines) est d'évaluer la réponse au traitement initial et de l'ajuster si nécessaire. Cela comprend l'évaluation du contrôle des symptômes, de l'utilisation des médicaments de secours, et des effets secondaires potentiels.",
            points: 10
          },
          {
            id: "q12-case1-follow",
            text: "Pourquoi est-il important de vérifier la technique d'inhalation lors du suivi?",
            type: "multiple-choice",
            options: [
              { id: "q12-a", text: "Pour réduire le coût du traitement" },
              { id: "q12-b", text: "Car une mauvaise technique peut réduire significativement l'efficacité du traitement" },
              { id: "q12-c", text: "Car les dispositifs d'inhalation changent fréquemment" },
              { id: "q12-d", text: "Uniquement pour les patients âgés" }
            ],
            correctAnswer: "q12-b",
            explanation: "Une technique d'inhalation incorrecte est très fréquente (jusqu'à 70-80% des patients) et peut réduire considérablement l'efficacité du traitement inhalé. La vérification et l'éducation régulières sur la technique correcte sont essentielles pour optimiser les résultats thérapeutiques.",
            points: 10
          }
        ]
      }
    };
    
    // Cas clinique détaillé pour le cas #2
    const detailedCase2: DetailedClinicalCase = {
      id: 2,
      title: "Asthme sévère non contrôlé",
      description: "Un cas complexe d'asthme sévère avec facteurs de risque multiples",
      patientDetails: "Ahmed, 45 ans, présentant une aggravation progressive des symptômes malgré le traitement",
      history: "Ahmed est un homme de 45 ans qui se présente aux urgences avec une dyspnée sévère, une respiration sifflante et une sensation d'oppression thoracique depuis 48 heures. Il est connu pour son asthme depuis l'âge de 20 ans. Il a été hospitalisé trois fois au cours de la dernière année pour des exacerbations similaires. Il signale une utilisation quotidienne de son inhalateur de secours (4-6 fois par jour). Il est fumeur (20 paquets-année) et travaille dans une usine de produits chimiques. Il prend actuellement une association corticostéroïde inhalé/β2-agoniste à longue durée d'action à dose moyenne.",
      physicalExam: "L'examen révèle un patient en détresse respiratoire modérée. Signes vitaux: FC 110/min, FR 24/min, TA 145/90 mmHg, SaO2 92% en air ambiant, température 37.5°C. L'auscultation pulmonaire montre des sibilants diffus et une diminution généralisée du murmure vésiculaire. Utilisation évidente des muscles respiratoires accessoires. On note également un eczéma sur les mains et les avant-bras.",
      investigations: "Spirométrie (lors d'une visite antérieure): VEMS 55% de la valeur prédite, avec réversibilité partielle. Radiographie thoracique actuelle: hyperinflation sans infiltrat. Gaz du sang artériel: pH 7.37, PaO2 68 mmHg, PaCO2 42 mmHg. NFS: éosinophilie marquée (800 cellules/µL).",
      diagnosis: "Exacerbation d'asthme sévère sur fond d'asthme mal contrôlé. Facteurs contribuant possiblement à une mauvaise maîtrise: tabagisme actif, exposition professionnelle, mauvaise observance et/ou technique d'inhalation inadéquate.",
      treatment: "Prise en charge de l'exacerbation:\n- Oxygénothérapie pour maintenir SaO2 > 94%\n- Salbutamol en nébulisation (5 mg) et ipratropium (500 µg) toutes les 20 minutes pour la première heure\n- Prednisolone 40 mg par voie orale pendant 5 jours\n\nPlan à long terme:\n- Passage à une association CSI/LABA à forte dose\n- Évaluation pour l'ajout d'un antagoniste muscarinique à longue durée d'action (LAMA)\n- Considérer une biothérapie (anti-IgE ou anti-IL5) si les critères sont remplis\n- Programme intensif de sevrage tabagique\n- Évaluation des risques professionnels et mesures de protection",
      followUp: "Référence à un pneumologue spécialisé en asthme sévère\nSuivi en médecine du travail\nÉducation thérapeutique renforcée\nPlan d'action écrit détaillé\nRéévaluation dans 2 semaines",
      difficulty: "Difficile",
      xpReward: 100,
      imageUrls: ["severe-asthma-spirometry.svg", "chest-xray-severe-asthma.svg"],
      quizData: {
        questions: [
          // Questions pour l'anamnèse
          {
            id: "q1-case2-history",
            text: "Quels sont les éléments de l'histoire d'Ahmed qui indiquent une mauvaise maîtrise de son asthme?",
            type: "multiple-choice",
            options: [
              { id: "q1-a", text: "Son âge de 45 ans" },
              { id: "q1-b", text: "Les multiples hospitalisations et l'utilisation fréquente du bronchodilatateur de secours" },
              { id: "q1-c", text: "Son genre masculin" },
              { id: "q1-d", text: "L'apparition récente de l'asthme" }
            ],
            correctAnswer: "q1-b",
            explanation: "Les hospitalisations répétées (trois fois dans l'année) et l'utilisation quotidienne (4-6 fois/jour) du bronchodilatateur de secours sont des indicateurs clairs d'un asthme mal contrôlé selon les critères GINA. Une utilisation de β2-agonistes à courte durée d'action > 2 fois/semaine indique déjà un asthme partiellement contrôlé.",
            points: 15
          },
          {
            id: "q2-case2-history",
            text: "Quels facteurs de risque modifiables identifiez-vous dans l'histoire d'Ahmed?",
            type: "multiple-choice",
            options: [
              { id: "q2-a", text: "Son tabagisme actif et son exposition professionnelle" },
              { id: "q2-b", text: "Ses antécédents d'asthme depuis l'âge de 20 ans" },
              { id: "q2-c", text: "Son traitement par association CSI/LABA" },
              { id: "q2-d", text: "Son âge et son genre" }
            ],
            correctAnswer: "q2-a",
            explanation: "Le tabagisme actif (20 paquets-année) et l'exposition professionnelle à des produits chimiques sont des facteurs de risque modifiables majeurs qui contribuent au mauvais contrôle de l'asthme. Leur suppression peut améliorer significativement le contrôle de la maladie.",
            points: 15
          },
          
          // Questions pour l'examen physique
          {
            id: "q3-case2-exam",
            text: "Parmi les éléments suivants, lequel est le signe le plus préoccupant suggérant une exacerbation d'asthme potentiellement fatale?",
            type: "multiple-choice",
            options: [
              { id: "q3-a", text: "Fréquence respiratoire à 24/min" },
              { id: "q3-b", text: "Saturation en oxygène à 92%" },
              { id: "q3-c", text: "Utilisation des muscles respiratoires accessoires" },
              { id: "q3-d", text: "Silence auscultatoire (absence de sibilants)" }
            ],
            correctAnswer: "q3-d",
            explanation: "Le silence auscultatoire est un signe alarmant qui indique une obstruction bronchique si sévère que le flux d'air est trop faible pour générer des sibilants audibles. C'est un signe d'alerte d'asthme quasi-fatal nécessitant une prise en charge urgente.",
            points: 15
          },
          {
            id: "q4-case2-exam",
            text: "Comment peut-on évaluer la sévérité de l'exacerbation d'Ahmed sur la base de son examen physique?",
            type: "multiple-choice",
            options: [
              { id: "q4-a", text: "Exacerbation légère" },
              { id: "q4-b", text: "Exacerbation modérée" },
              { id: "q4-c", text: "Exacerbation sévère" },
              { id: "q4-d", text: "Arrêt respiratoire imminent" }
            ],
            correctAnswer: "q4-b",
            explanation: "L'examen d'Ahmed révèle une détresse respiratoire modérée avec une tachycardie (FC 110/min), une tachypnée (FR 24/min), une SaO2 à 92%, et l'utilisation des muscles accessoires, ce qui correspond à une exacerbation modérée. Une exacerbation sévère présenterait une SaO2 < 90%, une incapacité à terminer des phrases, une agitation, et une FR > 30/min.",
            points: 15
          },
          
          // Questions pour les investigations
          {
            id: "q5-case2-invest",
            text: "Quelle est l'interprétation correcte des gaz du sang d'Ahmed?",
            type: "multiple-choice",
            options: [
              { id: "q5-a", text: "Acidose respiratoire avec hypoxémie" },
              { id: "q5-b", text: "Hypoxémie sans troubles acido-basiques significatifs" },
              { id: "q5-c", text: "Alcalose respiratoire avec hypercapnie" },
              { id: "q5-d", text: "Valeurs normales pour un patient asthmatique" }
            ],
            correctAnswer: "q5-b",
            explanation: "Les gaz du sang d'Ahmed montrent une hypoxémie modérée (PaO2 68 mmHg, normale > 80 mmHg) sans troubles acido-basiques significatifs (pH 7.37, PaCO2 42 mmHg, les deux étant dans les limites normales). L'hypoxémie sans hypercapnie est typique des exacerbations d'asthme modérées.",
            points: 15
          },
          {
            id: "q6-case2-invest",
            text: "Que suggère la présence d'une éosinophilie marquée (800 cellules/µL) chez Ahmed?",
            type: "multiple-choice",
            options: [
              { id: "q6-a", text: "Une infection parasitaire concomitante" },
              { id: "q6-b", text: "Un asthme de type T2-high, potentiellement répondeur aux biothérapies ciblées" },
              { id: "q6-c", text: "Un syndrome de Churg-Strauss" },
              { id: "q6-d", text: "Une réaction allergique médicamenteuse" }
            ],
            correctAnswer: "q6-b",
            explanation: "Une éosinophilie sanguine marquée (>300 cellules/µL) est caractéristique d'un asthme de type T2-high (inflammation de type 2), qui est souvent associé à un asthme allergique ou à éosinophiles. Ce phénotype répond généralement bien aux corticostéroïdes et pourrait bénéficier de biothérapies ciblées comme les anti-IL5 ou anti-IgE.",
            points: 15
          },
          
          // Questions pour le diagnostic
          {
            id: "q7-case2-diag",
            text: "Quel est le diagnostic le plus précis pour Ahmed?",
            type: "multiple-choice",
            options: [
              { id: "q7-a", text: "Bronchopneumopathie chronique obstructive (BPCO)" },
              { id: "q7-b", text: "Exacerbation d'asthme sur asthme mal contrôlé" },
              { id: "q7-c", text: "Syndrome de chevauchement asthme-BPCO (ACOS)" },
              { id: "q7-d", text: "Pneumonie avec bronchospasme" }
            ],
            correctAnswer: "q7-b",
            explanation: "Le tableau clinique d'Ahmed correspond à une exacerbation d'asthme sur fond d'asthme mal contrôlé, comme l'indiquent ses antécédents d'asthme connu, ses exacerbations récurrentes, l'utilisation fréquente de bronchodilatateurs de secours, ses symptômes typiques, et la présence de facteurs de risque identifiables (tabagisme, exposition professionnelle).",
            points: 15
          },
          {
            id: "q8-case2-diag",
            text: "Quel facteur contribue le plus probablement au mauvais contrôle de l'asthme chez Ahmed?",
            type: "multiple-choice",
            options: [
              { id: "q8-a", text: "Son âge (45 ans)" },
              { id: "q8-b", text: "Son tabagisme actif" },
              { id: "q8-c", text: "La dose moyenne de corticostéroïde inhalé" },
              { id: "q8-d", text: "L'absence d'antagoniste des récepteurs des leucotriènes" }
            ],
            correctAnswer: "q8-b",
            explanation: "Le tabagisme actif est l'un des facteurs les plus importants de mauvais contrôle de l'asthme. Il diminue l'efficacité des corticostéroïdes inhalés, augmente l'inflammation des voies respiratoires et accélère le déclin de la fonction pulmonaire.",
            points: 15
          },
          
          // Questions pour le traitement
          {
            id: "q9-case2-treat",
            text: "Quelle est la prise en charge initiale la plus appropriée pour l'exacerbation d'Ahmed?",
            type: "multiple-choice",
            options: [
              { id: "q9-a", text: "Augmentation immédiate de son traitement de fond habituel" },
              { id: "q9-b", text: "Oxygène, bronchodilatateurs à courte durée d'action en nébulisation, et corticostéroïdes systémiques" },
              { id: "q9-c", text: "Antibiotiques à large spectre et mucolytiques" },
              { id: "q9-d", text: "Ventilation non invasive (VNI) immédiate" }
            ],
            correctAnswer: "q9-b",
            explanation: "La prise en charge initiale d'une exacerbation d'asthme modérée à sévère repose sur trois éléments essentiels: l'oxygénothérapie pour corriger l'hypoxémie, les bronchodilatateurs à courte durée d'action en nébulisation (salbutamol, ipratropium) pour lever le bronchospasme, et les corticostéroïdes systémiques pour réduire l'inflammation.",
            points: 15
          },
          {
            id: "q10-case2-treat",
            text: "Quelle biothérapie serait la plus appropriée pour Ahmed s'il présente un asthme sévère à phénotype éosinophilique malgré un traitement optimal?",
            type: "multiple-choice",
            options: [
              { id: "q10-a", text: "Omalizumab (anti-IgE)" },
              { id: "q10-b", text: "Mépolizumab ou benralizumab (anti-IL5)" },
              { id: "q10-c", text: "Dupilumab (anti-IL4/IL13)" },
              { id: "q10-d", text: "Toutes ces biothérapies pourraient être envisagées selon le profil exact du patient" }
            ],
            correctAnswer: "q10-d",
            explanation: "Le choix d'une biothérapie dépend du phénotype précis de l'asthme. Avec une éosinophilie marquée, les anti-IL5 pourraient être privilégiés, mais le choix final dépend de plusieurs paramètres comme le taux d'IgE, le niveau d'éosinophilie, la présence de polypes nasaux, etc.",
            points: 15
          },
          
          // Questions pour le suivi
          {
            id: "q11-case2-follow",
            text: "Quelle est la raison principale de référer Ahmed à un pneumologue spécialisé en asthme sévère?",
            type: "multiple-choice",
            options: [
              { id: "q11-a", text: "C'est obligatoire pour tous les patients asthmatiques" },
              { id: "q11-b", text: "Pour évaluer l'indication d'une biothérapie et optimiser la prise en charge d'un asthme sévère" },
              { id: "q11-c", text: "Uniquement pour réaliser une spirométrie" },
              { id: "q11-d", text: "Pour lui prescrire des antibiotiques plus puissants" }
            ],
            correctAnswer: "q11-b",
            explanation: "Un pneumologue spécialisé en asthme sévère est nécessaire pour évaluer l'indication d'une biothérapie ciblée (qui nécessite des critères précis) et pour optimiser la prise en charge d'un asthme sévère non contrôlé malgré un traitement conventionnel optimal. Cette expertise est particulièrement importante dans les cas complexes comme celui d'Ahmed.",
            points: 15
          },
          {
            id: "q12-case2-follow",
            text: "Quel élément du suivi est essentiel pour réduire le risque d'exacerbations futures chez Ahmed?",
            type: "multiple-choice",
            options: [
              { id: "q12-a", text: "Sevrage tabagique et éviction des expositions professionnelles" },
              { id: "q12-b", text: "Modification du régime alimentaire" },
              { id: "q12-c", text: "Vaccination contre la grippe uniquement" },
              { id: "q12-d", text: "Augmentation isolée des doses de bronchodilatateurs" }
            ],
            correctAnswer: "q12-a",
            explanation: "Le sevrage tabagique et l'éviction des expositions professionnelles nocives sont essentiels pour réduire le risque d'exacerbations futures. Le tabagisme réduit considérablement l'efficacité des corticostéroïdes inhalés et l'exposition professionnelle à des irritants ou allergènes peut maintenir une inflammation chronique des voies respiratoires.",
            points: 15
          }
        ]
      }
    };
    
    // Cas clinique détaillé pour le cas #3
    const detailedCase3: DetailedClinicalCase = {
      id: 3,
      title: "Asthme chez l'enfant",
      description: "Diagnostic et prise en charge de l'asthme chez un enfant de 6 ans",
      patientDetails: "Youssef, 6 ans, présentant des épisodes récurrents de respiration sifflante et de toux",
      history: "Youssef, un garçon de 6 ans, est amené à votre consultation par ses parents en raison d'épisodes récurrents de toux et de respiration sifflante depuis environ 8 mois. Ces épisodes surviennent particulièrement la nuit et après un effort physique, comme jouer au football. Il a aussi présenté des symptômes lors d'infections virales respiratoires. Ses antécédents révèlent un eczéma atopique depuis l'âge de 6 mois et des allergies alimentaires (œufs, arachides). Son père souffre d'asthme et sa mère d'allergies saisonnières. Youssef vit dans une maison avec un jardin, et la famille possède un chien.",
      physicalExam: "Poids et taille normaux pour l'âge. Pas de détresse respiratoire au repos. FR 20/min, FC 90/min, SaO2 98% en air ambiant. À l'examen, on note des sibilants légers à l'expiration forcée et des plaques d'eczéma au niveau des plis du coude. Le reste de l'examen est sans particularité.",
      investigations: "Spirométrie (adaptée à l'âge): VEMS 80% de la valeur prédite, avec amélioration de 14% après bronchodilatateur. Mesure du NO expiré: 30 ppb (légèrement élevé). IgE totales: élevées (350 UI/mL). Tests cutanés allergiques: positifs pour les acariens, les squames de chien et le pollen de graminées.",
      diagnosis: "Asthme allergique de l'enfant, déclenché par l'exercice, les infections virales et l'exposition aux allergènes. Contexte atopique (eczéma, allergies alimentaires) avec antécédents familiaux positifs.",
      treatment: "Plan de traitement:\n- Salbutamol inhalé 2 bouffées au besoin pour les symptômes aigus\n- Béclométasone inhalée à faible dose (100 µg/jour) en traitement de fond via chambre d'inhalation\n- Salbutamol préventif avant l'exercice (2 bouffées 15 minutes avant)\n- Mesures environnementales: housse anti-acariens pour le matelas, limiter le contact avec le chien, maintenir une bonne aération\n- Poursuite du traitement de l'eczéma",
      followUp: "Suivi dans 6 semaines pour évaluer le contrôle\nÉducation des parents sur l'utilisation correcte de la chambre d'inhalation\nÉlaboration d'un plan d'action à remettre à l'école\nRéévaluation de la fonction respiratoire tous les 6 mois",
      difficulty: "Moyen",
      xpReward: 75,
      imageUrls: ["pediatric-asthma-spirometry.svg", "childhood-asthma-action-plan.svg"],
      quizData: {
        questions: [
          // Questions pour l'anamnèse
          {
            id: "q1-case3-history",
            text: "Quel élément dans l'histoire de Youssef est le facteur de risque le plus significatif pour le développement de l'asthme?",
            type: "multiple-choice",
            options: [
              { id: "q1-a", text: "Le fait qu'il joue au football" },
              { id: "q1-b", text: "Ses antécédents d'eczéma atopique et d'allergies alimentaires" },
              { id: "q1-c", text: "La présence d'un chien à la maison" },
              { id: "q1-d", text: "Ses infections virales respiratoires" }
            ],
            correctAnswer: "q1-b",
            explanation: "Les antécédents personnels d'eczéma atopique et d'allergies alimentaires sont des marqueurs d'atopie et constituent des facteurs de risque majeurs pour le développement de l'asthme dans le cadre de la 'marche atopique'.",
            points: 10
          },
          {
            id: "q2-case3-history",
            text: "Quelle caractéristique des symptômes de Youssef est typique de l'asthme chez l'enfant?",
            type: "multiple-choice",
            options: [
              { id: "q2-a", text: "Toux persistante uniquement pendant la journée" },
              { id: "q2-b", text: "Symptômes survenant principalement la nuit et après l'effort" },
              { id: "q2-c", text: "Absence de variation temporelle des symptômes" },
              { id: "q2-d", text: "Amélioration des symptômes pendant les infections virales" }
            ],
            correctAnswer: "q2-b",
            explanation: "La variabilité temporelle des symptômes avec aggravation nocturne et post-exercice est très caractéristique de l'asthme. Ces éléments reflètent l'hyperréactivité bronchique et le caractère fluctuant de l'obstruction bronchique.",
            points: 10
          },
          {
            id: "q3-case3-history",
            text: "Quel facteur dans l'histoire familiale de Youssef augmente le risque d'asthme?",
            type: "multiple-choice",
            options: [
              { id: "q3-a", text: "Le fait qu'il soit enfant unique" },
              { id: "q3-b", text: "Le fait qu'il vive dans une maison avec jardin" },
              { id: "q3-c", text: "Le fait que son père soit asthmatique et sa mère allergique" },
              { id: "q3-d", text: "L'absence d'antécédents de tabagisme chez les parents" }
            ],
            correctAnswer: "q3-c",
            explanation: "Les antécédents familiaux d'asthme (père) et d'allergies (mère) augmentent significativement le risque d'asthme chez l'enfant, avec un risque relatif d'environ 2 à 3. Ce facteur génétique s'associe aux facteurs environnementaux pour déterminer le risque individuel.",
            points: 10
          },
          
          // Questions pour l'examen physique
          {
            id: "q4-case3-exam",
            text: "Quelle constatation clinique à l'examen physique de Youssef est compatible avec un asthme?",
            type: "multiple-choice",
            options: [
              { id: "q4-a", text: "Fréquence cardiaque à 90/min" },
              { id: "q4-b", text: "Sibilants légers à l'expiration forcée" },
              { id: "q4-c", text: "Saturation en oxygène à 98%" },
              { id: "q4-d", text: "Poids et taille normaux pour l'âge" }
            ],
            correctAnswer: "q4-b",
            explanation: "Les sibilants légers à l'expiration forcée sont la manifestation auscultatoire de l'obstruction bronchique, caractéristique de l'asthme. Ils peuvent être absents entre les crises mais être provocables par une expiration forcée, notamment chez l'enfant.",
            points: 10
          },
          {
            id: "q5-case3-exam",
            text: "Quelle est la signification des plaques d'eczéma observées au niveau des plis du coude?",
            type: "multiple-choice",
            options: [
              { id: "q5-a", text: "Elles n'ont aucun rapport avec l'asthme" },
              { id: "q5-b", text: "Elles sont un signe de la 'marche atopique' et renforcent la probabilité du diagnostic d'asthme allergique" },
              { id: "q5-c", text: "Elles sont causées par les corticostéroïdes inhalés" },
              { id: "q5-d", text: "Elles indiquent une infection cutanée à traiter avant l'asthme" }
            ],
            correctAnswer: "q5-b",
            explanation: "Les lésions d'eczéma atopique, typiquement localisées aux plis (coudes, genoux), constituent une manifestation clinique de la diathèse atopique. Elles s'inscrivent dans la 'marche atopique' qui voit souvent se succéder eczéma, allergies alimentaires puis asthme, et renforcent la probabilité du diagnostic d'asthme allergique.",
            points: 10
          },
          
          // Questions pour les investigations
          {
            id: "q6-case3-invest",
            text: "Comment interpréter les résultats de la spirométrie de Youssef?",
            type: "multiple-choice",
            options: [
              { id: "q6-a", text: "Ils montrent une obstruction bronchique sévère" },
              { id: "q6-b", text: "Ils montrent une fonction pulmonaire normale avec réversibilité significative" },
              { id: "q6-c", text: "Ils indiquent un syndrome restrictif" },
              { id: "q6-d", text: "Ils ne sont pas interprétables chez un enfant de 6 ans" }
            ],
            correctAnswer: "q6-b",
            explanation: "Les résultats spirométriques de Youssef (VEMS 80% avec une amélioration de 14% après bronchodilatateur) montrent une fonction pulmonaire de base normale ou subnormale avec une réversibilité significative (>12%), ce qui est compatible avec un asthme léger. Contrairement à une idée reçue, la spirométrie est réalisable et interprétable chez la plupart des enfants dès 5-6 ans avec un technicien expérimenté.",
            points: 10
          },
          {
            id: "q7-case3-invest",
            text: "Quelle est la signification clinique d'un taux de NO expiré (FeNO) élevé chez Youssef?",
            type: "multiple-choice",
            options: [
              { id: "q7-a", text: "C'est un marqueur d'inflammation neutrophilique des voies aériennes" },
              { id: "q7-b", text: "C'est un marqueur d'inflammation éosinophilique, suggérant un asthme allergique" },
              { id: "q7-c", text: "Cela indique une infection bactérienne des voies respiratoires" },
              { id: "q7-d", text: "C'est un signe de mauvaise adhérence au traitement par corticostéroïdes" }
            ],
            correctAnswer: "q7-b",
            explanation: "Un taux élevé de NO expiré (FeNO) est un biomarqueur d'inflammation éosinophilique des voies aériennes, souvent associée à un asthme de type allergique. C'est un élément qui peut aider au diagnostic et qui suggère une probable bonne réponse aux corticostéroïdes inhalés.",
            points: 10
          },
          {
            id: "q8-case3-invest",
            text: "Comment interpréter les résultats des tests cutanés allergiques de Youssef?",
            type: "multiple-choice",
            options: [
              { id: "q8-a", text: "Ils ne sont pas pertinents pour le diagnostic d'asthme" },
              { id: "q8-b", text: "Ils confirment un asthme d'origine allergique et identifient des allergènes spécifiques à éviter" },
              { id: "q8-c", text: "Ils contre-indiquent l'utilisation de corticostéroïdes inhalés" },
              { id: "q8-d", text: "Ils suggèrent la nécessité d'une désensibilisation immédiate" }
            ],
            correctAnswer: "q8-b",
            explanation: "Les tests cutanés allergiques positifs pour plusieurs allergènes (acariens, squames de chien, pollen) confirment la nature allergique de l'asthme de Youssef et permettent d'identifier des allergènes spécifiques pour lesquels des mesures d'éviction peuvent être mises en place (housse anti-acariens, limitation du contact avec le chien).",
            points: 10
          },
          
          // Questions pour le diagnostic
          {
            id: "q9-case3-diag",
            text: "Quel est le diagnostic le plus précis pour Youssef?",
            type: "multiple-choice",
            options: [
              { id: "q9-a", text: "Bronchite asthmatiforme" },
              { id: "q9-b", text: "Asthme allergique intermittent de l'enfant" },
              { id: "q9-c", text: "Bronchiolite récidivante" },
              { id: "q9-d", text: "Rhinite allergique avec toux post-nasale" }
            ],
            correctAnswer: "q9-b",
            explanation: "Le tableau de Youssef correspond à un asthme allergique intermittent de l'enfant, caractérisé par des épisodes récurrents de symptômes respiratoires (toux, sibilants), déclenchés par des facteurs spécifiques (effort, infections virales, allergènes), sur un terrain atopique (eczéma, allergies, antécédents familiaux), avec une fonction respiratoire normale mais réversible sous bronchodilatateurs.",
            points: 10
          },
          {
            id: "q10-case3-diag",
            text: "Quels sont les principaux facteurs déclenchants de l'asthme identifiés chez Youssef?",
            type: "multiple-choice",
            options: [
              { id: "q10-a", text: "Uniquement l'effort physique" },
              { id: "q10-b", text: "Uniquement les allergènes" },
              { id: "q10-c", text: "L'effort, les infections virales et l'exposition aux allergènes (acariens, chien)" },
              { id: "q10-d", text: "La pollution atmosphérique principalement" }
            ],
            correctAnswer: "q10-c",
            explanation: "L'histoire clinique et les examens complémentaires identifient trois facteurs déclenchants importants pour l'asthme de Youssef: l'effort physique (symptômes après avoir joué au football), les infections virales respiratoires et l'exposition à des allergènes spécifiques (acariens, squames de chien) pour lesquels les tests cutanés sont positifs.",
            points: 10
          },
          
          // Questions pour le traitement
          {
            id: "q11-case3-treat",
            text: "Quelle est la meilleure façon d'administrer les médicaments inhalés chez un enfant de 6 ans comme Youssef?",
            type: "multiple-choice",
            options: [
              { id: "q11-a", text: "Inhalateur-doseur pressurisé (aérosol-doseur) seul" },
              { id: "q11-b", text: "Inhalateur-doseur pressurisé avec chambre d'inhalation" },
              { id: "q11-c", text: "Inhalateur de poudre sèche" },
              { id: "q11-d", text: "Nébuliseur uniquement" }
            ],
            correctAnswer: "q11-b",
            explanation: "Pour un enfant de 6 ans, l'utilisation d'un inhalateur-doseur pressurisé avec une chambre d'inhalation est la méthode recommandée. Elle améliore le dépôt pulmonaire du médicament et diminue les dépôts oropharyngés, tout en étant adaptée aux capacités de coordination de l'enfant.",
            points: 10
          },
          {
            id: "q12-case3-treat",
            text: "Quel est le traitement de fond le plus adapté pour Youssef?",
            type: "multiple-choice",
            options: [
              { id: "q12-a", text: "Corticostéroïde inhalé à faible dose" },
              { id: "q12-b", text: "Corticostéroïde oral à faible dose" },
              { id: "q12-c", text: "β2-agoniste à longue durée d'action seul" },
              { id: "q12-d", text: "Montelukast (antagoniste des récepteurs des leucotriènes) en première intention" }
            ],
            correctAnswer: "q12-a",
            explanation: "Pour un asthme allergique de l'enfant avec plusieurs facteurs déclenchants, un corticostéroïde inhalé à faible dose est le traitement de fond de première intention recommandé par toutes les recommandations (GINA, etc.). Il est efficace pour contrôler l'inflammation bronchique et a un excellent profil de sécurité à faible dose.",
            points: 10
          },
          {
            id: "q13-case3-treat",
            text: "Quelle mesure non médicamenteuse est importante dans la prise en charge de Youssef?",
            type: "multiple-choice",
            options: [
              { id: "q13-a", text: "Éviction stricte de toute activité physique" },
              { id: "q13-b", text: "Déménagement obligatoire en zone rurale" },
              { id: "q13-c", text: "Mesures de contrôle de l'environnement (housse anti-acariens, limitation du contact avec le chien)" },
              { id: "q13-d", text: "Régime alimentaire strict sans allergènes" }
            ],
            correctAnswer: "q13-c",
            explanation: "Les mesures de contrôle de l'environnement, comme l'utilisation de housses anti-acariens pour le matelas et la limitation du contact avec le chien, sont importantes pour réduire l'exposition aux allergènes identifiés chez Youssef. Contrairement à certaines idées reçues, l'activité physique doit être encouragée (avec pré-médication si nécessaire) et non évitée.",
            points: 10
          },
          
          // Questions pour le suivi
          {
            id: "q14-case3-follow",
            text: "Quel élément est essentiel dans le plan d'action remis pour l'école de Youssef?",
            type: "multiple-choice",
            options: [
              { id: "q14-a", text: "Instructions pour administrer les médicaments de secours en cas de symptômes" },
              { id: "q14-b", text: "Exemption permanente de toute activité physique" },
              { id: "q14-c", text: "Obligation d'administrer les médicaments de fond uniquement à l'école" },
              { id: "q14-d", text: "Appel systématique des secours à chaque symptôme" }
            ],
            correctAnswer: "q14-a",
            explanation: "Le plan d'action pour l'école doit inclure des instructions claires sur quand et comment administrer les médicaments de secours (salbutamol) en cas de symptômes. Cela permet une prise en charge rapide et appropriée pendant les heures scolaires, réduisant le risque d'aggravation des symptômes et d'absences prolongées.",
            points: 10
          },
          {
            id: "q15-case3-follow",
            text: "Pourquoi est-il important d'éduquer les parents de Youssef sur l'utilisation correcte de la chambre d'inhalation?",
            type: "multiple-choice",
            options: [
              { id: "q15-a", text: "C'est une simple formalité administrative" },
              { id: "q15-b", text: "Une mauvaise technique peut réduire considérablement l'efficacité du traitement" },
              { id: "q15-c", text: "Pour les responsabiliser juridiquement" },
              { id: "q15-d", text: "Car la chambre d'inhalation est un dispositif complexe réservé aux spécialistes" }
            ],
            correctAnswer: "q15-b",
            explanation: "L'éducation des parents sur la technique correcte d'utilisation de la chambre d'inhalation est cruciale car une mauvaise technique peut réduire considérablement l'efficacité du traitement. Les erreurs d'utilisation sont fréquentes et peuvent compromettre le contrôle de l'asthme malgré une prescription médicamenteuse appropriée.",
            points: 10
          }
        ]
      }
    };
    
    // Cas clinique détaillé pour le cas #4
    const detailedCase4: DetailedClinicalCase = {
      id: 4,
      title: "Asthme et grossesse",
      description: "Cas complexe d'exacerbation d'asthme pendant la grossesse nécessitant une prise en charge spécifique",
      patientDetails: "Salma, 25 ans, enceinte de 20 semaines",
      history: "Salma, 25 ans, est enceinte de 20 semaines (deuxième trimestre) et se présente aux urgences avec une dyspnée modérée, une toux sèche et des sifflements respiratoires depuis 3 jours. Elle est asthmatique depuis l'adolescence avec un bon contrôle habituel sous béclométasone (corticostéroïde inhalé) et salbutamol occasionnel. Elle a arrêté tous ses médicaments contre l'asthme dès qu'elle a appris sa grossesse par crainte d'effets néfastes sur le fœtus. Elle rapporte un stress important lié à cette première grossesse et à l'aggravation récente de ses symptômes respiratoires.",
      physicalExam: "À l'examen, la patiente est anxieuse mais consciente et orientée. Signes vitaux: FC 105/min, FR 22/min, TA 110/70 mmHg, SaO2 94% en air ambiant. Auscultation pulmonaire: sibilants expiratoires diffus. Examen obstétrical: hauteur utérine compatible avec l'âge gestationnel, bruits du cœur fœtal réguliers à 145/min. Pas d'œdème des membres inférieurs.",
      investigations: "Spirométrie: VEMS à 70% de la valeur prédite, réversibilité post-bronchodilatateur de +16%. Gaz du sang artériel: pH 7.42, PaO2 80 mmHg, PaCO2 35 mmHg. Échographie obstétricale: fœtus unique vivant, biométrie normale, doppler ombilical normal, quantité de liquide amniotique normale.",
      diagnosis: "Exacerbation d'asthme modérée sur fond d'asthme non contrôlé pendant la grossesse, secondaire à l'arrêt des traitements de fond.",
      treatment: "Prise en charge immédiate:\n- Oxygénothérapie pour maintenir SaO2 > 95%\n- Salbutamol en chambre d'inhalation (4-6 bouffées) toutes les 20 minutes pendant la première heure\n- Prednisolone 40 mg par voie orale\n\nPlan de traitement à long terme:\n- Reprise de la béclométasone inhalée à dose moyenne (en expliquant sa sécurité pendant la grossesse)\n- Salbutamol à la demande\n- Suivi conjoint pneumologie/obstétrique",
      followUp: "Consultation pneumologique dans 1 semaine\nConsultation obstétricale dans 2 semaines\nÉducation thérapeutique sur la sécurité des médicaments de l'asthme pendant la grossesse\nRemise d'un plan d'action écrit\nSurveillance rapprochée du bien-être fœtal",
      difficulty: "Difficile",
      xpReward: 100,
      imageUrls: ["pregnancy-asthma-management.svg"],
      quizData: {
        questions: [
          // Questions pour l'anamnèse
          {
            id: "q1-case4-history",
            text: "Quelle est la principale cause probable de l'exacerbation d'asthme chez Salma?",
            type: "multiple-choice",
            options: [
              { id: "q1-a", text: "Une infection virale des voies respiratoires" },
              { id: "q1-b", text: "L'arrêt du traitement de fond de l'asthme" },
              { id: "q1-c", text: "Les changements hormonaux de la grossesse" },
              { id: "q1-d", text: "Une allergie saisonnière" }
            ],
            correctAnswer: "q1-b",
            explanation: "L'arrêt du traitement de fond de l'asthme (corticostéroïde inhalé) est la cause la plus probable de l'exacerbation chez Salma. L'interruption du traitement anti-inflammatoire entraîne une reprise de l'inflammation bronchique et donc une déstabilisation de l'asthme.",
            points: 10
          },
          {
            id: "q2-case4-history",
            text: "Quelle est la principale raison pour laquelle Salma a arrêté son traitement de l'asthme?",
            type: "multiple-choice",
            options: [
              { id: "q2-a", text: "Recommandation médicale explicite" },
              { id: "q2-b", text: "Crainte infondée d'effets néfastes sur le fœtus" },
              { id: "q2-c", text: "Amélioration spontanée de l'asthme en début de grossesse" },
              { id: "q2-d", text: "Contre-indication formelle à la corticothérapie inhalée pendant la grossesse" }
            ],
            correctAnswer: "q2-b",
            explanation: "La crainte d'effets néfastes sur le fœtus, bien qu'infondée pour les médicaments de l'asthme courants, est une cause fréquente d'arrêt du traitement pendant la grossesse. Cette décision autonome sans conseil médical expose à un risque d'exacerbation bien plus dangereux pour le fœtus qu'un traitement adapté.",
            points: 10
          },
          
          // Questions pour l'examen physique
          {
            id: "q3-case4-exam",
            text: "Quel paramètre vital est particulièrement important à surveiller chez une femme enceinte asthmatique?",
            type: "multiple-choice",
            options: [
              { id: "q3-a", text: "La fréquence cardiaque" },
              { id: "q3-b", text: "La saturation en oxygène" },
              { id: "q3-c", text: "La tension artérielle" },
              { id: "q3-d", text: "La température corporelle" }
            ],
            correctAnswer: "q3-b",
            explanation: "La saturation en oxygène est cruciale car elle reflète l'oxygénation maternelle et indirectement fœtale. L'hypoxémie maternelle peut entraîner une hypoxie fœtale avec des conséquences potentiellement graves sur le développement fœtal. L'objectif est de maintenir une SaO2 > 95% chez la femme enceinte (versus > 92% habituellement).",
            points: 10
          },
          {
            id: "q4-case4-exam",
            text: "Pourquoi est-il important d'évaluer les bruits du cœur fœtal lors d'une exacerbation d'asthme chez une femme enceinte?",
            type: "multiple-choice",
            options: [
              { id: "q4-a", text: "C'est un examen de routine sans rapport avec l'asthme" },
              { id: "q4-b", text: "Pour déterminer le sexe du fœtus" },
              { id: "q4-c", text: "Pour évaluer l'impact potentiel de l'hypoxie maternelle sur le bien-être fœtal" },
              { id: "q4-d", text: "Car les médicaments de l'asthme peuvent directement affecter le rythme cardiaque fœtal" }
            ],
            correctAnswer: "q4-c",
            explanation: "L'évaluation des bruits du cœur fœtal permet de surveiller le bien-être fœtal qui pourrait être compromis par l'hypoxie maternelle secondaire à l'exacerbation d'asthme. Une tachycardie ou des décélérations anormales peuvent indiquer une souffrance fœtale nécessitant une prise en charge urgente.",
            points: 10
          },
          
          // Questions pour les investigations
          {
            id: "q5-case4-invest",
            text: "Comment interpréter les résultats des gaz du sang artériel de Salma?",
            type: "multiple-choice",
            options: [
              { id: "q5-a", text: "Ils indiquent une insuffisance respiratoire sévère" },
              { id: "q5-b", text: "Ils montrent une légère alcalose respiratoire compensée, habituelle pendant la grossesse" },
              { id: "q5-c", text: "Ils suggèrent une acidose métabolique" },
              { id: "q5-d", text: "Ils sont typiques d'une embolie pulmonaire" }
            ],
            correctAnswer: "q5-b",
            explanation: "Les valeurs (pH 7.42, PaO2 80 mmHg, PaCO2 35 mmHg) montrent une légère alcalose respiratoire avec hypocapnie, ce qui est physiologique pendant la grossesse en raison de l'hyperventilation induite par la progestérone. L'oxygénation reste correcte, ce qui est rassurant dans ce contexte d'exacerbation modérée.",
            points: 10
          },
          {
            id: "q6-case4-invest",
            text: "Quelle est l'utilité de l'échographie obstétricale dans ce contexte?",
            type: "multiple-choice",
            options: [
              { id: "q6-a", text: "Elle permet d'évaluer l'âge gestationnel uniquement" },
              { id: "q6-b", text: "Elle permet d'évaluer le bien-être fœtal et d'exclure un retard de croissance qui pourrait être lié à un asthme chronique mal contrôlé" },
              { id: "q6-c", text: "Elle est sans intérêt dans ce contexte" },
              { id: "q6-d", text: "Elle permet de prédire les effets des médicaments de l'asthme sur le fœtus" }
            ],
            correctAnswer: "q6-b",
            explanation: "L'échographie obstétricale permet d'évaluer le bien-être fœtal global (biométrie, doppler, liquide amniotique) et d'exclure un retard de croissance intra-utérin qui pourrait être associé à un asthme chronique non contrôlé. Elle sert de référence pour le suivi ultérieur de la grossesse.",
            points: 10
          },
          
          // Questions pour le diagnostic
          {
            id: "q7-case4-diag",
            text: "Comment la grossesse peut-elle influencer l'évolution de l'asthme?",
            type: "multiple-choice",
            options: [
              { id: "q7-a", text: "La grossesse améliore systématiquement l'asthme" },
              { id: "q7-b", text: "La grossesse aggrave systématiquement l'asthme" },
              { id: "q7-c", text: "L'asthme s'améliore ou s'aggrave de façon imprévisible, avec environ un tiers des patientes dans chaque catégorie (amélioration, stabilité, aggravation)" },
              { id: "q7-d", text: "La grossesse n'a aucun effet sur l'asthme" }
            ],
            correctAnswer: "q7-c",
            explanation: "L'évolution de l'asthme pendant la grossesse est variable: environ un tiers des femmes connaissent une amélioration, un tiers restent stables et un tiers présentent une aggravation. Cette évolution est généralement similaire lors des grossesses ultérieures. Le deuxième trimestre est souvent associé à une amélioration relative.",
            points: 10
          },
          {
            id: "q8-case4-diag",
            text: "Quels sont les risques d'un asthme non contrôlé pendant la grossesse?",
            type: "multiple-choice",
            options: [
              { id: "q8-a", text: "Uniquement des risques pour la mère" },
              { id: "q8-b", text: "Uniquement des risques pour le fœtus" },
              { id: "q8-c", text: "Risques pour la mère et le fœtus, incluant prééclampsie, prématurité, faible poids de naissance et complications néonatales" },
              { id: "q8-d", text: "Aucun risque significatif" }
            ],
            correctAnswer: "q8-c",
            explanation: "Un asthme mal contrôlé pendant la grossesse présente des risques pour la mère (exacerbations plus fréquentes, prééclampsie) et pour le fœtus (prématurité, faible poids de naissance, hypoxie fœtale, augmentation de la mortalité périnatale). Ces risques sont significativement plus élevés que les risques potentiels des médicaments utilisés pour contrôler l'asthme.",
            points: 10
          },
          
          // Questions pour le traitement
          {
            id: "q9-case4-treat",
            text: "Quels médicaments de l'asthme peuvent être utilisés en toute sécurité pendant la grossesse?",
            type: "multiple-choice",
            options: [
              { id: "q9-a", text: "Aucun, tous les médicaments de l'asthme sont contre-indiqués" },
              { id: "q9-b", text: "Uniquement les β2-agonistes à courte durée d'action" },
              { id: "q9-c", text: "La plupart des médicaments habituels: corticostéroïdes inhalés, β2-agonistes à courte et longue durée d'action, antagonistes des récepteurs des leucotriènes" },
              { id: "q9-d", text: "Uniquement les thérapies alternatives comme l'homéopathie" }
            ],
            correctAnswer: "q9-c",
            explanation: "La plupart des médicaments habituels de l'asthme sont considérés comme sûrs pendant la grossesse. Les données de sécurité sont particulièrement solides pour les corticostéroïdes inhalés (notamment budésonide et béclométasone), les β2-agonistes (salbutamol, formotérol) et les antagonistes des leucotriènes. Le principe fondamental est que les risques d'un asthme non contrôlé dépassent largement les risques potentiels des médicaments.",
            points: 10
          },
          {
            id: "q10-case4-treat",
            text: "Quelle est l'approche optimale pour traiter une exacerbation d'asthme modérée pendant la grossesse?",
            type: "multiple-choice",
            options: [
              { id: "q10-a", text: "Éviter tout traitement médicamenteux en raison des risques pour le fœtus" },
              { id: "q10-b", text: "Traiter de manière identique à une patiente non enceinte: oxygène, β2-agonistes à courte durée d'action et corticostéroïdes systémiques si nécessaire" },
              { id: "q10-c", text: "Utiliser uniquement des médicaments inhalés à faible dose" },
              { id: "q10-d", text: "Recourir systématiquement à l'hospitalisation et à l'intubation préventive" }
            ],
            correctAnswer: "q10-b",
            explanation: "Une exacerbation d'asthme pendant la grossesse doit être traitée de manière agressive, similaire à une patiente non enceinte, car l'hypoxie maternelle représente un risque bien plus important pour le fœtus que les médicaments de l'asthme. Le traitement comprend l'oxygénothérapie (objectif SaO2 > 95%), les β2-agonistes à courte durée d'action à haute dose et les corticostéroïdes systémiques si nécessaire.",
            points: 10
          },
          
          // Questions pour le suivi
          {
            id: "q11-case4-follow",
            text: "Quelle est l'importance de l'éducation thérapeutique chez une femme enceinte asthmatique?",
            type: "multiple-choice",
            options: [
              { id: "q11-a", text: "Elle est secondaire, l'approche médicamenteuse prime" },
              { id: "q11-b", text: "Elle est cruciale pour corriger les fausses croyances sur les risques des médicaments et améliorer l'adhésion au traitement" },
              { id: "q11-c", text: "Elle devrait se concentrer uniquement sur les techniques de respiration" },
              { id: "q11-d", text: "Elle n'est pas pertinente pendant la grossesse" }
            ],
            correctAnswer: "q11-b",
            explanation: "L'éducation thérapeutique est essentielle chez la femme enceinte asthmatique. Elle permet de corriger les idées reçues sur la nocivité supposée des médicaments, d'améliorer l'adhésion au traitement, d'enseigner la technique d'inhalation correcte et de fournir un plan d'action en cas d'exacerbation. L'arrêt non justifié des traitements par crainte pour le fœtus est une cause fréquente d'exacerbation évitable.",
            points: 10
          },
          {
            id: "q12-case4-follow",
            text: "Quelle est la meilleure approche pour le suivi d'une femme enceinte asthmatique?",
            type: "multiple-choice",
            options: [
              { id: "q12-a", text: "Suivi exclusivement par l'obstétricien" },
              { id: "q12-b", text: "Suivi exclusivement par le pneumologue" },
              { id: "q12-c", text: "Surveillance minimale pour éviter le stress" },
              { id: "q12-d", text: "Suivi conjoint et coordonné entre pneumologue et obstétricien avec évaluations plus fréquentes" }
            ],
            correctAnswer: "q12-d",
            explanation: "Le suivi optimal d'une femme enceinte asthmatique nécessite une approche multidisciplinaire coordonnée entre pneumologue et obstétricien. La fréquence des consultations doit être augmentée (toutes les 2-4 semaines) pour ajuster le traitement de l'asthme selon les besoins et surveiller à la fois le contrôle de l'asthme et le bien-être fœtal. Cette prise en charge intégrée améliore les résultats maternels et fœtaux.",
            points: 10
          }
        ]
      }
    };

    this.detailedCases.set(1, detailedCase1);
    this.detailedCases.set(2, detailedCase2);
    this.detailedCases.set(3, detailedCase3);
    this.detailedCases.set(4, detailedCase4);
  }
}

// La classe DatabaseStorage est déjà importée en haut du fichier

// Choisir l'implémentation de stockage en fonction de l'environnement
const useDatabase = process.env.USE_DATABASE === "true" || process.env.DATABASE_URL;

export const storage = useDatabase 
  ? new DatabaseStorage() 
  : new MemStorage();
