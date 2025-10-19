import { db, pool } from "../server/db";
import { adaptiveQuizQuestions } from "../shared/schema";
import { eq, sql } from "drizzle-orm";

async function addEasyQuizQuestions() {
  console.log("Ajout de 20 questions de niveau EASY pour le quiz adaptatif...");

  try {
    const easyQuestions = [
      {
        question: "Quelle est la fonction principale des corticostéroïdes inhalés dans le traitement de l'asthme?",
        options: JSON.stringify([
          { id: "opt1", text: "Dilater rapidement les bronches lors d'une crise" },
          { id: "opt2", text: "Réduire l'inflammation chronique des voies respiratoires" },
          { id: "opt3", text: "Diminuer la production de mucus uniquement" },
          { id: "opt4", text: "Augmenter la capacité pulmonaire totale" }
        ]),
        correctAnswer: "opt2",
        explanation: "Les corticostéroïdes inhalés agissent principalement en réduisant l'inflammation chronique des voies respiratoires, ce qui permet de prévenir les symptômes d'asthme et de réduire le risque d'exacerbations. Ils constituent le traitement de fond de première ligne pour la plupart des patients asthmatiques.",
        category: "Pharmacologie",
        difficulty: "easy",
        xpReward: 15
      },
      {
        question: "Parmi les symptômes suivants, lequel N'EST PAS typique de l'asthme?",
        options: JSON.stringify([
          { id: "opt1", text: "Toux, particulièrement la nuit ou tôt le matin" },
          { id: "opt2", text: "Essoufflement (dyspnée)" },
          { id: "opt3", text: "Douleur thoracique avec hémoptysie (crachats sanglants)" },
          { id: "opt4", text: "Respiration sifflante (wheezing)" }
        ]),
        correctAnswer: "opt3",
        explanation: "L'hémoptysie (crachats sanglants) n'est pas un symptôme typique de l'asthme et devrait faire rechercher d'autres affections pulmonaires. Les symptômes classiques de l'asthme sont la toux (souvent nocturne ou matinale), la dyspnée, la sensation d'oppression thoracique et les sifflements respiratoires (wheezing).",
        category: "Symptômes",
        difficulty: "easy",
        xpReward: 15
      },
      {
        question: "Quels sont les effets secondaires locaux les plus courants des corticostéroïdes inhalés?",
        options: JSON.stringify([
          { id: "opt1", text: "Insuffisance surrénalienne et ostéoporose" },
          { id: "opt2", text: "Candidose oropharyngée et dysphonie (voix rauque)" },
          { id: "opt3", text: "Arythmies cardiaques et tremblements" },
          { id: "opt4", text: "Maux de tête et nausées" }
        ]),
        correctAnswer: "opt2",
        explanation: "Les effets secondaires locaux les plus courants des corticostéroïdes inhalés sont la candidose oropharyngée (infection fongique de la bouche et de la gorge) et la dysphonie (voix rauque). Ces effets peuvent être minimisés en se rinçant la bouche après utilisation et en utilisant une chambre d'inhalation.",
        category: "Pharmacologie",
        difficulty: "easy",
        xpReward: 15
      },
      {
        question: "Quelle est la première étape à suivre en cas de crise d'asthme légère?",
        options: JSON.stringify([
          { id: "opt1", text: "Appeler immédiatement les services d'urgence" },
          { id: "opt2", text: "Prendre des corticostéroïdes oraux" },
          { id: "opt3", text: "Utiliser un bronchodilatateur à action rapide (comme le salbutamol)" },
          { id: "opt4", text: "Augmenter la dose du traitement de fond" }
        ]),
        correctAnswer: "opt3",
        explanation: "La première étape en cas de crise d'asthme légère est d'utiliser un bronchodilatateur à action rapide (comme le salbutamol/albuterol) qui agit rapidement pour dilater les bronches et soulager les symptômes. Si les symptômes persistent malgré plusieurs doses, d'autres mesures doivent être envisagées selon le plan d'action du patient.",
        category: "Traitement d'urgence",
        difficulty: "easy",
        xpReward: 15
      },
      {
        question: "Quel terme médical désigne le rétrécissement réversible des voies respiratoires dans l'asthme?",
        options: JSON.stringify([
          { id: "opt1", text: "Bronchoconstriction" },
          { id: "opt2", text: "Emphysème" },
          { id: "opt3", text: "Atélectasie" },
          { id: "opt4", text: "Bronchiectasie" }
        ]),
        correctAnswer: "opt1",
        explanation: "La bronchoconstriction désigne le rétrécissement du calibre des bronches dû à la contraction du muscle lisse bronchique. Dans l'asthme, cette bronchoconstriction est réversible, soit spontanément, soit sous l'effet des bronchodilatateurs.",
        category: "Physiopathologie",
        difficulty: "easy",
        xpReward: 15
      },
      {
        question: "Quels sont les facteurs environnementaux qui peuvent déclencher une crise d'asthme?",
        options: JSON.stringify([
          { id: "opt1", text: "Les aliments frais et l'eau filtrée" },
          { id: "opt2", text: "L'exposition au soleil et la chaleur modérée" },
          { id: "opt3", text: "Les acariens, la fumée de cigarette et la pollution atmosphérique" },
          { id: "opt4", text: "L'humidité optimale (40-60%) et l'air propre" }
        ]),
        correctAnswer: "opt3",
        explanation: "Plusieurs facteurs environnementaux peuvent déclencher ou aggraver les symptômes d'asthme, notamment les acariens de la poussière de maison, la fumée de cigarette (tabagisme actif ou passif), la pollution atmosphérique, les moisissures, le pollen et les allergènes d'animaux domestiques.",
        category: "Facteurs déclenchants",
        difficulty: "easy",
        xpReward: 15
      },
      {
        question: "Quelle est la méthode correcte pour utiliser un inhalateur-doseur (aérosol-doseur)?",
        options: JSON.stringify([
          { id: "opt1", text: "Inspirer rapidement, puis appuyer sur l'inhalateur et retenir sa respiration" },
          { id: "opt2", text: "Expirer complètement, appuyer sur l'inhalateur, puis inspirer lentement et profondément" },
          { id: "opt3", text: "Appuyer sur l'inhalateur sans le secouer, puis inspirer rapidement" },
          { id: "opt4", text: "Inspirer et expirer plusieurs fois avec l'inhalateur dans la bouche, puis appuyer" }
        ]),
        correctAnswer: "opt2",
        explanation: "La technique correcte pour utiliser un inhalateur-doseur est: 1) bien agiter l'inhalateur, 2) expirer complètement, 3) placer l'embout buccal entre les lèvres, 4) commencer à inspirer lentement et profondément tout en appuyant sur l'inhalateur, 5) continuer à inspirer lentement, 6) retenir sa respiration pendant 5-10 secondes, puis expirer lentement.",
        category: "Technique d'inhalation",
        difficulty: "easy",
        xpReward: 15
      },
      {
        question: "Comment fonctionne la spirométrie dans le diagnostic de l'asthme?",
        options: JSON.stringify([
          { id: "opt1", text: "Elle mesure la concentration d'oxygène dans le sang" },
          { id: "opt2", text: "Elle mesure les volumes pulmonaires et les débits expiratoires, montrant une obstruction réversible dans l'asthme" },
          { id: "opt3", text: "Elle analyse la composition des gaz expirés" },
          { id: "opt4", text: "Elle enregistre l'activité électrique du diaphragme" }
        ]),
        correctAnswer: "opt2",
        explanation: "La spirométrie est un test de fonction pulmonaire qui mesure les volumes pulmonaires et les débits expiratoires. Dans l'asthme, elle montre typiquement une diminution des débits expiratoires (VEMS, DEP) compatible avec une obstruction bronchique. Le test de réversibilité aux bronchodilatateurs (amélioration d'au moins 12% et 200ml du VEMS après bronchodilatateur) confirme le diagnostic d'asthme.",
        category: "Diagnostic",
        difficulty: "easy",
        xpReward: 15
      },
      {
        question: "Qu'est-ce que l'asthme professionnel?",
        options: JSON.stringify([
          { id: "opt1", text: "Un asthme qui nécessite un traitement par un spécialiste" },
          { id: "opt2", text: "Un asthme qui apparaît uniquement chez les professionnels de santé" },
          { id: "opt3", text: "Un asthme causé ou aggravé par l'exposition à des substances sur le lieu de travail" },
          { id: "opt4", text: "Un asthme qui nécessite une déclaration obligatoire aux autorités sanitaires" }
        ]),
        correctAnswer: "opt3",
        explanation: "L'asthme professionnel est un asthme causé ou aggravé par l'exposition à des substances présentes sur le lieu de travail. Plus de 300 agents professionnels sont reconnus comme pouvant causer un asthme professionnel, dont les isocyanates (peintures, vernis), la farine (boulangers), le latex (personnel de santé) et les animaux de laboratoire.",
        category: "Types d'asthme",
        difficulty: "easy",
        xpReward: 15
      },
      {
        question: "Quelle est la différence entre un bronchodilatateur bêta-2 agoniste à courte durée d'action (SABA) et à longue durée d'action (LABA)?",
        options: JSON.stringify([
          { id: "opt1", text: "Les SABA sont administrés par voie orale, les LABA par inhalation" },
          { id: "opt2", text: "Les SABA agissent en 3-5 minutes et durent 4-6 heures, les LABA agissent plus lentement mais durent 12-24 heures" },
          { id: "opt3", text: "Les SABA soulagent l'inflammation, les LABA dilatent les bronches" },
          { id: "opt4", text: "Les SABA sont utilisés par les adultes, les LABA uniquement par les enfants" }
        ]),
        correctAnswer: "opt2",
        explanation: "La principale différence entre les SABA (comme le salbutamol) et les LABA (comme le formotérol ou le salmétérol) est leur durée d'action. Les SABA agissent rapidement (3-5 minutes) et ont une durée d'action courte (4-6 heures), ce qui les rend adaptés au traitement rapide des symptômes. Les LABA ont un début d'action plus lent mais une durée d'action prolongée (12-24 heures), ce qui les rend appropriés comme traitement de fond en association avec un corticostéroïde inhalé.",
        category: "Pharmacologie",
        difficulty: "easy",
        xpReward: 15
      },
      {
        question: "Qu'est-ce que le test de provocation bronchique à la méthacholine?",
        options: JSON.stringify([
          { id: "opt1", text: "Un test cutané pour identifier les allergènes responsables de l'asthme" },
          { id: "opt2", text: "Un test d'exercice pour déclencher l'asthme d'effort" },
          { id: "opt3", text: "Un test qui mesure l'hyperréactivité bronchique en exposant le patient à des doses croissantes de méthacholine" },
          { id: "opt4", text: "Un test génétique pour identifier la prédisposition à l'asthme" }
        ]),
        correctAnswer: "opt3",
        explanation: "Le test de provocation bronchique à la méthacholine est un test diagnostic qui mesure l'hyperréactivité bronchique, caractéristique de l'asthme. Il consiste à faire inhaler au patient des doses croissantes de méthacholine (un agent qui provoque la contraction des muscles lisses bronchiques) tout en mesurant la fonction pulmonaire. Une chute significative du VEMS à de faibles doses de méthacholine indique une hyperréactivité bronchique compatible avec l'asthme.",
        category: "Diagnostic",
        difficulty: "easy",
        xpReward: 15
      },
      {
        question: "Quelle est la complication potentiellement mortelle de l'asthme non contrôlé?",
        options: JSON.stringify([
          { id: "opt1", text: "L'emphysème pulmonaire" },
          { id: "opt2", text: "L'état de mal asthmatique (asthme aigu grave)" },
          { id: "opt3", text: "La pneumonie interstitielle" },
          { id: "opt4", text: "L'embolie pulmonaire" }
        ]),
        correctAnswer: "opt2",
        explanation: "L'état de mal asthmatique, ou asthme aigu grave, est une complication potentiellement mortelle de l'asthme caractérisée par une obstruction bronchique sévère qui ne répond pas au traitement bronchodilatateur standard. Il peut conduire à l'insuffisance respiratoire, nécessitant souvent une intubation et une ventilation mécanique. Les signes d'alarme comprennent une dyspnée sévère, l'incapacité à terminer une phrase, la cyanose et l'altération de la conscience.",
        category: "Complications",
        difficulty: "easy",
        xpReward: 15
      },
      {
        question: "Quels sont les signes indiquant qu'une crise d'asthme nécessite une consultation médicale urgente?",
        options: JSON.stringify([
          { id: "opt1", text: "Toux légère et respiration sifflante occasionnelle" },
          { id: "opt2", text: "Essoufflement uniquement à l'effort intense" },
          { id: "opt3", text: "Dyspnée sévère, difficulté à parler, cyanose des lèvres/ongles, peu ou pas de réponse aux bronchodilatateurs" },
          { id: "opt4", text: "Légère oppression thoracique qui disparaît au repos" }
        ]),
        correctAnswer: "opt3",
        explanation: "Les signes de gravité d'une crise d'asthme nécessitant une consultation médicale urgente sont la dyspnée sévère (difficulté à respirer même au repos), la difficulté à parler (incapacité à terminer une phrase sans reprendre sa respiration), la cyanose (coloration bleuâtre des lèvres ou des ongles indiquant un manque d'oxygène), l'utilisation des muscles respiratoires accessoires, et l'absence ou la faible réponse aux bronchodilatateurs à action rapide.",
        category: "Urgences",
        difficulty: "easy",
        xpReward: 15
      },
      {
        question: "Quelle est la principale différence entre les corticostéroïdes inhalés et les corticostéroïdes oraux dans le traitement de l'asthme?",
        options: JSON.stringify([
          { id: "opt1", text: "Les corticostéroïdes inhalés agissent immédiatement, les oraux prennent plusieurs jours" },
          { id: "opt2", text: "Les corticostéroïdes inhalés sont administrés quotidiennement comme traitement de fond, les oraux principalement pour les exacerbations graves" },
          { id: "opt3", text: "Les corticostéroïdes inhalés sont réservés aux enfants, les oraux aux adultes" },
          { id: "opt4", text: "Les corticostéroïdes inhalés traitent la toux, les oraux les sifflements respiratoires" }
        ]),
        correctAnswer: "opt2",
        explanation: "La principale différence d'utilisation est que les corticostéroïdes inhalés sont administrés quotidiennement comme traitement de fond pour contrôler l'inflammation chronique, tandis que les corticostéroïdes oraux sont utilisés principalement pour traiter les exacerbations graves ou l'asthme non contrôlé par les traitements inhalés. De plus, les corticostéroïdes inhalés ont beaucoup moins d'effets secondaires systémiques que les corticostéroïdes oraux car ils sont délivrés directement aux poumons à des doses plus faibles.",
        category: "Pharmacologie",
        difficulty: "easy",
        xpReward: 15
      },
      {
        question: "Comment l'asthme peut-il affecter la grossesse et vice versa?",
        options: JSON.stringify([
          { id: "opt1", text: "L'asthme s'améliore toujours pendant la grossesse; la grossesse n'est jamais affectée par l'asthme" },
          { id: "opt2", text: "L'asthme non contrôlé pendant la grossesse peut augmenter le risque de complications; la grossesse peut améliorer, aggraver ou ne pas modifier l'asthme" },
          { id: "opt3", text: "L'asthme s'aggrave toujours pendant la grossesse; l'asthme n'affecte jamais la grossesse" },
          { id: "opt4", text: "Le traitement de l'asthme est contre-indiqué pendant la grossesse" }
        ]),
        correctAnswer: "opt2",
        explanation: "L'asthme non contrôlé pendant la grossesse peut augmenter le risque de complications telles que la prééclampsie, le retard de croissance intra-utérin, la prématurité et le faible poids de naissance. La grossesse peut influencer l'évolution de l'asthme de façon variable: environ un tiers des femmes voient leur asthme s'améliorer, un tiers s'aggraver, et un tiers reste stable. Il est essentiel de maintenir un bon contrôle de l'asthme pendant la grossesse, la plupart des médicaments anti-asthmatiques étant considérés comme sûrs.",
        category: "Populations spéciales",
        difficulty: "easy",
        xpReward: 15
      },
      {
        question: "Quelle est la prévalence approximative de l'asthme chez les enfants au niveau mondial?",
        options: JSON.stringify([
          { id: "opt1", text: "Moins de 1%" },
          { id: "opt2", text: "Environ 5-10%" },
          { id: "opt3", text: "Environ 20-25%" },
          { id: "opt4", text: "Plus de 30%" }
        ]),
        correctAnswer: "opt2",
        explanation: "La prévalence de l'asthme chez les enfants varie considérablement selon les régions, mais elle est généralement estimée entre 5 et 10% au niveau mondial. Dans certains pays développés, elle peut atteindre 15-20%. L'asthme est la maladie chronique la plus fréquente chez l'enfant et une cause majeure d'absentéisme scolaire.",
        category: "Épidémiologie",
        difficulty: "easy",
        xpReward: 15
      },
      {
        question: "Quelle est l'utilité de mesurer le débit expiratoire de pointe (DEP) à domicile?",
        options: JSON.stringify([
          { id: "opt1", text: "Remplacer complètement les visites médicales" },
          { id: "opt2", text: "Surveiller la fonction respiratoire et détecter précocement les aggravations" },
          { id: "opt3", text: "Diagnostiquer avec certitude l'asthme" },
          { id: "opt4", text: "Évaluer l'allergie aux médicaments" }
        ]),
        correctAnswer: "opt2",
        explanation: "La mesure régulière du débit expiratoire de pointe (DEP) à domicile permet au patient de surveiller sa fonction respiratoire, de détecter précocement une aggravation avant même l'apparition des symptômes, et d'adapter son traitement selon son plan d'action personnalisé. C'est particulièrement utile pour les patients ayant une mauvaise perception de leurs symptômes ou un asthme instable.",
        category: "Auto-surveillance",
        difficulty: "easy",
        xpReward: 15
      },
      {
        question: "Qu'est-ce que l'éducation thérapeutique du patient asthmatique?",
        options: JSON.stringify([
          { id: "opt1", text: "L'enseignement médical de base pour devenir infirmier" },
          { id: "opt2", text: "Un processus continu visant à aider le patient à acquérir les compétences pour gérer sa maladie au quotidien" },
          { id: "opt3", text: "Une formation réservée aux médecins spécialistes en pneumologie" },
          { id: "opt4", text: "Des cours théoriques sur l'anatomie du poumon" }
        ]),
        correctAnswer: "opt2",
        explanation: "L'éducation thérapeutique du patient asthmatique est un processus continu, intégré aux soins, qui vise à aider le patient et sa famille à acquérir et maintenir les compétences nécessaires pour gérer l'asthme au quotidien. Elle comprend l'information sur la maladie, l'apprentissage des techniques d'inhalation, la reconnaissance des symptômes d'aggravation, l'évitement des facteurs déclenchants, et l'utilisation appropriée du plan d'action écrit. Elle améliore significativement le contrôle de l'asthme et la qualité de vie.",
        category: "Éducation thérapeutique",
        difficulty: "easy",
        xpReward: 15
      },
      {
        question: "Qu'est-ce que le montelukast et comment agit-il dans le traitement de l'asthme?",
        options: JSON.stringify([
          { id: "opt1", text: "Un antibiotique qui combat les infections pulmonaires fréquentes chez les asthmatiques" },
          { id: "opt2", text: "Un antileucotriènes qui bloque les effets pro-inflammatoires des leucotriènes" },
          { id: "opt3", text: "Un anticorps monoclonal qui cible les IgE" },
          { id: "opt4", text: "Un antihistaminique qui réduit les symptômes allergiques" }
        ]),
        correctAnswer: "opt2",
        explanation: "Le montelukast est un antagoniste des récepteurs des leucotriènes (antileucotriènes). Il agit en bloquant les effets pro-inflammatoires des leucotriènes, qui sont des médiateurs importants de l'inflammation et de la bronchoconstriction dans l'asthme. Le montelukast est principalement utilisé comme traitement additionnel chez les patients dont l'asthme n'est pas suffisamment contrôlé par les corticostéroïdes inhalés, ou comme alternative chez ceux qui ne peuvent pas utiliser les corticostéroïdes inhalés.",
        category: "Pharmacologie",
        difficulty: "easy",
        xpReward: 15
      },
      {
        question: "Quelle est l'importance du contrôle des facteurs environnementaux dans la gestion de l'asthme?",
        options: JSON.stringify([
          { id: "opt1", text: "Peu important, seuls les médicaments sont efficaces" },
          { id: "opt2", text: "Très important, l'évitement des facteurs déclenchants identifiés peut réduire significativement les symptômes et les crises" },
          { id: "opt3", text: "Uniquement important pour les patients ayant un asthme sévère" },
          { id: "opt4", text: "Seulement pertinent pendant l'enfance" }
        ]),
        correctAnswer: "opt2",
        explanation: "Le contrôle des facteurs environnementaux est très important dans la gestion de l'asthme. L'identification et l'évitement des facteurs déclenchants spécifiques (comme les allergènes, les irritants, la fumée de tabac, etc.) peuvent réduire significativement les symptômes, diminuer le besoin de médicaments et prévenir les exacerbations. Les mesures d'éviction doivent être ciblées sur les facteurs pertinents pour chaque patient, identifiés par l'histoire clinique et, si nécessaire, des tests allergologiques.",
        category: "Prévention",
        difficulty: "easy",
        xpReward: 15
      }
    ];
    
    // Vérifier combien de questions de niveau easy existent déjà
    const existingQuestions = await db.select({ count: sql`count(*)` }).from(adaptiveQuizQuestions).where(eq(adaptiveQuizQuestions.difficulty, "easy"));
    const count = Number(existingQuestions[0].count);
    
    console.log(`Il y a actuellement ${count} questions de niveau easy dans la base de données.`);
    
    // Ajouter les nouvelles questions
    for (const question of easyQuestions) {
      await db.insert(adaptiveQuizQuestions).values(question);
    }
    
    console.log(`${easyQuestions.length} nouvelles questions de niveau easy ajoutées avec succès!`);
    
  } catch (error) {
    console.error("Erreur lors de l'ajout des questions:", error);
  } finally {
    await pool.end();
  }
}

addEasyQuizQuestions()
  .then(() => {
    console.log("Opération terminée");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Erreur:", error);
    process.exit(1);
  });