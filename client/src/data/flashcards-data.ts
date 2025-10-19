import { FlashcardData } from "@/components/ui/flashcard";

// Flashcards organisées par module 
export const flashcardsData: Record<string, FlashcardData[]> = {
  "physiopathologie": [
    {
      id: "phys-1",
      question: "Quelle est la caractéristique principale de l'inflammation chronique dans l'asthme ?",
      answer: "L'hyperréactivité bronchique avec une infiltration par des cellules inflammatoires comme les lymphocytes T, mastocytes et éosinophiles",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "phys-2",
      question: "Quelles sont les principales cellules impliquées dans la pathogénèse de l'asthme ?",
      answer: "Lymphocytes T (particulièrement Th2), mastocytes, éosinophiles, cellules dendritiques et cellules épithéliales bronchiques",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "phys-3",
      question: "Qu'est-ce que le remodelage des voies aériennes dans l'asthme ?",
      answer: "Changements structurels des voies respiratoires incluant l'hypertrophie du muscle lisse, l'hyperplasie des cellules caliciformes et la fibrose sous-épithéliale",
      difficulty: "hard",
      repetitionCount: 0
    },
    {
      id: "phys-4",
      question: "Quelle est la différence entre l'asthme allergique et l'asthme non-allergique ?",
      answer: "L'asthme allergique est déclenché par des allergènes spécifiques et implique les IgE, tandis que l'asthme non-allergique peut être déclenché par des facteurs non-allergiques comme l'exercice, le froid ou les infections respiratoires",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "phys-5",
      question: "Quels sont les médiateurs clés libérés par les mastocytes lors d'une crise d'asthme ?",
      answer: "Histamine, leucotriènes, prostaglandines et cytokines pro-inflammatoires",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "phys-6",
      question: "Quel est le rôle des lymphocytes Th2 dans l'asthme allergique ?",
      answer: "Production de cytokines comme IL-4, IL-5 et IL-13 qui favorisent la production d'IgE, le recrutement des éosinophiles et l'hyperréactivité bronchique",
      difficulty: "hard",
      repetitionCount: 0
    },
    {
      id: "phys-7",
      question: "Comment les corticostéroïdes inhalés réduisent-ils l'inflammation dans l'asthme ?",
      answer: "Ils inhibent la transcription de gènes pro-inflammatoires, réduisent le recrutement et l'activation des cellules inflammatoires, et diminuent la production de cytokines",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "phys-8",
      question: "Qu'est-ce que l'épithélium bronchique et quel est son rôle dans l'asthme ?",
      answer: "Barrière protectrice qui, lorsqu'elle est endommagée dans l'asthme, permet une pénétration accrue des allergènes et contribue à l'inflammation par la libération de cytokines",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "phys-9",
      question: "Quels sont les facteurs génétiques impliqués dans l'asthme ?",
      answer: "Polymorphismes dans les gènes liés à la réponse immunitaire Th2, au stress oxydatif, aux récepteurs β2-adrénergiques, et à l'IL-13, parmi d'autres",
      difficulty: "hard",
      repetitionCount: 0
    },
    {
      id: "phys-10",
      question: "Comment l'inflammation chronique conduit-elle à l'hyperréactivité bronchique ?",
      answer: "Via l'altération des mécanismes de régulation neurale, l'épaississement de la membrane basale, l'hypertrophie du muscle lisse et l'augmentation de la sensibilité aux stimuli",
      difficulty: "hard",
      repetitionCount: 0
    },
    {
      id: "phys-11",
      question: "Quelle est la contribution des éosinophiles à la pathologie de l'asthme ?",
      answer: "Libération de protéines toxiques (MBP, ECP), production de leucotriènes, cytokines et facteurs de croissance qui endommagent l'épithélium et contribuent au remodelage",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "phys-12",
      question: "Quels sont les mécanismes sous-jacents à l'asthme induit par l'exercice ?",
      answer: "Perte d'eau et de chaleur lors de la respiration rapide, conduisant à une hyperosmolarité et à la libération de médiateurs inflammatoires par les mastocytes et cellules épithéliales",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "phys-13",
      question: "Comment le système nerveux autonome influence-t-il le tonus bronchique dans l'asthme ?",
      answer: "Déséquilibre entre l'activation parasympathique (bronchoconstriction via acétylcholine) et sympathique (bronchodilatation via adrénaline), avec dysfonctionnement des récepteurs β2-adrénergiques",
      difficulty: "hard",
      repetitionCount: 0
    },
    {
      id: "phys-14",
      question: "Quelle est la théorie de l'hygiène dans le développement de l'asthme ?",
      answer: "Exposition réduite aux infections dans l'enfance conduit à une polarisation Th2 et augmente le risque d'allergie et d'asthme",
      difficulty: "easy",
      repetitionCount: 0
    },
    {
      id: "phys-15",
      question: "Comment les pollens contribuent-ils à l'exacerbation de l'asthme ?",
      answer: "Ils contiennent des allergènes qui déclenchent une réponse IgE, et certains pollens libèrent des protéases qui endommagent directement l'épithélium respiratoire",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "phys-16",
      question: "Quel est le rôle du monoxyde d'azote (NO) dans la physiopathologie de l'asthme ?",
      answer: "Produit par la NO synthase inductible, il contribue à la vasodilatation, l'inflammation et le stress oxydatif. Sa mesure (FeNO) sert de biomarqueur d'inflammation éosinophilique",
      difficulty: "hard",
      repetitionCount: 0
    },
    {
      id: "phys-17",
      question: "Comment les virus respiratoires déclenchent-ils des exacerbations d'asthme ?",
      answer: "Infection des cellules épithéliales bronchiques, augmentation de l'inflammation, altération de la réponse immunitaire et stimulation de la production de mucus",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "phys-18",
      question: "Qu'est-ce que la voie de signalisation JAK-STAT et quel est son rôle dans l'asthme ?",
      answer: "Voie de transduction du signal activée par plusieurs cytokines impliquées dans l'asthme (IL-4, IL-5, IL-13) qui régule la transcription de gènes inflammatoires",
      difficulty: "hard",
      repetitionCount: 0
    },
    {
      id: "phys-19",
      question: "Quels sont les effets de l'obésité sur l'asthme ?",
      answer: "Augmentation de l'inflammation systémique, diminution de la fonction pulmonaire, stress mécanique sur les poumons et altération de la réponse aux corticostéroïdes",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "phys-20",
      question: "Comment l'axe intestin-poumon influence-t-il l'asthme ?",
      answer: "Le microbiote intestinal affecte la maturation du système immunitaire et module les réponses inflammatoires dans les poumons via les acides gras à chaîne courte et autres métabolites",
      difficulty: "hard",
      repetitionCount: 0
    },
    {
      id: "phys-21",
      question: "Quels sont les phénotypes inflammatoires de l'asthme ?",
      answer: "Éosinophilique (Th2-high), neutrophilique, mixte, et pauci-granulocytaire (peu de cellules inflammatoires)",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "phys-22",
      question: "Quelle est la différence entre l'asthme à début précoce et tardif ?",
      answer: "L'asthme à début précoce est souvent allergique, associé à une histoire familiale et une réponse Th2, tandis que l'asthme à début tardif est souvent non-allergique et plus sévère",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "phys-23",
      question: "Comment les allergènes des acariens déclenchent-ils l'asthme ?",
      answer: "Via leurs protéases qui dégradent la barrière épithéliale, activent les récepteurs PAR-2 et induisent une réponse inflammatoire Th2",
      difficulty: "hard",
      repetitionCount: 0
    },
    {
      id: "phys-24",
      question: "Qu'est-ce que l'asthme neutrophilique ?",
      answer: "Phénotype caractérisé par une inflammation dominée par les neutrophiles, souvent associé à une résistance aux corticostéroïdes, une sévérité accrue et une réponse Th17",
      difficulty: "hard",
      repetitionCount: 0
    },
    {
      id: "phys-25",
      question: "Comment la pollution atmosphérique contribue-t-elle à l'asthme ?",
      answer: "Stress oxydatif, inflammation bronchique, altération de la réponse immunitaire, dommages épithéliaux et augmentation de la sensibilité aux allergènes",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "phys-26",
      question: "Quels sont les mécanismes épigénétiques impliqués dans l'asthme ?",
      answer: "Méthylation de l'ADN, modifications des histones et microARNs qui régulent l'expression des gènes liés à l'immunité et à l'inflammation",
      difficulty: "hard",
      repetitionCount: 0
    },
    {
      id: "phys-27",
      question: "Quel est le rôle de l'IL-17 dans l'asthme ?",
      answer: "Cytokine pro-inflammatoire produite par les cellules Th17, impliquée dans l'asthme neutrophilique et sévère, contribuant au recrutement des neutrophiles et à la résistance aux corticostéroïdes",
      difficulty: "hard",
      repetitionCount: 0
    },
    {
      id: "phys-28",
      question: "Quelles sont les alarmine et quel est leur rôle dans l'asthme ?",
      answer: "Molécules (IL-33, TSLP, IL-25) libérées par les cellules épithéliales endommagées qui déclenchent l'activation des ILC2 et la réponse Th2",
      difficulty: "hard",
      repetitionCount: 0
    },
    {
      id: "phys-29",
      question: "Comment l'asthme affecte-t-il le cycle circadien des voies respiratoires ?",
      answer: "Altération des rythmes de réactivité bronchique, de production de médiateurs inflammatoires et d'expression des récepteurs β2, expliquant les symptômes nocturnes",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "phys-30",
      question: "Quels sont les différents endotypes de l'asthme ?",
      answer: "Classifications basées sur les mécanismes biologiques sous-jacents, incluant l'asthme Th2-high vs Th2-low, et d'autres sous-types définis par des biomarqueurs spécifiques",
      difficulty: "hard",
      repetitionCount: 0
    }
  ],
  "diagnostic": [
    {
      id: "diag-1",
      question: "Quels sont les 4 symptômes cardinaux de l'asthme ?",
      answer: "Dyspnée, toux, oppression thoracique et respiration sifflante (wheezing)",
      difficulty: "easy",
      repetitionCount: 0
    },
    {
      id: "diag-2",
      question: "Quel est le test de référence pour confirmer le diagnostic d'asthme ?",
      answer: "Spirométrie avec test de réversibilité aux bronchodilatateurs (amélioration du VEMS ≥ 12% et ≥ 200 ml après inhalation d'un bronchodilatateur)",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "diag-3",
      question: "Qu'est-ce que le test de provocation bronchique à la méthacholine ?",
      answer: "Test consistant à administrer des doses croissantes de méthacholine pour évaluer l'hyperréactivité bronchique. Un test positif suggère un asthme",
      difficulty: "hard",
      repetitionCount: 0
    },
    {
      id: "diag-4",
      question: "Quels sont les diagnostics différentiels de l'asthme ?",
      answer: "BPCO, dysfonction des cordes vocales, insuffisance cardiaque, bronchite, reflux gastro-œsophagien, bronchiectasies, corps étranger inhalé",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "diag-5",
      question: "Quelle valeur de VEMS/CVF indique une obstruction des voies respiratoires chez l'adulte ?",
      answer: "VEMS/CVF < 0,7 (ou moins de 70%)",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "diag-6",
      question: "Qu'est-ce que la fraction expirée de monoxyde d'azote (FeNO) et comment est-elle interprétée dans l'asthme ?",
      answer: "Biomarqueur d'inflammation éosinophilique, valeur normale < 25 ppb, entre 25-50 ppb suggère une inflammation modérée, et > 50 ppb une inflammation significative",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "diag-7",
      question: "Comment distinguer cliniquement l'asthme de la BPCO ?",
      answer: "L'asthme: début jeune, variabilité des symptômes, souvent allergique, réversibilité complète. BPCO: début après 40 ans, fumeurs, symptômes progressifs, réversibilité limitée",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "diag-8",
      question: "Quels paramètres spirométriques sont typiquement perturbés dans l'asthme ?",
      answer: "VEMS diminué, rapport VEMS/CVF diminué, DEP diminué avec amélioration significative après bronchodilatateur",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "diag-9",
      question: "Quels sont les marqueurs biologiques de l'asthme allergique ?",
      answer: "IgE totales élevées, IgE spécifiques positives, éosinophilie sanguine, tests cutanés positifs aux allergènes",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "diag-10",
      question: "Quelles sont les caractéristiques radiologiques de l'asthme sur une radiographie thoracique ?",
      answer: "Souvent normale entre les crises, hyperinflation possible pendant les exacerbations, épaississement bronchique, atélectasies parfois présentes",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "diag-11",
      question: "Comment l'asthme se présente-t-il chez l'enfant de moins de 5 ans ?",
      answer: "Épisodes récurrents de wheezing, toux nocturne, symptômes déclenchés par virus respiratoires, exercice ou allergènes, amélioration avec traitement bronchodilatateur",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "diag-12",
      question: "Qu'est-ce que l'Asthma Predictive Index (API) ?",
      answer: "Outil prédictif du risque de développer un asthme persistant chez les enfants de moins de 3 ans avec wheezing récurrent, basé sur critères majeurs (asthme parental, eczéma) et mineurs",
      difficulty: "hard",
      repetitionCount: 0
    },
    {
      id: "diag-13",
      question: "Quels sont les facteurs prédictifs d'un asthme sévère ?",
      answer: "Mauvais contrôle malgré traitement optimal, exacerbations fréquentes, antécédent d'intubation, besoin de fortes doses de corticoïdes, fonction pulmonaire altérée, comorbidités",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "diag-14",
      question: "Comment évaluer le contrôle de l'asthme ?",
      answer: "Questionnaires validés (ACT, ACQ), fréquence des symptômes diurnes/nocturnes, limitation des activités, utilisation de traitement de secours, fonction pulmonaire",
      difficulty: "easy",
      repetitionCount: 0
    },
    {
      id: "diag-15",
      question: "Quels sont les critères d'exacerbation sévère de l'asthme ?",
      answer: "Dyspnée au repos, difficulté à parler, position assise, agitation, fréquence respiratoire > 30/min, FC > 120/min, DEP < 50% de la valeur prédite, SpO2 < 90%",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "diag-16",
      question: "Comment interpréter une courbe débit-volume dans l'asthme ?",
      answer: "Concavité de la portion expiratoire, diminution des débits expiratoires maximaux, normalisation possible après bronchodilatateur",
      difficulty: "hard",
      repetitionCount: 0
    },
    {
      id: "diag-17",
      question: "Qu'est-ce que le syndrome d'overlap asthme-BPCO (ACOS) ?",
      answer: "Coexistence de caractéristiques d'asthme et de BPCO, souvent chez des asthmatiques fumeurs ou des patients BPCO avec réversibilité significative",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "diag-18",
      question: "Quels examens réaliser devant une suspicion d'asthme professionnel ?",
      answer: "Spirométrie avant/après travail, test de provocation spécifique avec l'allergène suspecté, mesure sériée du DEP, IgE spécifiques aux allergènes professionnels",
      difficulty: "hard",
      repetitionCount: 0
    },
    {
      id: "diag-19",
      question: "Comment diagnostiquer une ABPA (aspergillose broncho-pulmonaire allergique) ?",
      answer: "Asthme, éosinophilie sanguine, réaction cutanée immédiate à Aspergillus, IgE totales et spécifiques anti-Aspergillus élevées, infiltrats pulmonaires, bronchiectasies proximales",
      difficulty: "hard",
      repetitionCount: 0
    },
    {
      id: "diag-20",
      question: "Quelles sont les indications du scanner thoracique dans l'asthme ?",
      answer: "Suspicion de diagnostic différentiel, asthme atypique ou sévère, complication (pneumothorax), suspicion d'ABPA, évaluation des bronchiectasies",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "diag-21",
      question: "Comment évaluer la réversibilité bronchique chez un patient déjà sous traitement bronchodilatateur ?",
      answer: "Arrêt des bronchodilatateurs avant le test (6-8h pour SABA, 12-24h pour LABA), ou test sur plusieurs jours avec corticothérapie orale",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "diag-22",
      question: "Quels sont les indicateurs d'un contrôle insuffisant de l'asthme selon GINA ?",
      answer: "Symptômes > 2 fois/semaine, réveil nocturne, besoin de bronchodilatateur > 2 fois/semaine, limitation des activités due à l'asthme",
      difficulty: "easy",
      repetitionCount: 0
    },
    {
      id: "diag-23",
      question: "Qu'est-ce que le test de réversibilité à la spirométrie ?",
      answer: "Amélioration du VEMS ≥ 12% et ≥ 200 ml après administration de bronchodilatateur par rapport à la valeur de base",
      difficulty: "easy",
      repetitionCount: 0
    },
    {
      id: "diag-24",
      question: "Quels sont les critères de sévérité de l'exacerbation asthmatique chez l'enfant ?",
      answer: "Respiration abdominale, cyanose, fatigue, diminution du murmure vésiculaire, désaturation, tachycardie, agitation puis torpeur",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "diag-25",
      question: "Qu'est-ce que l'Asthma COPD Overlap (ACO) et comment le diagnostiquer ?",
      answer: "Association des caractéristiques d'asthme et de BPCO. Diagnostic: antécédents, symptômes des deux pathologies, exposition tabagique et réversibilité partielle aux bronchodilatateurs",
      difficulty: "hard",
      repetitionCount: 0
    },
    {
      id: "diag-26",
      question: "Quels tests permettent d'évaluer la variabilité du débit expiratoire de pointe ?",
      answer: "Mesure biquotidienne pendant 2 semaines; variabilité > 10% chez l'adulte et > 13% chez l'enfant est évocatrice d'asthme",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "diag-27",
      question: "Comment diagnostiquer l'asthme chez un patient ayant une spirométrie normale ?",
      answer: "Test de bronchoprovocation, mesure de la réversibilité après traitement d'épreuve aux corticoïdes, variabilité du DEP, FeNO",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "diag-28",
      question: "Quels sont les principaux tests allergologiques utilisés dans l'exploration de l'asthme ?",
      answer: "Tests cutanés (prick-tests), dosage des IgE spécifiques sériques (RAST), tests de provocation nasale ou bronchique spécifiques",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "diag-29",
      question: "Qu'est-ce que le mannitol et comment est-il utilisé dans le diagnostic de l'asthme ?",
      answer: "Agent osmotique utilisé pour le test de provocation bronchique. L'inhalation de doses croissantes peut induire une bronchoconstriction chez les patients asthmatiques",
      difficulty: "hard",
      repetitionCount: 0
    },
    {
      id: "diag-30",
      question: "Quelles sont les caractéristiques de l'asthme à début tardif ?",
      answer: "Apparition après 40 ans, moins allergique, souvent plus sévère, moins bonne réponse aux traitements conventionnels, association fréquente à la rhinosinusite chronique",
      difficulty: "medium",
      repetitionCount: 0
    }
  ],
  "traitement": [
    {
      id: "trt-1",
      question: "Quelles sont les deux grandes catégories de médicaments utilisés dans l'asthme ?",
      answer: "Médicaments de secours (soulageurs) et médicaments de fond (contrôleurs)",
      difficulty: "easy",
      repetitionCount: 0
    },
    {
      id: "trt-2",
      question: "Quels sont les principaux bronchodilatateurs à action rapide utilisés dans l'asthme ?",
      answer: "Bêta-2 agonistes à courte durée d'action (SABA) comme le salbutamol (Ventoline)",
      difficulty: "easy",
      repetitionCount: 0
    },
    {
      id: "trt-3",
      question: "Quel est le traitement de fond de première intention dans l'asthme persistant léger à modéré ?",
      answer: "Corticostéroïdes inhalés (CSI) à faible dose",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "trt-4",
      question: "Qu'est-ce que l'approche SMART dans le traitement de l'asthme ?",
      answer: "Single Maintenance And Reliever Therapy : utilisation d'une combinaison CSI+LABA comme traitement de fond et de secours",
      difficulty: "hard",
      repetitionCount: 0
    },
    {
      id: "trt-5",
      question: "Quelles sont les biothérapies disponibles pour l'asthme sévère ?",
      answer: "Anti-IgE (omalizumab), anti-IL5 (mepolizumab, reslizumab), anti-IL5R (benralizumab), anti-IL4R (dupilumab)",
      difficulty: "hard",
      repetitionCount: 0
    },
    {
      id: "trt-6",
      question: "Quels sont les effets secondaires locaux des corticostéroïdes inhalés ?",
      answer: "Candidose oropharyngée, dysphonie, toux, irritation pharyngée",
      difficulty: "easy",
      repetitionCount: 0
    },
    {
      id: "trt-7",
      question: "Comment prévenir les effets secondaires locaux des corticostéroïdes inhalés ?",
      answer: "Utilisation d'une chambre d'inhalation, rinçage de la bouche après utilisation, technique d'inhalation correcte",
      difficulty: "easy",
      repetitionCount: 0
    },
    {
      id: "trt-8",
      question: "Quels sont les effets systémiques potentiels des corticostéroïdes inhalés à forte dose ?",
      answer: "Insuffisance surrénalienne, ostéoporose, cataracte, retard de croissance chez l'enfant, fragilité cutanée, ecchymoses",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "trt-9",
      question: "Quels sont les différents dispositifs d'inhalation utilisés dans l'asthme ?",
      answer: "Aérosols-doseurs pressurisés (pMDI), inhalateurs de poudre sèche (DPI), nébuliseurs, Soft Mist inhaler, aérosols-doseurs avec chambre d'inhalation",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "trt-10",
      question: "Quels sont les critères de choix d'un dispositif d'inhalation ?",
      answer: "Âge du patient, capacités cognitives et physiques, préférences, débit inspiratoire, coût, disponibilité",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "trt-11",
      question: "Quels sont les antagonistes des leucotriènes utilisés dans l'asthme et leurs indications ?",
      answer: "Montélukast, principalement utilisé dans l'asthme associé à une rhinite allergique, l'asthme induit par l'aspirine, et comme alternative aux CSI dans l'asthme léger",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "trt-12",
      question: "Quels sont les critères d'éligibilité à l'omalizumab (anti-IgE) ?",
      answer: "Asthme allergique sévère non contrôlé malgré CSI à forte dose + LABA, sensibilisation à un allergène perannuel, IgE totales entre 30-1500 UI/ml",
      difficulty: "hard",
      repetitionCount: 0
    },
    {
      id: "trt-13",
      question: "Quels sont les critères d'éligibilité aux anti-IL5 (mepolizumab, reslizumab) ?",
      answer: "Asthme sévère à phénotype éosinophilique non contrôlé malgré CSI à forte dose + LABA, éosinophiles sanguins > 300 cellules/µL",
      difficulty: "hard",
      repetitionCount: 0
    },
    {
      id: "trt-14",
      question: "Quelles mesures non pharmacologiques recommander aux patients asthmatiques ?",
      answer: "Éviction des allergènes identifiés, arrêt du tabac, activité physique régulière, perte de poids si obésité, vaccination antigrippe et antipneumococcique",
      difficulty: "easy",
      repetitionCount: 0
    },
    {
      id: "trt-15",
      question: "Qu'est-ce que l'éducation thérapeutique du patient asthmatique et quels en sont les composants ?",
      answer: "Processus continu visant l'autogestion: connaissance de la maladie, reconnaissance des symptômes, technique d'inhalation, plan d'action écrit, adhérence au traitement",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "trt-16",
      question: "Qu'est-ce qu'un plan d'action écrit pour l'asthme ?",
      answer: "Document personnalisé indiquant au patient comment ajuster son traitement selon les symptômes, quand consulter en urgence, et quelles mesures prendre en cas d'exacerbation",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "trt-17",
      question: "Quel est le traitement d'une exacerbation modérée à sévère de l'asthme ?",
      answer: "Oxygénothérapie si hypoxémie, SABA en nébulisation ou inhalation répétée, corticostéroïdes systémiques précoces, éventuellement anticholinergiques inhalés",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "trt-18",
      question: "Quand et comment utiliser les corticostéroïdes oraux dans l'asthme ?",
      answer: "Exacerbations modérées à sévères: prednisolone 40-50 mg/j pendant 5-7 jours sans diminution progressive si traitement court",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "trt-19",
      question: "Quel est le rôle des anticholinergiques à longue durée d'action (LAMA) dans l'asthme ?",
      answer: "Traitement additionnel dans l'asthme sévère non contrôlé par CSI+LABA, particulièrement utile dans l'asthme avec composante de BPCO",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "trt-20",
      question: "Comment fonctionne le dupilumab et quelles sont ses indications dans l'asthme ?",
      answer: "Anticorps monoclonal anti-récepteur de l'IL-4 qui bloque la signalisation de l'IL-4 et l'IL-13. Indiqué dans l'asthme sévère à phénotype Th2 avec éosinophilie ou dépendance aux corticoïdes oraux",
      difficulty: "hard",
      repetitionCount: 0
    },
    {
      id: "trt-21",
      question: "Quelles sont les étapes de l'approche par paliers (step-up/step-down) de GINA ?",
      answer: "5 paliers de traitement, de l'utilisation de SABA à la demande (palier 1) jusqu'aux biothérapies et corticoïdes oraux (palier 5), avec ajustement selon le contrôle",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "trt-22",
      question: "Quels sont les critères permettant de réduire (step-down) le traitement de l'asthme ?",
      answer: "Bon contrôle maintenu pendant au moins 3 mois, absence d'exacerbation récente, fonction respiratoire stable, absence de facteurs de risque, période sans exposition accrue aux déclencheurs",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "trt-23",
      question: "Quelle est la place de l'immunothérapie allergénique dans l'asthme ?",
      answer: "Peut être envisagée dans l'asthme allergique bien contrôlé lorsqu'un allergène spécifique joue un rôle majeur. Contre-indiquée dans l'asthme sévère ou non contrôlé",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "trt-24",
      question: "Quels médicaments peuvent aggraver l'asthme ?",
      answer: "AINS, aspirine, bêta-bloquants non cardiosélectifs, inhibiteurs de l'ECA (toux)",
      difficulty: "easy",
      repetitionCount: 0
    },
    {
      id: "trt-25",
      question: "Comment traiter un asthme déclenché par l'aspirine ou les AINS ?",
      answer: "Éviction des AINS, corticostéroïdes inhalés, antagonistes des leucotriènes, éventuellement désensibilisation à l'aspirine dans certains cas sélectionnés",
      difficulty: "hard",
      repetitionCount: 0
    },
    {
      id: "trt-26",
      question: "Quelles sont les indications et contre-indications de la thermoplastie bronchique ?",
      answer: "Indication: asthme sévère non contrôlé malgré traitement optimal. Contre-indications: bronchiectasies étendues, emphysème sévère, infection respiratoire active",
      difficulty: "hard",
      repetitionCount: 0
    },
    {
      id: "trt-27",
      question: "Comment choisir la biothérapie la plus appropriée pour un patient asthmatique sévère ?",
      answer: "Selon le phénotype inflammatoire: anti-IgE pour asthme allergique, anti-IL5/IL5R pour asthme éosinophilique, anti-IL4R pour asthme Th2 ou polypose nasale associée",
      difficulty: "hard",
      repetitionCount: 0
    },
    {
      id: "trt-28",
      question: "Quel est le principe du traitement MART/SMART et quand l'utiliser ?",
      answer: "Utilisation d'une combinaison CSI+formotérol comme traitement de fond et de secours. Recommandé dès le palier 3 GINA pour réduire les exacerbations",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "trt-29",
      question: "Comment traiter l'asthme associé à une rhinite allergique ?",
      answer: "Traitement de l'asthme selon les recommandations + corticostéroïdes nasaux, antihistaminiques, éventuellement antagonistes des leucotriènes, éviction des allergènes",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "trt-30",
      question: "Quelles sont les nouvelles thérapies en développement pour l'asthme sévère ?",
      answer: "Inhibiteurs de TSLP (tezepelumab), anti-IL-33, anti-IL-17, inhibiteurs des JAK, nouvelles molécules ciblant les ILC2, thérapies ciblant le microbiome",
      difficulty: "hard",
      repetitionCount: 0
    }
  ],
  "cas-particuliers": [
    {
      id: "cas-1",
      question: "Quelles sont les modifications du traitement de l'asthme recommandées pendant la grossesse ?",
      answer: "La plupart des médicaments de l'asthme sont considérés comme sûrs pendant la grossesse. Il est plus dangereux d'avoir un asthme non contrôlé que de prendre des médicaments",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "cas-2",
      question: "Comment prendre en charge l'asthme d'effort ?",
      answer: "Échauffement avant l'exercice, utilisation préventive d'un SABA 15 min avant l'effort, bon contrôle de l'asthme de fond, éviter les facteurs déclenchants spécifiques",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "cas-3",
      question: "Quelles sont les particularités de l'asthme du sujet âgé ?",
      answer: "Souvent sous-diagnostiqué, présentation atypique possible, comorbidités fréquentes, risque accru d'effets secondaires, adhérence au traitement souvent difficile",
      difficulty: "hard",
      repetitionCount: 0
    },
    {
      id: "cas-4",
      question: "Qu'est-ce que l'AERD (Aspirin-Exacerbated Respiratory Disease) ?",
      answer: "Triade associant asthme, polypose naso-sinusienne et intolérance à l'aspirine/AINS. Traitement: éviction des AINS, CSI, anti-leucotriènes, désensibilisation à l'aspirine dans certains cas",
      difficulty: "hard",
      repetitionCount: 0
    },
    {
      id: "cas-5",
      question: "Quelles sont les spécificités de la prise en charge de l'asthme chez l'enfant ?",
      answer: "Diagnostic souvent clinique, doses médicamenteuses adaptées au poids, importance de l'éducation des parents, attention particulière aux techniques d'inhalation et aux effets sur la croissance",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "cas-6",
      question: "Qu'est-ce que l'ABPA (aspergillose broncho-pulmonaire allergique) et comment la traiter ?",
      answer: "Réaction d'hypersensibilité à Aspergillus fumigatus. Traitement: corticostéroïdes systémiques, antifongiques (itraconazole), omalizumab dans certains cas",
      difficulty: "hard",
      repetitionCount: 0
    },
    {
      id: "cas-7",
      question: "Comment gérer l'asthme pendant la période périopératoire ?",
      answer: "Optimiser le contrôle avant la chirurgie, ne pas interrompre les traitements de fond, corticostéroïdes systémiques si asthme non contrôlé, attention particulière à l'intubation et à l'extubation",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "cas-8",
      question: "Quelles sont les spécificités de l'asthme professionnel ?",
      answer: "Lié à une exposition en milieu de travail, amélioration pendant les congés, importance de l'éviction de l'agent causal, possibilité de compensation financière",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "cas-9",
      question: "Quels agents peuvent causer un asthme professionnel ?",
      answer: "Isocyanates, farines et céréales, latex, allergènes animaux, persulfates (coiffeurs), aldéhydes, poussières de bois, métaux (nickel, chrome)",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "cas-10",
      question: "Comment différencier l'asthme d'une dysfonction des cordes vocales ?",
      answer: "Dysfonction: symptômes plutôt inspiratoires, stridor localisé au larynx, spirométrie souvent normale, boucle inspiratoire aplatie sur la courbe débit-volume, visualisation possible par laryngoscopie",
      difficulty: "hard",
      repetitionCount: 0
    },
    {
      id: "cas-11",
      question: "Qu'est-ce que le syndrome de Churg-Strauss (EGPA) et comment le différencier de l'asthme sévère ?",
      answer: "Vascularite avec asthme, éosinophilie, atteinte multisystémique. Se différencie par l'atteinte extra-pulmonaire, l'éosinophilie majeure, les ANCA, l'histologie",
      difficulty: "hard",
      repetitionCount: 0
    },
    {
      id: "cas-12",
      question: "Comment traiter l'asthme réfractaire aux corticostéroïdes ?",
      answer: "Vérifier l'adhérence et la technique d'inhalation, traiter les comorbidités, ajouter des LAMA, considérer les biothérapies, macrolides, thermoplastie bronchique",
      difficulty: "hard",
      repetitionCount: 0
    },
    {
      id: "cas-13",
      question: "Quelles sont les caractéristiques de l'asthme du nourrisson ?",
      answer: "Symptômes respiratoires récurrents, wheezing, souvent déclenché par infections virales, antécédents familiaux, diagnostic difficile avant 5 ans",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "cas-14",
      question: "Quelles comorbidités rechercher chez un patient asthmatique ?",
      answer: "Rhinite allergique, sinusite chronique, polypose nasale, RGO, obésité, apnée du sommeil, anxiété/dépression, dysfonction des cordes vocales",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "cas-15",
      question: "Comment gérer l'asthme associé à une BPCO (ACO) ?",
      answer: "Toujours inclure un CSI dans le traitement, bronchodilatateurs à longue durée d'action, traiter les exacerbations comme l'asthme, réhabilitation respiratoire",
      difficulty: "hard",
      repetitionCount: 0
    },
    {
      id: "cas-16",
      question: "Quelles sont les particularités de l'asthme chez l'adolescent ?",
      answer: "Diminution de l'adhérence thérapeutique, influence des pairs, prise de risque, importance de l'éducation adaptée, transition vers l'autonomie de gestion",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "cas-17",
      question: "Comment prendre en charge une crise d'asthme chez l'enfant de moins de 5 ans ?",
      answer: "SABA en chambre d'inhalation, corticostéroïdes oraux si modéré à sévère, oxygène si nécessaire, surveillance étroite, éducation parentale",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "cas-18",
      question: "Quels sont les critères d'hospitalisation dans l'asthme aigu grave ?",
      answer: "Signes de gravité clinique persistants malgré traitement initial, SpO2 < 90% sous O2, VEMS < 40% prédit, antécédent d'asthme aigu grave, facteurs de risque psychosociaux",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "cas-19",
      question: "Quelles sont les indications des corticostéroïdes inhalés chez l'enfant de moins de 5 ans ?",
      answer: "Symptômes persistants, épisodes récurrents de wheezing (plus de 3 par an), wheezing sans infection virale, antécédents personnels ou familiaux d'atopie",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "cas-20",
      question: "Comment traiter un asthme sévère chez la femme enceinte ?",
      answer: "Continuer CSI+LABA, corticostéroïdes systémiques si nécessaire, omalizumab peut être poursuivi si déjà instauré, surveillance étroite, optimisation du contrôle",
      difficulty: "hard",
      repetitionCount: 0
    },
    {
      id: "cas-21",
      question: "Quelles sont les particularités de l'asthme du sportif de haut niveau ?",
      answer: "Prévalence élevée, souvent méconnu, exacerbé par l'environnement (chlore, air froid), attention aux substances interdites (certains bêta-2), AUT nécessaire",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "cas-22",
      question: "Qu'est-ce que l'asthme allergique saisonnier et comment le gérer ?",
      answer: "Asthme déclenché par les pollens saisonniers. Gestion: antihistaminiques, CSI préventifs avant la saison, suivi des calendriers polliniques, éventuelle immunothérapie",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "cas-23",
      question: "Quelles sont les recommandations spécifiques pour l'asthme chez le sportif ?",
      answer: "Échauffement prolongé, environnement humide si possible, masque par temps froid, SABA 15 min avant l'effort, CSI+LABA en traitement de fond",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "cas-24",
      question: "Comment gérer un asthme difficile à traiter chez un adolescent non-observant ?",
      answer: "Approche personnalisée, implication dans les décisions, dispositifs d'inhalation adaptés, rappels numériques, réduction de la complexité du traitement, soutien psychologique",
      difficulty: "hard",
      repetitionCount: 0
    },
    {
      id: "cas-25",
      question: "Quelles sont les spécificités de l'asthme chez le sujet obèse ?",
      answer: "Souvent non allergique, moins sensible aux CSI, comorbidités fréquentes (SAOS, RGO), phénotype inflammatoire différent, bénéfice de la perte de poids",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "cas-26",
      question: "Comment adapter le traitement de l'asthme chez un patient avec insuffisance rénale chronique ?",
      answer: "CSI sans ajustement, précaution avec les corticoïdes systémiques (rétention hydrosodée), attention aux interactions médicamenteuses, préférence pour les molécules non néphrotoxiques",
      difficulty: "hard",
      repetitionCount: 0
    },
    {
      id: "cas-27",
      question: "Quelles précautions prendre chez un asthmatique nécessitant un bêta-bloquant pour une cardiopathie ?",
      answer: "Préférer les bêta-bloquants cardiosélectifs, débuter à faible dose et augmenter progressivement, surveillance respiratoire, optimisation du traitement de l'asthme",
      difficulty: "hard",
      repetitionCount: 0
    },
    {
      id: "cas-28",
      question: "Quelles sont les adaptations du traitement pour un asthmatique diabétique ?",
      answer: "Surveillance glycémique accrue si corticothérapie systémique, pas d'ajustement des CSI, attention aux effets hyperglycémiants des corticoïdes, préférence pour les cures courtes",
      difficulty: "medium",
      repetitionCount: 0
    },
    {
      id: "cas-29",
      question: "Comment prendre en charge l'asthme chez un patient atteint de mucoviscidose ?",
      answer: "Distinguer les symptômes d'asthme de la mucoviscidose, bronchodilatateurs et CSI si réversibilité ou hyperréactivité documentée, attention à l'adhérence vu la complexité thérapeutique",
      difficulty: "hard",
      repetitionCount: 0
    },
    {
      id: "cas-30",
      question: "Quels conseils donner à un patient asthmatique qui voyage ?",
      answer: "Emporter traitement de fond et de secours en quantité suffisante, ordonnance internationale, plan d'action écrit, assurance adaptée, vigilance en altitude et climats extrêmes",
      difficulty: "easy",
      repetitionCount: 0
    }
  ]
};