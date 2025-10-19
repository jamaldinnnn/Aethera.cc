import { db, pool } from "../server/db";
import { adaptiveQuizQuestions } from "../shared/schema";
import { eq, sql } from "drizzle-orm";

async function addMediumQuizQuestions() {
  console.log("Ajout de 20 questions de niveau MEDIUM pour le quiz adaptatif...");

  try {
    const mediumQuestions = [
      {
        question: "Quels mécanismes immunologiques sont impliqués dans l'asthme allergique?",
        options: JSON.stringify([
          { id: "opt1", text: "Réponse immunitaire de type Th1 avec production d'interféron gamma" },
          { id: "opt2", text: "Réponse immunitaire de type Th2 avec production d'IgE et recrutement d'éosinophiles" },
          { id: "opt3", text: "Activation du complément par la voie classique uniquement" },
          { id: "opt4", text: "Réponse immunitaire de type Th17 avec production d'IL-17 uniquement" }
        ]),
        correctAnswer: "opt2",
        explanation: "L'asthme allergique implique principalement une réponse immunitaire de type Th2. Lorsqu'un allergène est inhalé, il est présenté aux lymphocytes T CD4+ qui se différencient en cellules Th2. Ces cellules produisent des cytokines (IL-4, IL-5, IL-13) qui favorisent la production d'IgE par les lymphocytes B, le recrutement et l'activation d'éosinophiles, la métaplasie des cellules caliciformes (augmentant la production de mucus) et l'hyperréactivité bronchique.",
        category: "Immunologie",
        difficulty: "medium",
        xpReward: 20
      },
      {
        question: "Quelles sont les caractéristiques du remodelage bronchique dans l'asthme chronique?",
        options: JSON.stringify([
          { id: "opt1", text: "Destruction des parois alvéolaires et élargissement des espaces aériens" },
          { id: "opt2", text: "Hypertrophie du muscle lisse bronchique, hyperplasie des cellules caliciformes et fibrose sous-épithéliale" },
          { id: "opt3", text: "Dilatation permanente des bronches et bronchioles" },
          { id: "opt4", text: "Réduction du nombre de vaisseaux sanguins pulmonaires" }
        ]),
        correctAnswer: "opt2",
        explanation: "Le remodelage bronchique dans l'asthme chronique est caractérisé par plusieurs changements structurels: hypertrophie et hyperplasie du muscle lisse bronchique (augmentation de sa masse), hyperplasie des cellules caliciformes (augmentant la production de mucus), fibrose sous-épithéliale (épaississement de la membrane basale), angiogenèse (augmentation de la vascularisation) et modifications de la matrice extracellulaire. Ces changements peuvent conduire à une obstruction bronchique partiellement irréversible.",
        category: "Physiopathologie",
        difficulty: "medium",
        xpReward: 20
      },
      {
        question: "Comment fonctionne la mesure de la fraction expirée du monoxyde d'azote (FeNO) dans la prise en charge de l'asthme?",
        options: JSON.stringify([
          { id: "opt1", text: "Elle mesure le degré d'obstruction bronchique" },
          { id: "opt2", text: "Elle évalue l'inflammation éosinophilique des voies respiratoires" },
          { id: "opt3", text: "Elle détecte les infections bactériennes des voies respiratoires" },
          { id: "opt4", text: "Elle mesure le niveau de stress oxydatif pulmonaire global" }
        ]),
        correctAnswer: "opt2",
        explanation: "La mesure de la fraction expirée du monoxyde d'azote (FeNO) est un biomarqueur non invasif de l'inflammation éosinophilique des voies respiratoires. Le NO est produit par les cellules épithéliales bronchiques, particulièrement en présence d'inflammation de type Th2. Un taux élevé de FeNO (>50 ppb chez l'adulte) suggère une inflammation éosinophilique active et prédit généralement une bonne réponse aux corticostéroïdes. Cette mesure est utile pour aider au diagnostic, évaluer l'adhérence au traitement par corticostéroïdes inhalés et guider les ajustements thérapeutiques.",
        category: "Diagnostic",
        difficulty: "medium",
        xpReward: 20
      },
      {
        question: "Quel est le mécanisme d'action des antagonistes muscariniques à longue durée d'action (LAMA) comme le tiotropium dans l'asthme?",
        options: JSON.stringify([
          { id: "opt1", text: "Ils bloquent les récepteurs beta-adrénergiques sur les muscles lisses bronchiques" },
          { id: "opt2", text: "Ils inhibent la dégradation de l'AMPc dans les cellules musculaires lisses" },
          { id: "opt3", text: "Ils réduisent l'inflammation en inhibant la production de cytokines" },
          { id: "opt4", text: "Ils bloquent les récepteurs muscariniques (M3) sur les muscles lisses bronchiques, inhibant la bronchoconstriction induite par l'acétylcholine" }
        ]),
        correctAnswer: "opt4",
        explanation: "Les antagonistes muscariniques à longue durée d'action (LAMA) comme le tiotropium agissent en bloquant les récepteurs muscariniques, principalement de type M3, présents sur les muscles lisses des voies respiratoires. En temps normal, l'acétylcholine libérée par le système nerveux parasympathique se lie à ces récepteurs et provoque une bronchoconstriction. Les LAMA empêchent cette liaison, inhibant ainsi la bronchoconstriction médiée par le système cholinergique. Le tiotropium est utilisé comme traitement additionnel dans l'asthme sévère insuffisamment contrôlé par l'association CSI+LABA.",
        category: "Pharmacologie",
        difficulty: "medium",
        xpReward: 20
      },
      {
        question: "Comment sont classés les différents niveaux de sévérité de l'asthme selon GINA?",
        options: JSON.stringify([
          { id: "opt1", text: "Léger, modéré, sévère - basés uniquement sur la fréquence des symptômes" },
          { id: "opt2", text: "Intermittent, persistant léger, persistant modéré, persistant sévère - basés sur la fréquence des symptômes avant traitement" },
          { id: "opt3", text: "La classification par sévérité est abandonnée en faveur de l'évaluation du niveau de contrôle et de l'intensité du traitement nécessaire" },
          { id: "opt4", text: "Niveau 1 à 5, basés uniquement sur la fonction pulmonaire" }
        ]),
        correctAnswer: "opt3",
        explanation: "Selon les dernières recommandations GINA (Global Initiative for Asthma), la classification traditionnelle de l'asthme par niveaux de sévérité (intermittent, persistant léger, modéré, sévère) basée sur les symptômes avant traitement a été largement abandonnée. Elle a été remplacée par une évaluation du niveau de contrôle des symptômes (bien contrôlé, partiellement contrôlé, non contrôlé) et par la notion d'intensité du traitement nécessaire pour obtenir ce contrôle. La sévérité est désormais définie rétrospectivement selon le niveau de traitement requis pour contrôler les symptômes et les exacerbations (paliers 1 à 5).",
        category: "Classification",
        difficulty: "medium",
        xpReward: 20
      },
      {
        question: "Quels sont les principaux phénotypes reconnus de l'asthme et leurs caractéristiques?",
        options: JSON.stringify([
          { id: "opt1", text: "Asthme léger, modéré et sévère - basés uniquement sur la fréquence des symptômes" },
          { id: "opt2", text: "Asthme allergique (début précoce, associé aux allergies), asthme non-allergique (début tardif, moins allergique), asthme à éosinophiles, asthme induit par l'exercice, asthme lié à l'obésité" },
          { id: "opt3", text: "Asthme bénin et malin - basés sur la réponse au traitement" },
          { id: "opt4", text: "Asthme extrinsèque et intrinsèque - basés uniquement sur la présence d'IgE" }
        ]),
        correctAnswer: "opt2",
        explanation: "Plusieurs phénotypes d'asthme sont reconnus, bien qu'un patient puisse présenter des caractéristiques de plusieurs phénotypes: 1) Asthme allergique/à début précoce: souvent début dans l'enfance, histoire familiale d'allergie, bonne réponse aux CSI; 2) Asthme non-allergique/à début tardif: moins lié aux allergies, souvent plus sévère; 3) Asthme à éosinophiles: inflammation à prédominance éosinophilique malgré parfois l'absence d'allergie; 4) Asthme induit par l'exercice: symptômes déclenchés principalement par l'effort; 5) Asthme lié à l'obésité: symptômes amplifiés par des mécanismes liés à l'obésité; 6) Asthme neutrophilique: inflammation à neutrophiles, souvent résistant aux corticostéroïdes. La reconnaissance des phénotypes est importante pour personnaliser le traitement.",
        category: "Phénotypes",
        difficulty: "medium",
        xpReward: 20
      },
      {
        question: "Comment l'omalizumab agit-il dans le traitement de l'asthme sévère allergique?",
        options: JSON.stringify([
          { id: "opt1", text: "Il se lie aux IgE circulantes et bloque leur fixation sur les récepteurs FcεRI des mastocytes et basophiles" },
          { id: "opt2", text: "Il bloque les récepteurs aux leucotriènes" },
          { id: "opt3", text: "Il inhibe la broncho-constriction induite par l'acétylcholine" },
          { id: "opt4", text: "Il réduit directement l'inflammation en se liant aux récepteurs des glucocorticoïdes" }
        ]),
        correctAnswer: "opt1",
        explanation: "L'omalizumab est un anticorps monoclonal humanisé qui se lie spécifiquement aux IgE circulantes au niveau du domaine Cε3, empêchant leur fixation sur les récepteurs FcεRI présents à la surface des mastocytes et des basophiles. Cela prévient la dégranulation de ces cellules et la libération de médiateurs inflammatoires lors de l'exposition aux allergènes. L'omalizumab réduit également l'expression des récepteurs FcεRI sur les cellules. Il est indiqué dans l'asthme allergique sévère persistant avec sensibilisation à au moins un pneumallergène perannuel, taux d'IgE élevé et symptômes mal contrôlés malgré un traitement optimal.",
        category: "Biothérapies",
        difficulty: "medium",
        xpReward: 20
      },
      {
        question: "Quels sont les critères du contrôle de l'asthme selon GINA?",
        options: JSON.stringify([
          { id: "opt1", text: "Absence totale de symptômes et usage normal de la spirométrie" },
          { id: "opt2", text: "Présence de symptômes diurnes ≤2 fois/semaine, absence de limitations d'activités, symptômes nocturnes absents, nécessité de médicaments de secours ≤2 fois/semaine, fonction pulmonaire normale" },
          { id: "opt3", text: "Fonction pulmonaire constamment supérieure à 80% de la théorique et absence d'exacerbations uniquement" },
          { id: "opt4", text: "Utilisation des corticostéroïdes oraux moins de 2 fois par an" }
        ]),
        correctAnswer: "opt2",
        explanation: "Selon GINA, un asthme est considéré comme bien contrôlé lorsque tous les critères suivants sont remplis: 1) Symptômes diurnes ≤2 fois par semaine; 2) Absence de limitations des activités quotidiennes; 3) Absence de symptômes/réveils nocturnes dus à l'asthme; 4) Besoin de médicaments de secours ≤2 fois par semaine; 5) Fonction pulmonaire normale ou proche de la normale (VEMS et/ou DEP ≥80% de la valeur prédite ou du meilleur résultat personnel). L'asthme est partiellement contrôlé si 1-2 de ces critères ne sont pas remplis, et non contrôlé si ≥3 critères ne sont pas remplis ou si les symptômes sont présents 3-4 jours/semaine.",
        category: "Évaluation clinique",
        difficulty: "medium",
        xpReward: 20
      },
      {
        question: "Quelle est la stratégie thérapeutique recommandée par GINA pour l'asthme de l'adulte au palier 3?",
        options: JSON.stringify([
          { id: "opt1", text: "SABA à la demande uniquement" },
          { id: "opt2", text: "Corticostéroïde inhalé à faible dose + formotérol à la demande (maintenance et traitement de secours) OU corticostéroïde inhalé à faible dose + LABA en traitement de fond avec SABA à la demande" },
          { id: "opt3", text: "Corticostéroïde inhalé à dose moyenne/forte + LABA en traitement de fond avec SABA à la demande" },
          { id: "opt4", text: "Corticostéroïde oral quotidien + LABA" }
        ]),
        correctAnswer: "opt2",
        explanation: "Au palier 3 du traitement de l'asthme selon GINA (révision 2023), les options préférées sont: 1) Corticostéroïde inhalé à faible dose + formotérol comme traitement de fond ET de secours (approche MART - Maintenance And Reliever Therapy); ou 2) Corticostéroïde inhalé à faible dose + LABA en traitement de fond, avec SABA comme traitement de secours. Les alternatives incluent: CSI à dose moyenne seul, ou CSI à faible dose + antileucotriènes, ou CSI à faible dose + théophylline à libération prolongée.",
        category: "Traitement",
        difficulty: "medium",
        xpReward: 20
      },
      {
        question: "Comment évaluer la maîtrise des techniques d'inhalation chez un patient asthmatique?",
        options: JSON.stringify([
          { id: "opt1", text: "Demander au patient s'il sait utiliser son inhalateur, sans autre vérification" },
          { id: "opt2", text: "Observer le patient utiliser son dispositif d'inhalation, corriger les erreurs, puis redemander une démonstration à intervalles réguliers" },
          { id: "opt3", text: "Mesurer uniquement les concentrations sanguines du médicament" },
          { id: "opt4", text: "Remplacer systématiquement l'inhalateur par un nouveau modèle à chaque visite" }
        ]),
        correctAnswer: "opt2",
        explanation: "La méthode appropriée pour évaluer la maîtrise des techniques d'inhalation consiste à observer directement le patient utiliser son dispositif, à identifier et corriger les erreurs, puis à lui demander de redémontrer la technique pour vérifier qu'il a bien intégré les corrections. Cette évaluation doit être répétée à intervalles réguliers car la technique tend à se détériorer avec le temps. Une mauvaise technique d'inhalation est l'une des causes les plus fréquentes de contrôle insuffisant de l'asthme, avec des études montrant que 50-80% des patients n'utilisent pas correctement leur inhalateur. Chaque dispositif nécessite une technique spécifique.",
        category: "Éducation thérapeutique",
        difficulty: "medium",
        xpReward: 20
      },
      {
        question: "Quels sont les avantages potentiels de l'utilisation d'une association CSI+formotérol en traitement de fond ET de secours (approche MART) dans l'asthme?",
        options: JSON.stringify([
          { id: "opt1", text: "Réduction du coût du traitement uniquement" },
          { id: "opt2", text: "Réduction du risque d'exacerbations graves et meilleur contrôle des symptômes avec une dose cumulative de CSI plus faible" },
          { id: "opt3", text: "Élimination complète du besoin de visites médicales de suivi" },
          { id: "opt4", text: "Prévention totale du développement d'une tolérance aux bêta-agonistes" }
        ]),
        correctAnswer: "opt2",
        explanation: "L'approche MART (Maintenance And Reliever Therapy) utilisant une association CSI+formotérol à la fois comme traitement de fond et de secours présente plusieurs avantages: 1) Réduction significative du risque d'exacerbations graves comparé à l'approche standard (CSI+LABA + SABA à la demande); 2) Meilleur contrôle des symptômes quotidiens; 3) Dose cumulative de CSI souvent plus faible; 4) Administration d'une petite dose supplémentaire de CSI au moment où le contrôle se détériore (avec le formotérol); 5) Simplification du traitement avec un seul inhalateur. Cette approche est particulièrement utile chez les patients à risque d'exacerbations.",
        category: "Stratégies thérapeutiques",
        difficulty: "medium",
        xpReward: 20
      },
      {
        question: "Quels facteurs sont associés à un risque accru d'exacerbations d'asthme?",
        options: JSON.stringify([
          { id: "opt1", text: "Âge jeune et sexe masculin uniquement" },
          { id: "opt2", text: "Antécédents d'exacerbations graves, mauvais contrôle des symptômes, non-adhérence au traitement, technique d'inhalation incorrecte, tabagisme, comorbidités" },
          { id: "opt3", text: "Uniquement la présence d'allergies alimentaires" },
          { id: "opt4", text: "Activité physique régulière et alimentation équilibrée" }
        ]),
        correctAnswer: "opt2",
        explanation: "Plusieurs facteurs sont associés à un risque accru d'exacerbations d'asthme: 1) Antécédents d'exacerbations graves (notamment intubation ou hospitalisation en soins intensifs); 2) Mauvais contrôle des symptômes; 3) Utilisation excessive de SABA (≥3 cartouches/an); 4) Fonction pulmonaire réduite (VEMS <60% de la valeur prédite); 5) Problèmes psychologiques ou socio-économiques significatifs; 6) Exposition à la fumée du tabac ou à des allergènes; 7) Comorbidités (rhinosinusite, reflux gastro-œsophagien, obésité, allergie alimentaire); 8) Éosinophilie sanguine ou dans l'expectoration; 9) Grossesse; 10) Non-adhérence au traitement de fond; 11) Technique d'inhalation incorrecte. Identifier ces facteurs permet une prise en charge ciblée pour réduire le risque.",
        category: "Facteurs de risque",
        difficulty: "medium",
        xpReward: 20
      },
      {
        question: "Quels sont les effets du tabagisme actif et passif sur l'asthme?",
        options: JSON.stringify([
          { id: "opt1", text: "Le tabagisme actif améliore le contrôle de l'asthme en réduisant l'hyperréactivité bronchique" },
          { id: "opt2", text: "Le tabagisme aggrave les symptômes d'asthme, accélère le déclin de la fonction pulmonaire et réduit la réponse aux corticostéroïdes" },
          { id: "opt3", text: "Le tabagisme n'a aucun effet significatif sur l'évolution de l'asthme" },
          { id: "opt4", text: "Le tabagisme passif est plus nocif que le tabagisme actif chez les asthmatiques" }
        ]),
        correctAnswer: "opt2",
        explanation: "Le tabagisme, qu'il soit actif ou passif, a des effets néfastes significatifs sur l'asthme: 1) Aggravation des symptômes et exacerbations plus fréquentes; 2) Accélération du déclin de la fonction pulmonaire, avec risque accru de développer une BPCO (syndrome de chevauchement asthme-BPCO); 3) Réduction de l'efficacité des corticostéroïdes inhalés par des mécanismes épigénétiques et inflammatoires; 4) Diminution de la probabilité d'obtenir un bon contrôle. Le sevrage tabagique améliore la fonction pulmonaire et réduit l'inflammation des voies respiratoires, et devrait être fortement encouragé chez tous les patients asthmatiques fumeurs.",
        category: "Facteurs aggravants",
        difficulty: "medium",
        xpReward: 20
      },
      {
        question: "Quelles sont les étapes de prise en charge d'une exacerbation d'asthme en médecine ambulatoire?",
        options: JSON.stringify([
          { id: "opt1", text: "Toujours hospitaliser le patient immédiatement sans évaluation préalable" },
          { id: "opt2", text: "Administrer uniquement des antibiotiques, même en l'absence d'infection" },
          { id: "opt3", text: "Évaluer la gravité, administrer des SABA ± corticostéroïdes oraux, réévaluer la réponse, ajuster le traitement et assurer un suivi" },
          { id: "opt4", text: "Réduire systématiquement les corticostéroïdes inhalés pour limiter les effets secondaires" }
        ]),
        correctAnswer: "opt3",
        explanation: "La prise en charge d'une exacerbation d'asthme en médecine ambulatoire comprend: 1) Évaluation initiale de la gravité (signes vitaux, utilisation des muscles accessoires, niveau de conscience, degré de dyspnée, oxymétrie si disponible); 2) Traitement initial: SABA en nébulisation ou par inhalateur avec chambre d'inhalation (2-4 bouffées toutes les 20 min pendant 1 heure), oxygène si SpO2<92%, corticostéroïdes oraux si exacerbation modérée à sévère; 3) Réévaluation de la réponse au traitement initial; 4) Décision d'hospitalisation ou de traitement ambulatoire selon la réponse et les facteurs de risque; 5) Organisation d'un suivi à 2-7 jours et révision du traitement de fond et du plan d'action.",
        category: "Urgences",
        difficulty: "medium",
        xpReward: 20
      },
      {
        question: "Quels sont les critères de l'asthme difficile à traiter et de l'asthme sévère selon GINA?",
        options: JSON.stringify([
          { id: "opt1", text: "Asthme difficile à traiter: tout asthme nécessitant un traitement de palier 3; Asthme sévère: tout asthme avec des symptômes nocturnes" },
          { id: "opt2", text: "Asthme difficile à traiter: asthme non contrôlé malgré un traitement de palier 4-5 ou nécessitant ce niveau de traitement; Asthme sévère: asthme restant non contrôlé malgré l'optimisation du traitement et la gestion des facteurs contributifs" },
          { id: "opt3", text: "Asthme difficile à traiter et asthme sévère sont des termes synonymes désignant tout asthme nécessitant une hospitalisation" },
          { id: "opt4", text: "Asthme difficile à traiter: asthme avec VEMS<50%; Asthme sévère: asthme nécessitant des corticostéroïdes oraux quotidiens" }
        ]),
        correctAnswer: "opt2",
        explanation: "Selon GINA, l'asthme difficile à traiter se définit comme un asthme qui reste non contrôlé malgré un traitement de palier 4 ou 5 (CSI à dose moyenne/forte + LABA ± autre traitement de fond), ou qui nécessite ce niveau de traitement pour maintenir un bon contrôle. L'asthme sévère est un sous-groupe de l'asthme difficile à traiter qui reste non contrôlé malgré l'optimisation du traitement et la prise en charge des facteurs contributifs (comme la mauvaise adhérence, la technique d'inhalation incorrecte, les comorbidités et les expositions environnementales). Cette distinction est importante car environ 50% des patients ayant un asthme difficile à traiter n'ont pas réellement un asthme sévère mais des facteurs contributifs non résolus.",
        category: "Classification",
        difficulty: "medium",
        xpReward: 20
      },
      {
        question: "Comment fonctionne la thermoplastie bronchique dans le traitement de l'asthme sévère?",
        options: JSON.stringify([
          { id: "opt1", text: "Elle détruit les éosinophiles par électrocution" },
          { id: "opt2", text: "Elle réduit la masse du muscle lisse bronchique par application contrôlée d'énergie thermique par radiofréquence" },
          { id: "opt3", text: "Elle brûle la muqueuse bronchique pour éliminer les récepteurs irritants" },
          { id: "opt4", text: "Elle augmente la température corporelle pour stimuler la réponse anti-inflammatoire" }
        ]),
        correctAnswer: "opt2",
        explanation: "La thermoplastie bronchique est une procédure bronchoscopique interventionnelle pour traiter l'asthme sévère résistant aux thérapies maximales. Elle consiste à appliquer de l'énergie thermique contrôlée par radiofréquence aux parois bronchiques pour réduire la masse du muscle lisse bronchique. Le traitement est généralement réalisé en trois séances à 3-4 semaines d'intervalle, traitant différentes zones des poumons. Ce traitement peut réduire le taux d'exacerbations et améliorer la qualité de vie chez certains patients sélectionnés, mais son effet sur la fonction pulmonaire est moins clair. Son mécanisme précis reste partiellement compris, impliquant potentiellement également des effets sur l'innervation bronchique et le remodelage des voies respiratoires.",
        category: "Traitements non pharmacologiques",
        difficulty: "medium",
        xpReward: 20
      },
      {
        question: "Quels sont les mécanismes de l'asthme induit par l'exercice?",
        options: JSON.stringify([
          { id: "opt1", text: "Production excessive de CO2 pendant l'exercice" },
          { id: "opt2", text: "Perte d'eau et refroidissement des voies respiratoires dus à l'hyperventilation, entraînant libération de médiateurs inflammatoires et bronchoconstriction" },
          { id: "opt3", text: "Augmentation de la pression artérielle pulmonaire" },
          { id: "opt4", text: "Hyperproduction de mucus due au stress physique" }
        ]),
        correctAnswer: "opt2",
        explanation: "L'asthme induit par l'exercice (ou bronchospasme induit par l'exercice) résulte principalement de la perte d'eau et du refroidissement des voies respiratoires lors de l'hyperventilation pendant l'effort. Ces changements thermiques et osmotiques déclenchent la libération de médiateurs inflammatoires par les mastocytes et autres cellules, conduisant à une bronchoconstriction. L'air froid et sec augmente ce phénomène, tandis que l'air chaud et humide le réduit. Les symptômes apparaissent typiquement pendant ou (plus souvent) après l'exercice, atteignant leur maximum 5-10 minutes après l'arrêt de l'effort et se résolvant spontanément en 30-60 minutes. Une période réfractaire peut survenir, durant laquelle un second effort provoque moins de symptômes.",
        category: "Physiopathologie",
        difficulty: "medium",
        xpReward: 20
      },
      {
        question: "Quelles sont les indications et les modalités du traitement par azithromycine dans l'asthme sévère?",
        options: JSON.stringify([
          { id: "opt1", text: "Traitement de première intention chez tous les asthmatiques pour prévenir les infections" },
          { id: "opt2", text: "Traitement à envisager chez les patients ayant un asthme sévère non contrôlé malgré CSI+LABA à haute dose, particulièrement en cas d'exacerbations fréquentes et d'asthme non-éosinophilique" },
          { id: "opt3", text: "Traitement réservé uniquement aux patients présentant des expectorations purulentes" },
          { id: "opt4", text: "Traitement par cure courte (5 jours) à chaque exacerbation" }
        ]),
        correctAnswer: "opt2",
        explanation: "L'azithromycine en traitement d'entretien peut être envisagée chez certains patients adultes ayant un asthme sévère non contrôlé malgré un traitement optimal par CSI+LABA à haute dose, particulièrement ceux présentant des exacerbations fréquentes et un phénotype non-éosinophilique (où les options thérapeutiques sont plus limitées). Ses effets semblent liés à ses propriétés immunomodulatrices et anti-inflammatoires, au-delà de son action antibactérienne. Le traitement est généralement administré 3 fois par semaine à la dose de 250-500mg, après exclusion d'infections à mycobactéries non-tuberculeuses et évaluation du risque d'allongement du QT. Le patient doit être informé que c'est un usage hors AMM et faire l'objet d'une surveillance régulière des effets indésirables potentiels.",
        category: "Pharmacologie",
        difficulty: "medium",
        xpReward: 20
      },
      {
        question: "Quelles comorbidités peuvent influencer l'évolution et le contrôle de l'asthme?",
        options: JSON.stringify([
          { id: "opt1", text: "Uniquement les allergies alimentaires" },
          { id: "opt2", text: "Rhinosinusite chronique, reflux gastro-œsophagien, obésité, apnée du sommeil, anxiété/dépression, dysfonction des cordes vocales" },
          { id: "opt3", text: "Exclusivement les maladies auto-immunes" },
          { id: "opt4", text: "Aucune comorbidité n'a d'impact sur l'asthme" }
        ]),
        correctAnswer: "opt2",
        explanation: "Plusieurs comorbidités peuvent influencer significativement l'évolution et le contrôle de l'asthme: 1) Rhinosinusite chronique et polypose nasale: très fréquentes chez les asthmatiques, elles partagent des mécanismes inflammatoires et leur traitement améliore le contrôle de l'asthme; 2) Reflux gastro-œsophagien: peut déclencher des symptômes d'asthme par micro-aspiration ou réflexe vagal; 3) Obésité: associée à un asthme plus difficile à contrôler et une moindre réponse aux CSI; 4) Apnée obstructive du sommeil: fréquente chez les asthmatiques et aggravant les symptômes nocturnes; 5) Anxiété et dépression: peuvent amplifier la perception des symptômes et réduire l'adhérence; 6) Dysfonction des cordes vocales: souvent confondue avec l'asthme ou coexistant avec lui. Identifier et traiter ces comorbidités est essentiel pour optimiser le contrôle de l'asthme.",
        category: "Comorbidités",
        difficulty: "medium",
        xpReward: 20
      },
      {
        question: "Quels sont les principes et objectifs de la désensibilisation (immunothérapie allergénique) dans l'asthme allergique?",
        options: JSON.stringify([
          { id: "opt1", text: "Supprimer complètement et définitivement tous les symptômes d'asthme en une seule séance" },
          { id: "opt2", text: "Induire une tolérance immune spécifique aux allergènes impliqués, réduisant la réponse inflammatoire lors des expositions ultérieures" },
          { id: "opt3", text: "Éliminer tous les allergènes de l'environnement du patient" },
          { id: "opt4", text: "Supprimer définitivement les IgE totales par des doses massives d'allergènes" }
        ]),
        correctAnswer: "opt2",
        explanation: "La désensibilisation ou immunothérapie allergénique (ITA) vise à induire une tolérance immune spécifique envers l'allergène impliqué dans l'asthme allergique. Son mécanisme implique une modification de la réponse immunitaire, avec diminution de la réponse Th2, augmentation des lymphocytes T régulateurs, production d'IgG4 bloquantes, et réduction de l'activation des mastocytes et basophiles. Les objectifs sont de réduire les symptômes lors de l'exposition naturelle à l'allergène, diminuer la consommation de médicaments, prévenir les nouvelles sensibilisations et modifier l'évolution naturelle de la maladie. L'ITA peut être administrée par voie sous-cutanée ou sublinguale, sur une durée de 3-5 ans. Elle est indiquée dans l'asthme allergique léger à modéré bien contrôlé, lorsque la sensibilisation à un allergène spécifique joue un rôle significatif dans les symptômes.",
        category: "Immunothérapie",
        difficulty: "medium",
        xpReward: 20
      }
    ];
    
    // Vérifier combien de questions de niveau medium existent déjà
    const existingQuestions = await db.select({ count: sql`count(*)` }).from(adaptiveQuizQuestions).where(eq(adaptiveQuizQuestions.difficulty, "medium"));
    const count = Number(existingQuestions[0].count);
    
    console.log(`Il y a actuellement ${count} questions de niveau medium dans la base de données.`);
    
    // Ajouter les nouvelles questions
    for (const question of mediumQuestions) {
      await db.insert(adaptiveQuizQuestions).values(question);
    }
    
    console.log(`${mediumQuestions.length} nouvelles questions de niveau medium ajoutées avec succès!`);
    
  } catch (error) {
    console.error("Erreur lors de l'ajout des questions:", error);
  } finally {
    await pool.end();
  }
}

addMediumQuizQuestions()
  .then(() => {
    console.log("Opération terminée");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Erreur:", error);
    process.exit(1);
  });