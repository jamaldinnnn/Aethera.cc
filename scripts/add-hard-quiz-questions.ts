import { db, pool } from "../server/db";
import { adaptiveQuizQuestions } from "../shared/schema";
import { eq, sql } from "drizzle-orm";

async function addHardQuizQuestions() {
  console.log("Ajout de 20 questions de niveau HARD pour le quiz adaptatif...");

  try {
    const hardQuestions = [
      {
        question: "Comment peut-on différencier l'asthme d'une dysfonction des cordes vocales sur le plan clinique et paraclinique?",
        options: JSON.stringify([
          { id: "opt1", text: "La différenciation est impossible, le diagnostic est uniquement basé sur la réponse au traitement de l'asthme" },
          { id: "opt2", text: "L'asthme affecte principalement l'expiration, la dysfonction des cordes vocales affecte principalement l'inspiration; la courbe débit-volume dans l'asthme montre une limitation du flux expiratoire, tandis que dans la dysfonction des cordes vocales, elle peut montrer une limitation du flux inspiratoire" },
          { id: "opt3", text: "L'asthme est principalement diagnostiqué par des tests sanguins, la dysfonction des cordes vocales par imagerie par résonance magnétique" },
          { id: "opt4", text: "L'asthme affecte les enfants, la dysfonction des cordes vocales uniquement les adultes" }
        ]),
        correctAnswer: "opt2",
        explanation: "La différenciation entre l'asthme et la dysfonction des cordes vocales (DCV) peut être difficile car ces pathologies peuvent coexister. Sur le plan clinique: 1) L'asthme affecte principalement l'expiration (dyspnée expiratoire), alors que la DCV affecte principalement l'inspiration (stridor inspiratoire); 2) Dans l'asthme, les sifflements sont diffus et prédominants à l'expiration, tandis que dans la DCV, les sifflements sont localisés au niveau laryngé et prédominants à l'inspiration; 3) L'asthme répond généralement aux bronchodilatateurs, contrairement à la DCV. Sur le plan paraclinique: 1) La courbe débit-volume dans l'asthme montre une limitation du flux expiratoire, tandis que dans la DCV, elle peut montrer une limitation du flux inspiratoire avec une forme tronquée de la partie inspiratoire; 2) La laryngoscopie pendant les symptômes est l'examen de référence pour la DCV, montrant une adduction paradoxale des cordes vocales à l'inspiration. La distinction est importante car le traitement diffère: bronchodilatateurs et anti-inflammatoires pour l'asthme, orthophonie et thérapie comportementale pour la DCV.",
        category: "Diagnostic différentiel",
        difficulty: "hard",
        xpReward: 30
      },
      {
        question: "Quels sont les mécanismes moléculaires impliqués dans la corticorésistance dans l'asthme sévère?",
        options: JSON.stringify([
          { id: "opt1", text: "Uniquement la mutation du gène du récepteur aux glucocorticoïdes" },
          { id: "opt2", text: "Multiples mécanismes: diminution de l'expression ou de l'activité des récepteurs aux glucocorticoïdes, altération de leur translocation nucléaire, augmentation de GRβ, activation excessive de facteurs de transcription pro-inflammatoires, modifications épigénétiques, stress oxydatif" },
          { id: "opt3", text: "Exclusivement une diminution du nombre de récepteurs aux glucocorticoïdes dans les poumons" },
          { id: "opt4", text: "Uniquement une élimination trop rapide des corticostéroïdes du sang" }
        ]),
        correctAnswer: "opt2",
        explanation: "La corticorésistance dans l'asthme sévère implique plusieurs mécanismes moléculaires complexes: 1) Modifications du récepteur aux glucocorticoïdes (GR): diminution de son expression, augmentation de l'isoforme GRβ (dominant négatif), phosphorylation anormale par des kinases, altération de sa translocation nucléaire; 2) Augmentation de l'expression et de l'activité des facteurs de transcription pro-inflammatoires (NF-κB, AP-1) qui entrent en compétition avec GR; 3) Diminution de l'activité des histones désacétylases (HDAC), enzymes nécessaires à l'effet anti-inflammatoire des corticostéroïdes; 4) Stress oxydatif réduisant l'activité de HDAC2; 5) Modifications épigénétiques (méthylation de l'ADN, modifications des histones) affectant l'accessibilité des gènes cibles; 6) Inflammation à neutrophiles, moins sensible aux corticostéroïdes que l'inflammation à éosinophiles; 7) Cytokines Th17 induisant une corticorésistance. Ces mécanismes sont influencés par des facteurs endogènes (génétique) et exogènes (tabagisme, pollution, infections).",
        category: "Physiopathologie",
        difficulty: "hard",
        xpReward: 30
      },
      {
        question: "Quelles sont les caractéristiques et l'utilité de l'analyse de l'expectoration induite dans l'asthme?",
        options: JSON.stringify([
          { id: "opt1", text: "Méthode de routine simple, réalisable en cabinet" },
          { id: "opt2", text: "Technique permettant de déterminer le profil inflammatoire des voies respiratoires (éosinophilique, neutrophilique, paucigranulocytique, mixte), guidant les décisions thérapeutiques" },
          { id: "opt3", text: "Analyse remplaçant totalement la spirométrie" },
          { id: "opt4", text: "Méthode diagnostique de première intention chez tous les patients suspects d'asthme" }
        ]),
        correctAnswer: "opt2",
        explanation: "L'analyse de l'expectoration induite est une technique qui permet d'étudier le profil inflammatoire des voies respiratoires dans l'asthme. Elle consiste à faire inhaler au patient une solution saline hypertonique pour provoquer une expectoration, qui est ensuite analysée pour déterminer le type et la proportion des cellules inflammatoires. Cette analyse permet de classifier l'asthme en différents phénotypes inflammatoires: éosinophilique (≥3% d'éosinophiles), neutrophilique (≥61% de neutrophiles), mixte (éosinophiles et neutrophiles élevés) ou paucigranulocytique (absence d'éosinophilie et de neutrophilie). Ces phénotypes peuvent guider les décisions thérapeutiques: l'asthme éosinophilique répond généralement bien aux corticostéroïdes, tandis que l'asthme neutrophilique y est moins sensible. L'ajustement du traitement guidé par l'éosinophilie dans l'expectoration (pour maintenir <3%) a montré une réduction des exacerbations. Malgré son utilité, cette technique est principalement utilisée dans des centres spécialisés car elle nécessite une expertise technique et un temps considérable pour le traitement des échantillons.",
        category: "Diagnostic",
        difficulty: "hard",
        xpReward: 30
      },
      {
        question: "Comment fonctionne le mépolizumab dans le traitement de l'asthme sévère à éosinophiles?",
        options: JSON.stringify([
          { id: "opt1", text: "Il bloque les récepteurs des leucotriènes" },
          { id: "opt2", text: "C'est un anticorps monoclonal qui se lie à l'IL-5 circulante, empêchant sa liaison au récepteur de l'IL-5 sur les éosinophiles" },
          { id: "opt3", text: "Il inhibe la phosphodiestérase de type 4 dans les cellules inflammatoires" },
          { id: "opt4", text: "Il bloque les canaux calciques des muscles lisses bronchiques" }
        ]),
        correctAnswer: "opt2",
        explanation: "Le mépolizumab est un anticorps monoclonal humanisé de type IgG1κ qui cible spécifiquement l'interleukine-5 (IL-5) humaine. L'IL-5 est une cytokine essentielle dans la régulation de la croissance, de la différenciation, du recrutement, de l'activation et de la survie des éosinophiles. Le mépolizumab se lie avec une haute affinité à l'IL-5 circulante, l'empêchant ainsi d'interagir avec son récepteur exprimé à la surface des éosinophiles. Cela entraîne une réduction significative de la production et de la survie des éosinophiles, ce qui se traduit par une diminution des éosinophiles dans le sang et les tissus. Dans l'asthme sévère à éosinophiles, le mépolizumab réduit significativement le taux d'exacerbations, améliore la qualité de vie, et permet une réduction des corticostéroïdes oraux chez les patients corticodépendants. Il est indiqué en traitement additionnel dans l'asthme sévère réfractaire à éosinophiles chez les patients de 6 ans et plus. L'éosinophilie sanguine (≥150 cellules/µL à l'initiation ou ≥300 cellules/µL dans les 12 derniers mois) est généralement requise pour l'initiation du traitement.",
        category: "Biothérapies",
        difficulty: "hard",
        xpReward: 30
      },
      {
        question: "Comment les polymorphismes génétiques influencent-ils la réponse aux médicaments antiasthmatiques (pharmacogénétique)?",
        options: JSON.stringify([
          { id: "opt1", text: "Les polymorphismes génétiques n'ont aucun impact sur la réponse aux traitements de l'asthme" },
          { id: "opt2", text: "Les polymorphismes affectant uniquement les enzymes hépatiques modifient la réponse aux traitements" },
          { id: "opt3", text: "Différents polymorphismes peuvent affecter la réponse aux β2-agonistes (ADRB2), aux corticostéroïdes (FCER2, GLCCI1, TBX21), aux antileucotriènes (ALOX5, LTC4S, CYSLTR1) et aux anticorps anti-IgE (IL13, IL4R)" },
          { id: "opt4", text: "Un seul gène (ASTHMA1) détermine la réponse à tous les médicaments antiasthmatiques" }
        ]),
        correctAnswer: "opt3",
        explanation: "La pharmacogénétique de l'asthme est un domaine complexe où plusieurs polymorphismes génétiques influencent la réponse aux traitements: 1) β2-agonistes: les polymorphismes du gène ADRB2 (codant pour le récepteur β2-adrénergique), notamment Arg16Gly et Gln27Glu, peuvent affecter la réponse aux SABA et LABA, avec par exemple une désensibilisation plus rapide du récepteur chez les porteurs de l'allèle Arg16; 2) Corticostéroïdes: des polymorphismes dans les gènes FCER2 (récepteur de faible affinité pour les IgE), GLCCI1 (induit par les glucocorticoïdes), TBX21 (facteur de transcription T-bet), CRHR1 (récepteur de la CRH) peuvent influencer la réponse aux CSI; 3) Antileucotriènes: des variations dans les gènes ALOX5 (5-lipoxygénase), LTC4S (LTC4 synthase), CYSLTR1 (récepteur des cystéinyl-leucotriènes) modifient l'efficacité du montelukast; 4) Anti-IgE: polymorphismes dans IL13, IL4R. Bien que ces associations existent, les tests pharmacogénétiques ne sont pas encore utilisés en routine clinique car l'effet de chaque polymorphisme est généralement modeste et les interactions gène-gène et gène-environnement sont complexes. Le domaine évolue vers une médecine personnalisée intégrant données génétiques et biomarqueurs pour optimiser le traitement de l'asthme.",
        category: "Pharmacogénétique",
        difficulty: "hard",
        xpReward: 30
      },
      {
        question: "Quels sont les mécanismes et l'utilité du test à la méthacholine dans le diagnostic de l'asthme?",
        options: JSON.stringify([
          { id: "opt1", text: "La méthacholine est un bronchodilatateur puissant qui révèle l'asthme par son absence d'effet" },
          { id: "opt2", text: "La méthacholine est un agoniste cholinergique qui provoque une bronchoconstriction, plus marquée en cas d'hyperréactivité bronchique caractéristique de l'asthme" },
          { id: "opt3", text: "La méthacholine est un allergène standard utilisé pour provoquer une réaction allergique spécifique" },
          { id: "opt4", text: "La méthacholine est un expectorant qui permet d'obtenir des échantillons de mucus pour analyse cytologique" }
        ]),
        correctAnswer: "opt2",
        explanation: "Le test à la méthacholine évalue l'hyperréactivité bronchique, caractéristique fondamentale de l'asthme. La méthacholine est un agoniste cholinergique qui, en se liant aux récepteurs muscariniques des muscles lisses bronchiques, provoque une bronchoconstriction. Le test consiste à administrer des concentrations croissantes de méthacholine par nébulisation, en mesurant le VEMS après chaque dose. Le résultat est exprimé par la PC20 (concentration provoquant une chute de 20% du VEMS) ou la PD20 (dose provoquant cette chute). Une PC20 <8 mg/ml (ou PD20 <400 μg) indique une hyperréactivité bronchique significative compatible avec l'asthme. Plus la PC20 est basse, plus l'hyperréactivité est importante. Le test présente une sensibilité élevée (proche de 100% pour l'asthme symptomatique), mais une spécificité plus limitée (60-70%), car l'hyperréactivité bronchique peut exister dans d'autres pathologies (BPCO, rhinite allergique, fibrose kystique). Il est particulièrement utile quand l'asthme est suspecté mais non confirmé par la spirométrie standard (fonction pulmonaire normale ou absence de réversibilité), typiquement dans l'asthme intermittent ou l'asthme léger bien contrôlé. Le test est contre-indiqué en cas d'obstruction sévère (VEMS <50%), d'antécédent de réaction sévère à la méthacholine, d'infection respiratoire récente, d'HTA non contrôlée ou d'infarctus/AVC récent.",
        category: "Diagnostic",
        difficulty: "hard",
        xpReward: 30
      },
      {
        question: "Quelles sont les caractéristiques et l'utilité thérapeutique du benralizumab dans l'asthme sévère?",
        options: JSON.stringify([
          { id: "opt1", text: "C'est un bronchodilatateur à très longue durée d'action (>48h)" },
          { id: "opt2", text: "C'est un anticorps monoclonal anti-IL5Rα qui provoque une déplétion rapide et presque complète des éosinophiles par cytotoxicité à médiation cellulaire dépendante des anticorps (ADCC)" },
          { id: "opt3", text: "C'est un inhibiteur sélectif de la phosphodiestérase-4 qui réduit l'inflammation bronchique" },
          { id: "opt4", text: "C'est un anticorps anti-IL13 qui bloque le remodelage bronchique" }
        ]),
        correctAnswer: "opt2",
        explanation: "Le benralizumab est un anticorps monoclonal humanisé (IgG1κ) qui cible la sous-unité alpha du récepteur de l'interleukine-5 (IL-5Rα) exprimée spécifiquement à la surface des éosinophiles et des basophiles. Contrairement au mépolizumab et au reslizumab qui neutralisent l'IL-5 circulante, le benralizumab se lie directement au récepteur cellulaire. Sa particularité réside dans son fragment Fc afucosylé qui améliore son affinité pour les récepteurs FcγRIIIa des cellules natural killer, induisant une cytotoxicité à médiation cellulaire dépendante des anticorps (ADCC). Ce mécanisme provoque une apoptose directe des éosinophiles et des basophiles, entraînant une déplétion rapide (dans les 24h) et presque complète des éosinophiles dans le sang et les tissus. Dans les essais cliniques, le benralizumab a démontré une réduction significative des exacerbations d'asthme sévère (jusqu'à 70%), une amélioration de la fonction pulmonaire et de la qualité de vie, et une réduction de la dose de corticostéroïdes oraux chez les patients corticodépendants. Il est indiqué en traitement additionnel de l'asthme sévère à éosinophiles non contrôlé chez les adultes et adolescents ≥12 ans. Son administration se fait par voie sous-cutanée, à la dose de 30 mg toutes les 4 semaines pour les 3 premières doses, puis toutes les 8 semaines, ce qui représente un avantage en termes de commodité par rapport aux autres anti-IL5 administrés toutes les 4 semaines.",
        category: "Biothérapies",
        difficulty: "hard",
        xpReward: 30
      },
      {
        question: "Comment expliquer le syndrome d'aggravation paradoxale de l'asthme lié aux anti-inflammatoires non stéroïdiens (AINS) et à l'aspirine?",
        options: JSON.stringify([
          { id: "opt1", text: "Réaction allergique de type I (IgE-médiée) à l'aspirine" },
          { id: "opt2", text: "Inhibition de la cyclooxygénase-1 (COX-1) entraînant un déséquilibre du métabolisme de l'acide arachidonique avec surproduction de leucotriènes et réduction des prostaglandines E2" },
          { id: "opt3", text: "Effet direct des AINS sur les mastocytes, indépendamment des voies métaboliques" },
          { id: "opt4", text: "Effet placebo négatif basé sur la crainte d'une réaction" }
        ]),
        correctAnswer: "opt2",
        explanation: "La maladie respiratoire exacerbée par l'aspirine et les AINS (AERD, anciennement appelée triade de Widal ou maladie de Samter) touche environ 7% des asthmatiques et 15% des asthmatiques sévères. Elle est caractérisée par la triade: asthme, polypose naso-sinusienne et intolérance à l'aspirine/AINS. Le mécanisme sous-jacent n'est pas une allergie IgE-médiée mais une anomalie du métabolisme de l'acide arachidonique. Les AINS inhibent la cyclooxygénase-1 (COX-1), enzyme qui convertit l'acide arachidonique en prostaglandines. Cette inhibition entraîne: 1) Une réduction des prostaglandines, notamment PGE2 qui a normalement un effet bronchodilatateur et inhibiteur de l'inflammation; 2) Une redirection du métabolisme de l'acide arachidonique vers la voie de la 5-lipoxygénase, entraînant une surproduction de leucotriènes cystéinylés (LTC4, LTD4, LTE4) pro-inflammatoires et bronchoconstricteurs. Les patients atteints d'AERD présentent une surexpression basale de la LTC4 synthase et des récepteurs aux cystéinyl-leucotriènes, ainsi qu'une régulation altérée de la production de PGE2. Le diagnostic repose sur l'histoire clinique et peut être confirmé par un test de provocation à l'aspirine en milieu spécialisé. La prise en charge comprend l'évitement des AINS inhibiteurs de COX-1, l'utilisation préférentielle des inhibiteurs sélectifs de COX-2 (généralement bien tolérés), le traitement optimal de l'asthme et de la polypose, et parfois la désensibilisation à l'aspirine en centre spécialisé.",
        category: "Physiopathologie",
        difficulty: "hard",
        xpReward: 30
      },
      {
        question: "Quels sont les mécanismes d'action et l'utilité thérapeutique du dupilumab dans l'asthme sévère?",
        options: JSON.stringify([
          { id: "opt1", text: "Le dupilumab est un corticostéroïde de synthèse à très longue durée d'action" },
          { id: "opt2", text: "Le dupilumab est un anticorps monoclonal contre la sous-unité α du récepteur de l'IL-4, bloquant la signalisation de l'IL-4 et de l'IL-13, cytokines clés de l'inflammation de type 2" },
          { id: "opt3", text: "Le dupilumab est un inhibiteur de la phosphodiestérase spécifique des éosinophiles" },
          { id: "opt4", text: "Le dupilumab est un analogue synthétique des prostaglandines réduisant la bronchoconstriction" }
        ]),
        correctAnswer: "opt2",
        explanation: "Le dupilumab est un anticorps monoclonal entièrement humain (IgG4) qui cible la sous-unité alpha du récepteur de l'interleukine-4 (IL-4Rα). Cette sous-unité est commune aux récepteurs de l'IL-4 et de l'IL-13, deux cytokines clés dans l'inflammation de type 2 (Th2). En bloquant IL-4Rα, le dupilumab inhibe simultanément la signalisation de l'IL-4 et de l'IL-13, ce qui entraîne une réduction de multiples médiateurs de l'inflammation de type 2: diminution des IgE sériques, des éosinophiles sanguins, de la fraction exhalée du monoxyde d'azote (FeNO), des chimiokines TARC (CCL17) et éotaxine-3 (CCL26), des périostine et interleukines IL-5 et IL-13. Cette double inhibition représente un avantage par rapport aux thérapies ciblant un seul médiateur. Dans les essais cliniques, le dupilumab a démontré une réduction significative (jusqu'à 70%) des exacerbations d'asthme sévère, une amélioration de la fonction pulmonaire (VEMS), du contrôle des symptômes et de la qualité de vie, ainsi qu'une réduction de la dose de corticostéroïdes oraux chez les patients corticodépendants. Son efficacité est particulièrement marquée chez les patients présentant une inflammation de type 2 (éosinophiles sanguins ≥150 cellules/µL et/ou FeNO ≥25 ppb). Un avantage spécifique du dupilumab est son efficacité concomitante sur les comorbidités de type 2 comme la dermatite atopique, la polypose naso-sinusienne et l'œsophagite à éosinophiles. Il est administré par voie sous-cutanée à la dose de 200 ou 300 mg toutes les 2 semaines, selon l'indication.",
        category: "Biothérapies",
        difficulty: "hard",
        xpReward: 30
      },
      {
        question: "Comment l'épigénétique contribue-t-elle au développement et à l'évolution de l'asthme?",
        options: JSON.stringify([
          { id: "opt1", text: "L'épigénétique n'a aucun rôle dans l'asthme, qui est uniquement déterminé par des mutations génétiques" },
          { id: "opt2", text: "Les modifications épigénétiques (méthylation de l'ADN, modifications d'histones, microARN) régulent l'expression génique sans altérer la séquence d'ADN, modulant la susceptibilité à l'asthme et sa gravité en réponse à des expositions environnementales" },
          { id: "opt3", text: "L'épigénétique intervient uniquement pendant le développement fœtal et n'a plus d'impact après la naissance" },
          { id: "opt4", text: "Les modifications épigénétiques sont exclusivement héréditaires et ne peuvent pas être influencées par l'environnement" }
        ]),
        correctAnswer: "opt2",
        explanation: "L'épigénétique joue un rôle crucial dans le développement et l'évolution de l'asthme. Les modifications épigénétiques sont des changements héritables de l'expression génique qui se produisent sans altération de la séquence d'ADN sous-jacente. Les principaux mécanismes épigénétiques impliqués dans l'asthme sont: 1) La méthylation de l'ADN: l'ajout de groupements méthyle à des résidus cytosine, généralement dans les régions promotrices des gènes, réprime l'expression génique. Des études ont identifié des profils de méthylation différentiels dans des gènes liés à l'immunité (FOXP3, IFN-γ, IL-4) et à l'inflammation chez les asthmatiques; 2) Les modifications des histones: acétylation, méthylation, phosphorylation des protéines histones qui modifient la structure de la chromatine et l'accessibilité des gènes. L'acétylation des histones est généralement associée à une activation génique, tandis que la désacétylation entraîne une répression; 3) Les microARN (miARN): petits ARN non codants qui régulent l'expression post-transcriptionnelle des gènes. Plusieurs miARN (miR-146a, miR-155, miR-21) sont impliqués dans la régulation des réponses immunitaires et inflammatoires dans l'asthme. Les modifications épigénétiques sont influencées par des facteurs environnementaux (tabagisme, pollution, régime alimentaire, expositions microbiennes) et peuvent expliquer comment ces facteurs modulent le risque d'asthme tout au long de la vie. Par exemple, l'exposition prénatale au tabagisme maternel induit des modifications épigénétiques dans des gènes liés à l'asthme. L'épigénétique offre également une explication à la persistance transgénérationnelle des effets des expositions environnementales. La compréhension des mécanismes épigénétiques ouvre des perspectives pour de nouvelles approches thérapeutiques, comme l'utilisation d'inhibiteurs des désacétylases d'histones pour améliorer la réponse aux corticostéroïdes.",
        category: "Épigénétique",
        difficulty: "hard",
        xpReward: 30
      },
      {
        question: "Quels sont les critères de définition de l'asthme aigu grave (état de mal asthmatique) et les principes de sa prise en charge en urgence?",
        options: JSON.stringify([
          { id: "opt1", text: "Toute crise d'asthme durant plus de 24 heures; traitement par corticothérapie orale uniquement" },
          { id: "opt2", text: "Obstruction bronchique sévère résistante au traitement initial par β2-agonistes, avec risque vital; prise en charge: oxygénothérapie, β2-agonistes répétés ± anticholinergiques, corticostéroïdes systémiques, surveillance continue" },
          { id: "opt3", text: "Crise d'asthme avec VEMS<80%; traitement par antibiotiques systématiques" },
          { id: "opt4", text: "Crise d'asthme avec débit expiratoire de pointe <200 L/min; traitement par sédation systématique" }
        ]),
        correctAnswer: "opt2",
        explanation: "L'asthme aigu grave (AAG) ou état de mal asthmatique est une obstruction bronchique sévère, résistante au traitement bronchodilatateur initial, mettant en jeu le pronostic vital à court terme. Les critères cliniques de gravité incluent: dyspnée au repos, orthopnée, incapacité à terminer une phrase, fréquence respiratoire >30/min, fréquence cardiaque >120/min, utilisation des muscles respiratoires accessoires, cyanose, troubles de conscience, silence auscultatoire. Les critères paracliniques comprennent: DEP <33% de la valeur théorique, PaO2 <60 mmHg, PaCO2 normale ou élevée (>42 mmHg), SaO2 <90%. La prise en charge en urgence repose sur: 1) Oxygénothérapie pour maintenir une SaO2 ≥94%; 2) β2-agonistes à courte durée d'action (salbutamol/albuterol) en nébulisation continue ou par inhalations répétées; 3) Anticholinergiques inhalés (ipratropium) associés aux β2-agonistes; 4) Corticostéroïdes systémiques précoces (méthylprednisolone IV ou prednisone orale); 5) Sulfate de magnésium IV en cas de réponse insuffisante; 6) Surveillance continue des paramètres vitaux, de la réponse au traitement et de la fatigue respiratoire. En cas d'évolution défavorable, des traitements de seconde ligne peuvent être envisagés: adrénaline SC/IM/nébulisée, aminophylline IV, ventilation non invasive ou intubation avec ventilation mécanique en dernier recours. L'hospitalisation en soins intensifs est généralement indiquée. L'analyse des facteurs déclenchants et la réévaluation du traitement de fond sont essentielles après la résolution de la crise.",
        category: "Urgences",
        difficulty: "hard",
        xpReward: 30
      },
      {
        question: "Quels sont les principaux biomarqueurs utilisés dans la caractérisation des phénotypes d'asthme et la sélection des biothérapies?",
        options: JSON.stringify([
          { id: "opt1", text: "Uniquement la CRP sanguine" },
          { id: "opt2", text: "Éosinophiles sanguins, IgE totales, fraction expirée du monoxyde d'azote (FeNO), périostine sérique, éosinophiles dans l'expectoration" },
          { id: "opt3", text: "Exclusivement les plaquettes sanguines" },
          { id: "opt4", text: "Uniquement la spirométrie" }
        ]),
        correctAnswer: "opt2",
        explanation: "Plusieurs biomarqueurs sont utilisés pour caractériser les phénotypes d'asthme et guider la sélection des biothérapies: 1) Éosinophiles sanguins: marqueur facilement accessible de l'inflammation éosinophilique, un taux ≥300 cellules/µL est associé à un risque accru d'exacerbations et prédit une bonne réponse aux anti-IL5 (mépolizumab, reslizumab, benralizumab); 2) Fraction expirée du monoxyde d'azote (FeNO): reflet de l'inflammation des voies aériennes médiée par l'IL-4/IL-13, un taux élevé (>50 ppb) prédit une bonne réponse aux CSI et aux anti-IL4R (dupilumab); 3) IgE totales sériques: taux souvent élevé dans l'asthme allergique, requis pour l'initiation de l'omalizumab (anti-IgE); 4) Périostine sérique: protéine matricellulaire induite par l'IL-13, marqueur de l'inflammation de type 2 et du remodelage bronchique, associée à la réponse aux anti-IL13 (tralokinumab, lebrikizumab); 5) Éosinophiles dans l'expectoration induite: méthode plus directe mais techniquement plus complexe pour évaluer l'inflammation éosinophilique bronchique, un taux >3% identifie l'asthme éosinophilique; 6) IgE spécifiques et tests cutanés allergologiques: identifient les sensibilisations allergiques pertinentes pour l'omalizumab. Ces biomarqueurs, utilisés seuls ou en combinaison, permettent une approche plus précise et personnalisée pour sélectionner la biothérapie la plus appropriée dans l'asthme sévère.",
        category: "Biomarqueurs",
        difficulty: "hard",
        xpReward: 30
      },
      {
        question: "Quels sont les effets du vieillissement sur la physiopathologie, la présentation clinique et la prise en charge de l'asthme?",
        options: JSON.stringify([
          { id: "opt1", text: "L'asthme disparaît systématiquement avec l'âge" },
          { id: "opt2", text: "Le vieillissement modifie la mécanique respiratoire, la fonction immunitaire et la perception des symptômes, avec une présentation souvent atypique et un risque accru de mortalité chez les personnes âgées" },
          { id: "opt3", text: "L'asthme chez la personne âgée est toujours d'origine allergique" },
          { id: "opt4", text: "Le traitement de l'asthme est exactement le même quel que soit l'âge" }
        ]),
        correctAnswer: "opt2",
        explanation: "Le vieillissement a des effets significatifs sur l'asthme à plusieurs niveaux: 1) Physiopathologie: le vieillissement entraîne des changements structurels (diminution de l'élasticité pulmonaire, augmentation de la compliance thoracique, faiblesse des muscles respiratoires) et fonctionnels (immunosénescence avec altération de la balance Th1/Th2, inflammation chronique de bas grade ou \"inflammaging\", stress oxydatif accru) qui modifient l'expression de l'asthme; 2) Présentation clinique: souvent atypique chez les personnes âgées, avec moins de sifflements et plus de toux, dyspnée et fatigue. La perception des symptômes est diminuée, ce qui peut retarder la recherche de soins; 3) Diagnostic: plus difficile en raison des comorbidités fréquentes (BPCO, insuffisance cardiaque, reflux gastro-œsophagien) et de modifications physiologiques liées à l'âge (diminution du VEMS) qui peuvent masquer ou mimer l'asthme; 4) Phénotypes: prédominance de l'asthme non-allergique à début tardif, avec inflammation neutrophilique ou mixte plus fréquente; 5) Pronostic: mortalité et morbidité plus élevées, avec un risque accru d'exacerbations graves et d'hospitalisations; 6) Traitement: mêmes principes de base mais avec des considérations spécifiques: risque accru d'effets indésirables des médicaments, interactions médicamenteuses plus fréquentes dues à la polymédication, problèmes d'adhérence liés aux troubles cognitifs ou difficultés d'utilisation des inhalateurs, sous-traitement fréquent par crainte des effets secondaires. Une approche adaptée est nécessaire, avec évaluation gériatrique, éducation thérapeutique spécifique, et adaptation des dispositifs d'inhalation.",
        category: "Populations spéciales",
        difficulty: "hard",
        xpReward: 30
      },
      {
        question: "Comment s'articulent les différentes voies de signalisation cellulaire dans l'inflammation asthmatique et quelles sont leurs implications thérapeutiques?",
        options: JSON.stringify([
          { id: "opt1", text: "Une seule voie de signalisation (NF-κB) est impliquée dans l'asthme" },
          { id: "opt2", text: "Multiples voies impliquées: JAK-STAT (cytokines), NF-κB (inflammation), MAPK (stress cellulaire), voies des récepteurs des glucocorticoïdes, récepteurs des prostaglandines et leucotriènes; ciblages thérapeutiques spécifiques possibles" },
          { id: "opt3", text: "Les voies de signalisation n'ont aucune implication thérapeutique" },
          { id: "opt4", text: "Seules les voies neuronales sont impliquées dans l'asthme" }
        ]),
        correctAnswer: "opt2",
        explanation: "L'inflammation asthmatique implique l'interaction complexe de multiples voies de signalisation cellulaire: 1) Voie JAK-STAT (Janus Kinase-Signal Transducer and Activator of Transcription): activée par les cytokines Th2 (IL-4, IL-5, IL-13), transduisant le signal du récepteur vers le noyau pour activer la transcription génique. Les inhibiteurs de JAK (comme le tezepelumab ciblant TSLP en amont) sont à l'étude dans l'asthme sévère; 2) Voie NF-κB (Nuclear Factor-kappa B): facteur de transcription central dans l'inflammation, activé par divers stimuli (TNF-α, IL-1β, allergènes). Les corticostéroïdes agissent partiellement en inhibant NF-κB; 3) Voies des MAPK (Mitogen-Activated Protein Kinases): p38 MAPK, ERK, JNK répondent aux cytokines, au stress oxydatif et aux allergènes. Des inhibiteurs de p38 MAPK sont explorés dans l'asthme corticorésistant; 4) Voie des récepteurs des glucocorticoïdes (GR): après liaison avec les corticostéroïdes, GR module la transcription de gènes pro et anti-inflammatoires. Des altérations de cette voie contribuent à la corticorésistance; 5) Voies des médiateurs lipidiques: signalisation via récepteurs des prostaglandines (ciblés par les AINS) et des leucotriènes (ciblés par les antileucotriènes comme le montelukast); 6) Voie PI3K (Phosphoinositide 3-kinase): impliquée dans la régulation de multiples processus cellulaires, y compris l'activation des mastocytes. Des inhibiteurs de PI3K sont en développement pour l'asthme sévère. La compréhension approfondie de ces voies a permis le développement de thérapies ciblées plus spécifiques (anticorps monoclonaux contre des cytokines ou leurs récepteurs) et pourrait conduire à de nouvelles approches pour l'asthme corticorésistant, comme les inhibiteurs de kinases intracellulaires.",
        category: "Biologie cellulaire",
        difficulty: "hard",
        xpReward: 30
      },
      {
        question: "Quels sont les principaux mécanismes impliqués dans le remodelage bronchique dans l'asthme chronique et ses implications thérapeutiques?",
        options: JSON.stringify([
          { id: "opt1", text: "Le remodelage bronchique est exclusivement dû à la contraction du muscle lisse bronchique" },
          { id: "opt2", text: "Le remodelage implique l'hypertrophie du muscle lisse, l'hyperplasie des cellules caliciformes, la fibrose sous-épithéliale, l'angiogenèse et les changements de la matrice extracellulaire, sous l'influence des cytokines Th2, facteurs de croissance et stress mécanique" },
          { id: "opt3", text: "Le remodelage est un processus exclusivement bénéfique de réparation" },
          { id: "opt4", text: "Le remodelage n'a aucune implication clinique ou thérapeutique" }
        ]),
        correctAnswer: "opt2",
        explanation: "Le remodelage bronchique dans l'asthme chronique est un processus complexe impliquant plusieurs mécanismes: 1) Hyperplasie et hypertrophie du muscle lisse bronchique, augmentant sa masse jusqu'à 3 fois; 2) Hyperplasie des cellules caliciformes et hypertrophie des glandes sous-muqueuses, augmentant la production de mucus; 3) Fibrose sous-épithéliale avec épaississement de la membrane basale réticulaire par dépôt de collagène, fibronectine et autres protéines; 4) Angiogenèse avec augmentation de la vascularisation bronchique; 5) Altérations de la matrice extracellulaire avec déséquilibre entre métalloprotéinases (MMP) et leurs inhibiteurs (TIMP). Ces changements sont médiés par diverses cytokines (IL-4, IL-13, TGF-β), facteurs de croissance (EGF, VEGF, IGF-1), et par le stress mécanique répété lors de la bronchoconstriction. Le remodelage contribue à l'obstruction bronchique partiellement irréversible, à l'hyperréactivité bronchique persistante et à la perte progressive de fonction pulmonaire. Implications thérapeutiques: 1) Importance d'un traitement anti-inflammatoire précoce et maintenu pour prévenir ou limiter le remodelage - les corticostéroïdes inhalés restent le principal traitement, mais leur effet sur le remodelage établi est limité; 2) Biothérapies ciblant spécifiquement les cytokines impliquées dans le remodelage (anti-IL-13 comme le tralokinumab agissant sur la production de mucus et la fibrose); 3) Thermoplastie bronchique réduisant directement la masse du muscle lisse; 4) Développement de molécules ciblant les voies du remodelage: inhibiteurs de MMP, antagonistes des récepteurs de facteurs de croissance, modulateurs de la matrice extracellulaire.",
        category: "Physiopathologie",
        difficulty: "hard",
        xpReward: 30
      },
      {
        question: "Comment les infections respiratoires virales interagissent-elles avec l'asthme pour déclencher des exacerbations?",
        options: JSON.stringify([
          { id: "opt1", text: "Les virus n'ont aucun effet sur l'asthme" },
          { id: "opt2", text: "Les virus respiratoires (rhinovirus, VRS, influenza) déclenchent des exacerbations par lésion épithéliale directe, amplification de l'inflammation de type Th2, induction d'une inflammation de type Th1/Th17, et altération de la réponse aux corticostéroïdes" },
          { id: "opt3", text: "Les virus respiratoires attaquent directement les muscles lisses bronchiques" },
          { id: "opt4", text: "Les virus ont uniquement un effet positif en renforçant l'immunité muqueuse" }
        ]),
        correctAnswer: "opt2",
        explanation: "Les infections respiratoires virales, particulièrement les rhinovirus (responsables de 60-80% des exacerbations liées aux virus), le virus respiratoire syncytial (VRS) et les virus influenza, sont les déclencheurs les plus fréquents des exacerbations d'asthme. Plusieurs mécanismes expliquent cette interaction: 1) Lésion épithéliale directe: les virus infectent et endommagent l'épithélium bronchique, compromettant sa fonction de barrière et favorisant la pénétration d'allergènes et irritants; 2) Amplification de l'inflammation de type 2: l'infection virale stimule la production d'alarmines (TSLP, IL-25, IL-33) par les cellules épithéliales, activant les cellules lymphoïdes innées de type 2 (ILC2) et les lymphocytes Th2, augmentant ainsi la production d'IL-4, IL-5, IL-13 et l'éosinophilie; 3) Induction d'une inflammation non-Th2: les virus déclenchent également une réponse Th1/Th17 avec production d'IFN-γ, IL-17, IL-8 et recrutement de neutrophiles; 4) Altération de la réponse aux corticostéroïdes: les infections virales peuvent induire une résistance temporaire aux corticostéroïdes via divers mécanismes (augmentation du stress oxydatif, réduction de l'activité des HDAC); 5) Stimulation nerveuse: activation des réflexes neuronaux avec libération de neuropeptides pro-inflammatoires et bronchoconstricteurs; 6) Production de mucus: hyperplasie des cellules caliciformes et hypersécrétion de mucus contribuant à l'obstruction bronchique. Les asthmatiques présentent une susceptibilité accrue aux infections virales, possiblement liée à une réponse antivirale déficiente (production réduite d'interférons de type I et III). Les stratégies préventives incluent la vaccination antigrippale, l'optimisation du traitement de fond, et potentiellement les interférons inhalés ou les anticorps antiviraux lors des premiers symptômes d'infection respiratoire.",
        category: "Exacerbations",
        difficulty: "hard",
        xpReward: 30
      },
      {
        question: "Quels sont les mécanismes et l'impact du microbiome respiratoire dans la pathogenèse de l'asthme?",
        options: JSON.stringify([
          { id: "opt1", text: "Le microbiome respiratoire n'a aucun rôle dans l'asthme" },
          { id: "opt2", text: "Le microbiome respiratoire (diversité, composition) influence le développement et la sévérité de l'asthme via l'éducation immunitaire, la production de métabolites, et des interactions avec les allergènes et virus" },
          { id: "opt3", text: "Seules les bactéries pathogènes du microbiome respiratoire ont un impact sur l'asthme" },
          { id: "opt4", text: "Le microbiome respiratoire est identique chez tous les individus" }
        ]),
        correctAnswer: "opt2",
        explanation: "Le microbiome respiratoire joue un rôle crucial dans la pathogenèse de l'asthme à travers plusieurs mécanismes: 1) Influence sur le développement immunitaire précoce: l'exposition à un microbiome diversifié dans la petite enfance, notamment aux bactéries environnementales dans les milieux ruraux/fermes, est associée à un risque réduit d'asthme (\"hypothèse hygiéniste\"). Cette exposition favorise le développement d'une réponse immunitaire équilibrée, réduisant le biais Th2 pro-allergique; 2) Altérations de la composition microbienne (dysbiose): les patients asthmatiques présentent souvent une diversité microbienne réduite et des modifications de composition (augmentation de Proteobacteria comme Haemophilus, Moraxella, diminution de Bacteroidetes et Actinobacteria). Ces altérations peuvent précéder le développement de l'asthme; 3) Production de métabolites microbiens: les acides gras à chaîne courte (AGCC) produits par certaines bactéries ont des effets anti-inflammatoires et régulent l'intégrité de la barrière épithéliale; 4) Interactions avec les allergènes: certaines bactéries peuvent augmenter l'allergénicité des aéroallergènes ou produire leurs propres allergènes; 5) Modulation de la réponse aux infections virales: le microbiome peut influencer la susceptibilité aux infections virales respiratoires et leur gravité, facteurs majeurs d'exacerbations; 6) Influence sur la réponse aux traitements: la composition du microbiome peut affecter la réponse aux corticostéroïdes et aux bronchodilatateurs. Les implications thérapeutiques émergentes incluent: l'utilisation potentielle de probiotiques ou prébiotiques pour restaurer un microbiome favorable, le développement de stratégies préventives basées sur l'exposition microbienne précoce, et l'intérêt des macrolides dans certains phénotypes d'asthme peut être partiellement lié à leur effet sur le microbiome.",
        category: "Microbiome",
        difficulty: "hard",
        xpReward: 30
      },
      {
        question: "Comment la voie de l'inflammasome NLRP3 participe-t-elle à la physiopathologie de l'asthme et quelles sont ses implications thérapeutiques potentielles?",
        options: JSON.stringify([
          { id: "opt1", text: "L'inflammasome n'a aucun rôle dans l'asthme" },
          { id: "opt2", text: "L'inflammasome NLRP3 est un complexe multiprotéique qui active la caspase-1, produisant de l'IL-1β et IL-18 actives, contribuant à l'inflammation neutrophilique et à la corticorésistance dans certains phénotypes d'asthme" },
          { id: "opt3", text: "L'inflammasome est impliqué uniquement dans les maladies auto-immunes, pas dans l'asthme" },
          { id: "opt4", text: "L'inflammasome NLRP3 est un récepteur membranaire qui détecte uniquement les allergènes" }
        ]),
        correctAnswer: "opt2",
        explanation: "L'inflammasome NLRP3 (NOD-Like Receptor family, Pyrin domain containing 3) est un complexe multiprotéique cytosolique qui joue un rôle important dans l'immunité innée et l'inflammation. Son activation dans l'asthme implique plusieurs mécanismes: 1) Structure et activation: l'inflammasome NLRP3 comprend le récepteur NLRP3, la protéine adaptatrice ASC et la pro-caspase-1. Son activation nécessite deux signaux: un premier signal (via TLR, IL-1R) induisant l'expression de NLRP3 et des pro-IL-1β/IL-18, et un second signal (ATP extracellulaire, acide urique, aluminium, ROS) déclenchant l'assemblage du complexe, qui active la caspase-1. Celle-ci clive les pro-IL-1β et pro-IL-18 en leurs formes actives; 2) Rôle dans l'asthme: des études ont montré une activation accrue de NLRP3 dans certains phénotypes d'asthme, particulièrement dans l'asthme neutrophilique et l'asthme induit par les polluants. L'inflammasome contribue à: - L'inflammation neutrophilique via l'IL-1β qui favorise le recrutement des neutrophiles; - La sensibilisation allergique, l'aluminium des adjuvants activant NLRP3; - L'hyperréactivité bronchique; - Le remodelage bronchique via l'IL-1β qui stimule la prolifération du muscle lisse, la fibrose et la production de mucus; - La corticorésistance, l'IL-1β pouvant réduire la sensibilité aux corticostéroïdes; 3) Régulation: l'inflammasome NLRP3 est régulé par divers facteurs, dont l'autophagie (qui inhibe son activation) et les microARN; 4) Implications thérapeutiques: plusieurs approches ciblant cette voie sont en développement: - Inhibiteurs directs de NLRP3 (MCC950, OLT1177); - Antagonistes du récepteur de l'IL-1 (anakinra); - Anticorps anti-IL-1β (canakinumab); - Inhibiteurs de la caspase-1; - Modulateurs de l'autophagie. Ces traitements pourraient être particulièrement utiles dans les phénotypes d'asthme neutrophilique ou mixte, souvent résistants aux corticostéroïdes. Des essais cliniques de phase précoce évaluent ces approches dans l'asthme sévère.",
        category: "Immunologie",
        difficulty: "hard",
        xpReward: 30
      },
      {
        question: "Quels sont les mécanismes et l'impact des différentes comorbidités sur l'asthme difficile à contrôler?",
        options: JSON.stringify([
          { id: "opt1", text: "Les comorbidités n'ont aucun impact sur le contrôle de l'asthme" },
          { id: "opt2", text: "De multiples comorbidités (rhinosinusite chronique, RGO, obésité, SAOS, dysfonction des cordes vocales, bronchectasies) influencent le contrôle par des mécanismes spécifiques et leur prise en charge améliore significativement le contrôle de l'asthme" },
          { id: "opt3", text: "Seules les comorbidités cardiovasculaires affectent l'asthme" },
          { id: "opt4", text: "Les comorbidités ont un impact uniquement chez les enfants asthmatiques" }
        ]),
        correctAnswer: "opt2",
        explanation: "Les comorbidités jouent un rôle majeur dans l'asthme difficile à contrôler, souvent par des mécanismes spécifiques: 1) Rhinosinusite chronique et polypose nasale: très fréquentes (60-80%) chez les asthmatiques. L'inflammation des voies aériennes supérieures se propage aux voies inférieures (\"united airways disease\"). Le traitement efficace (corticostéroïdes nasaux, chirurgie, biothérapies dans la polypose sévère) améliore le contrôle de l'asthme; 2) Reflux gastro-œsophagien (RGO): présent chez 40-80% des asthmatiques sévères. Il aggrave l'asthme par micro-aspiration d'acide gastrique et/ou réflexe vagal. Son traitement (IPP, mesures hygiéno-diététiques, chirurgie dans les cas sévères) peut améliorer les symptômes d'asthme; 3) Obésité: modifie la mécanique respiratoire, induit une inflammation systémique et altère la réponse aux corticostéroïdes. La perte de poids améliore significativement le contrôle et la qualité de vie; 4) Syndrome d'apnées obstructives du sommeil (SAOS): favorise l'inflammation systémique, la dysfonction des VRS et l'hyperréactivité bronchique. Le traitement par PPC améliore le contrôle nocturne; 5) Dysfonction des cordes vocales (DCV): souvent confondue avec ou coexistant avec l'asthme. La rééducation orthophonique est essentielle; 6) Bronchectasies: présentes chez 25-40% des asthmatiques sévères, elles augmentent le risque d'infections et d'exacerbations. Leur prise en charge (kinésithérapie respiratoire, antibiothérapie ciblée) est cruciale; 7) Allergies alimentaires: peuvent déclencher des symptômes respiratoires; 8) Anxiété et dépression: amplifient la perception des symptômes et réduisent l'adhérence au traitement; 9) Dysfonction du muscle lisse bronchique: peut nécessiter une thermoplastie bronchique. L'identification et la prise en charge systématiques de ces comorbidités fait partie intégrante de l'évaluation de l'asthme difficile (\"systematic assessment of comorbidities\"). Une approche pluridisciplinaire coordonnée est souvent nécessaire et peut transformer un asthme apparemment \"sévère\" en asthme bien contrôlé.",
        category: "Comorbidités",
        difficulty: "hard",
        xpReward: 30
      },
      {
        question: "Quels sont les mécanismes et l'utilité des tests de provocation indirecte (exercice, mannitol, hyperventilation en air froid) dans le diagnostic de l'asthme?",
        options: JSON.stringify([
          { id: "opt1", text: "Ces tests n'ont aucune utilité dans l'asthme" },
          { id: "opt2", text: "Ces tests stimulent la libération de médiateurs par les cellules inflammatoires, reproduisant les mécanismes naturels de la bronchoconstriction asthmatique, avec une spécificité supérieure aux tests directs (méthacholine)" },
          { id: "opt3", text: "Ils agissent uniquement par effet psychologique" },
          { id: "opt4", text: "Ils mesurent la force des muscles respiratoires uniquement" }
        ]),
        correctAnswer: "opt2",
        explanation: "Les tests de provocation bronchique indirecte déclenchent la bronchoconstriction en stimulant les cellules inflammatoires (mastocytes, basophiles) à libérer des médiateurs bronchoconstricteurs, reproduisant ainsi les mécanismes physiologiques de l'asthme. Les principaux tests sont: 1) Test d'effort: standardisé sur tapis roulant ou cycloergomètre, il provoque une bronchoconstriction par déshydratation et refroidissement des voies aériennes dues à l'hyperventilation. Une chute du VEMS ≥10% après l'exercice est considérée positive; 2) Test à l'hyperventilation isocapnique en air froid/sec: même mécanisme que l'exercice, mais isolant le facteur ventilatoire; 3) Test au mannitol inhalé: provoque un gradient osmotique stimulant la libération de médiateurs. Une chute du VEMS ≥15% est positive; 4) Test aux solutions hypo/hypertoniques (ex: sérum salé hypertonique): mécanisme osmotique similaire au mannitol. Ces tests indirects présentent plusieurs avantages: 1) Spécificité élevée (>90%) pour l'asthme, supérieure aux tests directs (méthacholine), avec moins de faux positifs chez les patients atteints de rhinite non asthmatique ou BPCO; 2) Meilleure corrélation avec l'inflammation des voies aériennes et le degré de contrôle de l'asthme; 3) Sensibilité à l'effet des corticostéroïdes inhalés, permettant d'évaluer l'efficacité du traitement anti-inflammatoire (contrairement à la méthacholine qui peut rester positive malgré un traitement efficace); 4) Le test au mannitol est plus facile à standardiser et à mettre en œuvre que l'exercice. Leurs limitations incluent une sensibilité plus faible que la méthacholine (70-80%), particulièrement chez les patients sous corticostéroïdes inhalés, et des contre-indications similaires (obstruction sévère, instabilité cardiovasculaire). Ils sont particulièrement utiles dans le diagnostic de l'asthme induit par l'exercice et pour évaluer l'efficacité du traitement anti-inflammatoire.",
        category: "Diagnostic",
        difficulty: "hard",
        xpReward: 30
      }
    ];
    
    // Vérifier combien de questions de niveau hard existent déjà
    const existingQuestions = await db.select({ count: sql`count(*)` }).from(adaptiveQuizQuestions).where(eq(adaptiveQuizQuestions.difficulty, "hard"));
    const count = Number(existingQuestions[0].count);
    
    console.log(`Il y a actuellement ${count} questions de niveau hard dans la base de données.`);
    
    // Ajouter les nouvelles questions
    for (const question of hardQuestions) {
      await db.insert(adaptiveQuizQuestions).values(question);
    }
    
    console.log(`${hardQuestions.length} nouvelles questions de niveau hard ajoutées avec succès!`);
    
  } catch (error) {
    console.error("Erreur lors de l'ajout des questions:", error);
  } finally {
    await pool.end();
  }
}

addHardQuizQuestions()
  .then(() => {
    console.log("Opération terminée");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Erreur:", error);
    process.exit(1);
  });