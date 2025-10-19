import { db, pool } from "../server/db";
import {
  adaptiveQuizQuestions,
  quizSessions,
  quizSessionQuestions
} from "../shared/schema";

async function createQuizTables() {
  console.log("Création des tables pour le quiz adaptatif...");

  try {
    // Création des tables
    await db.execute(`
      CREATE TABLE IF NOT EXISTS adaptive_quiz_questions (
        id SERIAL PRIMARY KEY,
        question TEXT NOT NULL,
        options JSONB NOT NULL,
        correct_answer TEXT NOT NULL,
        explanation TEXT NOT NULL,
        category TEXT NOT NULL,
        difficulty TEXT NOT NULL,
        xp_reward INTEGER NOT NULL,
        image_url TEXT
      );
    `);

    await db.execute(`
      CREATE TABLE IF NOT EXISTS quiz_sessions (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL,
        started_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        completed_at TIMESTAMP,
        score INTEGER,
        questions_answered INTEGER NOT NULL DEFAULT 0,
        correct_answers INTEGER NOT NULL DEFAULT 0,
        difficulty TEXT NOT NULL DEFAULT 'basic',
        xp_earned INTEGER NOT NULL DEFAULT 0
      );
    `);

    await db.execute(`
      CREATE TABLE IF NOT EXISTS quiz_session_questions (
        id SERIAL PRIMARY KEY,
        session_id INTEGER NOT NULL,
        question_id INTEGER NOT NULL,
        user_answer TEXT,
        is_correct BOOLEAN,
        answered_at TIMESTAMP
      );
    `);

    console.log("Tables créées avec succès!");
    
    // Seed de questions de quiz adaptatif de base
    const basicQuestion = {
      question: "Quelle est la définition correcte de l'asthme?",
      options: JSON.stringify([
        { id: "opt1", text: "Une maladie inflammatoire chronique des voies respiratoires supérieures" },
        { id: "opt2", text: "Une maladie inflammatoire chronique des voies respiratoires inférieures caractérisée par une hyperréactivité bronchique" },
        { id: "opt3", text: "Une infection bactérienne des poumons" },
        { id: "opt4", text: "Une maladie génétique affectant uniquement les enfants" }
      ]),
      correctAnswer: "opt2",
      explanation: "L'asthme est une maladie inflammatoire chronique des voies respiratoires inférieures caractérisée par une hyperréactivité bronchique, une obstruction variable et réversible des voies aériennes et des exacerbations récurrentes.",
      category: "Définition et physiopathologie",
      difficulty: "basic",
      xpReward: 10
    };
    
    // Vérifier si la table contient déjà des données
    const existingQuestions = await db.select().from(adaptiveQuizQuestions).limit(1);
    
    if (existingQuestions.length === 0) {
      console.log("Ajout de questions de quiz de base...");
      await db.insert(adaptiveQuizQuestions).values(basicQuestion);
      
      // Question facile
      await db.insert(adaptiveQuizQuestions).values({
        question: "Quel est le principal effet des bronchodilatateurs beta-2 mimétiques dans le traitement de l'asthme?",
        options: JSON.stringify([
          { id: "opt1", text: "Ils réduisent l'inflammation chronique des voies respiratoires" },
          { id: "opt2", text: "Ils dilatent les bronches en relaxant le muscle lisse bronchique" },
          { id: "opt3", text: "Ils augmentent la production de mucus pour faciliter l'expectoration" },
          { id: "opt4", text: "Ils renforcent l'immunité adaptative dans les voies respiratoires" }
        ]),
        correctAnswer: "opt2",
        explanation: "Les bronchodilatateurs bêta-2 mimétiques agissent en se liant aux récepteurs bêta-2 adrénergiques situés sur le muscle lisse bronchique, entraînant sa relaxation et donc une dilatation des bronches. Cet effet soulage rapidement les symptômes comme la respiration sifflante et l'essoufflement.",
        category: "Pharmacologie",
        difficulty: "easy",
        xpReward: 15
      });
      
      // Question moyenne
      await db.insert(adaptiveQuizQuestions).values({
        question: "Quels sont les principaux médiateurs inflammatoires impliqués dans la pathogénèse de l'asthme?",
        options: JSON.stringify([
          { id: "opt1", text: "Histamine, leucotriènes et prostaglandines" },
          { id: "opt2", text: "Interleukines IL-4, IL-5, IL-13 et TNF-alpha" },
          { id: "opt3", text: "Facteurs du complément C3 et C5" },
          { id: "opt4", text: "Immunoglobulines IgG et IgM uniquement" }
        ]),
        correctAnswer: "opt2",
        explanation: "Les cytokines de type Th2 comme IL-4, IL-5, IL-13 ainsi que TNF-alpha sont les principaux médiateurs inflammatoires impliqués dans la pathogenèse de l'asthme. Ils déclenchent le recrutement et l'activation des éosinophiles, la production d'IgE et le remodelage des voies respiratoires.",
        category: "Physiopathologie",
        difficulty: "medium",
        xpReward: 20
      });
      
      // Question difficile
      await db.insert(adaptiveQuizQuestions).values({
        question: "Quel est le rationnel d'utilisation des anticorps monoclonaux anti-IL-5 (comme le mepolizumab) dans le traitement de l'asthme sévère?",
        options: JSON.stringify([
          { id: "opt1", text: "Ils réduisent la production de mucus et d'IgE" },
          { id: "opt2", text: "Ils ciblent l'inflammation neutrophilique des voies respiratoires" },
          { id: "opt3", text: "Ils réduisent l'éosinophilie en bloquant l'action de l'IL-5 sur les éosinophiles" },
          { id: "opt4", text: "Ils améliorent la fonction des récepteurs beta-2 adrénergiques" }
        ]),
        correctAnswer: "opt3",
        explanation: "L'IL-5 est une cytokine essentielle pour la différenciation, la maturation, le recrutement et la survie des éosinophiles. Les anticorps anti-IL-5 comme le mepolizumab agissent en bloquant cette cytokine, réduisant ainsi l'éosinophilie sanguine et tissulaire, ce qui est particulièrement bénéfique dans l'asthme sévère à phénotype éosinophilique.",
        category: "Traitement",
        difficulty: "hard",
        xpReward: 30
      });
      
      // Question expert
      await db.insert(adaptiveQuizQuestions).values({
        question: "Dans le contexte de l'asthme sévère réfractaire, quels biomarqueurs peuvent être utilisés pour guider la sélection de la biothérapie la plus appropriée?",
        options: JSON.stringify([
          { id: "opt1", text: "Le pH du condensat d'air exhalé et les niveaux de monoxyde d'azote exhalé (FeNO)" },
          { id: "opt2", text: "Les niveaux sériques d'IgG4 et la numération plaquettaire" },
          { id: "opt3", text: "La numération des éosinophiles sanguins, les niveaux de périostine sérique et le FeNO" },
          { id: "opt4", text: "La concentration sérique de protéine C-réactive et le rapport CD4/CD8 dans le lavage broncho-alvéolaire" }
        ]),
        correctAnswer: "opt3",
        explanation: "Dans la prise en charge personnalisée de l'asthme sévère, plusieurs biomarqueurs peuvent orienter le choix de la biothérapie. La numération des éosinophiles sanguins (seuil souvent fixé à >300 cellules/µL) est utilisée pour les anti-IL-5 (mepolizumab, reslizumab) et l'anti-IL5R (benralizumab). La périostine sérique est associée à l'activité de l'IL-13 et peut prédire la réponse aux anti-IL-13 (tralokinumab) ou anti-IL-4R (dupilumab). Le FeNO élevé, reflétant l'inflammation de type 2, peut également prédire la réponse au dupilumab ou aux anti-IgE (omalizumab).",
        category: "Médecine de précision",
        difficulty: "expert",
        xpReward: 50
      });
      
      console.log("Questions de quiz ajoutées avec succès!");
    } else {
      console.log("Des questions de quiz existent déjà dans la base de données.");
    }
    
  } catch (error) {
    console.error("Erreur lors de la création des tables:", error);
  } finally {
    await pool.end();
  }
}

createQuizTables()
  .then(() => {
    console.log("Opération terminée");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Erreur:", error);
    process.exit(1);
  });