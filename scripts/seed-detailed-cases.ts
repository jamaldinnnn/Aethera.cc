import { db } from "../server/db";
import { detailedClinicalCases } from "../shared/schema";

async function seedDetailedCases() {
  console.log("Alimentation des cas cliniques détaillés...");
  
  // Vérifier s'il y a déjà des cas cliniques détaillés
  const existingCases = await db.select().from(detailedClinicalCases).limit(1);
  if (existingCases.length > 0) {
    console.log("Des cas cliniques détaillés existent déjà.");
    return;
  }

  // Ajouter les cas cliniques détaillés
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
          // Questions pour l'histoire clinique
          {
            id: "case1-q1-history",
            text: "Quel élément de l'histoire clinique de Fatima suggère le plus fortement un diagnostic d'asthme ?",
            type: "multiple-choice",
            options: [
              { id: "a", text: "Son âge (19 ans)" },
              { id: "b", text: "La toux nocturne et la dyspnée d'effort" },
              { id: "c", text: "Sa pratique régulière de la course à pied" },
              { id: "d", text: "Son père asthmatique" }
            ],
            correctAnswer: "b",
            explanation: "La toux nocturne et la dyspnée d'effort sont des symptômes cardinaux de l'asthme. Ces manifestations cliniques reflètent l'hyperréactivité bronchique et l'obstruction variable des voies aériennes caractéristiques de la maladie.",
            points: 10
          },
          {
            id: "case1-q2-history",
            text: "Parmi les facteurs suivants, lequel représente un facteur de risque significatif de développer un asthme ?",
            type: "multiple-choice",
            options: [
              { id: "a", text: "Antécédents familiaux d'asthme" },
              { id: "b", text: "Pratique sportive intensive" },
              { id: "c", text: "Sexe féminin" },
              { id: "d", text: "Vivre en milieu urbain" }
            ],
            correctAnswer: "a",
            explanation: "Les antécédents familiaux d'asthme (père asthmatique dans ce cas) constituent un facteur de risque génétique important. Le risque de développer un asthme est significativement augmenté chez les personnes ayant des parents au premier degré asthmatiques.",
            points: 10
          },
          
          // Questions pour l'examen physique
          {
            id: "case1-q3-exam",
            text: "Quel signe à l'auscultation pulmonaire est le plus caractéristique de l'asthme ?",
            type: "multiple-choice",
            options: [
              { id: "a", text: "Crépitants aux bases" },
              { id: "b", text: "Sibilants expiratoires" },
              { id: "c", text: "Diminution du murmure vésiculaire" },
              { id: "d", text: "Frottement pleural" }
            ],
            correctAnswer: "b",
            explanation: "Les sibilants expiratoires sont le signe auscultatoire le plus caractéristique de l'asthme. Ils traduisent l'obstruction bronchique et sont souvent plus marqués à l'expiration en raison du collapsus dynamique des voies aériennes lors de cette phase du cycle respiratoire.",
            points: 10
          },
          {
            id: "case1-q4-exam",
            text: "Parmi les suivants, quel paramètre des signes vitaux serait le plus préoccupant chez un patient asthmatique ?",
            type: "multiple-choice",
            options: [
              { id: "a", text: "Fréquence cardiaque à 110/min" },
              { id: "b", text: "Fréquence respiratoire à 28/min" },
              { id: "c", text: "Saturation en oxygène à 94%" },
              { id: "d", text: "Température à 37,2°C" }
            ],
            correctAnswer: "b",
            explanation: "Une fréquence respiratoire élevée (28/min) est un signe d'alarme important dans l'asthme, suggérant une difficulté respiratoire significative. La tachypnée reflète souvent la gravité de l'obstruction bronchique et l'effort respiratoire accru.",
            points: 10
          },
          
          // Questions pour les investigations
          {
            id: "case1-q5-invest",
            text: "Quel examen est le plus utile pour confirmer le diagnostic d'asthme ?",
            type: "multiple-choice",
            options: [
              { id: "a", text: "Radiographie thoracique" },
              { id: "b", text: "Spirométrie avec test de réversibilité" },
              { id: "c", text: "Saturation en oxygène" },
              { id: "d", text: "Numération formule sanguine" }
            ],
            correctAnswer: "b",
            explanation: "La spirométrie avec test de réversibilité est l'examen le plus utile pour confirmer le diagnostic d'asthme. Elle permet d'objectiver l'obstruction bronchique (VEMS/CVF diminué) et sa réversibilité sous bronchodilatateurs (augmentation du VEMS ≥12%), caractéristiques fondamentales de l'asthme.",
            points: 10
          },
          {
            id: "case1-q6-invest",
            text: "Quelle est la signification d'une réversibilité de +12% du VEMS après bronchodilatateurs ?",
            type: "multiple-choice",
            options: [
              { id: "a", text: "C'est un résultat normal sans signification pathologique" },
              { id: "b", text: "Cela évoque fortement un asthme" },
              { id: "c", text: "C'est typique d'une BPCO" },
              { id: "d", text: "Cela indique une restriction pulmonaire" }
            ],
            correctAnswer: "b",
            explanation: "Une réversibilité de +12% du VEMS après bronchodilatateurs évoque fortement un asthme. Ce critère est un des éléments diagnostiques majeurs selon les recommandations internationales (GINA), reflétant la nature variable de l'obstruction bronchique dans l'asthme.",
            points: 10
          },
          
          // Questions pour le diagnostic
          {
            id: "case1-q7-diag",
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
            id: "case1-q8-diag",
            text: "Quel est le phénotype d'asthme le plus probable chez Fatima ?",
            type: "multiple-choice",
            options: [
              { id: "a", text: "Asthme sévère" },
              { id: "b", text: "Asthme allergique léger intermittent" },
              { id: "c", text: "Asthme d'effort pur" },
              { id: "d", text: "Asthme non-allergique persistant" }
            ],
            correctAnswer: "b",
            explanation: "Fatima présente très probablement un asthme allergique léger intermittent. Ce diagnostic est suggéré par ses symptômes (toux nocturne, dyspnée d'effort modérée), ses antécédents familiaux d'atopie (père asthmatique), la présence de rhinite allergique, et l'absence de symptômes quotidiens ou d'antécédents d'exacerbations sévères.",
            points: 10
          },
          
          // Questions pour le traitement
          {
            id: "case1-q9-treat",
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
          },
          {
            id: "case1-q10-treat",
            text: "Quelle recommandation non-médicamenteuse est appropriée pour Fatima ?",
            type: "multiple-choice",
            options: [
              { id: "a", text: "Arrêt définitif de toute activité sportive" },
              { id: "b", text: "Éviction des allergènes identifiés et adaptation de l'effort" },
              { id: "c", text: "Port d'un masque en permanence" },
              { id: "d", text: "Déménagement en altitude" }
            ],
            correctAnswer: "b",
            explanation: "L'éviction des allergènes identifiés et l'adaptation de l'effort (échauffement progressif, éviter l'effort intense par temps froid) sont des recommandations non-médicamenteuses appropriées. Il n'est pas nécessaire d'arrêter toute activité sportive, qui peut au contraire être bénéfique si elle est bien gérée.",
            points: 10
          },
          
          // Questions pour le suivi
          {
            id: "case1-q11-follow",
            text: "Quel est l'objectif principal de la consultation de suivi à 1 mois ?",
            type: "multiple-choice",
            options: [
              { id: "a", text: "Renouveler son ordonnance de médicaments" },
              { id: "b", text: "Évaluer la réponse au traitement et ajuster si nécessaire" },
              { id: "c", text: "Réaliser des tests d'allergie cutanés" },
              { id: "d", text: "Vérifier sa technique d'inhalation uniquement" }
            ],
            correctAnswer: "b",
            explanation: "L'objectif principal du suivi à court terme (1 mois) est d'évaluer la réponse au traitement initial et de l'ajuster si nécessaire. Cela comprend l'évaluation du contrôle des symptômes, de l'utilisation des médicaments de secours, et des effets secondaires potentiels.",
            points: 10
          },
          {
            id: "case1-q12-follow",
            text: "Pourquoi est-il important de vérifier la technique d'inhalation lors du suivi ?",
            type: "multiple-choice",
            options: [
              { id: "a", text: "Pour réduire le coût du traitement" },
              { id: "b", text: "Car une mauvaise technique peut réduire significativement l'efficacité du traitement" },
              { id: "c", text: "Car les dispositifs d'inhalation changent fréquemment" },
              { id: "d", text: "Uniquement pour les patients âgés" }
            ],
            correctAnswer: "b",
            explanation: "Une technique d'inhalation incorrecte est très fréquente (jusqu'à 70-80% des patients) et peut réduire significativement l'efficacité du traitement. La vérification et la correction de la technique sont essentielles pour tous les patients, quel que soit leur âge.",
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
          // Questions pour l'histoire clinique
          {
            id: "case2-q1-history",
            text: "Quels facteurs de risque modifiables identifiez-vous dans l'histoire d'Ahmed?",
            type: "multiple-choice",
            options: [
              { id: "a", text: "Son tabagisme actif et son exposition professionnelle" },
              { id: "b", text: "Ses antécédents d'asthme depuis l'âge de 30 ans" },
              { id: "c", text: "Son traitement par association CSI/LABA" },
              { id: "d", text: "Son âge et son genre" }
            ],
            correctAnswer: "a",
            explanation: "Le tabagisme actif (20 paquets-année) et l'exposition professionnelle aux polluants sont des facteurs de risque modifiables majeurs qui contribuent au mauvais contrôle de l'asthme. Leur suppression peut améliorer significativement le contrôle de la maladie.",
            points: 15
          },
          {
            id: "case2-q2-history",
            text: "Quel élément de l'anamnèse indique le mauvais contrôle de l'asthme d'Ahmed?",
            type: "multiple-choice",
            options: [
              { id: "a", text: "Une histoire d'asthme depuis 15 ans" },
              { id: "b", text: "L'utilisation quotidienne de l'inhalateur de secours" },
              { id: "c", text: "Le fait qu'il vive dans un logement humide" },
              { id: "d", text: "Son travail comme chauffeur de taxi" }
            ],
            correctAnswer: "b",
            explanation: "L'utilisation fréquente du bronchodilatateur de secours (plusieurs fois par jour) est un marqueur de mauvais contrôle de l'asthme selon les recommandations GINA. Cette surconsommation indique une inflammation bronchique non contrôlée par le traitement de fond actuel.",
            points: 15
          },
          
          // Questions pour l'examen physique
          {
            id: "case2-q3-exam",
            text: "Parmi les éléments suivants, lequel est le signe le plus préoccupant suggérant une exacerbation d'asthme potentiellement fatale?",
            type: "multiple-choice",
            options: [
              { id: "a", text: "Fréquence respiratoire à 24/min" },
              { id: "b", text: "Saturation en oxygène à 92%" },
              { id: "c", text: "Utilisation des muscles respiratoires accessoires" },
              { id: "d", text: "Silence auscultatoire (absence de sibilants)" }
            ],
            correctAnswer: "d",
            explanation: "Le silence auscultatoire est un signe de gravité extrême dans l'asthme, indiquant une obstruction bronchique sévère avec un débit expiratoire tellement faible qu'il ne génère plus de sibilants audibles. Ce signe est associé à un risque élevé d'asthme aigu grave nécessitant une réanimation.",
            points: 15
          },
          {
            id: "case2-q4-exam",
            text: "Comment interprétez-vous une SpO2 à 94% chez ce patient asthmatique?",
            type: "multiple-choice",
            options: [
              { id: "a", text: "C'est une valeur normale sans signification particulière" },
              { id: "b", text: "C'est un signe d'hypoxémie légère nécessitant une surveillance" },
              { id: "c", text: "C'est une indication pour une oxygénothérapie à haut débit immédiate" },
              { id: "d", text: "C'est typique d'une BPCO mais pas d'un asthme" }
            ],
            correctAnswer: "b",
            explanation: "Une SpO2 à 94% représente une hypoxémie légère chez un patient asthmatique, qui doit être considérée comme un signe d'alerte. L'asthme, même sévère, préserve habituellement l'oxygénation jusqu'à un stade avancé, donc toute désaturation doit être prise au sérieux et suivie attentivement.",
            points: 15
          },
          
          // Questions pour les investigations
          {
            id: "case2-q5-invest",
            text: "Quelle est la signification d'un score ACT (Asthma Control Test) de 12/25 chez Ahmed?",
            type: "multiple-choice",
            options: [
              { id: "a", text: "Asthme bien contrôlé" },
              { id: "b", text: "Asthme partiellement contrôlé" },
              { id: "c", text: "Asthme non contrôlé" },
              { id: "d", text: "Asthme intermittent" }
            ],
            correctAnswer: "c",
            explanation: "Un score ACT de 12/25 indique un asthme non contrôlé (score <20). Ce résultat reflète l'impact significatif des symptômes sur la qualité de vie du patient, la fréquence des symptômes diurnes et nocturnes, et la nécessité d'utiliser fréquemment le traitement de secours.",
            points: 15
          },
          {
            id: "case2-q6-invest",
            text: "Quelle est la signification de l'hyperéosinophilie sanguine (600/mm3) chez ce patient?",
            type: "multiple-choice",
            options: [
              { id: "a", text: "Elle suggère un asthme à phénotype T2 (éosinophilique)" },
              { id: "b", text: "Elle indique une infection parasitaire à rechercher" },
              { id: "c", text: "Elle est secondaire au traitement par corticoïdes" },
              { id: "d", text: "C'est un effet du tabagisme chronique" }
            ],
            correctAnswer: "a",
            explanation: "L'hyperéosinophilie sanguine (>300/mm3) associée à des IgE totales élevées suggère un asthme à phénotype T2 (anciennement appelé Th2) ou éosinophilique. Ce phénotype est généralement associé à une composante allergique et peut répondre aux biothérapies ciblant les voies de l'inflammation T2 en cas d'asthme sévère.",
            points: 15
          },
          
          // Questions pour le diagnostic
          {
            id: "case2-q7-diag",
            text: "Parmi les facteurs suivants, lequel contribue le plus à la sévérité de l'asthme de ce patient?",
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
            id: "case2-q8-diag",
            text: "Comment caractériseriez-vous l'asthme d'Ahmed selon les classifications GINA actuelles?",
            type: "multiple-choice",
            options: [
              { id: "a", text: "Asthme intermittent" },
              { id: "b", text: "Asthme léger persistant" },
              { id: "c", text: "Asthme modéré" },
              { id: "d", text: "Asthme sévère non contrôlé" }
            ],
            correctAnswer: "d",
            explanation: "Ahmed présente un asthme sévère non contrôlé, caractérisé par des symptômes quotidiens et nocturnes malgré un traitement par association CSI+LABA, une limitation des activités quotidiennes, l'utilisation fréquente de bronchodilatateurs de secours, et une fonction respiratoire altérée (VEMS à 55% de la valeur prédite).",
            points: 15
          },
          
          // Questions pour le traitement
          {
            id: "case2-q9-treat",
            text: "Quelle modification thérapeutique est la plus appropriée pour ce patient?",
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
            id: "case2-q10-treat",
            text: "Quelle intervention non médicamenteuse est essentielle dans la prise en charge d'Ahmed?",
            type: "multiple-choice",
            options: [
              { id: "a", text: "Régime pauvre en allergènes alimentaires" },
              { id: "b", text: "Sevrage tabagique et amélioration de l'environnement domestique" },
              { id: "c", text: "Exercice physique intense quotidien" },
              { id: "d", text: "Psychothérapie cognitive systématique" }
            ],
            correctAnswer: "b",
            explanation: "Le sevrage tabagique et l'amélioration de l'environnement domestique (traitement de l'humidité) sont des interventions non médicamenteuses essentielles. Le tabagisme réduit drastiquement l'efficacité des corticoïdes inhalés, tandis que l'exposition à l'humidité peut aggraver les symptômes via l'exposition aux moisissures et acariens.",
            points: 15
          },
          
          // Questions pour le suivi
          {
            id: "case2-q11-follow",
            text: "Quel élément de surveillance est essentiel dans le suivi immédiat de ce patient?",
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
          },
          {
            id: "case2-q12-follow",
            text: "Dans quel délai faut-il réévaluer Ahmed après l'ajustement thérapeutique?",
            type: "multiple-choice",
            options: [
              { id: "a", text: "Dans 15 jours" },
              { id: "b", text: "Dans 3 mois" },
              { id: "c", text: "Dans 6 mois" },
              { id: "d", text: "Dans 1 an" }
            ],
            correctAnswer: "a",
            explanation: "Une réévaluation précoce (15 jours) est nécessaire chez ce patient présentant un asthme sévère non contrôlé. Ce délai court permet de vérifier rapidement l'efficacité de l'ajustement thérapeutique, la compliance, la technique d'inhalation et d'envisager promptement d'autres options thérapeutiques (biothérapies) si nécessaire.",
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
          // Questions pour l'histoire clinique
          {
            id: "case3-q1-history",
            text: "Quel élément de l'histoire de Youssef est le plus évocateur d'asthme?",
            type: "multiple-choice",
            options: [
              { id: "a", text: "La récurrence des épisodes de toux nocturne et respiration sifflante" },
              { id: "b", text: "La rhinorrhée claire actuelle" },
              { id: "c", text: "Son âge (6 ans)" },
              { id: "d", text: "L'absence d'hospitalisation antérieure" }
            ],
            correctAnswer: "a",
            explanation: "La récurrence des épisodes de toux nocturne et de respiration sifflante (wheezing) est très évocatrice d'asthme chez l'enfant. Ce caractère récurrent avec des facteurs déclenchants identifiables (infections virales, effort) et une amélioration spontanée ou sous traitement est un critère diagnostic majeur de l'asthme pédiatrique.",
            points: 10
          },
          {
            id: "case3-q2-history",
            text: "Quel facteur dans l'histoire familiale de Youssef augmente le risque d'asthme?",
            type: "multiple-choice",
            options: [
              { id: "a", text: "Le fait qu'il soit le deuxième enfant de la famille" },
              { id: "b", text: "Le fait qu'il vive en milieu urbain" },
              { id: "c", text: "Les antécédents d'atopie chez les membres de sa famille" },
              { id: "d", text: "L'absence d'hospitalisation antérieure" }
            ],
            correctAnswer: "c",
            explanation: "Les antécédents familiaux d'atopie (mère asthmatique, frère allergique) augmentent significativement le risque d'asthme chez l'enfant, avec un risque relatif d'environ 2 à 3. Ce facteur génétique s'associe aux facteurs environnementaux pour déterminer le risque individuel d'asthme.",
            points: 10
          },
          
          // Questions pour l'examen physique
          {
            id: "case3-q3-exam",
            text: "Quelle constatation à l'examen physique de Youssef est compatible avec une crise d'asthme?",
            type: "multiple-choice",
            options: [
              { id: "a", text: "Température à 37,8°C" },
              { id: "b", text: "Tirage intercostal et sibilants expiratoires diffus" },
              { id: "c", text: "Rhinorrhée claire" },
              { id: "d", text: "Fréquence cardiaque à 110/min" }
            ],
            correctAnswer: "b",
            explanation: "Le tirage intercostal et les sibilants expiratoires diffus sont des signes caractéristiques d'obstruction bronchique dans l'asthme. Le tirage traduit l'augmentation du travail respiratoire, tandis que les sibilants reflètent le passage de l'air dans les bronches rétrécies par le bronchospasme et l'inflammation.",
            points: 10
          },
          {
            id: "case3-q4-exam",
            text: "Comment évaluez-vous la sévérité de la crise d'asthme de Youssef?",
            type: "multiple-choice",
            options: [
              { id: "a", text: "Crise légère" },
              { id: "b", text: "Crise modérée" },
              { id: "c", text: "Crise sévère" },
              { id: "d", text: "Asthme aigu grave" }
            ],
            correctAnswer: "b",
            explanation: "Youssef présente une crise d'asthme d'intensité modérée. Les éléments en faveur sont: le tirage intercostal modéré, le wheezing audible sans stéthoscope, la tachypnée (FR 28/min) et la tachycardie (FC 110/min). La SpO2 reste correcte (95%), sans signe de détresse respiratoire sévère ni trouble de conscience.",
            points: 10
          },
          
          // Questions pour les investigations
          {
            id: "case3-q5-invest",
            text: "Quel examen est indispensable dans l'immédiat pour ce patient?",
            type: "multiple-choice",
            options: [
              { id: "a", text: "Radiographie thoracique" },
              { id: "b", text: "Tests cutanés allergologiques" },
              { id: "c", text: "Gazométrie artérielle" },
              { id: "d", text: "Aucun examen complémentaire n'est indispensable dans l'immédiat" }
            ],
            correctAnswer: "d",
            explanation: "Aucun examen complémentaire n'est indispensable dans l'immédiat pour ce patient présentant un tableau clinique typique d'asthme sans signe de gravité extrême ni suspicion de diagnostic différentiel. La prise en charge thérapeutique peut être initiée sur la base des éléments cliniques, conformément aux recommandations pédiatriques.",
            points: 10
          },
          {
            id: "case3-q6-invest",
            text: "Quelles investigations seraient pertinentes dans le suivi de cet enfant?",
            type: "multiple-choice",
            options: [
              { id: "a", text: "Exploration fonctionnelle respiratoire adaptée à l'âge" },
              { id: "b", text: "Scanner thoracique systématique" },
              { id: "c", text: "Dosage des IgG et des sous-classes d'IgG" },
              { id: "d", text: "Test de provocation à la métacholine" }
            ],
            correctAnswer: "a",
            explanation: "Une exploration fonctionnelle respiratoire adaptée à l'âge est pertinente dans le suivi. Chez un enfant de 6 ans, une spirométrie simple peut généralement être réalisée si l'enfant est coopérant. Elle pourra objectiver un syndrome obstructif et éventuellement sa réversibilité, contribuant à confirmer le diagnostic d'asthme.",
            points: 10
          },
          
          // Questions pour le diagnostic
          {
            id: "case3-q7-diag",
            text: "Quelle spécificité caractérise l'asthme chez l'enfant de moins de 6 ans?",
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
            id: "case3-q8-diag",
            text: "Parmi les diagnostics différentiels suivants, lequel est le plus fréquent chez un enfant de 6 ans présentant des épisodes récurrents de respiration sifflante?",
            type: "multiple-choice",
            options: [
              { id: "a", text: "Corps étranger inhalé" },
              { id: "b", text: "Bronchiolite oblitérante" },
              { id: "c", text: "Bronchites virales récidivantes" },
              { id: "d", text: "Mucoviscidose" }
            ],
            correctAnswer: "c",
            explanation: "Les bronchites virales récidivantes représentent le diagnostic différentiel le plus fréquent de l'asthme chez l'enfant de cet âge. La distinction peut être difficile, certains auteurs parlant d'ailleurs d'asthme viral ou d'équivalent asthmatique. L'évolution vers un asthme typique est fréquente, particulièrement chez les enfants avec terrain atopique familial.",
            points: 10
          },
          
          // Questions pour le traitement
          {
            id: "case3-q9-treat",
            text: "Quelle est la prise en charge optimale pour cet enfant après la crise?",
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
            id: "case3-q10-treat",
            text: "Quel est le traitement adapté de la crise d'asthme actuelle de Youssef?",
            type: "multiple-choice",
            options: [
              { id: "a", text: "β2-mimétique en chambre d'inhalation + corticothérapie orale courte" },
              { id: "b", text: "Corticothérapie inhalée seule à forte dose" },
              { id: "c", text: "Antibiothérapie systématique" },
              { id: "d", text: "Antihistaminique oral" }
            ],
            correctAnswer: "a",
            explanation: "Le traitement adapté associe un β2-mimétique de courte durée d'action (SABA) en chambre d'inhalation et une corticothérapie orale courte. Le SABA (4 bouffées répétées si nécessaire) agit rapidement sur le bronchospasme, tandis que la prednisolone orale (1 mg/kg/jour pendant 3 jours) permet de contrôler l'inflammation bronchique sous-jacente.",
            points: 10
          },
          
          // Questions pour le suivi
          {
            id: "case3-q11-follow",
            text: "Quel est l'intérêt de la chambre d'inhalation chez l'enfant asthmatique?",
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
          },
          {
            id: "case3-q12-follow",
            text: "Quel élément est essentiel dans l'éducation thérapeutique des parents de Youssef?",
            type: "multiple-choice",
            options: [
              { id: "a", text: "L'apprentissage de la technique d'inhalation et la reconnaissance des signes d'aggravation" },
              { id: "b", text: "L'éviction scolaire prolongée" },
              { id: "c", text: "L'arrêt de toute activité physique" },
              { id: "d", text: "La nécessité d'un régime sans gluten et sans lactose" }
            ],
            correctAnswer: "a",
            explanation: "L'apprentissage de la technique d'inhalation correcte et la reconnaissance des signes d'aggravation sont des éléments essentiels de l'éducation thérapeutique. Ces compétences permettront aux parents d'optimiser l'efficacité du traitement et d'agir précocement en cas de détérioration, réduisant ainsi le risque de crise sévère nécessitant une hospitalisation.",
            points: 10
          }
        ]
      }
    }
  ]);
  
  console.log("Cas cliniques détaillés ajoutés avec succès !");
}

seedDetailedCases()
  .then(() => {
    console.log("Script terminé avec succès");
    process.exit(0);
  })
  .catch((err) => {
    console.error("Erreur lors de l'exécution du script :", err);
    process.exit(1);
  });