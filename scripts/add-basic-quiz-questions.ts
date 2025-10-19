import { db, pool } from "../server/db";
import { adaptiveQuizQuestions } from "../shared/schema";

async function addBasicQuizQuestions() {
  console.log("Ajout de 20 questions de niveau BASIC pour le quiz adaptatif...");

  try {
    const basicQuestions = [
      {
        question: "Quelle est la prévalence approximative de l'asthme au Maroc?",
        options: JSON.stringify([
          { id: "opt1", text: "Moins de 1% de la population" },
          { id: "opt2", text: "Entre 3 et 4% de la population" },
          { id: "opt3", text: "Entre 10 et 12% de la population" },
          { id: "opt4", text: "Plus de 20% de la population" }
        ]),
        correctAnswer: "opt2",
        explanation: "La prévalence de l'asthme au Maroc est estimée entre 3 et 4% de la population générale, bien que certaines études régionales suggèrent des chiffres plus élevés dans certaines zones urbaines.",
        category: "Épidémiologie",
        difficulty: "basic",
        xpReward: 10
      },
      {
        question: "Quel est le principal symptôme caractéristique de l'asthme?",
        options: JSON.stringify([
          { id: "opt1", text: "Fièvre persistante" },
          { id: "opt2", text: "Respiration sifflante (wheezing)" },
          { id: "opt3", text: "Douleur thoracique constante" },
          { id: "opt4", text: "Crachats sanglants" }
        ]),
        correctAnswer: "opt2",
        explanation: "La respiration sifflante ou 'wheezing' est le symptôme le plus caractéristique de l'asthme. Ce sifflement est causé par le passage de l'air à travers des voies respiratoires rétrécies.",
        category: "Symptômes",
        difficulty: "basic",
        xpReward: 10
      },
      {
        question: "Laquelle de ces affirmations concernant l'asthme est correcte?",
        options: JSON.stringify([
          { id: "opt1", text: "L'asthme est une maladie contagieuse" },
          { id: "opt2", text: "L'asthme ne touche que les enfants" },
          { id: "opt3", text: "L'asthme est une maladie chronique qui peut être contrôlée" },
          { id: "opt4", text: "L'asthme ne peut jamais être mortel" }
        ]),
        correctAnswer: "opt3",
        explanation: "L'asthme est une maladie chronique inflammatoire qui peut être contrôlée avec un traitement approprié. Bien qu'il ne puisse pas être guéri, un bon contrôle des symptômes permet aux patients de mener une vie normale.",
        category: "Généralités",
        difficulty: "basic",
        xpReward: 10
      },
      {
        question: "Quelle classe de médicaments est utilisée comme traitement de fond principal de l'asthme?",
        options: JSON.stringify([
          { id: "opt1", text: "Les antibiotiques" },
          { id: "opt2", text: "Les corticostéroïdes inhalés" },
          { id: "opt3", text: "Les antihistaminiques" },
          { id: "opt4", text: "Les antitussifs" }
        ]),
        correctAnswer: "opt2",
        explanation: "Les corticostéroïdes inhalés sont le traitement de fond principal de l'asthme car ils réduisent l'inflammation chronique des voies respiratoires, diminuant ainsi le risque d'exacerbations et améliorant le contrôle des symptômes.",
        category: "Traitement",
        difficulty: "basic",
        xpReward: 10
      },
      {
        question: "Qu'est-ce qu'une crise d'asthme (exacerbation)?",
        options: JSON.stringify([
          { id: "opt1", text: "Une infection pulmonaire bactérienne secondaire" },
          { id: "opt2", text: "Une aggravation progressive des symptômes d'asthme sur plusieurs semaines" },
          { id: "opt3", text: "Une aggravation soudaine des symptômes nécessitant un traitement intensif" },
          { id: "opt4", text: "Une complication cardiaque de l'asthme" }
        ]),
        correctAnswer: "opt3",
        explanation: "Une crise d'asthme ou exacerbation est une aggravation soudaine des symptômes (dyspnée, toux, sifflements) nécessitant un traitement intensif, souvent avec des bronchodilatateurs à action rapide et parfois des corticostéroïdes oraux.",
        category: "Exacerbations",
        difficulty: "basic",
        xpReward: 10
      },
      {
        question: "Quel outil simple permet d'évaluer le contrôle de l'asthme au quotidien?",
        options: JSON.stringify([
          { id: "opt1", text: "L'électrocardiogramme" },
          { id: "opt2", text: "Le débitmètre de pointe (Peak Flow Meter)" },
          { id: "opt3", text: "La radiographie thoracique" },
          { id: "opt4", text: "L'échographie pulmonaire" }
        ]),
        correctAnswer: "opt2",
        explanation: "Le débitmètre de pointe (Peak Flow Meter) est un outil simple qui permet au patient de surveiller sa fonction respiratoire à domicile. Il mesure le débit expiratoire maximal, qui diminue en cas d'obstruction bronchique.",
        category: "Suivi",
        difficulty: "basic",
        xpReward: 10
      },
      {
        question: "Quels sont les facteurs déclenchants les plus courants des crises d'asthme?",
        options: JSON.stringify([
          { id: "opt1", text: "Exposition solaire et chaleur" },
          { id: "opt2", text: "Allergènes, infections respiratoires et exercice physique" },
          { id: "opt3", text: "Consommation d'aliments épicés" },
          { id: "opt4", text: "Dormir sur le côté droit" }
        ]),
        correctAnswer: "opt2",
        explanation: "Les facteurs déclenchants les plus courants des crises d'asthme sont l'exposition aux allergènes (acariens, pollens, poils d'animaux), les infections respiratoires virales et l'exercice physique, surtout en air froid et sec.",
        category: "Facteurs déclenchants",
        difficulty: "basic",
        xpReward: 10
      },
      {
        question: "Comment l'asthme affecte-t-il les bronches?",
        options: JSON.stringify([
          { id: "opt1", text: "Il cause une dilatation permanente des bronches" },
          { id: "opt2", text: "Il provoque une inflammation, un bronchospasme et une hypersécrétion de mucus" },
          { id: "opt3", text: "Il détruit progressivement le tissu pulmonaire comme l'emphysème" },
          { id: "opt4", text: "Il cause principalement des lésions aux alvéoles pulmonaires" }
        ]),
        correctAnswer: "opt2",
        explanation: "L'asthme affecte les bronches par trois mécanismes principaux: l'inflammation chronique de la muqueuse bronchique, le bronchospasme (contraction du muscle lisse bronchique) et l'hypersécrétion de mucus, conduisant ensemble à une obstruction variable des voies aériennes.",
        category: "Physiopathologie",
        difficulty: "basic",
        xpReward: 10
      },
      {
        question: "Quelle est la différence principale entre un bronchodilatateur à action rapide et un traitement de fond de l'asthme?",
        options: JSON.stringify([
          { id: "opt1", text: "Les bronchodilatateurs à action rapide sont utilisés tous les jours, les traitements de fond uniquement pendant les crises" },
          { id: "opt2", text: "Les bronchodilatateurs à action rapide soulagent immédiatement les symptômes, les traitements de fond préviennent l'apparition des symptômes" },
          { id: "opt3", text: "Les bronchodilatateurs à action rapide sont en comprimés, les traitements de fond sont injectables" },
          { id: "opt4", text: "Il n'y a pas de différence significative, ce sont deux noms pour le même type de médicament" }
        ]),
        correctAnswer: "opt2",
        explanation: "Les bronchodilatateurs à action rapide (comme le salbutamol) sont utilisés pour soulager immédiatement les symptômes en relaxant les muscles bronchiques. Les traitements de fond (comme les corticostéroïdes inhalés) sont pris régulièrement pour réduire l'inflammation chronique et prévenir l'apparition des symptômes et des crises.",
        category: "Traitement",
        difficulty: "basic",
        xpReward: 10
      },
      {
        question: "Quel est l'objectif principal du traitement de l'asthme?",
        options: JSON.stringify([
          { id: "opt1", text: "Guérir définitivement la maladie" },
          { id: "opt2", text: "Réduire la fréquence des hospitalisations uniquement" },
          { id: "opt3", text: "Contrôler les symptômes et permettre une vie normale sans limitations" },
          { id: "opt4", text: "Éviter uniquement les symptômes nocturnes" }
        ]),
        correctAnswer: "opt3",
        explanation: "L'objectif principal du traitement de l'asthme est de contrôler les symptômes quotidiens et de permettre au patient de mener une vie normale sans limitations d'activités, tout en prévenant les exacerbations et en minimisant les effets secondaires des médicaments.",
        category: "Objectifs thérapeutiques",
        difficulty: "basic",
        xpReward: 10
      },
      {
        question: "Qu'est-ce que l'asthme d'effort?",
        options: JSON.stringify([
          { id: "opt1", text: "Un type d'asthme qui survient uniquement chez les athlètes professionnels" },
          { id: "opt2", text: "Des symptômes d'asthme déclenchés par l'exercice physique" },
          { id: "opt3", text: "Un asthme qui nécessite un effort important pour respirer" },
          { id: "opt4", text: "Une forme d'asthme qui se manifeste uniquement au repos" }
        ]),
        correctAnswer: "opt2",
        explanation: "L'asthme d'effort, ou bronchospasme induit par l'exercice, est caractérisé par des symptômes d'asthme (toux, sifflements, essoufflement) déclenchés par l'activité physique, particulièrement en air froid et sec. Il peut survenir chez des personnes asthmatiques ou parfois comme seule manifestation d'hyperréactivité bronchique.",
        category: "Types d'asthme",
        difficulty: "basic",
        xpReward: 10
      },
      {
        question: "Comment l'asthme est-il généralement diagnostiqué?",
        options: JSON.stringify([
          { id: "opt1", text: "Uniquement par radiographie thoracique" },
          { id: "opt2", text: "Par l'histoire clinique et les tests de fonction respiratoire" },
          { id: "opt3", text: "Exclusivement par analyse sanguine" },
          { id: "opt4", text: "Par biopsie pulmonaire systématique" }
        ]),
        correctAnswer: "opt2",
        explanation: "Le diagnostic de l'asthme repose principalement sur l'histoire clinique (symptômes typiques, facteurs déclenchants) et les tests de fonction respiratoire, notamment la spirométrie avec test de réversibilité aux bronchodilatateurs qui montre une obstruction variable et réversible des voies aériennes.",
        category: "Diagnostic",
        difficulty: "basic",
        xpReward: 10
      },
      {
        question: "Qu'est-ce que la chambre d'inhalation et à quoi sert-elle?",
        options: JSON.stringify([
          { id: "opt1", text: "Un appareil de mesure du souffle" },
          { id: "opt2", text: "Un dispositif qui améliore l'administration des médicaments inhalés" },
          { id: "opt3", text: "Une pièce spéciale dans l'hôpital pour les patients asthmatiques" },
          { id: "opt4", text: "Un outil pour générer de l'oxygène médical" }
        ]),
        correctAnswer: "opt2",
        explanation: "La chambre d'inhalation est un dispositif qui se connecte à l'inhalateur doseur (aérosol-doseur) et améliore l'administration des médicaments inhalés. Elle permet une meilleure déposition pulmonaire du médicament en réduisant le dépôt oropharyngé et en facilitant la coordination entre le déclenchement de l'aérosol et l'inhalation.",
        category: "Dispositifs",
        difficulty: "basic",
        xpReward: 10
      },
      {
        question: "Pourquoi les infections virales respiratoires sont-elles importantes dans l'asthme?",
        options: JSON.stringify([
          { id: "opt1", text: "Elles peuvent guérir l'asthme temporairement" },
          { id: "opt2", text: "Elles sont le facteur déclenchant le plus fréquent des exacerbations d'asthme" },
          { id: "opt3", text: "Elles n'ont aucun impact sur l'asthme" },
          { id: "opt4", text: "Elles causent uniquement des symptômes nasaux chez les asthmatiques" }
        ]),
        correctAnswer: "opt2",
        explanation: "Les infections virales respiratoires, notamment les rhinovirus (responsables du rhume), sont le facteur déclenchant le plus fréquent des exacerbations d'asthme, particulièrement chez les enfants. Les virus augmentent l'inflammation bronchique et peuvent déclencher une hyperréactivité bronchique même chez des personnes dont l'asthme était bien contrôlé.",
        category: "Facteurs déclenchants",
        difficulty: "basic",
        xpReward: 10
      },
      {
        question: "Qu'est-ce que le Plan d'Action Écrit pour l'Asthme?",
        options: JSON.stringify([
          { id: "opt1", text: "Un document administratif nécessaire pour le remboursement des médicaments" },
          { id: "opt2", text: "Un guide personnalisé indiquant au patient comment adapter son traitement selon ses symptômes" },
          { id: "opt3", text: "Un programme d'exercices physiques adaptés aux patients asthmatiques" },
          { id: "opt4", text: "Un régime alimentaire spécial pour réduire les crises d'asthme" }
        ]),
        correctAnswer: "opt2",
        explanation: "Le Plan d'Action Écrit pour l'Asthme est un document personnalisé fourni par le médecin qui indique au patient comment reconnaître l'aggravation de son asthme et comment adapter son traitement en fonction de ses symptômes ou des mesures du débit expiratoire de pointe. C'est un outil essentiel d'auto-gestion qui améliore le contrôle de l'asthme.",
        category: "Éducation thérapeutique",
        difficulty: "basic",
        xpReward: 10
      },
      {
        question: "Qu'est-ce qui caractérise un asthme bien contrôlé?",
        options: JSON.stringify([
          { id: "opt1", text: "L'absence totale de médicaments de secours" },
          { id: "opt2", text: "La présence de symptômes uniquement le matin" },
          { id: "opt3", text: "L'absence ou rareté des symptômes diurnes et nocturnes avec activité normale" },
          { id: "opt4", text: "La prise quotidienne de corticostéroïdes oraux" }
        ]),
        correctAnswer: "opt3",
        explanation: "Un asthme bien contrôlé se caractérise par l'absence ou la rareté des symptômes diurnes et nocturnes, une activité physique normale sans limitations, une utilisation minimale de médicaments de secours et l'absence d'exacerbations. Ce niveau de contrôle devrait être l'objectif du traitement pour la majorité des patients.",
        category: "Contrôle de l'asthme",
        difficulty: "basic",
        xpReward: 10
      },
      {
        question: "Quelle technique de respiration peut aider les patients asthmatiques en cas de symptômes?",
        options: JSON.stringify([
          { id: "opt1", text: "Respiration rapide et superficielle" },
          { id: "opt2", text: "La respiration à lèvres pincées (pursed-lip breathing)" },
          { id: "opt3", text: "Respiration uniquement par la bouche" },
          { id: "opt4", text: "Retenir sa respiration le plus longtemps possible" }
        ]),
        correctAnswer: "opt2",
        explanation: "La respiration à lèvres pincées (pursed-lip breathing) est une technique qui consiste à inspirer lentement par le nez et expirer lentement à travers les lèvres légèrement fermées, comme pour souffler doucement. Cette technique aide à ralentir la respiration, prévient le collapsus des petites voies aériennes et peut soulager la dyspnée lors d'une crise légère à modérée.",
        category: "Techniques de respiration",
        difficulty: "basic",
        xpReward: 10
      },
      {
        question: "Quelle est la différence entre l'asthme et la BPCO (Bronchopneumopathie Chronique Obstructive)?",
        options: JSON.stringify([
          { id: "opt1", text: "L'asthme touche uniquement les enfants, la BPCO uniquement les adultes" },
          { id: "opt2", text: "L'asthme est caractérisé par une obstruction variable et réversible, la BPCO par une obstruction fixe et peu réversible" },
          { id: "opt3", text: "L'asthme affecte les bronches, la BPCO uniquement les alvéoles" },
          { id: "opt4", text: "L'asthme est d'origine infectieuse, la BPCO est toujours d'origine allergique" }
        ]),
        correctAnswer: "opt2",
        explanation: "La principale différence entre l'asthme et la BPCO est que l'asthme se caractérise par une obstruction bronchique variable et généralement réversible (spontanément ou sous traitement), alors que la BPCO présente une obstruction fixe, progressive et peu réversible. L'asthme est souvent associé à une histoire d'allergie, tandis que la BPCO est fortement liée au tabagisme.",
        category: "Diagnostic différentiel",
        difficulty: "basic",
        xpReward: 10
      },
      {
        question: "Qu'est-ce que le phénotype de l'asthme?",
        options: JSON.stringify([
          { id: "opt1", text: "Le code génétique responsable de l'asthme" },
          { id: "opt2", text: "Les caractéristiques observables de l'asthme qui permettent de définir des sous-types" },
          { id: "opt3", text: "L'ensemble des symptômes respiratoires seulement" },
          { id: "opt4", text: "La gravité de l'asthme selon un score international" }
        ]),
        correctAnswer: "opt2",
        explanation: "Le phénotype de l'asthme désigne les caractéristiques observables de la maladie qui permettent de définir des sous-types d'asthme. Ces sous-types peuvent différer par leurs mécanismes (ex: asthme allergique vs non-allergique), l'âge de début (précoce vs tardif), la sévérité, le profil inflammatoire (éosinophilique vs neutrophilique) ou les facteurs déclenchants. La définition des phénotypes aide à personnaliser le traitement.",
        category: "Classification",
        difficulty: "basic",
        xpReward: 10
      },
      {
        question: "Pourquoi est-il important d'éduquer le patient asthmatique à l'utilisation correcte de ses inhalateurs?",
        options: JSON.stringify([
          { id: "opt1", text: "Pour réduire le coût du traitement" },
          { id: "opt2", text: "Pour éviter que le patient ne devienne dépendant de ses médicaments" },
          { id: "opt3", text: "Car une technique d'inhalation incorrecte peut conduire à une mauvaise déposition du médicament et à un contrôle insuffisant de l'asthme" },
          { id: "opt4", text: "Uniquement pour prévenir les effets secondaires oraux" }
        ]),
        correctAnswer: "opt3",
        explanation: "Une technique d'inhalation correcte est cruciale car elle assure une déposition adéquate du médicament dans les voies respiratoires. Des études montrent que 50-80% des patients utilisent incorrectement leurs inhalateurs, ce qui diminue l'efficacité du traitement et peut conduire à un mauvais contrôle de l'asthme malgré une prescription appropriée.",
        category: "Éducation thérapeutique",
        difficulty: "basic",
        xpReward: 10
      }
    ];
    
    // Vérifier combien de questions basic existent déjà
    const existingQuestions = await db.select({ count: sql`count(*)` }).from(adaptiveQuizQuestions).where(eq(adaptiveQuizQuestions.difficulty, "basic"));
    const count = Number(existingQuestions[0].count);
    
    console.log(`Il y a actuellement ${count} questions de niveau basic dans la base de données.`);
    
    // Ajouter les nouvelles questions
    for (const question of basicQuestions) {
      await db.insert(adaptiveQuizQuestions).values(question);
    }
    
    console.log(`${basicQuestions.length} nouvelles questions de niveau basic ajoutées avec succès!`);
    
  } catch (error) {
    console.error("Erreur lors de l'ajout des questions:", error);
  } finally {
    await pool.end();
  }
}

// Import nécessaire pour le where clause
import { eq, sql } from "drizzle-orm";

addBasicQuizQuestions()
  .then(() => {
    console.log("Opération terminée");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Erreur:", error);
    process.exit(1);
  });