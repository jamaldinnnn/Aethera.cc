import {
  ContentBlock,
  ContentType,
  DiagramData,
  ModuleSection,
  QuizData,
} from "@shared/schema";

// Diagramme anatomique des voies respiratoires
const respiratorySystemDiagram: DiagramData = {
  type: "anatomy",
  elements: [
    {
      id: "nose",
      x: 50,
      y: 20,
      width: 30,
      height: 20,
      label: "Nez",
      description: "Point d'entrée de l'air dans le système respiratoire",
    },
    {
      id: "pharynx",
      x: 50,
      y: 50,
      width: 30,
      height: 20,
      label: "Pharynx",
      description: "Passage commun pour l'air et la nourriture",
    },
    {
      id: "larynx",
      x: 50,
      y: 80,
      width: 30,
      height: 20,
      label: "Larynx",
      description: "Boîte vocale et protection des voies respiratoires",
    },
    {
      id: "trachea",
      x: 50,
      y: 110,
      width: 30,
      height: 30,
      label: "Trachée",
      description: "Conduit principal de l'air vers les poumons",
    },
    {
      id: "bronchus",
      x: 50,
      y: 150,
      width: 60,
      height: 20,
      label: "Bronches",
      description: "Divisions principales de la trachée vers les poumons",
    },
    {
      id: "bronchiole",
      x: 30,
      y: 180,
      width: 40,
      height: 20,
      label: "Bronchioles",
      description: "Petites voies aériennes sans cartilage",
    },
    {
      id: "alveoli",
      x: 80,
      y: 180,
      width: 40,
      height: 20,
      label: "Alvéoles",
      description: "Sites d'échange gazeux dans les poumons",
    },
    {
      id: "lung_l",
      x: 20,
      y: 130,
      width: 40,
      height: 80,
      label: "Poumon G",
      description: "Poumon gauche, plus petit avec 2 lobes",
    },
    {
      id: "lung_r",
      x: 80,
      y: 130,
      width: 40,
      height: 80,
      label: "Poumon D",
      description: "Poumon droit, plus grand avec 3 lobes",
    },
  ],
  connections: [
    { from: "nose", to: "pharynx" },
    { from: "pharynx", to: "larynx" },
    { from: "larynx", to: "trachea" },
    { from: "trachea", to: "bronchus" },
    { from: "bronchus", to: "bronchiole" },
    { from: "bronchiole", to: "alveoli" },
    { from: "bronchus", to: "lung_l" },
    { from: "bronchus", to: "lung_r" },
  ],
};

// Diagramme du processus inflammatoire
const inflammationProcessDiagram: DiagramData = {
  type: "process",
  elements: [
    {
      id: "allergen",
      x: 10,
      y: 10,
      width: 40,
      height: 20,
      label: "Allergène",
      description:
        "Substance déclenchant une réaction allergique (ex: pollen, acariens)",
    },
    {
      id: "epithelium",
      x: 10,
      y: 40,
      width: 80,
      height: 20,
      label: "Épithélium bronchique",
      description:
        "Couche cellulaire tapissant les voies respiratoires, première barrière de défense",
    },
    {
      id: "dendritics",
      x: 10,
      y: 70,
      width: 40,
      height: 20,
      label: "Cellules dendritiques",
      description:
        "Cellules présentatrices d'antigènes qui capturent et présentent les allergènes",
    },
    {
      id: "th2",
      x: 60,
      y: 70,
      width: 40,
      height: 20,
      label: "Lymphocytes Th2",
      description:
        "Lymphocytes T helper de type 2, orchestrent la réponse allergique",
    },
    {
      id: "cytokines",
      x: 60,
      y: 100,
      width: 40,
      height: 20,
      label: "Cytokines",
      description: "IL-4, IL-5, IL-13 produites par les Th2",
    },
    {
      id: "eosinophils",
      x: 10,
      y: 130,
      width: 40,
      height: 20,
      label: "Éosinophiles",
      description: "Granulocytes impliqués dans l'inflammation allergique",
    },
    {
      id: "mast",
      x: 60,
      y: 130,
      width: 40,
      height: 20,
      label: "Mastocytes",
      description:
        "Cellules libérant l'histamine et autres médiateurs inflammatoires",
    },
    {
      id: "ige",
      x: 110,
      y: 100,
      width: 30,
      height: 20,
      label: "IgE",
      description: "Immunoglobulines E, anticorps spécifiques des allergènes",
    },
    {
      id: "symptoms",
      x: 60,
      y: 160,
      width: 80,
      height: 20,
      label: "Manifestations cliniques",
      description: "Bronchoconstriction, œdème, hypersécrétion de mucus",
    },
  ],
  connections: [
    { from: "allergen", to: "epithelium" },
    { from: "epithelium", to: "dendritics" },
    { from: "dendritics", to: "th2" },
    { from: "th2", to: "cytokines" },
    { from: "cytokines", to: "eosinophils" },
    { from: "cytokines", to: "mast" },
    { from: "cytokines", to: "ige" },
    { from: "ige", to: "mast" },
    { from: "eosinophils", to: "symptoms" },
    { from: "mast", to: "symptoms" },
  ],
};

// Quiz pour le chapitre 1
const chapitre1Quiz: QuizData = {
  questions: [
    {
      id: "q1_ch1",
      text: "Quelle est la définition actuelle de l'asthme selon GINA ?",
      type: "multiple-choice",
      options: [
        {
          id: "a",
          text: "Une maladie inflammatoire chronique des voies respiratoires caractérisée par une obstruction bronchique réversible",
        },
        {
          id: "b",
          text: "Une maladie infectieuse des bronches avec bronchoconstriction et production excessive de mucus",
        },
        {
          id: "c",
          text: "Une maladie hétérogène caractérisée par une inflammation chronique des voies respiratoires, avec des symptômes variables associés à une limitation du débit expiratoire",
        },
        {
          id: "d",
          text: "Une hyperréactivité bronchique excessive avec obstruction permanente des voies respiratoires",
        },
      ],
      correctAnswer: "c",
      explanation:
        "La définition actuelle de l'asthme selon GINA (Global Initiative for Asthma) met l'accent sur l'hétérogénéité de la maladie, son caractère inflammatoire chronique, la variabilité des symptômes et la limitation variable du débit expiratoire.",
      points: 10,
    },
    {
      id: "q2_ch1",
      text: "Quelle structure n'est PAS présente dans les bronchioles terminales ?",
      type: "multiple-choice",
      options: [
        { id: "a", text: "Muscle lisse" },
        { id: "b", text: "Cartilage" },
        { id: "c", text: "Épithélium" },
        { id: "d", text: "Cellules caliciformes" },
      ],
      correctAnswer: "b",
      explanation:
        "Les bronchioles terminales sont dépourvues de cartilage. Le cartilage est présent dans les bronches plus proximales et offre un support structurel qui empêche leur collapsus. Les bronchioles, dépourvues de cette protection, sont plus susceptibles à la bronchoconstriction excessive en cas d'asthme.",
      points: 10,
    },
    {
      id: "q3_ch1",
      text: "Quel est le mécanisme principal de l'expiration normale au repos ?",
      type: "multiple-choice",
      options: [
        { id: "a", text: "Contraction des muscles intercostaux externes" },
        { id: "b", text: "Contraction du diaphragme" },
        {
          id: "c",
          text: "Relaxation passive des muscles inspiratoires et rappel élastique pulmonaire",
        },
        {
          id: "d",
          text: "Contraction active des muscles intercostaux internes et abdominaux",
        },
      ],
      correctAnswer: "c",
      explanation:
        "Au repos, l'expiration est un phénomène passif qui repose sur la relaxation des muscles inspiratoires (principalement le diaphragme) et sur les forces de rappel élastique des poumons qui tendent à reprendre leur volume de repos après l'étirement de l'inspiration.",
      points: 10,
    },
  ],
};

// Quiz pour le chapitre 2
const chapitre2Quiz: QuizData = {
  questions: [
    {
      id: "q1_ch2",
      text: "Quelle cellule joue un rôle central dans l'inflammation asthmatique ?",
      type: "multiple-choice",
      options: [
        { id: "a", text: "Érythrocytes" },
        { id: "b", text: "Éosinophiles" },
        { id: "c", text: "Hépatocytes" },
        { id: "d", text: "Adipocytes" },
      ],
      correctAnswer: "b",
      explanation:
        "Les éosinophiles sont des cellules inflammatoires clés dans l'asthme, particulièrement dans les formes allergiques. Leur présence en nombre élevé dans les voies respiratoires est caractéristique de l'inflammation asthmatique.",
      points: 10,
    },
    {
      id: "q2_ch2",
      text: "Lequel de ces médiateurs inflammatoires est produit par les mastocytes ?",
      type: "multiple-choice",
      options: [
        { id: "a", text: "Insuline" },
        { id: "b", text: "Histamine" },
        { id: "c", text: "Cortisol" },
        { id: "d", text: "Adrénaline" },
      ],
      correctAnswer: "b",
      explanation:
        "L'histamine est un médiateur inflammatoire majeur libéré par les mastocytes lors de leur dégranulation, provoquant une bronchoconstriction, un œdème muqueux et une augmentation de la sécrétion de mucus.",
      points: 10,
    },
    {
      id: "q3_ch2",
      text: "Quelle cytokine est particulièrement importante dans le recrutement des éosinophiles vers les voies respiratoires ?",
      type: "multiple-choice",
      options: [
        { id: "a", text: "IL-5" },
        { id: "b", text: "INF-γ" },
        { id: "c", text: "TNF-α" },
        { id: "d", text: "IL-10" },
      ],
      correctAnswer: "a",
      explanation:
        "L'interleukine-5 (IL-5) est une cytokine produite principalement par les lymphocytes Th2 qui joue un rôle crucial dans la différenciation, l'activation et le recrutement des éosinophiles vers les sites d'inflammation.",
      points: 10,
    },
    {
      id: "q4_ch2",
      text: "Quel changement structurel caractérise le remodelage des voies respiratoires dans l'asthme chronique ?",
      type: "multiple-choice",
      options: [
        { id: "a", text: "Atrophie du muscle lisse" },
        { id: "b", text: "Réduction des glandes à mucus" },
        { id: "c", text: "Hyperplasie et hypertrophie du muscle lisse" },
        { id: "d", text: "Amincissement de la membrane basale" },
      ],
      correctAnswer: "c",
      explanation:
        "L'hyperplasie (augmentation du nombre) et l'hypertrophie (augmentation de la taille) des cellules du muscle lisse bronchique sont des caractéristiques essentielles du remodelage des voies respiratoires dans l'asthme chronique, contribuant à l'obstruction bronchique et à l'hyperréactivité.",
      points: 10,
    },
    {
      id: "q5_ch2",
      text: "Comment l'épigénétique contribue-t-elle au développement de l'asthme ?",
      type: "multiple-choice",
      options: [
        { id: "a", text: "Par des mutations directes de l'ADN" },
        {
          id: "b",
          text: "Par des modifications de l'expression génique sans altération de la séquence d'ADN",
        },
        { id: "c", text: "Par la création de nouveaux gènes" },
        { id: "d", text: "Par la suppression complète de gènes" },
      ],
      correctAnswer: "b",
      explanation:
        "Les mécanismes épigénétiques modifient l'expression des gènes sans changer la séquence d'ADN, notamment par méthylation de l'ADN, modification des histones et régulation par microARN. Ces changements peuvent être influencés par des facteurs environnementaux et contribuer au développement et à la persistance de l'asthme.",
      points: 10,
    },
  ],
};

// Chapitre 1 : Bases fondamentales
const chapitre1: ModuleSection = {
  id: "chapitre1",
  title: "Bases fondamentales",
  order: 1,
  blocks: [
    {
      id: "intro_c1",
      type: ContentType.TEXT,
      title: "Introduction",
      content: `
        <h2 class="text-xl font-bold mb-3">Bienvenue au premier chapitre</h2>
        <p class="mb-4">Dans ce chapitre, nous allons explorer les bases fondamentales de l'asthme, sa définition moderne, son impact épidémiologique au Maroc ainsi que l'anatomie et la physiologie des voies respiratoires normales.</p>
        <p class="mb-4">Ces connaissances constitueront le socle sur lequel vous pourrez comprendre les mécanismes pathologiques de l'asthme.</p>
      `,
    },
    {
      id: "lecon1_1",
      type: ContentType.TEXT,
      title: "Leçon 1.1: Définition de l'asthme et épidémiologie au Maroc",
      content: `
        <h2 class="text-xl font-bold mb-3">Définition moderne de l'asthme</h2>
        <div class="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
          <p class="italic">Selon les recommandations GINA 2025 (Global Initiative for Asthma), l'asthme est défini comme :</p>
          <p class="font-medium mt-2">"Une maladie hétérogène caractérisée par une inflammation chronique des voies respiratoires, définie par l'histoire de symptômes respiratoires variables tels que sifflements, essoufflement, oppression thoracique et toux, associés à une limitation variable du débit expiratoire."</p>
        </div>

        
        
        <p class="mb-4">Cette définition met en évidence plusieurs caractéristiques clés de l'asthme :</p>
        <ul class="list-disc list-inside space-y-1 mb-6">
          <li><span class="font-medium">Hétérogénéité</span> : L'asthme n'est pas une maladie unique mais regroupe différents phénotypes</li>
          <li><span class="font-medium">Inflammation chronique</span> : Processus inflammatoire persistant même en l'absence de symptômes</li>
          <li><span class="font-medium">Symptômes variables</span> : Intensité et fréquence fluctuantes dans le temps</li>
          <li><span class="font-medium">Limitation réversible</span> : Obstruction bronchique qui peut s'améliorer spontanément ou avec un traitement</li>
        </ul>

        <h3 class="text-lg font-medium mb-2">Épidémiologie Mondiale</h3>
        <p class="mb-4">L'asthme représente un enjeu majeur de santé publique à l'échelle mondiale :</p>
        <ul class="list-disc list-inside space-y-1 mb-6">
          <li>Plus de 350 millions de personnes atteintes dans le monde</li>
          <li>Prévalence en augmentation constante depuis 50 ans</li>
          <li>Première maladie chronique chez l'enfant</li>
          <li>Responsable de plus de 400 000 décès par an</li>
          <li>Impact économique considérable :
            <ul class="list-circle list-inside ml-6">
              <li>Coûts directs (hospitalisations, médicaments)</li>
              <li>Coûts indirects (absentéisme, perte de productivité)</li>
              <li>Estimé à plus de 80 milliards d'euros/an en Europe</li>
            </ul>
          </li>
        </ul>

        <h4 class="font-medium mb-2">Disparités géographiques</h4>
        <ul class="list-disc list-inside space-y-1 mb-6">
          <li>Prévalence variable selon les pays (1-18% de la population)</li>
          <li>Plus élevée dans les pays industrialisés</li>
          <li>En augmentation dans les pays en développement</li>
          <li>Facteurs influençant ces disparités :
            <ul class="list-circle list-inside ml-6">
              <li>Niveau d'urbanisation</li>
              <li>Mode de vie occidental</li>
              <li>Pollution atmosphérique</li>
              <li>Accès aux soins</li>
            </ul>
          </li>
        </ul>
        
        <h3 class="text-lg font-medium mb-2">Épidémiologie au Maroc</h3>
        <p class="mb-4">Au Maroc, l'asthme représente un problème de santé publique majeur :</p>
        <ul class="list-disc list-inside space-y-1 mb-6">
          <li>Prévalence estimée entre 10% et 12% de la population générale</li>
          <li>Plus de 3,5 millions de Marocains souffrent d'asthme</li>
          <li>Prévalence en augmentation, particulièrement dans les zones urbaines</li>
          <li>L'asthme touche 15-20% des enfants d'âge scolaire au Maroc</li>
          <li>Impact économique important : 
            <ul class="list-circle list-inside ml-6">
              <li>Absentéisme scolaire et professionnel</li>
              <li>Coûts directs (hospitalisations, médicaments)</li>
              <li>Coûts indirects (perte de productivité)</li>
            </ul>
          </li>
        </ul>
        
        <h3 class="text-lg font-medium mb-2">Disparités régionales</h3>
        <p class="mb-4">La prévalence de l'asthme varie considérablement selon les régions du Maroc :</p>
        <div class="relative h-64 mb-6 bg-gray-50 rounded-lg overflow-hidden">
          <div class="absolute top-0 left-0 w-full h-full flex items-center justify-center">
            <div class="w-full max-w-lg">
              <div class="flex flex-col space-y-2">
                <div class="flex items-center">
                  <span class="w-24 text-sm">Grand Casablanca</span>
                  <div class="h-6 bg-primary rounded-r" style="width: 75%"></div>
                  <span class="ml-2 text-sm">15%</span>
                </div>
                <div class="flex items-center">
                  <span class="w-24 text-sm">Rabat-Salé</span>
                  <div class="h-6 bg-primary rounded-r" style="width: 70%"></div>
                  <span class="ml-2 text-sm">14%</span>
                </div>
                <div class="flex items-center">
                  <span class="w-24 text-sm">Marrakech</span>
                  <div class="h-6 bg-primary rounded-r" style="width: 65%"></div>
                  <span class="ml-2 text-sm">13%</span>
                </div>
                <div class="flex items-center">
                  <span class="w-24 text-sm">Fès-Meknès</span>
                  <div class="h-6 bg-primary rounded-r" style="width: 55%"></div>
                  <span class="ml-2 text-sm">11%</span>
                </div>
                <div class="flex items-center">
                  <span class="w-24 text-sm">Zones rurales</span>
                  <div class="h-6 bg-primary rounded-r" style="width: 40%"></div>
                  <span class="ml-2 text-sm">8%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <h3 class="text-lg font-medium mb-2">Facteurs spécifiques au contexte marocain</h3>
        <ul class="list-disc list-inside space-y-1 mb-2">
          <li>Pollution atmosphérique croissante dans les grandes villes</li>
          <li>Allergènes locaux spécifiques (pollens d'olivier, amandier, cyprès)</li>
          <li>Habitudes tabagiques avec exposition passive fréquente</li>
          <li>Accès inégal aux soins selon les régions</li>
          <li>Sous-diagnostic et sous-traitement fréquents</li>
        </ul>
      `,
    },
    {
      id: "lecon1_2",
      type: ContentType.TEXT,
      title: "Leçon 1.2: Anatomie et physiologie des voies respiratoires",
      content: `
        <h2 class="text-xl font-bold mb-3">Anatomie des voies respiratoires</h2>
        <p class="mb-4">Le système respiratoire se divise en deux parties principales :</p>
        
        <h3 class="text-lg font-medium mb-2">Voies respiratoires supérieures</h3>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">Nez et fosses nasales</span> : Filtration, humidification et réchauffement de l'air</li>
          <li><span class="font-medium">Pharynx</span> : Carrefour aéro-digestif</li>
          <li><span class="font-medium">Larynx</span> : Protection des voies aériennes et phonation</li>
        </ul>
        
        <h3 class="text-lg font-medium mb-2">Voies respiratoires inférieures</h3>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">Trachée</span> : Conduit cartilagineux reliant le larynx aux bronches</li>
          <li><span class="font-medium">Bronches</span> : Divisions de la trachée pénétrant dans les poumons
            <ul class="list-circle list-inside ml-6">
              <li>Bronches principales (droite et gauche)</li>
              <li>Bronches lobaires</li>
              <li>Bronches segmentaires</li>
            </ul>
          </li>
          <li><span class="font-medium">Bronchioles</span> : Petites voies aériennes sans cartilage
            <ul class="list-circle list-inside ml-6">
              <li>Bronchioles terminales</li>
              <li>Bronchioles respiratoires</li>
            </ul>
          </li>
          <li><span class="font-medium">Alvéoles</span> : Unités fonctionnelles d'échange gazeux</li>
        </ul>
      `,
    },
    {
      id: "diagramme_respir",
      type: ContentType.TEXT,
      title: "Anatomie du système respiratoire",
      content: `
        <div class="flex items-center justify-center mb-4">
          <figure>
            <img
              src="/images/ZCXUQTr.png"
              alt="Anatomie du système respiratoire"
              className="w-full"
            />
            <figcaption class="text-sm text-center mb-2">Ce diagramme illustre l'anatomie du système respiratoire humain.</figcaption>
          </figure>
        </div>
      `,
    },
    {
      id: "histologie",
      type: ContentType.IMAGE,
      title: "Histologie des voies respiratoires normales",
      content: `
        <h3 class="text-lg font-medium mb-2">Structure de la paroi bronchique</h3>
        <p class="mb-4">De l'intérieur vers l'extérieur, on trouve :</p>
        <ol class="list-decimal list-inside space-y-1 mb-4">
          <li><span class="font-medium">Épithélium respiratoire</span> : Épithélium cilié pseudostratifié avec cellules caliciformes</li>
          <li><span class="font-medium">Lamina propria</span> : Tissu conjonctif riche en élastine</li>
          <li><span class="font-medium">Muscle lisse bronchique</span> : Contrôle le calibre des voies aériennes</li>
          <li><span class="font-medium">Cartilage</span> : Maintient la structure des bronches (absent dans les bronchioles)</li>
          <li><span class="font-medium">Adventice</span> : Couche externe de tissu conjonctif</li>
        </ol>

    <div class="flex items-center justify-center mb-4">
      <figure>
      <img 
        src="/images/wIqGwza.png" 
        alt="Structure histologique d'une bronche normale" 
        className="w-full"
      />
        <figcaption class="text-sm text-center mb-2">Structure histologique d'une bronche normale</figcaption>
      </figure>
    </div>

    <h3 class="text-lg font-medium mb-2">Cellules spécialisées des voies respiratoires</h3>
    <ul class="list-disc list-inside space-y-1 mb-4">
      <li><span class="font-medium">Cellules ciliées</span> : Assurent la clairance mucociliaire</li>
      <li><span class="font-medium">Cellules caliciformes</span> : Produisent le mucus</li>
      <li><span class="font-medium">Cellules de Clara</span> : Sécrétion de surfactant et détoxification</li>
      <li><span class="font-medium">Cellules neuroendocrines</span> : Régulation neuro-hormonale</li>
      <li><span class="font-medium">Cellules souches basales</span> : Régénération épithéliale</li>
    </ul>
    `,
      imageUrl: "/images/wp2vIya.png",
    },
    {
      id: "physiologie",
      type: ContentType.TEXT,
      title: "Physiologie respiratoire normale",
      content: `
        <h3 class="text-lg font-medium mb-2">Fonctions du système respiratoire</h3>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">Ventilation</span> : Mouvement de l'air dans et hors des poumons</li>
          <li><span class="font-medium">Échanges gazeux</span> : Transfert d'O₂ et de CO₂ entre l'air et le sang</li>
          <li><span class="font-medium">Protection</span> : Défense contre les agents pathogènes et irritants</li>
          <li><span class="font-medium">Métabolisme</span> : Production de surfactant, conversion d'hormones</li>
        </ul>
        
        <h3 class="text-lg font-medium mb-2">Mécanique ventilatoire</h3>
        <p class="mb-4">La ventilation repose sur des principes mécaniques :</p>
        <ol class="list-decimal list-inside space-y-1 mb-4">
          <li><span class="font-medium">Inspiration</span> : Phénomène actif
            <ul class="list-circle list-inside ml-6">
              <li>Contraction du diaphragme et des muscles intercostaux externes</li>
              <li>Augmentation du volume thoracique</li>
              <li>Diminution de la pression intrathoracique (loi de Boyle)</li>
              <li>Entrée d'air dans les poumons</li>
            </ul>
          </li>
          <li class="mt-2"><span class="font-medium">Expiration</span> : Phénomène passif au repos
            <ul class="list-circle list-inside ml-6">
              <li>Relaxation des muscles inspiratoires</li>
              <li>Forces de rappel élastique des poumons</li>
              <li>Réduction du volume thoracique</li>
              <li>Sortie d'air des poumons</li>
            </ul>
          </li>
        </ol>
        
        <h3 class="text-lg font-medium mb-2">Régulation du tonus bronchique</h3>
        <p class="mb-4">Le calibre des voies aériennes est régulé par :</p>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">Système nerveux autonome</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Système parasympathique (via nerf vague) : bronchoconstricteur</li>
              <li>Système sympathique (récepteurs β2) : bronchodilatateur</li>
            </ul>
          </li>
          <li><span class="font-medium">Médiateurs locaux</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Bronchoconstricteurs : histamine, leucotriènes, prostaglandines</li>
              <li>Bronchodilatateurs : NO, PGE2, neuropeptides</li>
            </ul>
          </li>
          <li><span class="font-medium">Réflexes</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Réflexe d'irritation (toux)</li>
              <li>Réflexe d'étirement (prévention de la surdistension)</li>
            </ul>
          </li>
        </ul>
        
        <h3 class="text-lg font-medium mb-2">Volumes et débits respiratoires</h3>
        <p class="mb-4">Paramètres fonctionnels mesurables par spirométrie :</p>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">Capacité vitale (CV)</span> : Volume maximal expiré après une inspiration maximale</li>
          <li><span class="font-medium">Volume expiratoire maximal par seconde (VEMS)</span> : Volume expiré pendant la première seconde d'une expiration forcée</li>
          <li><span class="font-medium">Rapport VEMS/CV (indice de Tiffeneau)</span> : Indicateur d'obstruction bronchique</li>
          <li><span class="font-medium">Débit expiratoire de pointe (DEP)</span> : Débit maximal atteint lors d'une expiration forcée</li>
        </ul>
      `,
    },
    {
      id: "quiz_chapitre1",
      type: ContentType.QUIZ,
      title: "Quiz : Bases fondamentales",
      content:
        "Testez vos connaissances sur les bases fondamentales de l'asthme avec ce quiz interactif.",
      quizData: chapitre1Quiz,
    },
  ],
};

// Chapitre 2 : Mécanismes inflammatoires
const chapitre2: ModuleSection = {
  id: "chapitre2",
  title: "Mécanismes inflammatoires",
  order: 2,
  blocks: [
    {
      id: "intro_c2",
      type: ContentType.TEXT,
      title: "Introduction",
      content: `
        <h2 class="text-xl font-bold mb-3">Mécanismes inflammatoires de l'asthme</h2>
        <p class="mb-4">Ce chapitre aborde les mécanismes inflammatoires complexes à l'origine de l'asthme. Vous découvrirez les différentes cellules impliquées, les médiateurs qu'elles produisent, et comment cette inflammation chronique entraîne les symptômes caractéristiques de l'asthme.</p>
        <p class="mb-4">Ces connaissances sont essentielles pour comprendre la physiopathologie et les cibles thérapeutiques modernes.</p>
        
        <div class="bg-blue-50 p-4 rounded-md mb-6">
          <h4 class="text-blue-800 font-medium mb-2">Objectifs d'apprentissage</h4>
          <ul class="text-blue-700 list-disc list-inside">
            <li>Comprendre les différents types d'inflammation dans l'asthme</li>
            <li>Identifier les cellules et médiateurs impliqués dans la cascade inflammatoire</li>
            <li>Expliquer le concept de remodelage bronchique</li>
            <li>Comprendre l'hyperréactivité bronchique</li>
          </ul>
        </div>
      `,
    },
    {
      id: "types_inflammation",
      type: ContentType.TEXT,
      title: "Types d'inflammation asthmatique",
      content: `
        <h3 class="text-lg font-medium mb-2">Les différents phénotypes inflammatoires</h3>
        <p class="mb-4">L'asthme présente plusieurs types d'inflammation, regroupés en phénotypes :</p>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Asthme Th2-high</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Éosinophilie marquée</li>
              <li>Niveaux élevés d'IL-4, IL-5, IL-13</li>
              <li>Souvent associé à l'atopie</li>
              <li>Bonne réponse aux corticostéroïdes</li>
              <li>Inclut l'asthme allergique et l'AERD (Aspirin-Exacerbated Respiratory Disease)</li>
            </ul>
          </div>
          
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Asthme Th2-low (non-Th2)</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Neutrophilie plus fréquente</li>
              <li>IL-17, IL-1β, TNF-α impliqués</li>
              <li>Souvent non allergique</li>
              <li>Réponse moindre aux corticostéroïdes</li>
              <li>Inclut l'asthme obèse et l'asthme à neutrophiles</li>
            </ul>
          </div>
        </div>
        
        <p class="mb-4">La distinction entre ces phénotypes est importante car elle influence :</p>
        <ul class="list-disc list-inside space-y-1 mb-6">
          <li>La présentation clinique</li>
          <li>L'évolution de la maladie</li>
          <li>La réponse aux traitements conventionnels</li>
          <li>La sélection des biothérapies ciblées</li>
        </ul>
      `,
    },
    {
      id: "lecon2_1",
      type: ContentType.TEXT,
      title: "Leçon 2.1: Cellules et médiateurs de l'inflammation",
      content: `
        <h2 class="text-xl font-bold mb-3">Cellules inflammatoires dans l'asthme</h2>
        <p class="mb-4">L'inflammation asthmatique implique de nombreuses cellules immunitaires :</p>
        
        <h3 class="text-lg font-medium mb-2">Cellules présentatrices d'antigènes</h3>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">Cellules dendritiques</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Capturent et présentent les allergènes aux lymphocytes T</li>
              <li>Orientent la réponse immunitaire vers un profil Th2</li>
              <li>Expression accrue de récepteurs pour allergènes (DC-SIGN, FcεRI)</li>
            </ul>
          </li>
        </ul>
        
        <h3 class="text-lg font-medium mb-2">Lymphocytes</h3>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">Lymphocytes Th2</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Sécrètent IL-4, IL-5, IL-13</li>
              <li>Orchestrent la réponse allergique</li>
            </ul>
          </li>
          <li><span class="font-medium">Lymphocytes Th17</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Produisent IL-17A, IL-17F, IL-22</li>
              <li>Associés à l'asthme neutrophilique sévère</li>
            </ul>
          </li>
          <li><span class="font-medium">Lymphocytes T régulateurs (Treg)</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Fonction altérée dans l'asthme</li>
              <li>Déficit de contrôle de l'inflammation</li>
            </ul>
          </li>
          <li><span class="font-medium">Lymphocytes B</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Production d'IgE spécifiques des allergènes</li>
              <li>Mémoire immunologique allergique</li>
            </ul>
          </li>
        </ul>
        
        <h3 class="text-lg font-medium mb-2">Granulocytes</h3>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">Éosinophiles</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Cellules caractéristiques de l'asthme allergique</li>
              <li>Libèrent protéines cationiques (MBP, ECP, EDN, EPO)</li>
              <li>Produisent leucotriènes et facteurs de croissance</li>
            </ul>
          </li>
          <li><span class="font-medium">Mastocytes</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Activés par pontage des IgE liées aux récepteurs FcεRI</li>
              <li>Libération d'histamine, prostaglandines, leucotriènes</li>
              <li>Infiltration de la muqueuse et muscle lisse bronchique</li>
            </ul>
          </li>
          <li><span class="font-medium">Neutrophiles</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Prédominants dans certains phénotypes (asthme sévère)</li>
              <li>Libèrent élastase, myéloperoxydase, métalloprotéases</li>
            </ul>
          </li>
        </ul>
        
        <h3 class="text-lg font-medium mb-2">Cellules structurelles</h3>
        <ul class="list-disc list-inside space-y-1 mb-6">
          <li><span class="font-medium">Cellules épithéliales</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Barrière altérée (jonctions serrées défectueuses)</li>
              <li>Sécrètent cytokines pro-inflammatoires (TSLP, IL-25, IL-33)</li>
              <li>Métaplasie des cellules caliciformes</li>
            </ul>
          </li>
          <li><span class="font-medium">Cellules musculaires lisses bronchiques</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Hypertrophie et hyperplasie</li>
              <li>Sécrétion de cytokines et chimiokines</li>
              <li>Hypercontractilité</li>
            </ul>
          </li>
          <li><span class="font-medium">Fibroblastes</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Synthèse accrue de protéines matricielles</li>
              <li>Différenciation en myofibroblastes</li>
              <li>Remodelage de la matrice extracellulaire</li>
            </ul>
          </li>
        </ul>
        
        <h2 class="text-xl font-bold mb-3">Médiateurs de l'inflammation</h2>
        
        <h3 class="text-lg font-medium mb-2">Cytokines</h3>
        <div class="overflow-x-auto mb-6">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cytokine</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Source cellulaire</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rôle dans l'asthme</th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr>
                <td class="px-6 py-4 whitespace-nowrap">IL-4</td>
                <td class="px-6 py-4">Th2, mastocytes, ILC2</td>
                <td class="px-6 py-4">Commutation isotypique vers IgE, différenciation Th2</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="px-6 py-4 whitespace-nowrap">IL-5</td>
                <td class="px-6 py-4">Th2, ILC2, mastocytes</td>
                <td class="px-6 py-4">Maturation et survie des éosinophiles</td>
              </tr>
              <tr>
                <td class="px-6 py-4 whitespace-nowrap">IL-13</td>
                <td class="px-6 py-4">Th2, ILC2</td>
                <td class="px-6 py-4">Hyperplasie des cellules caliciformes, HRB</td>
              </tr>
              <tr class="bg-gray-50">
                <td class="px-6 py-4 whitespace-nowrap">TSLP</td>
                <td class="px-6 py-4">Épithélium bronchique</td>
                <td class="px-6 py-4">Activation des cellules dendritiques, polarisation Th2</td>
              </tr>
              <tr>
                <td class="px-6 py-4 whitespace-nowrap">IL-25/IL-33</td>
                <td class="px-6 py-4">Épithélium, macrophages</td>
                <td class="px-6 py-4">Activation des ILC2, production cytokines Th2</td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <h3 class="text-lg font-medium mb-2">Médiateurs lipidiques</h3>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">Leucotriènes</span> : Puissants bronchoconstricteurs, augmentent perméabilité vasculaire</li>
          <li><span class="font-medium">Prostaglandines</span> : PGD2 (bronchoconstricteur), PGE2 (effets variables)</li>
          <li><span class="font-medium">PAF</span> : Agrégation plaquettaire, bronchospasme, hyperperméabilité vasculaire</li>
        </ul>
        
        <h3 class="text-lg font-medium mb-2">Chimiokines</h3>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">Éotaxine (CCL11)</span> : Recrutement des éosinophiles</li>
          <li><span class="font-medium">RANTES (CCL5)</span> : Attraction des éosinophiles et lymphocytes</li>
          <li><span class="font-medium">IL-8 (CXCL8)</span> : Recrutement des neutrophiles</li>
        </ul>
        
        <h3 class="text-lg font-medium mb-2">Autres médiateurs</h3>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">Histamine</span> : Bronchospasme, œdème muqueux, sécrétion de mucus</li>
          <li><span class="font-medium">Protéases</span> : Dommages tissulaires, activation de récepteurs PAR</li>
          <li><span class="font-medium">Protéines cationiques</span> : Toxicité directe pour l'épithélium</li>
          <li><span class="font-medium">Dérivés réactifs de l'oxygène</span> : Stress oxydatif, dommages cellulaires</li>
        </ul>
      `,
    },
    {
      id: "lecon2_2",
      type: ContentType.TEXT,
      title: "Leçon 2.2: Cascade inflammatoire dans l'asthme",
      content: `
        <h2 class="text-xl font-bold mb-3">Cascade inflammatoire dans l'asthme</h2>
        <p class="mb-4">L'inflammation asthmatique suit une séquence d'événements coordonnés :</p>
        
        <h3 class="text-lg font-medium mb-2">Phase de sensibilisation</h3>
        <ol class="list-decimal list-inside space-y-1 mb-4">
          <li>Pénétration de l'allergène à travers l'épithélium bronchique</li>
          <li>Capture par les cellules dendritiques</li>
          <li>Présentation aux lymphocytes T naïfs</li>
          <li>Différenciation en lymphocytes Th2</li>
          <li>Production d'IL-4 et IL-13 par les Th2</li>
          <li>Différenciation des lymphocytes B en plasmocytes</li>
          <li>Production d'IgE spécifiques de l'allergène</li>
          <li>Fixation des IgE sur les récepteurs FcεRI des mastocytes et basophiles</li>
        </ol>
        
        <h3 class="text-lg font-medium mb-2">Phase précoce (réaction immédiate)</h3>
        <ol class="list-decimal list-inside space-y-1 mb-4">
          <li>Exposition répétée à l'allergène</li>
          <li>Pontage des IgE à la surface des mastocytes</li>
          <li>Dégranulation des mastocytes</li>
          <li>Libération d'histamine, leucotriènes, prostaglandines</li>
          <li>Bronchospasme, œdème muqueux, hypersécrétion de mucus</li>
          <li>Apparition rapide des symptômes (minutes)</li>
        </ol>
        
        <h3 class="text-lg font-medium mb-2">Phase tardive</h3>
        <ol class="list-decimal list-inside space-y-1 mb-4">
          <li>Recrutement de cellules inflammatoires (éosinophiles, lymphocytes T)</li>
          <li>Production de cytokines et chimiokines</li>
          <li>Amplification de l'inflammation</li>
          <li>Exacerbation des symptômes 6-12h après l'exposition initiale</li>
          <li>Durée prolongée (jusqu'à plusieurs jours)</li>
        </ol>
        
        <h3 class="text-lg font-medium mb-2">Inflammation chronique et remodelage</h3>
        <ol class="list-decimal list-inside space-y-1 mb-4">
          <li>Persistance de l'inflammation même en l'absence de symptômes</li>
          <li>Changements structurels des voies respiratoires</li>
          <li>Hyperplasie et hypertrophie du muscle lisse bronchique</li>
          <li>Hyperplasie des cellules caliciformes</li>
          <li>Épaississement de la membrane basale</li>
          <li>Angiogenèse</li>
          <li>Fibrose sous-épithéliale</li>
        </ol>
      `,
    },
    {
      id: "diagramme_inflamm",
      type: ContentType.DIAGRAM,
      title: "Processus inflammatoire dans l'asthme",
      content: "Ce diagramme illustre la cascade inflammatoire dans l'asthme.",
      diagramData: inflammationProcessDiagram,
    },
    {
      id: "simulation_3d",
      type: ContentType.INTERACTIVE,
      title:
        "Simulation interactive 3D: Voyage au cœur d'une bronche asthmatique",
      content: `
        <h3 class="text-lg font-medium mb-2">Simulation interactive</h3>
        <p class="mb-4">Cette simulation vous permet d'explorer une bronche en 3D et d'observer les changements qui se produisent pendant une crise d'asthme.</p>
        
        <div class="bg-white p-6 rounded-lg border shadow-sm mb-6">
          <div class="flex justify-center">
            <img 
              src="/images/3DPoUMg.png" 
              alt="Simulation bronche asthmatique" 
              class="w-full max-w-3xl h-auto rounded-lg"
            />
          </div>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <h4 class="font-medium mb-2">Bronche normale</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Lumière bronchique de diamètre normal</li>
              <li>Épithélium intact avec cils fonctionnels</li>
              <li>Peu de cellules inflammatoires</li>
              <li>Muscle lisse de taille normale</li>
              <li>Clairance mucociliaire efficace</li>
            </ul>
          </div>
          <div>
            <h4 class="font-medium mb-2">Bronche asthmatique</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Rétrécissement de la lumière bronchique</li>
              <li>Œdème de la paroi</li>
              <li>Infiltration par des cellules inflammatoires</li>
              <li>Muscle lisse hypertrophié</li>
              <li>Hypersécrétion de mucus</li>
              <li>Épaississement de la membrane basale</li>
            </ul>
          </div>
        </div>
      `,
    },
    {
      id: "quiz_chapitre2",
      type: ContentType.QUIZ,
      title: "Quiz : Mécanismes inflammatoires",
      content:
        "Testez vos connaissances sur les mécanismes inflammatoires impliqués dans l'asthme.",
      quizData: chapitre2Quiz,
    },
  ],
};

// Quiz pour le chapitre 3
const chapitre3Quiz: QuizData = {
  questions: [
    {
      id: "q1_ch3",
      text: "Quel facteur génétique est le plus fortement associé à l'asthme ?",
      type: "multiple-choice",
      options: [
        { id: "a", text: "Gènes HLA de classe II" },
        { id: "b", text: "Polymorphismes du gène ADAM33" },
        { id: "c", text: "Polymorphismes du récepteur IL-4 (IL4R)" },
        { id: "d", text: "Polymorphismes du gène codant pour la filaggrine" },
      ],
      correctAnswer: "d",
      explanation:
        "Les mutations du gène codant pour la filaggrine, une protéine essentielle à la fonction barrière de l'épithélium, sont fortement associées à l'asthme, particulièrement lorsqu'elles sont combinées à l'eczéma atopique. Ces mutations altèrent la perméabilité cutanée et respiratoire, facilitant la sensibilisation aux allergènes.",
      points: 10,
    },
    {
      id: "q2_ch3",
      text: "Quel facteur environnemental précoce est considéré comme protecteur contre le développement de l'asthme ?",
      type: "multiple-choice",
      options: [
        {
          id: "a",
          text: "L'exposition à une diversité microbienne dans l'enfance",
        },
        { id: "b", text: "L'utilisation fréquente d'antibiotiques" },
        { id: "c", text: "Un environnement domestique très propre" },
        { id: "d", text: "L'exposition au tabagisme passif" },
      ],
      correctAnswer: "a",
      explanation:
        "Selon l'hypothèse hygiéniste, l'exposition précoce à une diversité microbienne (environnement rural, ferme, animaux) stimule le système immunitaire dans une direction non-allergique (Th1). La diminution de cette exposition dans les environnements urbains modernes contribuerait à l'augmentation des maladies allergiques comme l'asthme.",
      points: 10,
    },
    {
      id: "q3_ch3",
      text: "Quel type de pollution atmosphérique est le plus fortement associé aux exacerbations d'asthme ?",
      type: "multiple-choice",
      options: [
        { id: "a", text: "Dioxyde de soufre (SO₂)" },
        { id: "b", text: "Particules fines (PM2.5)" },
        { id: "c", text: "Monoxyde de carbone (CO)" },
        { id: "d", text: "Méthane (CH₄)" },
      ],
      correctAnswer: "b",
      explanation:
        "Les particules fines (PM2.5, diamètre ≤ 2,5 μm) pénètrent profondément dans les poumons et sont fortement associées aux exacerbations d'asthme. Elles provoquent un stress oxydatif, une inflammation des voies respiratoires et une altération de la fonction pulmonaire. Les pics de pollution aux PM2.5 sont corrélés à une augmentation des visites aux urgences pour asthme.",
      points: 10,
    },
    {
      id: "q4_ch3",
      text: "Quelle infection virale est la plus fréquemment impliquée dans les exacerbations d'asthme chez l'enfant ?",
      type: "multiple-choice",
      options: [
        { id: "a", text: "Virus respiratoire syncytial (VRS)" },
        { id: "b", text: "Rhinovirus" },
        { id: "c", text: "Virus influenza" },
        { id: "d", text: "Adénovirus" },
      ],
      correctAnswer: "b",
      explanation:
        "Le rhinovirus est responsable de 60-70% des exacerbations d'asthme associées à une infection virale chez l'enfant. Il altère la fonction barrière épithéliale, induit une production de cytokines pro-inflammatoires et perturbe la réponse immunitaire antivirale, conduisant à une inflammation prolongée et à une hyperréactivité bronchique.",
      points: 10,
    },
  ],
};

// Chapitre 3 : Facteurs de risque et déclenchants
const chapitre3: ModuleSection = {
  id: "chapitre3",
  title: "Facteurs de risque et déclenchants",
  order: 3,
  blocks: [
    {
      id: "intro_c3",
      type: ContentType.TEXT,
      title: "Introduction",
      content: `
        <h2 class="text-xl font-bold mb-3">Facteurs de risque et déclenchants de l'asthme</h2>
        <p class="mb-4">Ce chapitre explore les différents facteurs qui influencent le développement de l'asthme et ceux qui déclenchent les symptômes. Comprendre ces éléments est essentiel pour la prévention et la gestion de la maladie.</p>
        
        <div class="bg-blue-50 p-4 rounded-md mb-6">
          <h4 class="text-blue-800 font-medium mb-2">Objectifs d'apprentissage</h4>
          <ul class="text-blue-700 list-disc list-inside">
            <li>Différencier les facteurs de risque des facteurs déclenchants</li>
            <li>Identifier les principaux facteurs génétiques et environnementaux</li>
            <li>Comprendre le concept d'épigénétique dans l'asthme</li>
            <li>Reconnaître les déclencheurs spécifiques au contexte marocain</li>
          </ul>
        </div>
      `,
    },
    {
      id: "facteurs_risque",
      type: ContentType.TEXT,
      title: "Facteurs de risque de l'asthme",
      content: `
        <h3 class="text-lg font-medium mb-2">Facteurs de risque versus déclenchants</h3>
        <p class="mb-4">Important de distinguer :</p>
        <ul class="list-disc list-inside space-y-1 mb-6">
          <li><span class="font-medium">Facteurs de risque</span> : Augmentent la probabilité de développer l'asthme</li>
          <li><span class="font-medium">Facteurs déclenchants</span> : Provoquent les symptômes chez les personnes déjà asthmatiques</li>
        </ul>
        
        <h3 class="text-lg font-medium mb-2">Facteurs génétiques</h3>
        <p class="mb-4">L'asthme présente une forte composante héréditaire :</p>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li>Risque multiplié par 3 à 4 si un parent est asthmatique</li>
          <li>Risque multiplié par 7 si les deux parents sont asthmatiques</li>
          <li>Concordance plus élevée chez les jumeaux monozygotes que dizygotes</li>
        </ul>
        
        <h4 class="font-medium mb-2">Principaux gènes impliqués :</h4>
        <div class="overflow-x-auto mb-6">
          <table class="min-w-full bg-white border border-gray-200">
            <thead>
              <tr class="bg-primary bg-opacity-10">
                <th class="py-2 px-4 border-b text-left font-medium">Catégorie</th>
                <th class="py-2 px-4 border-b text-left font-medium">Gènes</th>
                <th class="py-2 px-4 border-b text-left font-medium">Effet</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="py-2 px-4 border-b font-medium">Immunité</td>
                <td class="py-2 px-4 border-b">IL4, IL13, IL4RA, STAT6</td>
                <td class="py-2 px-4 border-b">Régulation de l'inflammation de type Th2</td>
              </tr>
              <tr>
                <td class="py-2 px-4 border-b font-medium">Fonction barrière</td>
                <td class="py-2 px-4 border-b">FLG (filaggrine), SPINK5</td>
                <td class="py-2 px-4 border-b">Intégrité de la barrière épithéliale</td>
              </tr>
              <tr>
                <td class="py-2 px-4 border-b font-medium">Fonction pulmonaire</td>
                <td class="py-2 px-4 border-b">ADAM33, ORMDL3</td>
                <td class="py-2 px-4 border-b">Remodelage des voies respiratoires</td>
              </tr>
              <tr>
                <td class="py-2 px-4 border-b font-medium">Réponse aux médicaments</td>
                <td class="py-2 px-4 border-b">ADRB2, CRHR1</td>
                <td class="py-2 px-4 border-b">Sensibilité aux bronchodilatateurs et corticoïdes</td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <h3 class="text-lg font-medium mb-2">Facteurs environnementaux précoces</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Facteurs protecteurs</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Exposition microbienne diverse (hypothèse hygiéniste)</li>
              <li>Vie en milieu rural, contact avec des animaux de ferme</li>
              <li>Allaitement maternel (minimum 3-4 mois)</li>
              <li>Alimentation méditerranéenne pendant la grossesse</li>
              <li>Exposition à certaines infections dans l'enfance</li>
            </ul>
          </div>
          
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Facteurs de risque</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Tabagisme maternel pendant la grossesse</li>
              <li>Exposition précoce aux allergènes et polluants</li>
              <li>Obésité maternelle et infantile</li>
              <li>Utilisation précoce d'antibiotiques</li>
              <li>Naissances par césarienne (microbiome altéré)</li>
            </ul>
          </div>
        </div>
        
        <h3 class="text-lg font-medium mb-2">Épigénétique</h3>
        <p class="mb-4">Les modifications épigénétiques jouent un rôle crucial dans l'asthme :</p>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li>Méthylation de l'ADN et modifications des histones</li>
          <li>Influencées par l'environnement (tabac, pollution, régime)</li>
          <li>Peuvent être transmises aux générations suivantes</li>
          <li>Expliquent partiellement l'augmentation rapide de prévalence</li>
        </ul>
      `,
    },
    {
      id: "facteurs_declenchants",
      type: ContentType.TEXT,
      title: "Facteurs déclenchants",
      content: `
        <h3 class="text-lg font-medium mb-2">Allergènes</h3>
        <p class="mb-4">Particulièrement importants dans l'asthme allergique :</p>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Aéroallergènes intérieurs</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Acariens de la poussière</li>
              <li>Squames d'animaux</li>
              <li>Blattes</li>
              <li>Moisissures intérieures</li>
            </ul>
          </div>
          
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Aéroallergènes extérieurs</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Pollens d'arbres et graminées</li>
              <li>Moisissures extérieures</li>
              <li>Pollens d'ambroisie</li>
            </ul>
          </div>
          
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Allergènes professionnels</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Farine (boulangerie)</li>
              <li>Latex (milieu médical)</li>
              <li>Isocyanates (peintures)</li>
              <li>Produits chimiques divers</li>
            </ul>
          </div>
        </div>
        
        <h3 class="text-lg font-medium mb-2">Infections respiratoires</h3>
        <p class="mb-4">Principal facteur déclenchant des exacerbations :</p>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">Infections virales</span> : 
            <ul class="list-circle list-inside ml-6">
              <li>Rhinovirus (60-70% des exacerbations liées aux virus)</li>
              <li>Virus respiratoire syncytial (VRS)</li>
              <li>Virus influenza et parainfluenza</li>
              <li>Métapneumovirus humain</li>
            </ul>
          </li>
          <li><span class="font-medium">Infections bactériennes</span> : Rôle moins important, mais peuvent aggraver l'asthme</li>
        </ul>
        
        <h3 class="text-lg font-medium mb-2">Pollution atmosphérique</h3>
        <p class="mb-4">Facteur majeur dans les zones urbaines :</p>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">Particules fines (PM2.5, PM10)</span> : Pénètrent profondément dans les poumons</li>
          <li><span class="font-medium">Ozone (O₃)</span> : Plus élevé par temps chaud et ensoleillé</li>
          <li><span class="font-medium">Dioxyde d'azote (NO₂)</span> : Trafic routier, combustion</li>
          <li><span class="font-medium">Dioxyde de soufre (SO₂)</span> : Combustion de combustibles fossiles</li>
        </ul>
      `,
    },
    {
      id: "declenchants_spécifiques",
      type: ContentType.TEXT,
      title: "Déclenchants spécifiques au contexte marocain",
      content: `
        <h3 class="text-lg font-medium mb-2">Allergènes locaux importants</h3>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">Pollens spécifiques</span> : 
            <ul class="list-circle list-inside ml-6">
              <li>Olivier (particulièrement dans le nord et centre)</li>
              <li>Cyprès (répandu dans les jardins urbains)</li>
              <li>Amandier (zones rurales et péri-urbaines)</li>
              <li>Armoise (régions arides)</li>
            </ul>
          </li>
          <li><span class="font-medium">Acariens</span> : Particulièrement répandus dans les régions côtières humides</li>
          <li><span class="font-medium">Moisissures</span> : Problématique dans les habitations anciennes ou humides</li>
        </ul>
        
        <h3 class="text-lg font-medium mb-2">Pollution spécifique</h3>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">Pollution urbaine</span> : Particulièrement sévère à Casablanca, Rabat, Marrakech</li>
          <li><span class="font-medium">Industries phosphatières</span> : Émissions de gaz et particules dans certaines régions</li>
          <li><span class="font-medium">Poussière du Sahara</span> : Épisodes de "chergui" transportant des particules fines</li>
          <li><span class="font-medium">Cuisine traditionnelle</span> : Fumée des fours à bois traditionnels (en milieu rural)</li>
        </ul>
        
        <h3 class="text-lg font-medium mb-2">Facteurs climatiques et saisonniers</h3>
        <p class="mb-4">Le climat marocain influence les exacerbations d'asthme :</p>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">Changements brusques de température</span> : Fréquents en automne et printemps</li>
          <li><span class="font-medium">Humidité côtière</span> : Favorise les acariens et moisissures</li>
          <li><span class="font-medium">Chaleur estivale</span> : Production d'ozone, pollution photochimique</li>
          <li><span class="font-medium">Vents désertiques</span> : Transport de pollens et particules sur de longues distances</li>
        </ul>
        
        <div class="bg-yellow-50 p-4 rounded-md mb-6">
          <h5 class="text-yellow-800 font-medium mb-2">Note clinique</h5>
          <p class="text-yellow-700">
            Au Maroc, on observe une variation saisonnière marquée des admissions pour asthme, avec des pics en 
            automne (septembre-novembre) et au printemps (mars-mai). Ces périodes correspondent aux changements 
            climatiques et aux pics de pollinisation.
          </p>
        </div>
      `,
    },
    {
      id: "prevention",
      type: ContentType.TEXT,
      title: "Prévention et contrôle des facteurs de risque",
      content: `
        <h3 class="text-lg font-medium mb-2">Stratégies de prévention primaire</h3>
        <p class="mb-4">Mesures visant à prévenir l'apparition de l'asthme :</p>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li>Éviter le tabagisme pendant la grossesse et autour des enfants</li>
          <li>Encourager l'allaitement maternel exclusif pendant 4-6 mois</li>
          <li>Limiter l'utilisation précoce d'antibiotiques à large spectre</li>
          <li>Réduire l'exposition aux polluants environnementaux</li>
          <li>Promouvoir une alimentation équilibrée riche en fruits et légumes</li>
        </ul>
        
        <h3 class="text-lg font-medium mb-2">Contrôle des déclenchants</h3>
        <p class="mb-4">Mesures pour réduire l'exposition aux facteurs déclenchants :</p>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Contrôle des allergènes domestiques</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Housses anti-acariens pour matelas et oreillers</li>
              <li>Lavage régulier de la literie à 60°C</li>
              <li>Réduction de l'humidité intérieure (<50%)</li>
              <li>Élimination des moisissures visibles</li>
              <li>Limitation des tapis et moquettes</li>
              <li>Nettoyage régulier avec aspirateur à filtre HEPA</li>
            </ul>
          </div>
          
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Réduction de l'exposition aux polluants</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Éviter l'exposition au tabac</li>
              <li>Utiliser des purificateurs d'air avec filtres HEPA</li>
              <li>Limiter les activités extérieures lors des pics de pollution</li>
              <li>Fermer les fenêtres pendant les périodes de forte pollinisation</li>
              <li>Éviter les produits chimiques irritants (parfums, produits ménagers)</li>
              <li>Porter un masque lors d'activités à risque</li>
            </ul>
          </div>
        </div>
        
        <h3 class="text-lg font-medium mb-2">Recommandations spécifiques au contexte marocain</h3>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li>Suivre les bulletins polliniques et de qualité de l'air (disponibles à Rabat et Casablanca)</li>
          <li>Planifier les activités extérieures tôt le matin, quand les niveaux de pollution sont plus bas</li>
          <li>Rester à l'intérieur lors des épisodes de "chergui" (vent chaud du désert)</li>
          <li>Utiliser des climatiseurs avec filtres propres plutôt que d'ouvrir les fenêtres en été</li>
          <li>Adapter le traitement de fond avant les périodes à risque connu</li>
        </ul>
      `,
    },
    {
      id: "quiz_chapitre3",
      type: ContentType.QUIZ,
      title: "Quiz: Facteurs de risque et déclenchants",
      content:
        "Testez vos connaissances sur les facteurs de risque et déclenchants de l'asthme avec ce quiz interactif.",
      quizData: chapitre3Quiz,
    },
  ],
};

// Quiz pour le chapitre 4 du module 1
const chapitre4Quiz: QuizData = {
  questions: [
    {
      id: "q1_ch4",
      text: "Selon les critères GINA, comment est classifié un asthme avec symptômes diurnes ≥ 1x/jour ?",
      type: "multiple-choice",
      options: [
        { id: "a", text: "Asthme intermittent" },
        { id: "b", text: "Asthme persistant léger" },
        { id: "c", text: "Asthme persistant modéré" },
        { id: "d", text: "Asthme persistant sévère" },
      ],
      correctAnswer: "c",
      explanation:
        "Selon la classification GINA, l'asthme persistant modéré est caractérisé par des symptômes quotidiens (≥ 1 fois par jour), des exacerbations pouvant affecter l'activité et le sommeil, des symptômes nocturnes > 1 fois par semaine, et un VEMS entre 60% et 80% de la valeur prédite.",
      points: 10,
    },
    {
      id: "q2_ch4",
      text: "Quel critère caractérise un asthme sévère non contrôlé ?",
      type: "multiple-choice",
      options: [
        {
          id: "a",
          text: "Nécessite un traitement minimal pour maintenir le contrôle",
        },
        { id: "b", text: "VEMS > 80% de la valeur prédite" },
        {
          id: "c",
          text: "Exacerbations fréquentes malgré un traitement optimal à dose élevée",
        },
        { id: "d", text: "Absence de symptômes nocturnes" },
      ],
      correctAnswer: "c",
      explanation:
        "L'asthme sévère non contrôlé est caractérisé par la persistance des symptômes, des exacerbations fréquentes, une altération de la fonction respiratoire malgré un traitement optimal à dose élevée par corticostéroïdes inhalés associés à un bronchodilatateur à longue durée d'action.",
      points: 10,
    },
    {
      id: "q3_ch4",
      text: "Quelle est la caract0�ristique principale de l'asthme intermittent selon la classification GINA ?",
      type: "multiple-choice",
      options: [
        {
          id: "a",
          text: "Symptômes diurnes > 1 fois par semaine mais < 1 fois par jour",
        },
        { id: "b", text: "Symptômes diurnes ≤ 2 fois par semaine" },
        { id: "c", text: "VEMS < 80% de la valeur prédite" },
        {
          id: "d",
          text: "Utilisation quotidienne de β2-mimétiques de secours",
        },
      ],
      correctAnswer: "b",
      explanation:
        "L'asthme intermittent est caractérisé par des symptômes diurnes ≤ 2 fois par semaine, des symptômes nocturnes ≤ 2 fois par mois, et un VEMS ≥ 80% de la valeur prédite. Il nécessite rarement l'utilisation de β2-mimétiques de secours.",
      points: 10,
    },
    {
      id: "q4_ch4",
      text: "Comment évalue-t-on le niveau de contrôle de l'asthme selon les directives GINA ?",
      type: "multiple-choice",
      options: [
        { id: "a", text: "Uniquement par la mesure du VEMS" },
        { id: "b", text: "Par le nombre d'hospitalisations annuelles" },
        { id: "c", text: "Par la dose de corticoïdes inhalés utilisée" },
        {
          id: "d",
          text: "Par la fréquence des symptômes, l'utilisation de médicaments de secours et la limitation des activités",
        },
      ],
      correctAnswer: "d",
      explanation:
        "Le niveau de contrôle de l'asthme selon GINA s'évalue par : la fréquence des symptômes diurnes et nocturnes, la limitation des activités, l'utilisation de médicaments de secours et les résultats des tests de fonction pulmonaire. On distingue l'asthme bien contrôlé, partiellement contrôlé et non contrôlé.",
      points: 10,
    },
    {
      id: "q5_ch4",
      text: "Qu'est-ce que l'asthme réfractaire ?",
      type: "multiple-choice",
      options: [
        { id: "a", text: "Un asthme qui répond bien aux corticoïdes" },
        {
          id: "b",
          text: "Un asthme qui reste symptomatique malgré l'adhésion à un traitement maximal optimisé",
        },
        { id: "c", text: "Un asthme d'origine exclusivement allergique" },
        {
          id: "d",
          text: "Un asthme qui ne nécessite qu'un traitement intermittent",
        },
      ],
      correctAnswer: "b",
      explanation:
        "L'asthme réfractaire (ou asthme sévère réfractaire) est défini comme un asthme qui reste symptomatique et mal contrôlé malgré une bonne adhérence à un traitement maximal optimisé, incluant des corticostéroïdes inhalés à haute dose plus un bronchodilatateur à longue durée d'action, avec ou sans traitement additionnel.",
      points: 10,
    },
  ],
};

// Module 1: Chapitre 4 - Classification de la sévérité
const chapitre4: ModuleSection = {
  id: "chapitre4",
  title: "Classification de la sévérité et du contrôle",
  order: 4,
  blocks: [
    {
      id: "intro_c4",
      type: ContentType.TEXT,
      title: "Introduction",
      content: `
        <h2 class="text-xl font-bold mb-3">Classification de la sévérité et du contrôle de l'asthme</h2>
        <p class="mb-4">Ce chapitre présente les différentes classifications de l'asthme en fonction de sa sévérité et de son niveau de contrôle, ainsi que les outils d'évaluation validés.</p>
        
        <div class="bg-blue-50 p-4 rounded-md mb-6">
          <h4 class="text-blue-800 font-medium mb-2">Objectifs d'apprentissage</h4>
          <ul class="text-blue-700 list-disc list-inside">
            <li>Comprendre les critères de classification de la sévérité de l'asthme</li>
            <li>Maîtriser les outils d'évaluation du contrôle de l'asthme</li>
            <li>Différencier les notions de sévérité et de contrôle</li>
            <li>Connaître les profils d'asthme sévère et réfractaire</li>
          </ul>
        </div>
      `,
    },
    {
      id: "classification_severite",
      type: ContentType.TEXT,
      title: "Classification de la sévérité",
      content: `
        <h3 class="text-lg font-medium mb-2">Classifications historiques de la sévérité</h3>
        <p class="mb-4">La classification de la sévérité de l'asthme a évolué au fil du temps. Historiquement, le GINA (Global Initiative for Asthma) classifiait l'asthme avant traitement en 4 niveaux :</p>
        
        <div class="overflow-x-auto mb-6">
          <table class="min-w-full bg-white border border-gray-200">
            <thead>
              <tr class="bg-primary bg-opacity-10">
                <th class="py-2 px-4 border-b text-left font-medium">Classification</th>
                <th class="py-2 px-4 border-b text-left font-medium">Symptômes diurnes</th>
                <th class="py-2 px-4 border-b text-left font-medium">Symptômes nocturnes</th>
                <th class="py-2 px-4 border-b text-left font-medium">Fonction respiratoire</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="py-2 px-4 border-b font-medium">Intermittent</td>
                <td class="py-2 px-4 border-b">≤ 2 fois/semaine</td>
                <td class="py-2 px-4 border-b">≤ 2 fois/mois</td>
                <td class="py-2 px-4 border-b">VEMS ≥ 80%<br>Variabilité < 20%</td>
              </tr>
              <tr>
                <td class="py-2 px-4 border-b font-medium">Persistant léger</td>
                <td class="py-2 px-4 border-b">> 2 fois/semaine<br>mais < 1 fois/jour</td>
                <td class="py-2 px-4 border-b">> 2 fois/mois</td>
                <td class="py-2 px-4 border-b">VEMS ≥ 80%<br>Variabilité 20-30%</td>
              </tr>
              <tr>
                <td class="py-2 px-4 border-b font-medium">Persistant modéré</td>
                <td class="py-2 px-4 border-b">Quotidiens</td>
                <td class="py-2 px-4 border-b">> 1 fois/semaine</td>
                <td class="py-2 px-4 border-b">VEMS 60-80%<br>Variabilité > 30%</td>
              </tr>
              <tr>
                <td class="py-2 px-4 border-b font-medium">Persistant sévère</td>
                <td class="py-2 px-4 border-b">Permanents<br>Activité physique limitée</td>
                <td class="py-2 px-4 border-b">Fréquents</td>
                <td class="py-2 px-4 border-b">VEMS < 60%<br>Variabilité > 30%</td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <h3 class="text-lg font-medium mb-2">Évaluation de la sévérité selon GINA 2024</h3>
        <p class="mb-4">GINA définit désormais la sévérité de l'asthme comme une caractéristique intrinsèque de la maladie qui peut être évaluée rétrospectivement après au moins 3-6 mois de traitement optimal. La sévérité est déterminée par l'intensité du traitement requis pour obtenir un bon contrôle :</p>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Asthme léger</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Contrôle obtenu avec les paliers 1-2</li>
              <li>CSI-formotérol à la demande seul</li>
              <li>Ou CSI faible dose quotidien ± SABA</li>
              <li>Représente environ 50-75% des patients</li>
            </ul>
          </div>
          
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Asthme modéré</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Contrôle obtenu avec le palier 3</li>
              <li>CSI-LABA faible dose</li>
              <li>Maintien du contrôle sans exacerbations fréquentes</li>
              <li>Représente 15-25% des patients</li>
            </ul>
          </div>
        </div>
        
        <div class="bg-white rounded-lg border border-gray-200 p-4 mb-6">
          <h4 class="font-medium text-primary mb-2">Asthme sévère</h4>
          <p class="mb-2">Défini par GINA 2024 comme un asthme qui nécessite un traitement de palier 4-5 (CSI-LABA forte dose + autres contrôleurs) pour maintenir le contrôle OU qui reste non contrôlé malgré ce traitement optimal.</p>
          <ul class="list-disc list-inside space-y-1">
            <li>Traitement de fond : CSI-LABA forte dose</li>
            <li>Traitements additionnels : LAMA, anti-leucotriènes</li>
            <li>Biothérapies ciblées selon le phénotype (anti-IgE, anti-IL5/IL5R, anti-IL4R, anti-TSLP)</li>
            <li>Représente 3-10% des patients asthmatiques</li>
            <li>Nécessite une prise en charge dans un centre spécialisé</li>
          </ul>
        </div>
        
        <div class="bg-yellow-50 p-4 rounded-md mb-6">
          <h5 class="text-yellow-800 font-medium mb-2">Important</h5>
          <p class="text-yellow-700">
            La sévérité n'est pas une caractéristique statique et peut évoluer dans le temps. Un asthme initialement sévère 
            peut devenir modéré avec un traitement approprié, et inversement, un asthme léger peut s'aggraver en cas de 
            facteurs déclenchants persistants ou d'évolution naturelle défavorable de la maladie.
          </p>
        </div>
      `,
    },
    {
      id: "evaluation_controle",
      type: ContentType.TEXT,
      title: "Évaluation du contrôle",
      content: `
        <h3 class="text-lg font-medium mb-2">Notion de contrôle de l'asthme</h3>
        <p class="mb-4">Le contrôle de l'asthme reflète l'absence de symptômes et d'impact fonctionnel de la maladie à un moment donné. C'est une notion distincte de la sévérité et qui guide les décisions thérapeutiques immédiates.</p>
        
        <div class="bg-white rounded-lg border border-gray-200 p-4 mb-6">
          <h4 class="font-medium text-primary mb-2">Critères de contrôle selon GINA</h4>
          <p class="mb-2">Sur les 4 dernières semaines, le patient a-t-il :</p>
          <ul class="list-disc list-inside space-y-1">
            <li>Présenté des symptômes diurnes plus de 2 fois par semaine ?</li>
            <li>Été réveillé la nuit à cause de l'asthme ?</li>
            <li>Eu besoin d'un médicament de secours plus de 2 fois par semaine ?</li>
            <li>Présenté une limitation des activités due à l'asthme ?</li>
          </ul>
          <div class="mt-4">
            <p><strong>Asthme bien contrôlé</strong> : Aucun critère présent</p>
            <p><strong>Asthme partiellement contrôlé</strong> : 1-2 critères présents</p>
            <p><strong>Asthme non contrôlé</strong> : 3-4 critères présents</p>
          </div>
        </div>
        
        <h3 class="text-lg font-medium mb-2">Outils d'évaluation standardisés</h3>
        <p class="mb-4">Plusieurs questionnaires validés permettent d'évaluer objectivement le niveau de contrôle :</p>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Asthma Control Test (ACT)</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>5 questions, score total de 5 à 25</li>
              <li>Score ≥ 20 : asthme bien contrôlé</li>
              <li>Score 16-19 : contrôle partiel</li>
              <li>Score ≤ 15 : asthme non contrôlé</li>
              <li>Variation minimale cliniquement significative : 3 points</li>
            </ul>
          </div>
          
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Asthma Control Questionnaire (ACQ)</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>7 questions, score de 0 à 6</li>
              <li>Score < 0,75 : asthme bien contrôlé</li>
              <li>Score 0,75-1,5 : zone grise</li>
              <li>Score > 1,5 : asthme non contrôlé</li>
              <li>Existe en versions simplifiées : ACQ-6, ACQ-5</li>
            </ul>
          </div>
        </div>
        
        <h3 class="text-lg font-medium mb-2">Facteurs influençant le contrôle</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <h4 class="font-medium text-primary mb-2">Facteurs liés au patient</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Adhérence au traitement</li>
              <li>Technique d'inhalation</li>
              <li>Comorbidités (rhinosinusite, RGO, obésité)</li>
              <li>Exposition persistante aux allergènes</li>
              <li>Tabagisme</li>
              <li>Faible niveau socio-économique</li>
            </ul>
          </div>
          
          <div>
            <h4 class="font-medium text-primary mb-2">Facteurs liés à la maladie</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Phénotype d'asthme</li>
              <li>Sévérité intrinsèque</li>
              <li>Résistance aux corticoïdes</li>
              <li>Inflammation persistante</li>
              <li>Remodelage bronchique avancé</li>
            </ul>
          </div>
        </div>
      `,
    },
    {
      id: "asthme_severe",
      type: ContentType.TEXT,
      title: "Asthme sévère et réfractaire",
      content: `
        <h3 class="text-lg font-medium mb-2">Définition de l'asthme sévère</h3>
        <p class="mb-4">Selon l'ERS/ATS (European Respiratory Society/American Thoracic Society), l'asthme sévère est défini comme :</p>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li>Asthme qui nécessite un traitement de niveaux 4-5 selon GINA (CSI à forte dose + LABA ou autre contrôleur additionnel) pour maintenir le contrôle</li>
          <li>OU asthme qui reste "non contrôlé" malgré ce niveau de traitement</li>
        </ul>
        
        <h3 class="text-lg font-medium mb-2">Asthme sévère réfractaire</h3>
        <p class="mb-4">L'asthme sévère réfractaire est défini comme un asthme qui remplit les critères d'asthme sévère après avoir éliminé :</p>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li>Les diagnostics alternatifs ou comorbidités non traitées</li>
          <li>La mauvaise technique d'inhalation</li>
          <li>La mauvaise adhérence au traitement</li>
          <li>L'exposition persistante à des facteurs déclenchants</li>
        </ul>
        
        <h3 class="text-lg font-medium mb-2">Phénotypes de l'asthme sévère</h3>
        <div class="overflow-x-auto mb-6">
          <table class="min-w-full bg-white border border-gray-200">
            <thead>
              <tr class="bg-primary bg-opacity-10">
                <th class="py-2 px-4 border-b text-left font-medium">Phénotype</th>
                <th class="py-2 px-4 border-b text-left font-medium">Caractéristiques</th>
                <th class="py-2 px-4 border-b text-left font-medium">Biomarqueurs</th>
                <th class="py-2 px-4 border-b text-left font-medium">Traitements ciblés</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="py-2 px-4 border-b font-medium">Asthme éosinophilique T2-high</td>
                <td class="py-2 px-4 border-b">Début tardif<br>Souvent non allergique<br>Exacerbations fréquentes</td>
                <td class="py-2 px-4 border-b">Éosinophiles sanguins élevés<br>FeNO élevé<br>Périostine élevée</td>
                <td class="py-2 px-4 border-b">Anti-IL5 (Mepolizumab, Reslizumab)<br>Anti-IL5R (Benralizumab)<br>Anti-IL4/13 (Dupilumab)</td>
              </tr>
              <tr>
                <td class="py-2 px-4 border-b font-medium">Asthme allergique T2-high</td>
                <td class="py-2 px-4 border-b">Début précoce<br>Atopie/allergies<br>Sensibilité aux aéroallergènes</td>
                <td class="py-2 px-4 border-b">IgE totales élevées<br>Tests cutanés positifs<br>Parfois éosinophilie</td>
                <td class="py-2 px-4 border-b">Anti-IgE (Omalizumab)<br>Anti-IL4/13 (Dupilumab)</td>
              </tr>
              <tr>
                <td class="py-2 px-4 border-b font-medium">Asthme non-T2</td>
                <td class="py-2 px-4 border-b">Obésité<br>Neutrophilique<br>Pauci-granulocytaire<br>Tabagisme</td>
                <td class="py-2 px-4 border-b">Absence de biomarqueurs T2<br>Parfois IL-17, TNF-α</td>
                <td class="py-2 px-4 border-b">Macrolides<br>Thermoplastie bronchique<br>Perte de poids</td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <h3 class="text-lg font-medium mb-2">Impact de l'asthme sévère</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Impact médical</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Exacerbations fréquentes et graves</li>
              <li>Hospitalisations et passages aux urgences</li>
              <li>Mortalité accrue</li>
              <li>Effets secondaires des traitements (corticoïdes oraux)</li>
              <li>Déclin accéléré de la fonction pulmonaire</li>
            </ul>
          </div>
          
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Impact sur la qualité de vie</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Limitation importante des activités quotidiennes</li>
              <li>Absentéisme professionnel/scolaire</li>
              <li>Trouble du sommeil</li>
              <li>Trouble anxio-dépressif</li>
              <li>Isolement social</li>
              <li>Coût économique élevé</li>
            </ul>
          </div>
        </div>
        
        <div class="bg-blue-50 p-4 rounded-md mb-6">
          <h5 class="text-blue-800 font-medium mb-2">Point clé</h5>
          <p class="text-blue-700">
            L'identification précise des patients souffrant d'asthme sévère réfractaire et leur phénotypage sont 
            essentiels pour proposer un traitement personnalisé, notamment par biothérapies ciblées. Ces patients 
            devraient être adressés à des centres spécialisés pour une prise en charge optimale.
          </p>
        </div>
      `,
    },
    {
      id: "evaluation_pratique",
      type: ContentType.TEXT,
      title: "Évaluation en pratique clinique",
      content: `
        <h3 class="text-lg font-medium mb-2">Approche intégrée de l'évaluation</h3>
        <p class="mb-4">En pratique clinique, l'évaluation de l'asthme doit intégrer plusieurs dimensions :</p>
        
        <div class="overflow-x-auto mb-6">
          <table class="min-w-full bg-white border border-gray-200">
            <thead>
              <tr class="bg-primary bg-opacity-10">
                <th class="py-2 px-4 border-b text-left font-medium">Dimension</th>
                <th class="py-2 px-4 border-b text-left font-medium">Outils d'évaluation</th>
                <th class="py-2 px-4 border-b text-left font-medium">Fréquence recommandée</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="py-2 px-4 border-b font-medium">Contrôle symptomatique</td>
                <td class="py-2 px-4 border-b">Questionnaires ACT/ACQ<br>Critères GINA<br>Journal des symptômes</td>
                <td class="py-2 px-4 border-b">À chaque consultation<br>(3-6 mois)</td>
              </tr>
              <tr>
                <td class="py-2 px-4 border-b font-medium">Fonction respiratoire</td>
                <td class="py-2 px-4 border-b">Spirométrie<br>DEP (débit expiratoire de pointe)</td>
                <td class="py-2 px-4 border-b">Au moins 1 fois/an<br>En cas d'exacerbation</td>
              </tr>
              <tr>
                <td class="py-2 px-4 border-b font-medium">Exacerbations</td>
                <td class="py-2 px-4 border-b">Nombre d'exacerbations<br>Sévérité des exacerbations</td>
                <td class="py-2 px-4 border-b">Revue rétrospective annuelle</td>
              </tr>
              <tr>
                <td class="py-2 px-4 border-b font-medium">Effets indésirables</td>
                <td class="py-2 px-4 border-b">Examen clinique<br>Questionnaire ciblé<br>Adhérence au traitement</td>
                <td class="py-2 px-4 border-b">À chaque consultation</td>
              </tr>
              <tr>
                <td class="py-2 px-4 border-b font-medium">Satisfaction du patient</td>
                <td class="py-2 px-4 border-b">Qualité de vie (AQLQ)<br>Satisfaction du traitement</td>
                <td class="py-2 px-4 border-b">Annuellement ou<br>à chaque changement</td>
              </tr>
              <tr>
                <td class="py-2 px-4 border-b font-medium">Facteurs de risque modifiables</td>
                <td class="py-2 px-4 border-b">Technique d'inhalation<br>Exposition aux déclencheurs<br>Comorbidités</td>
                <td class="py-2 px-4 border-b">Régulièrement</td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <h3 class="text-lg font-medium mb-2">Décisions thérapeutiques basées sur le contrôle</h3>
        <p class="mb-4">L'approche par paliers thérapeutiques selon GINA est guidée par le niveau de contrôle :</p>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Asthme bien contrôlé</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Maintenir le traitement actuel</li>
              <li>Envisager une réduction après 3 mois</li>
              <li>Réévaluation à 3-6 mois</li>
            </ul>
          </div>
          
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Asthme partiellement contrôlé</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Vérifier l'adhérence et la technique</li>
              <li>Éliminer les facteurs aggravants</li>
              <li>Augmenter d'un palier si nécessaire</li>
              <li>Réévaluation à 1-3 mois</li>
            </ul>
          </div>
          
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Asthme non contrôlé</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Augmenter d'un ou deux paliers</li>
              <li>Corticothérapie orale courte si besoin</li>
              <li>Considérer une référence spécialisée</li>
              <li>Réévaluation à 2-4 semaines</li>
            </ul>
          </div>
        </div>
        
        <div class="bg-yellow-50 p-4 rounded-md mb-6">
          <h5 class="text-yellow-800 font-medium mb-2">En pratique</h5>
          <p class="text-yellow-700 mb-2">
            Toute modification thérapeutique doit être suivie d'une réévaluation du contrôle après un délai approprié.
            Si l'asthme reste non contrôlé malgré un traitement optimal à haute dose (palier 4-5), des investigations
            complémentaires sont nécessaires pour :
          </p>
          <ul class="text-yellow-700 list-disc list-inside space-y-1">
            <li>Confirmer le diagnostic d'asthme</li>
            <li>Identifier les comorbidités</li>
            <li>Vérifier l'adhérence thérapeutique</li>
            <li>Éliminer les facteurs d'aggravation persistants</li>
            <li>Phénotyper l'asthme pour orienter vers des traitements ciblés</li>
          </ul>
        </div>
      `,
    },
    {
      id: "quiz_chapitre4",
      type: ContentType.QUIZ,
      title: "Quiz: Classification de la sévérité et du contrôle",
      content:
        "Testez vos connaissances sur la classification de la sévérité et l'évaluation du contrôle de l'asthme.",
      quizData: chapitre4Quiz,
    },
  ],
};

// Module 1: Contenu des modules
// Quiz pour le module 2 (Diagnostic clinique)
const m2_chapitre1Quiz: QuizData = {
  questions: [
    {
      id: "q1_m2ch1",
      text: "Quel symptôme n'est PAS caractéristique de l'asthme ?",
      type: "multiple-choice",
      options: [
        { id: "a", text: "Toux, particulièrement la nuit" },
        { id: "b", text: "Sifflements expiratoires" },
        { id: "c", text: "Oppression thoracique" },
        { id: "d", text: "Douleur thoracique intense et brutale" },
      ],
      correctAnswer: "d",
      explanation:
        "La douleur thoracique intense et brutale n'est pas caractéristique de l'asthme mais plutôt d'autres affections comme l'embolie pulmonaire ou le pneumothorax. Les symptômes typiques de l'asthme sont les sifflements expiratoires, la toux (souvent nocturne ou à l'effort), l'oppression thoracique et la dyspnée.",
      points: 10,
    },
    {
      id: "q2_m2ch1",
      text: "Quelle caractéristique des symptômes est typique de l'asthme ?",
      type: "multiple-choice",
      options: [
        { id: "a", text: "Permanence sans fluctuation" },
        { id: "b", text: "Variabilité dans le temps et en intensité" },
        { id: "c", text: "Survenue uniquement diurne" },
        { id: "d", text: "Absence de facteurs déclenchants identifiables" },
      ],
      correctAnswer: "b",
      explanation:
        "La variabilité des symptômes dans le temps et en intensité est une caractéristique clé de l'asthme. Les symptômes peuvent fluctuer au cours d'une même journée, d'un jour à l'autre ou de façon saisonnière. Cette variabilité est souvent reliée à des facteurs déclenchants spécifiques comme l'exposition aux allergènes, l'effort, les infections respiratoires, etc.",
      points: 10,
    },
  ],
};

const m2_chapitre2Quiz: QuizData = {
  questions: [
    {
      id: "q1_m2ch2",
      text: "Quel est le test de première intention pour confirmer le diagnostic d'asthme ?",
      type: "multiple-choice",
      options: [
        { id: "a", text: "Test cutané allergologique" },
        { id: "b", text: "Radiographie thoracique" },
        { id: "c", text: "Spirométrie avec test de réversibilité" },
        { id: "d", text: "Dosage des IgE totales" },
      ],
      correctAnswer: "c",
      explanation:
        "La spirométrie avec test de réversibilité (après administration d'un bronchodilatateur) est le test de première intention pour confirmer le diagnostic d'asthme. Elle permet d'objectiver l'obstruction bronchique et sa réversibilité, caractéristiques de l'asthme. Une amélioration du VEMS ≥ 12% et ≥ 200 ml après bronchodilatateur est évocatrice d'asthme.",
      points: 10,
    },
    {
      id: "q2_m2ch2",
      text: "Quelle valeur spirométrique est diminuée dans l'asthme ?",
      type: "multiple-choice",
      options: [
        { id: "a", text: "La capacité pulmonaire totale (CPT)" },
        { id: "b", text: "Le rapport VEMS/CVF" },
        { id: "c", text: "Le volume résiduel (VR)" },
        { id: "d", text: "La capacité résiduelle fonctionnelle (CRF)" },
      ],
      correctAnswer: "b",
      explanation:
        "Le rapport VEMS/CVF (aussi appelé indice de Tiffeneau) est diminué dans l'asthme, ce qui traduit une obstruction bronchique. Ce rapport est normalement supérieur à 0,7 (ou 70%) chez l'adulte. Dans l'asthme, cette diminution est réversible après administration d'un bronchodilatateur, contrairement à la BPCO où l'obstruction est peu ou pas réversible.",
      points: 10,
    },
  ],
};

// Module 2 : Diagnostic clinique
const m2_chapitre1: ModuleSection = {
  id: "m2_chapitre1",
  title: "Symptômes et présentation clinique",
  order: 1,
  blocks: [
    {
      id: "m2_intro_c1",
      type: ContentType.TEXT,
      title: "Introduction",
      content: `
        <h2 class="text-xl font-bold mb-3">Symptômes et présentation clinique de l'asthme</h2>
        <p class="mb-4">Ce chapitre explore les différentes manifestations cliniques de l'asthme, leur variabilité et leur impact sur le diagnostic.</p>
        
        <div class="bg-blue-50 p-4 rounded-md mb-6">
          <h4 class="text-blue-800 font-medium mb-2">Objectifs d'apprentissage</h4>
          <ul class="text-blue-700 list-disc list-inside">
            <li>Reconnaître les symptômes cardinaux de l'asthme</li>
            <li>Comprendre la variabilité de la présentation clinique</li>
            <li>Identifier les manifestations atypiques</li>
            <li>Connaître les particularités selon l'âge du patient</li>
          </ul>
        </div>
      `,
    },
    {
      id: "m2_symptomes_cardinaux",
      type: ContentType.TEXT,
      title: "Symptômes cardinaux de l'asthme",
      content: `
        <h3 class="text-lg font-medium mb-2">Les quatre symptômes cardinaux</h3>
        <p class="mb-4">L'asthme se caractérise par quatre symptômes principaux :</p>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Dyspnée</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Sensation de manque d'air, d'essoufflement</li>
              <li>Souvent décrite comme "respiration difficile"</li>
              <li>Peut survenir au repos ou être déclenchée par l'effort</li>
              <li>Intensité variable d'un simple essoufflement à une détresse respiratoire</li>
            </ul>
          </div>
          
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Sifflements expiratoires (wheezing)</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Son aigu et musical produit lors de l'expiration</li>
              <li>Résulte du passage de l'air dans les bronches rétrécies</li>
              <li>Audible à l'oreille nue ou au stéthoscope</li>
              <li>Parfois absents dans l'asthme très sévère (silent chest)</li>
            </ul>
          </div>
          
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Toux</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Souvent sèche et irritative</li>
              <li>Typiquement nocturne ou tôt le matin</li>
              <li>Survenant après l'effort ou l'exposition au froid</li>
              <li>Parfois le seul symptôme (asthme à toux variante)</li>
            </ul>
          </div>
          
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Oppression thoracique</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Sensation de serrement ou de poids sur la poitrine</li>
              <li>Souvent décrite comme "avoir une ceinture serrée"</li>
              <li>Peut être confondue avec des douleurs cardiaques</li>
              <li>Aggravée par l'effort, le stress ou les infections</li>
            </ul>
          </div>
        </div>
        
        <h3 class="text-lg font-medium mb-2">Caractéristiques des symptômes</h3>
        <ul class="list-disc list-inside space-y-1 mb-6">
          <li><span class="font-medium">Variabilité</span> : Fluctuation en intensité et dans le temps</li>
          <li><span class="font-medium">Paroxystiques</span> : Survenue d'épisodes aigus (crises)</li>
          <li><span class="font-medium">Réversibilité</span> : Amélioration spontanée ou après traitement</li>
          <li><span class="font-medium">Récurrence</span> : Tendance à se répéter dans des circonstances similaires</li>
          <li><span class="font-medium">Déclenchement</span> : Provoqués par des facteurs identifiables</li>
        </ul>
      `,
    },
    {
      id: "m2_variabilite",
      type: ContentType.TEXT,
      title: "Variabilité de la présentation clinique",
      content: `
        <h3 class="text-lg font-medium mb-2">Patterns temporels</h3>
        <p class="mb-4">Les symptômes de l'asthme peuvent suivre différents schémas temporels :</p>
        <ol class="list-decimal list-inside space-y-1 mb-4">
          <li><span class="font-medium">Variabilité circadienne</span> : Aggravation nocturne ou matinale précoce
            <ul class="list-circle list-inside ml-6">
              <li>Liée aux rythmes circadiens des médiateurs inflammatoires</li>
              <li>Fluctuation du tonus vagal et des catécholamines</li>
              <li>Position couchée favorisant le reflux gastro-œsophagien</li>
            </ul>
          </li>
          <li><span class="font-medium">Variabilité saisonnière</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Liée à l'exposition aux allergènes saisonniers (pollens)</li>
              <li>Infections respiratoires plus fréquentes en automne/hiver</li>
              <li>Pollution atmosphérique (ozone) plus élevée en été</li>
            </ul>
          </li>
          <li><span class="font-medium">Asthme intermittent</span> : Périodes symptomatiques alternant avec des périodes asymptomatiques</li>
          <li><span class="font-medium">Asthme persistant</span> : Symptômes présents de façon continue avec des exacerbations</li>
        </ol>
        
        <h3 class="text-lg font-medium mb-2">Intensité des symptômes</h3>
        <p class="mb-4">La sévérité des symptômes peut varier considérablement :</p>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">Symptômes légers</span> : N'affectent pas les activités quotidiennes</li>
          <li><span class="font-medium">Symptômes modérés</span> : Perturbent certaines activités</li>
          <li><span class="font-medium">Symptômes sévères</span> : Limitent significativement les activités quotidiennes</li>
          <li><span class="font-medium">Exacerbations</span> : Épisodes d'aggravation aiguë pouvant nécessiter une prise en charge urgente</li>
        </ul>
      `,
    },
    {
      id: "m2_manifestations_atypiques",
      type: ContentType.TEXT,
      title: "Manifestations atypiques de l'asthme",
      content: `
        <h3 class="text-lg font-medium mb-2">Formes atypiques</h3>
        <p class="mb-4">L'asthme peut parfois se présenter sous des formes moins caractéristiques :</p>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Asthme à toux variante</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>La toux comme symptôme prédominant ou unique</li>
              <li>Absence de wheezing audible</li>
              <li>Souvent nocturne et non productive</li>
              <li>Peut être confondue avec une bronchite chronique</li>
              <li>Diagnostic confirmé par test thérapeutique ou mesure de l'hyperréactivité bronchique</li>
            </ul>
          </div>
          
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Asthme d'effort</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Symptômes déclenchés exclusivement par l'activité physique</li>
              <li>Survenue typique 5-10 minutes après l'effort</li>
              <li>Plus fréquent par temps froid et sec</li>
              <li>Certains sports plus asthmogènes (natation, course à pied)</li>
              <li>Peut être isolé ou associé à un asthme classique</li>
            </ul>
          </div>
          
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Asthme professionnel</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Symptômes en relation avec l'exposition professionnelle</li>
              <li>Amélioration pendant les congés et les weekends</li>
              <li>Aggravation progressive avec l'exposition continue</li>
              <li>Peut évoluer vers un asthme persistant même après éviction</li>
              <li>Nécessite une investigation spécifique (tests de provocation)</li>
            </ul>
          </div>
          
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Dyspnée sifflante du nourrisson</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Épisodes récurrents de sifflements avant 3 ans</li>
              <li>Souvent déclenchés par infections virales</li>
              <li>Distinction difficile avec l'asthme du petit enfant</li>
              <li>Évolution variable : résolution spontanée ou persistance</li>
              <li>Facteurs de risque d'asthme : atopie familiale, eczéma, allergies alimentaires</li>
            </ul>
          </div>
        </div>
        
        <h3 class="text-lg font-medium mb-2">Syndromes associés</h3>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">Syndrome d'hyperventilation</span> : Peut coexister et compliquer le diagnostic</li>
          <li><span class="font-medium">Dysfonction des cordes vocales</span> : Peut mimer ou coexister avec l'asthme</li>
          <li><span class="font-medium">ABPA</span> (Aspergillose broncho-pulmonaire allergique) : Asthme associé à une hypersensibilité à Aspergillus</li>
          <li><span class="font-medium">Maladie de Churg-Strauss</span> : Asthme associé à une vascularite et une hyperéosinophilie</li>
        </ul>
      `,
    },
    {
      id: "m2_particularites_age",
      type: ContentType.TEXT,
      title: "Particularités selon l'âge",
      content: `
        <h3 class="text-lg font-medium mb-2">Asthme du nourrisson et du petit enfant</h3>
        <p class="mb-4">Les manifestations cliniques varient selon l'âge :</p>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">Nourrisson (< 2 ans)</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Toux récurrente, respiration sifflante</li>
              <li>Difficultés alimentaires, essoufflement</li>
              <li>Épisodes souvent déclenchés par infections virales</li>
              <li>Diagnostic différentiel avec bronchiolite</li>
            </ul>
          </li>
          <li><span class="font-medium">Enfant d'âge préscolaire (2-5 ans)</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Toux nocturne, essoufflement à l'effort</li>
              <li>Sifflements plus clairement audibles</li>
              <li>Infections respiratoires comme déclencheurs fréquents</li>
              <li>Début de sensibilisation allergique évidente</li>
            </ul>
          </li>
          <li><span class="font-medium">Enfant d'âge scolaire (> 5 ans)</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Tableau clinique proche de l'adulte</li>
              <li>Meilleure expression des symptômes</li>
              <li>Mesures de la fonction respiratoire réalisables</li>
              <li>Allergènes comme déclencheurs fréquents</li>
            </ul>
          </li>
        </ul>
        
        <h3 class="text-lg font-medium mb-2">Asthme de l'adulte</h3>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li>Tableau clinique classique avec les 4 symptômes cardinaux</li>
          <li>Distinction entre asthme de novo et asthme persistant depuis l'enfance</li>
          <li>Asthme professionnel plus fréquent</li>
          <li>Comorbidités impactant la symptomatologie (RGO, sinusite, obésité)</li>
        </ul>
        
        <h3 class="text-lg font-medium mb-2">Asthme du sujet âgé</h3>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li>Sous-diagnostic fréquent (confusion avec BPCO, insuffisance cardiaque)</li>
          <li>Perception des symptômes parfois diminuée</li>
          <li>Présentation plus sévère, moins réversible</li>
          <li>Comorbidités multiples compliquant le tableau</li>
          <li>Interactions médicamenteuses plus fréquentes</li>
        </ul>
        
        <div class="bg-yellow-50 p-4 rounded-md mb-6">
          <h5 class="text-yellow-800 font-medium mb-2">Point important</h5>
          <p class="text-yellow-700">
            Le diagnostic d'asthme est avant tout clinique, particulièrement chez l'enfant de moins de 5 ans où 
            les explorations fonctionnelles respiratoires sont difficiles à réaliser. La variabilité et la récurrence
            des symptômes, ainsi que leur réversibilité spontanée ou sous traitement, sont des éléments clés du diagnostic.
          </p>
        </div>
      `,
    },
    {
      id: "m2_quiz_chapitre1",
      type: ContentType.QUIZ,
      title: "Quiz: Symptômes et présentation clinique",
      content:
        "Testez vos connaissances sur les symptômes et la présentation clinique de l'asthme.",
      quizData: m2_chapitre1Quiz,
    },
  ],
};

const m2_chapitre2: ModuleSection = {
  id: "m2_chapitre2",
  title: "Explorations et critères diagnostiques",
  order: 2,
  blocks: [
    {
      id: "m2_intro_c2",
      type: ContentType.TEXT,
      title: "Introduction",
      content: `
        <h2 class="text-xl font-bold mb-3">Explorations et critères diagnostiques de l'asthme</h2>
        <p class="mb-4">Ce chapitre présente les différentes méthodes d'exploration fonctionnelle et paraclinique permettant de confirmer le diagnostic d'asthme, ainsi que les critères diagnostiques actuellement recommandés.</p>
        
        <div class="bg-blue-50 p-4 rounded-md mb-6">
          <h4 class="text-blue-800 font-medium mb-2">Objectifs d'apprentissage</h4>
          <ul class="text-blue-700 list-disc list-inside">
            <li>Maîtriser les techniques d'exploration fonctionnelle respiratoire dans l'asthme</li>
            <li>Comprendre l'interprétation des résultats spirométriques</li>
            <li>Connaître les tests complémentaires de diagnostic</li>
            <li>Intégrer l'ensemble des données pour établir un diagnostic</li>
          </ul>
        </div>
      `,
    },
    {
      id: "m2_explorations_fonctionnelles",
      type: ContentType.TEXT,
      title: "Explorations fonctionnelles respiratoires",
      content: `
        <h3 class="text-lg font-medium mb-2">Spirométrie</h3>
        <p class="mb-4">La spirométrie est l'examen de première intention pour confirmer le diagnostic d'asthme :</p>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <h4 class="font-medium text-primary mb-2">Paramètres mesurés</h4>
            <ul class="list-disc list-inside space-y-1">
              <li><span class="font-medium">CVF</span> (Capacité Vitale Forcée) : Volume maximal expiré avec effort maximal</li>
              <li><span class="font-medium">VEMS</span> (Volume Expiratoire Maximal en 1 Seconde) : Volume expiré pendant la première seconde</li>
              <li><span class="font-medium">Rapport VEMS/CVF</span> (Indice de Tiffeneau) : Normalement > 0,7 chez l'adulte</li>
              <li><span class="font-medium">DEM25-75</span> : Débit expiratoire moyen entre 25% et 75% de la CVF</li>
            </ul>
          </div>
          
          <div>
            <h4 class="font-medium text-primary mb-2">Critères d'obstruction bronchique</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>VEMS/CVF < 0,7 (ou < limite inférieure de la normale)</li>
              <li>VEMS < 80% de la valeur prédite</li>
              <li>DEM25-75 souvent diminué précocement</li>
              <li>Variabilité du DEP > 20% sur 2 semaines</li>
            </ul>
          </div>
        </div>
        
        <h3 class="text-lg font-medium mb-2">Test de réversibilité</h3>
        <p class="mb-4">Élément clé du diagnostic de l'asthme :</p>
        <ol class="list-decimal list-inside space-y-1 mb-4">
          <li>Spirométrie de base</li>
          <li>Administration d'un bronchodilatateur à courte durée d'action (400 μg de salbutamol)</li>
          <li>Spirométrie 15 minutes après</li>
          <li>Critères de réversibilité :
            <ul class="list-circle list-inside ml-6">
              <li>Augmentation du VEMS ≥ 12% et ≥ 200 ml par rapport à la valeur de base</li>
              <li>Ou augmentation de 20% du DEP</li>
            </ul>
          </li>
        </ol>
        
        <div class="bg-white rounded-lg border border-gray-200 p-4 mb-6">
          <h4 class="font-medium text-primary mb-2">Réversibilité négative n'exclut pas l'asthme</h4>
          <p class="mb-2">Un test de réversibilité négatif n'exclut pas le diagnostic d'asthme car :</p>
          <ul class="list-disc list-inside space-y-1">
            <li>Le patient peut être asymptomatique le jour du test</li>
            <li>La fonction respiratoire peut être normale au moment de l'examen</li>
            <li>Le patient peut avoir pris un bronchodilatateur avant le test</li>
            <li>Une inflammation chronique peut diminuer la réversibilité immédiate</li>
          </ul>
        </div>
      `,
    },
    {
      id: "m2_tests_complementaires",
      type: ContentType.TEXT,
      title: "Tests diagnostiques complémentaires",
      content: `
        <h3 class="text-lg font-medium mb-2">Mesure de l'hyperréactivité bronchique</h3>
        <p class="mb-4">Indiquée lorsque la spirométrie avec test de réversibilité est négative malgré une forte suspicion clinique :</p>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">Test à la méthacholine</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Administration de concentrations croissantes de méthacholine</li>
              <li>Mesure de la concentration provoquant une chute de 20% du VEMS (PC20)</li>
              <li>PC20 < 4 mg/ml fortement évocatrice d'asthme</li>
              <li>Test très sensible mais peu spécifique</li>
            </ul>
          </li>
          <li><span class="font-medium">Test de provocation par l'exercice</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Effort standardisé sur tapis roulant ou cyclo-ergomètre</li>
              <li>Chute du VEMS > 10% après effort évocatrice d'asthme</li>
              <li>Particulièrement utile pour le diagnostic d'asthme d'effort</li>
            </ul>
          </li>
          <li><span class="font-medium">Test au mannitol</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Inhalation de doses croissantes de mannitol en poudre</li>
              <li>Chute du VEMS ≥ 15% considérée comme positive</li>
              <li>Bonne corrélation avec l'inflammation bronchique</li>
            </ul>
          </li>
        </ul>
        
        <h3 class="text-lg font-medium mb-2">Débitmétrie de pointe</h3>
        <p class="mb-4">Mesure du débit expiratoire de pointe (DEP) à l'aide d'un débitmètre portatif :</p>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li>Mesures répétées (matin et soir) pendant 2-4 semaines</li>
          <li>Variabilité diurne > 20% évocatrice d'asthme</li>
          <li>Calcul : (DEP max - DEP min) / DEP max x 100</li>
          <li>Méthode simple mais moins sensible que la spirométrie</li>
          <li>Utile pour le suivi et l'auto-surveillance</li>
        </ul>
        
        <h3 class="text-lg font-medium mb-2">Mesure de l'inflammation</h3>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">Mesure du NO exhalé (FeNO)</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Marqueur de l'inflammation éosinophilique des voies aériennes</li>
              <li>FeNO > 50 ppb chez l'adulte fortement évocateur d'asthme éosinophilique</li>
              <li>Utile pour prédire la réponse aux corticostéroïdes</li>
              <li>Peut être normal dans certains phénotypes d'asthme</li>
            </ul>
          </li>
          <li><span class="font-medium">Éosinophiles sanguins</span> : > 300 cellules/μL suggestif d'asthme éosinophilique</li>
          <li><span class="font-medium">Éosinophiles dans l'expectoration induite</span> : > 3% évocateur d'asthme</li>
          <li><span class="font-medium">IgE totales</span> : Souvent élevées dans l'asthme allergique</li>
        </ul>
      `,
    },
    {
      id: "m2_bilan_allergologique",
      type: ContentType.TEXT,
      title: "Bilan allergologique",
      content: `
        <h3 class="text-lg font-medium mb-2">Intérêt du bilan allergologique</h3>
        <p class="mb-4">Le bilan allergologique est recommandé chez tout patient asthmatique pour :</p>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li>Identifier les allergènes déclenchants</li>
          <li>Guider les mesures d'éviction</li>
          <li>Orienter une éventuelle immunothérapie</li>
          <li>Préciser le phénotype (asthme allergique vs non-allergique)</li>
        </ul>
        
        <h3 class="text-lg font-medium mb-2">Tests cutanés allergologiques</h3>
        <p class="mb-4">Méthode de référence pour la détection d'une sensibilisation allergique IgE-médiée :</p>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">Prick-tests</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Application d'extraits allergéniques standardisés sur la peau</li>
              <li>Lecture après 15-20 minutes</li>
              <li>Positivité : papule ≥ 3 mm avec érythème</li>
              <li>Batterie standard : acariens, pollens, moisissures, phanères d'animaux</li>
            </ul>
          </li>
          <li><span class="font-medium">Intradermo-réactions</span> : Rarement nécessaires, plus sensibles mais moins spécifiques</li>
          <li><span class="font-medium">Tests épicutanés (patch-tests)</span> : Pour l'eczéma de contact, non l'asthme</li>
        </ul>
        
        <h3 class="text-lg font-medium mb-2">Tests biologiques</h3>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">IgE spécifiques sériques</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Alternative aux tests cutanés si dermographisme, dermatose étendue</li>
              <li>Utiles si prise d'antihistaminiques non interrompue</li>
              <li>Résultats quantitatifs (kU/L)</li>
              <li>Moins sensibles mais plus spécifiques que les tests cutanés</li>
            </ul>
          </li>
          <li><span class="font-medium">Tests de dégranulation des basophiles</span> : Pour allergènes non standardisés</li>
          <li><span class="font-medium">Tests multiallergéniques (CLA, ISAC, ALEX)</span> : Dépistage ou profil de sensibilisation précis</li>
        </ul>
        
        <div class="bg-yellow-50 p-4 rounded-md mb-6">
          <h5 class="text-yellow-800 font-medium mb-2">Point important</h5>
          <p class="text-yellow-700">
            Il est essentiel de distinguer sensibilisation et allergie cliniquement significative. Un test 
            positif indique une sensibilisation mais ne prouve pas la responsabilité de l'allergène dans les 
            symptômes. La corrélation entre l'exposition à l'allergène et l'apparition des symptômes est indispensable.
          </p>
        </div>
      `,
    },
    {
      id: "m2_criteres_diagnostiques",
      type: ContentType.TEXT,
      title: "Critères diagnostiques et diagnostic différentiel",
      content: `
        <h3 class="text-lg font-medium mb-2">Critères diagnostiques selon GINA 2025</h3>
        <p class="mb-4">Le diagnostic d'asthme repose sur :</p>
        <ol class="list-decimal list-inside space-y-1 mb-4">
          <li><span class="font-medium">Antécédents de symptômes respiratoires variables</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Sifflements, essoufflement, oppression thoracique, toux</li>
              <li>Variation en intensité et dans le temps</li>
              <li>Survenue ou aggravation nocturne ou matinale</li>
              <li>Déclenchement par exercice, rire, allergènes, air froid</li>
            </ul>
          </li>
          <li><span class="font-medium">Preuve d'une limitation variable du débit expiratoire</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Test de réversibilité positif (↑ VEMS ≥ 12% et ≥ 200 ml)</li>
              <li>Ou variabilité excessive du DEP (> 20% sur 2 semaines)</li>
              <li>Ou test de provocation bronchique positif</li>
              <li>Ou variation significative de la fonction pulmonaire entre les visites</li>
            </ul>
          </li>
        </ol>
        
        <h3 class="text-lg font-medium mb-2">Algorithme diagnostique</h3>
        <div class="bg-white rounded-lg border border-gray-200 p-4 mb-6">
          <h4 class="font-medium text-primary mb-2">Démarche diagnostique recommandée</h4>
          <ol class="list-decimal list-inside space-y-2">
            <li>Évaluation des symptômes évocateurs d'asthme</li>
            <li>Confirmation par spirométrie avec test de réversibilité
              <ul class="list-circle list-inside ml-6">
                <li>Si positif → Diagnostic d'asthme confirmé</li>
                <li>Si négatif mais forte suspicion → Poursuivre les investigations</li>
              </ul>
            </li>
            <li>Tests additionnels selon le contexte
              <ul class="list-circle list-inside ml-6">
                <li>Test d'hyperréactivité bronchique (méthacholine, exercice)</li>
                <li>Mesure du FeNO</li>
                <li>Surveillance du DEP sur 2-4 semaines</li>
                <li>Bilan allergologique</li>
              </ul>
            </li>
            <li>Test thérapeutique dans certains cas
              <ul class="list-circle list-inside ml-6">
                <li>Corticothérapie inhalée pendant 2-3 mois</li>
                <li>Évaluation objective de la réponse (spirométrie, symptômes)</li>
              </ul>
            </li>
          </ol>
        </div>
        
        <h3 class="text-lg font-medium mb-2">Diagnostic différentiel</h3>
        <p class="mb-4">Selon l'âge du patient :</p>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <h4 class="font-medium text-primary mb-2">Enfant</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Bronchiolite</li>
              <li>Corps étranger inhalé</li>
              <li>Malformations congénitales</li>
              <li>Dyskinésie ciliaire primitive</li>
              <li>Mucoviscidose</li>
              <li>Dysfonction des cordes vocales</li>
            </ul>
          </div>
          
          <div>
            <h4 class="font-medium text-primary mb-2">Adulte</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>BPCO</li>
              <li>Insuffisance cardiaque</li>
              <li>Bronchiectasies</li>
              <li>Dysfonction des cordes vocales</li>
              <li>Embolie pulmonaire</li>
              <li>Toux d'origine médicamenteuse (IEC)</li>
              <li>Syndrome d'hyperventilation</li>
            </ul>
          </div>
        </div>
      `,
    },
    {
      id: "m2_quiz_chapitre2",
      type: ContentType.QUIZ,
      title: "Quiz: Explorations et critères diagnostiques",
      content:
        "Testez vos connaissances sur les explorations fonctionnelles et les critères diagnostiques de l'asthme.",
      quizData: m2_chapitre2Quiz,
    },
  ],
};

// Quiz pour le chapitre 3 du module 2
const m2_chapitre3Quiz: QuizData = {
  questions: [
    {
      id: "q1_m2ch3",
      text: "Quel est le principal intérêt des tests de provocation bronchique ?",
      type: "multiple-choice",
      options: [
        {
          id: "a",
          text: "Confirmer un diagnostic d'asthme lorsque la spirométrie standard est normale",
        },
        {
          id: "b",
          text: "Remplacer la spirométrie standard chez tous les patients",
        },
        {
          id: "c",
          text: "Estimer la dose de corticoïdes nécessaire pour le traitement",
        },
        { id: "d", text: "Déterminer l'agent causal principal de l'asthme" },
      ],
      correctAnswer: "a",
      explanation:
        "Les tests de provocation bronchique sont particulièrement utiles pour confirmer un diagnostic d'asthme lorsque les tests de fonction respiratoire standard (spirométrie avec test de réversibilité) sont normaux malgré une forte suspicion clinique. Ils permettent de mettre en évidence une hyperréactivité bronchique, caractéristique de l'asthme, qui peut être présente même en l'absence d'obstruction de base.",
      points: 10,
    },
    {
      id: "q2_m2ch3",
      text: "Quelle affirmation concernant le test à la méthacholine est correcte ?",
      type: "multiple-choice",
      options: [
        {
          id: "a",
          text: "Il est très spécifique mais peu sensible pour le diagnostic d'asthme",
        },
        {
          id: "b",
          text: "Il est contre-indiqué chez les patients présentant un VEMS < 80% de la valeur prédite",
        },
        {
          id: "c",
          text: "Un test négatif exclut formellement le diagnostic d'asthme",
        },
        {
          id: "d",
          text: "Il mesure la concentration de méthacholine provoquant une chute de 20% du VEMS (PC20)",
        },
      ],
      correctAnswer: "d",
      explanation:
        "Le test à la méthacholine consiste à administrer des concentrations croissantes de méthacholine (un agent cholinergique) et à mesurer la concentration qui provoque une chute de 20% du VEMS (PC20). Il est très sensible mais peu spécifique pour le diagnostic d'asthme. Un test négatif a une forte valeur prédictive négative, mais n'exclut pas totalement un asthme intermittent.",
      points: 10,
    },
    {
      id: "q3_m2ch3",
      text: "Quelle est la principale contre-indication absolue aux tests de provocation bronchique ?",
      type: "multiple-choice",
      options: [
        { id: "a", text: "Asthme léger bien contrôlé" },
        { id: "b", text: "VEMS < 60% de la valeur prédite ou < 1,5 L" },
        { id: "c", text: "Traitement par bêta-bloquants" },
        { id: "d", text: "Rhinite allergique saisonnière" },
      ],
      correctAnswer: "b",
      explanation:
        "La principale contre-indication absolue aux tests de provocation bronchique est un VEMS abaissé (< 60% de la valeur prédite ou < 1,5 L) en raison du risque de bronchospasme sévère. Les autres contre-indications absolues incluent les antécédents récents d'infarctus ou d'AVC, l'hypertension artérielle non contrôlée, et les anévrismes connus.",
      points: 10,
    },
    {
      id: "q4_m2ch3",
      text: "Quel est l'intérêt de la mesure du NO exhalé (FeNO) dans l'asthme ?",
      type: "multiple-choice",
      options: [
        {
          id: "a",
          text: "C'est un marqueur de l'inflammation neutrophilique des voies aériennes",
        },
        {
          id: "b",
          text: "Elle permet de prédire la réponse aux corticostéroïdes inhalés",
        },
        {
          id: "c",
          text: "Elle remplace la spirométrie pour le diagnostic de l'asthme",
        },
        {
          id: "d",
          text: "Un taux normal exclut formellement le diagnostic d'asthme",
        },
      ],
      correctAnswer: "b",
      explanation:
        "La mesure du NO exhalé (FeNO) est un marqueur de l'inflammation éosinophilique (et non neutrophilique) des voies aériennes. Son principal intérêt est de prédire la probabilité de réponse aux corticostéroïdes inhalés (CSI). Un FeNO élevé (> 50 ppb chez l'adulte) suggère une bonne réponse probable aux CSI. Cependant, le FeNO peut être normal dans certains phénotypes d'asthme (non-éosinophilique).",
      points: 10,
    },
    {
      id: "q5_m2ch3",
      text: "Quel examen complémentaire est le plus pertinent pour différencier l'asthme de la BPCO chez un patient fumeur de 60 ans présentant une dyspnée et une obstruction bronchique ?",
      type: "multiple-choice",
      options: [
        { id: "a", text: "Scanner thoracique à haute résolution" },
        { id: "b", text: "Test de marche de 6 minutes" },
        {
          id: "c",
          text: "Mesure des volumes pulmonaires et de la capacité de diffusion (DLCO)",
        },
        { id: "d", text: "Gazométrie artérielle" },
      ],
      correctAnswer: "c",
      explanation:
        "La mesure des volumes pulmonaires et de la capacité de diffusion (DLCO) est particulièrement utile pour différencier l'asthme de la BPCO. Dans la BPCO, on observe typiquement une hyperinflation (augmentation de la CPT et du VR) et une diminution de la DLCO, alors que dans l'asthme, la DLCO est généralement normale et l'hyperinflation est moins marquée ou absente, sauf pendant les exacerbations.",
      points: 10,
    },
  ],
};

// Module 2: Chapitre 3 - Tests de provocation
const m2_chapitre3: ModuleSection = {
  id: "m2_chapitre3",
  title: "Tests de provocation et explorations complémentaires",
  order: 3,
  blocks: [
    {
      id: "m2_intro_c3",
      type: ContentType.TEXT,
      title: "Introduction",
      content: `
        <h2 class="text-xl font-bold mb-3">Tests de provocation et explorations complémentaires</h2>
        <p class="mb-4">Ce chapitre détaille les différents tests de provocation bronchique et les explorations complémentaires utilisés dans le diagnostic de l'asthme, leur interprétation et leurs limites.</p>
        
        <div class="bg-blue-50 p-4 rounded-md mb-6">
          <h4 class="text-blue-800 font-medium mb-2">Objectifs d'apprentissage</h4>
          <ul class="text-blue-700 list-disc list-inside">
            <li>Comprendre les indications et contre-indications des tests de provocation bronchique</li>
            <li>Connaître les différents agents et stimuli utilisés pour la provocation</li>
            <li>Maîtriser l'interprétation des résultats des tests</li>
            <li>Identifier la place des explorations complémentaires dans le diagnostic différentiel</li>
          </ul>
        </div>
      `,
    },
    {
      id: "m2_tests_methacholine",
      type: ContentType.TEXT,
      title: "Test à la méthacholine",
      content: `
        <h3 class="text-lg font-medium mb-2">Principe et méthodologie</h3>
        <p class="mb-4">Le test à la méthacholine est le test de provocation bronchique le plus standardisé et le plus utilisé pour le diagnostic de l'asthme :</p>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Principe</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>La méthacholine est un agent cholinergique qui provoque une bronchoconstriction</li>
              <li>Elle stimule directement les récepteurs muscariniques des muscles lisses bronchiques</li>
              <li>Son action mime les effets de l'acétylcholine (neurotransmetteur du système parasympathique)</li>
              <li>Plus les voies aériennes sont hyperréactives, plus la dose nécessaire pour provoquer une bronchoconstriction est faible</li>
            </ul>
          </div>
          
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Procédure</h4>
            <ol class="list-decimal list-inside space-y-1">
              <li>Spirométrie initiale (VEMS de base)</li>
              <li>Inhalation d'une solution saline (diluant) - Contrôle</li>
              <li>Inhalation de concentrations croissantes de méthacholine</li>
              <li>Mesure du VEMS après chaque concentration</li>
              <li>Arrêt lorsque le VEMS chute d'au moins 20% ou à la concentration maximale</li>
              <li>Administration d'un bronchodilatateur pour lever la bronchoconstriction</li>
            </ol>
          </div>
        </div>
        
        <h3 class="text-lg font-medium mb-2">Interprétation des résultats</h3>
        <p class="mb-4">Le résultat du test à la méthacholine est exprimé par la PC20 (concentration provocatrice 20%) :</p>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">PC20</span> : concentration de méthacholine qui provoque une chute de 20% du VEMS</li>
          <li><span class="font-medium">PC20 < 4 mg/ml</span> : hyperréactivité bronchique significative, évocatrice d'asthme</li>
          <li><span class="font-medium">PC20 4-16 mg/ml</span> : hyperréactivité bronchique limite ou légère</li>
          <li><span class="font-medium">PC20 > 16 mg/ml</span> : absence d'hyperréactivité bronchique significative</li>
        </ul>
        
        <div class="bg-white rounded-lg border border-gray-200 p-4 mb-6">
          <h4 class="font-medium text-primary mb-2">Caractéristiques diagnostiques</h4>
          <ul class="list-disc list-inside space-y-1">
            <li><span class="font-medium">Sensibilité</span> : 90-95% pour l'asthme symptomatique</li>
            <li><span class="font-medium">Spécificité</span> : 75-80% (faux positifs chez les fumeurs, BPCO, rhinite allergique)</li>
            <li><span class="font-medium">Valeur prédictive négative</span> : élevée (un test négatif a une forte probabilité d'exclure l'asthme actif)</li>
            <li><span class="font-medium">Valeur prédictive positive</span> : modérée (un test positif n'est pas spécifique de l'asthme)</li>
          </ul>
        </div>
        
        <h3 class="text-lg font-medium mb-2">Indications et contre-indications</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <h4 class="font-medium text-primary mb-2">Indications principales</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Suspicion clinique d'asthme avec spirométrie normale</li>
              <li>Tests de réversibilité aux bronchodilatateurs négatifs</li>
              <li>Toux chronique inexpliquée (suspicion d'asthme à toux variante)</li>
              <li>Dyspnée d'effort inexpliquée (suspicion d'asthme induit par l'exercice)</li>
              <li>Dysfonction des cordes vocales (diagnostic différentiel)</li>
            </ul>
          </div>
          
          <div>
            <h4 class="font-medium text-primary mb-2">Contre-indications absolues</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>VEMS < 60% de la valeur prédite ou < 1,5 L</li>
              <li>Infarctus du myocarde ou AVC récent (< 3 mois)</li>
              <li>Hypertension artérielle non contrôlée</li>
              <li>Anévrisme aortique ou cérébral connu</li>
              <li>Incapacité à réaliser des manœuvres spirométriques fiables</li>
            </ul>
          </div>
        </div>
        
        <div class="bg-yellow-50 p-4 rounded-md mb-6">
          <h5 class="text-yellow-800 font-medium mb-2">Précautions d'interprétation</h5>
          <p class="text-yellow-700">
            De nombreux facteurs peuvent altérer la réactivité bronchique à la méthacholine, notamment :
          </p>
          <ul class="text-yellow-700 list-disc list-inside space-y-1">
            <li>Les bronchodilatateurs (à arrêter avant le test selon leur durée d'action)</li>
            <li>Les corticostéroïdes inhalés (peuvent réduire l'hyperréactivité bronchique)</li>
            <li>Les infections respiratoires récentes (peuvent augmenter l'hyperréactivité)</li>
            <li>L'exposition récente à des allergènes (chez les sujets sensibilisés)</li>
            <li>Le tabagisme (peut augmenter la réactivité bronchique même chez les non-asthmatiques)</li>
          </ul>
        </div>
      `,
    },
    {
      id: "m2_autres_tests",
      type: ContentType.TEXT,
      title: "Autres tests de provocation",
      content: `
        <h3 class="text-lg font-medium mb-2">Test de provocation par l'exercice</h3>
        <p class="mb-4">Le test de provocation par l'exercice est particulièrement utile pour le diagnostic de l'asthme induit par l'effort :</p>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">Principe</span> : la ventilation rapide d'air sec pendant l'effort entraîne un refroidissement et un assèchement des voies aériennes</li>
          <li><span class="font-medium">Protocole</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Effort à 80-90% de la fréquence cardiaque maximale pendant 6-8 minutes</li>
              <li>Généralement sur tapis roulant ou cyclo-ergomètre</li>
              <li>Mesure du VEMS avant, puis à 5, 10, 15, 20 et 30 minutes après l'arrêt de l'effort</li>
            </ul>
          </li>
          <li><span class="font-medium">Interprétation</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Test positif si chute du VEMS ≥ 10-15% par rapport à la valeur de base</li>
              <li>La chute maximale survient généralement 5-15 minutes après l'arrêt de l'effort</li>
            </ul>
          </li>
          <li><span class="font-medium">Avantages</span> : reproduit les conditions réelles déclenchant les symptômes, bon corrélat clinique</li>
          <li><span class="font-medium">Limites</span> : standardisation difficile, résultats variables, contre-indiqué chez certains patients (cardiopathies)</li>
        </ul>
        
        <h3 class="text-lg font-medium mb-2">Test d'hyperventilation eucapnique volontaire (HEV)</h3>
        <p class="mb-4">Alternative au test d'effort, particulièrement adapté aux patients qui ne peuvent pas faire d'exercice intense :</p>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">Principe</span> : hyperventilation d'air sec contenant 5% de CO2 (pour maintenir une normocapnie)</li>
          <li><span class="font-medium">Avantages</span> : 
            <ul class="list-circle list-inside ml-6">
              <li>Reproduit les effets de l'exercice sur la dessiccation des voies aériennes</li>
              <li>Plus sensible que le test d'effort standard</li>
              <li>Mieux standardisé et reproductible</li>
            </ul>
          </li>
          <li><span class="font-medium">Utilisation</span> : diagnostic de l'asthme d'effort, screening des athlètes, évaluation du bronchospasme induit par l'exercice</li>
        </ul>
        
        <h3 class="text-lg font-medium mb-2">Test au mannitol</h3>
        <p class="mb-4">Test de provocation bronchique indirect récemment développé :</p>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">Principe</span> : inhalation de doses croissantes de mannitol en poudre sèche</li>
          <li><span class="font-medium">Mécanisme</span> : le mannitol crée un gradient osmotique qui induit la libération de médiateurs par les mastocytes et autres cellules inflammatoires</li>
          <li><span class="font-medium">Interprétation</span> : test positif si chute du VEMS ≥ 15%</li>
          <li><span class="font-medium">Caractéristiques</span> : 
            <ul class="list-circle list-inside ml-6">
              <li>Bonne corrélation avec l'inflammation des voies aériennes</li>
              <li>Sensibilité et spécificité comparables au test à la méthacholine</li>
              <li>Administration plus simple (poudre sèche, sans nébuliseur)</li>
              <li>Bonne valeur pronostique pour évaluer le risque d'exacerbation après réduction des corticoïdes</li>
            </ul>
          </li>
        </ul>
        
        <div class="overflow-x-auto mb-6">
          <table class="min-w-full bg-white border border-gray-200">
            <thead>
              <tr class="bg-primary bg-opacity-10">
                <th class="py-2 px-4 border-b text-left font-medium">Type de test</th>
                <th class="py-2 px-4 border-b text-left font-medium">Mécanisme</th>
                <th class="py-2 px-4 border-b text-left font-medium">Avantages</th>
                <th class="py-2 px-4 border-b text-left font-medium">Inconvénients</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="py-2 px-4 border-b font-medium">Méthacholine<br>(test direct)</td>
                <td class="py-2 px-4 border-b">Action directe sur les récepteurs muscariniques du muscle lisse bronchique</td>
                <td class="py-2 px-4 border-b">Très sensible<br>Bien standardisé<br>Dose-réponse mesurable</td>
                <td class="py-2 px-4 border-b">Spécificité modérée<br>Nécessite un équipement spécifique<br>Corrélation limitée avec l'inflammation</td>
              </tr>
              <tr>
                <td class="py-2 px-4 border-b font-medium">Exercice<br>(test indirect)</td>
                <td class="py-2 px-4 border-b">Refroidissement et assèchement des voies aériennes, libération de médiateurs</td>
                <td class="py-2 px-4 border-b">Reproduit le déclencheur naturel<br>Bonne spécificité<br>Pertinence clinique</td>
                <td class="py-2 px-4 border-b">Sensibilité variable<br>Difficile à standardiser<br>Contre-indiqué chez certains patients</td>
              </tr>
              <tr>
                <td class="py-2 px-4 border-b font-medium">Mannitol<br>(test indirect)</td>
                <td class="py-2 px-4 border-b">Effet osmotique, libération de médiateurs inflammatoires</td>
                <td class="py-2 px-4 border-b">Bonne corrélation avec l'inflammation<br>Administration simple<br>Bonne spécificité</td>
                <td class="py-2 px-4 border-b">Toux fréquente pendant le test<br>Moins sensible chez patients sous CSI</td>
              </tr>
              <tr>
                <td class="py-2 px-4 border-b font-medium">Allergène spécifique</td>
                <td class="py-2 px-4 border-b">Réaction immunologique spécifique à l'allergène</td>
                <td class="py-2 px-4 border-b">Identifie la cause spécifique<br>Très spécifique<br>Utile pour l'immunothérapie</td>
                <td class="py-2 px-4 border-b">Risque de réaction sévère<br>Nécessite une expertise<br>Protocoles complexes</td>
              </tr>
            </tbody>
          </table>
        </div>
      `,
    },
    {
      id: "m2_explorations_complementaires",
      type: ContentType.TEXT,
      title: "Explorations complémentaires",
      content: `
        <h3 class="text-lg font-medium mb-2">Mesure de l'inflammation des voies aériennes</h3>
        <p class="mb-4">L'évaluation de l'inflammation bronchique apporte des informations complémentaires pour le diagnostic et la caractérisation de l'asthme :</p>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Mesure du NO exhalé (FeNO)</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Marqueur de l'inflammation éosinophilique T2-high</li>
              <li>Méthode non invasive, résultat immédiat</li>
              <li>Interprétation chez l'adulte :
                <ul class="list-circle list-inside ml-6">
                  <li>< 25 ppb : inflammation éosinophilique peu probable</li>
                  <li>25-50 ppb : zone intermédiaire</li>
                  <li>> 50 ppb : inflammation éosinophilique probable</li>
                </ul>
              </li>
              <li>Applications :
                <ul class="list-circle list-inside ml-6">
                  <li>Diagnostic d'asthme (en complément)</li>
                  <li>Prédiction de la réponse aux corticoïdes</li>
                  <li>Suivi de l'adhérence aux CSI</li>
                </ul>
              </li>
            </ul>
          </div>
          
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Étude de l'expectoration induite</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Analyse cytologique après induction par solution saline hypertonique</li>
              <li>Décompte des cellules inflammatoires :
                <ul class="list-circle list-inside ml-6">
                  <li>Éosinophiles (> 3% évocateur d'asthme T2-high)</li>
                  <li>Neutrophiles (asthme non T2, infections)</li>
                  <li>Macrophages, lymphocytes</li>
                </ul>
              </li>
              <li>Applications :
                <ul class="list-circle list-inside ml-6">
                  <li>Phénotypage de l'asthme</li>
                  <li>Guidage du traitement (biothérapies)</li>
                  <li>Recherche</li>
                </ul>
              </li>
              <li>Limites : technique spécialisée, peu accessible en routine</li>
            </ul>
          </div>
        </div>
        
        <h3 class="text-lg font-medium mb-2">Exploration fonctionnelle respiratoire approfondie</h3>
        <p class="mb-4">Des examens respiratoires complémentaires peuvent aider au diagnostic différentiel et à la caractérisation de l'asthme :</p>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">Pléthysmographie corporelle</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Mesure des volumes pulmonaires non mobilisables (VR, CRF)</li>
              <li>Détection de l'hyperinflation et du piégeage aérien</li>
              <li>Distinction asthme/BPCO (hyperinflation plus marquée et fixée dans la BPCO)</li>
            </ul>
          </li>
          <li><span class="font-medium">Mesure de la capacité de diffusion (DLCO)</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Normale ou légèrement augmentée dans l'asthme</li>
              <li>Diminuée dans la BPCO, l'emphysème, les maladies interstitielles</li>
              <li>Aide au diagnostic différentiel</li>
            </ul>
          </li>
          <li><span class="font-medium">Oscillométrie d'impulsion</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Mesure de la résistance des voies aériennes à différentes fréquences</li>
              <li>Évaluation de l'hétérogénéité de l'obstruction (centrale vs périphérique)</li>
              <li>Avantage : effort minimal du patient, utilisable chez les enfants</li>
            </ul>
          </li>
        </ul>
        
        <h3 class="text-lg font-medium mb-2">Imagerie thoracique</h3>
        <p class="mb-4">L'imagerie n'est pas systématique pour le diagnostic d'asthme mais peut être utile dans certaines situations :</p>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">Radiographie thoracique standard</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Généralement normale dans l'asthme</li>
              <li>Indiquée en cas de présentation atypique ou suspicion de diagnostic alternatif</li>
              <li>Peut montrer une hyperinflation ou des opacités lors d'exacerbations</li>
            </ul>
          </li>
          <li><span class="font-medium">Scanner thoracique haute résolution (HRCT)</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Non indiqué pour le diagnostic d'asthme de routine</li>
              <li>Utile pour exclure d'autres pathologies (bronchiectasies, ABPA, syndrome d'Overlap)</li>
              <li>Peut montrer un épaississement des parois bronchiques, piégeage aérien, impaction mucoïde</li>
              <li>Indispensable en cas d'asthme sévère atypique ou résistant au traitement</li>
            </ul>
          </li>
        </ul>
        
        <div class="bg-blue-50 p-4 rounded-md mb-6">
          <h4 class="text-blue-800 font-medium mb-2">Démarche d'exploration en pratique</h4>
          <p class="text-blue-700 mb-2">Les explorations à réaliser dépendent du contexte clinique. Par ordre chronologique :</p>
          <ol class="text-blue-700 list-decimal list-inside space-y-1">
            <li>Spirométrie avec test de réversibilité (première ligne)</li>
            <li>Si normale mais symptômes évocateurs : mesure du FeNO et/ou test à la méthacholine</li>
            <li>Si asthme d'effort suspecté : test d'effort ou HEV</li>
            <li>Si diagnostic différentiel complexe : pléthysmographie et DLCO</li>
            <li>Si présentation atypique : imagerie thoracique et autres explorations ciblées</li>
            <li>Si phénotypage nécessaire (asthme sévère) : expectoration induite, biomarqueurs sanguins</li>
          </ol>
        </div>
      `,
    },
    {
      id: "m2_quiz_chapitre3",
      type: ContentType.QUIZ,
      title: "Quiz: Tests de provocation et explorations complémentaires",
      content:
        "Testez vos connaissances sur les tests de provocation bronchique et les explorations complémentaires dans l'asthme.",
      quizData: m2_chapitre3Quiz,
    },
  ],
};

// Quiz pour le chapitre 2 du module 3
const m3_chapitre2Quiz: QuizData = {
  questions: [
    {
      id: "q1_m3ch2",
      text: "Selon les recommandations GINA 2025, quel est le traitement initial recommandé pour un asthme léger chez l'adulte ?",
      type: "multiple-choice",
      options: [
        {
          id: "a",
          text: "SABA (β2-agoniste à courte durée d'action) à la demande",
        },
        { id: "b", text: "CSI-formotérol à la demande" },
        { id: "c", text: "CSI à faible dose en traitement quotidien" },
        {
          id: "d",
          text: "Antagoniste des récepteurs des leucotriènes (ARLT) en monothérapie",
        },
      ],
      correctAnswer: "b",
      explanation:
        "Selon les recommandations GINA 2025, pour un asthme léger chez l'adulte (palier 1), le traitement initial recommandé est l'association CSI-formotérol (corticostéroïde inhalé-formotérol) à la demande. Cette approche remplace l'ancienne recommandation du SABA seul, car elle permet de traiter simultanément les symptômes et l'inflammation sous-jacente, réduisant ainsi le risque d'exacerbations graves.",
      points: 10,
    },
    {
      id: "q2_m3ch2",
      text: "Quelle est la principale raison de ne plus recommander le SABA seul comme traitement unique de l'asthme ?",
      type: "multiple-choice",
      options: [
        { id: "a", text: "Coût élevé" },
        {
          id: "b",
          text: "Risque accru d'exacerbations et de mortalité liée à l'asthme",
        },
        { id: "c", text: "Effets secondaires cardiovasculaires fréquents" },
        {
          id: "d",
          text: "Développement rapide d'une tolérance médicamenteuse",
        },
      ],
      correctAnswer: "b",
      explanation:
        "La principale raison de ne plus recommander le SABA seul est le risque accru d'exacerbations et de mortalité liée à l'asthme. L'utilisation fréquente de SABA sans CSI masque l'inflammation sous-jacente, permet la progression de l'inflammation des voies aériennes, et a été associée à un risque accru d'exacerbations graves et de décès liés à l'asthme, particulièrement chez les patients utilisant ≥ 3 inhalateurs de SABA par an.",
      points: 10,
    },
    {
      id: "q3_m3ch2",
      text: "Pour un patient atteint d'asthme modéré non contrôlé sous CSI à faible dose, quelle est l'option thérapeutique recommandée ?",
      type: "multiple-choice",
      options: [
        { id: "a", text: "Augmenter la dose de CSI à dose moyenne" },
        { id: "b", text: "Ajouter un LABA au CSI à faible dose" },
        {
          id: "c",
          text: "Ajouter un antagoniste des récepteurs des leucotriènes (ARLT)",
        },
        { id: "d", text: "Instaurer une corticothérapie orale à faible dose" },
      ],
      correctAnswer: "b",
      explanation:
        "Pour un patient atteint d'asthme modéré non contrôlé sous CSI à faible dose, l'option thérapeutique recommandée est d'ajouter un bronchodilatateur à longue durée d'action (LABA) au CSI à faible dose (passage au palier 3). Cette association est plus efficace pour améliorer les symptômes et la fonction pulmonaire que l'augmentation de la dose de CSI, avec moins d'effets secondaires.",
      points: 10,
    },
    {
      id: "q4_m3ch2",
      text: "Quel est le mécanisme d'action des biothérapies anti-IgE comme l'omalizumab ?",
      type: "multiple-choice",
      options: [
        {
          id: "a",
          text: "Inhibition directe de la dégranulation des mastocytes",
        },
        { id: "b", text: "Blocage des récepteurs des leucotriènes" },
        {
          id: "c",
          text: "Liaison aux IgE circulantes empêchant leur fixation sur les récepteurs FcεRI",
        },
        {
          id: "d",
          text: "Inhibition de la synthèse des IgE par les lymphocytes B",
        },
      ],
      correctAnswer: "c",
      explanation:
        "L'omalizumab (anti-IgE) agit en se liant aux IgE circulantes, empêchant leur fixation sur les récepteurs FcεRI des mastocytes, basophiles et autres cellules inflammatoires. Cette action prévient la dégranulation de ces cellules et la libération de médiateurs inflammatoires lors de l'exposition aux allergènes, réduisant ainsi la cascade inflammatoire allergique associée à l'asthme allergique sévère.",
      points: 10,
    },
    {
      id: "q5_m3ch2",
      text: "Quel est le critère minimal de sévérité pour envisager une biothérapie dans l'asthme ?",
      type: "multiple-choice",
      options: [
        {
          id: "a",
          text: "Asthme non contrôlé sous palier 2 (CSI faible dose)",
        },
        { id: "b", text: "Asthme non contrôlé sous palier 3 (CSI-LABA)" },
        {
          id: "c",
          text: "Asthme non contrôlé sous palier 4 (CSI forte dose + LABA)",
        },
        {
          id: "d",
          text: "Uniquement après échec d'une corticothérapie orale continue",
        },
      ],
      correctAnswer: "c",
      explanation:
        "Les biothérapies sont envisagées pour l'asthme sévère non contrôlé malgré un traitement optimal de palier 4 (CSI à forte dose + LABA), correspondant au palier 5 de GINA. Avant d'initier une biothérapie, il est essentiel de vérifier l'adhérence au traitement, la technique d'inhalation, et d'éliminer les facteurs aggravants. Le choix de la biothérapie dépend du phénotype d'asthme et des biomarqueurs associés.",
      points: 10,
    },
  ],
};

// Module 3: Chapitre 2 - Stratégies thérapeutiques
const m3_chapitre2: ModuleSection = {
  id: "m3_chapitre2",
  title: "Stratégies thérapeutiques et recommandations",
  order: 2,
  blocks: [
    {
      id: "m3_intro_c2",
      type: ContentType.TEXT,
      title: "Introduction",
      content: `
        <h2 class="text-xl font-bold mb-3">Stratégies thérapeutiques et recommandations</h2>
        <p class="mb-4">Ce chapitre présente l'approche par paliers du traitement de l'asthme, les recommandations internationales actuelles, et les stratégies d'adaptation thérapeutique selon le niveau de contrôle.</p>
        
        <div class="bg-blue-50 p-4 rounded-md mb-6">
          <h4 class="text-blue-800 font-medium mb-2">Objectifs d'apprentissage</h4>
          <ul class="text-blue-700 list-disc list-inside">
            <li>Comprendre l'approche par paliers du traitement de l'asthme</li>
            <li>Maîtriser les recommandations GINA les plus récentes</li>
            <li>Savoir adapter le traitement selon le niveau de contrôle</li>
            <li>Connaître les critères de recours aux biothérapies</li>
          </ul>
        </div>
      `,
    },
    {
      id: "m3_approche_paliers",
      type: ContentType.TEXT,
      title: "Approche par paliers",
      content: `
        <h3 class="text-lg font-medium mb-2">Principes de l'approche par paliers</h3>
        <p class="mb-4">Le traitement de l'asthme suit une approche par paliers qui permet d'adapter l'intensité du traitement à la sévérité de la maladie :</p>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li>Adaptation progressive (<em>step-up</em>) ou régressive (<em>step-down</em>) selon le niveau de contrôle</li>
          <li>Évaluation régulière de la réponse au traitement</li>
          <li>Prise en compte des comorbidités et facteurs déclenchants</li>
          <li>Personnalisation selon le phénotype d'asthme et les préférences du patient</li>
        </ul>
        
        <h3 class="text-lg font-medium mb-2">Paliers thérapeutiques selon GINA 2025</h3>
        <p class="mb-4">Les recommandations GINA (Global Initiative for Asthma) proposent 5 paliers de traitement pour l'asthme :</p>
        
        <div class="overflow-x-auto mb-6">
          <table class="min-w-full bg-white border border-gray-200">
            <thead>
              <tr class="bg-primary bg-opacity-10">
                <th class="py-2 px-4 border-b text-left font-medium">Palier</th>
                <th class="py-2 px-4 border-b text-left font-medium">Traitement préférentiel</th>
                <th class="py-2 px-4 border-b text-left font-medium">Alternatives</th>
                <th class="py-2 px-4 border-b text-left font-medium">Indications</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="py-2 px-4 border-b font-medium">Palier 1</td>
                <td class="py-2 px-4 border-b">CSI-formotérol à la demande</td>
                <td class="py-2 px-4 border-b">CSI à faible dose pris chaque fois qu'un SABA est pris</td>
                <td class="py-2 px-4 border-b">Symptômes rares<br>Pas de facteurs de risque d'exacerbation</td>
              </tr>
              <tr>
                <td class="py-2 px-4 border-b font-medium">Palier 2</td>
                <td class="py-2 px-4 border-b">CSI à faible dose quotidien<br>OU<br>CSI-formotérol à la demande</td>
                <td class="py-2 px-4 border-b">Antagoniste des récepteurs des leucotriènes (ARLT)<br>OU<br>CSI à faible dose + SABA à la demande</td>
                <td class="py-2 px-4 border-b">Symptômes > 2x/mois<br>Présence de facteurs de risque</td>
              </tr>
              <tr>
                <td class="py-2 px-4 border-b font-medium">Palier 3</td>
                <td class="py-2 px-4 border-b">CSI-LABA à faible dose</td>
                <td class="py-2 px-4 border-b">CSI à dose moyenne<br>OU<br>CSI faible dose + ARLT</td>
                <td class="py-2 px-4 border-b">Symptômes plusieurs fois/semaine<br>Asthme non contrôlé par palier 2</td>
              </tr>
              <tr>
                <td class="py-2 px-4 border-b font-medium">Palier 4</td>
                <td class="py-2 px-4 border-b">CSI-LABA à dose moyenne</td>
                <td class="py-2 px-4 border-b">CSI à dose élevée + LABA<br>Ajouter tiotropium<br>CSI à dose moyenne + ARLT</td>
                <td class="py-2 px-4 border-b">Symptômes quotidiens<br>Réveil nocturne ≥ 1x/semaine</td>
              </tr>
              <tr>
                <td class="py-2 px-4 border-b font-medium">Palier 5</td>
                <td class="py-2 px-4 border-b">Consulter un spécialiste pour avis<br>CSI-LABA à dose élevée<br>Biothérapie ciblée selon phénotype</td>
                <td class="py-2 px-4 border-b">Ajouter tiotropium<br>Anti-IgE, anti-IL5/IL5R, anti-IL4R<br>Azithromycine (hors AMM)<br>Corticothérapie orale à faible dose</td>
                <td class="py-2 px-4 border-b">Asthme sévère<br>Non contrôlé malgré palier 4<br>Exacerbations fréquentes</td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <div class="bg-yellow-50 p-4 rounded-md mb-6">
          <h5 class="text-yellow-800 font-medium mb-2">Évolution majeure des recommandations</h5>
          <p class="text-yellow-700">
            Depuis 2019, GINA ne recommande plus l'utilisation des SABA seuls à la demande, même pour l'asthme léger. 
            Cette évolution fondamentale repose sur des études montrant que l'utilisation fréquente de SABA sans CSI 
            augmente le risque d'exacerbations graves et de mortalité liée à l'asthme. Tous les patients asthmatiques 
            devraient recevoir un CSI, soit quotidiennement, soit à la demande en association avec un bronchodilatateur.
          </p>
        </div>
      `,
    },
    {
      id: "m3_adaptation_traitement",
      type: ContentType.TEXT,
      title: "Adaptation du traitement",
      content: `
        <h3 class="text-lg font-medium mb-2">Adaptation selon le niveau de contrôle</h3>
        <p class="mb-4">L'adaptation du traitement repose sur l'évaluation du contrôle et sur une démarche cyclique :</p>
        <ol class="list-decimal list-inside space-y-1 mb-4">
          <li>Évaluation du contrôle des symptômes et des facteurs de risque</li>
          <li>Adaptation du traitement (aspects pharmacologiques et non pharmacologiques)</li>
          <li>Réévaluation régulière de la réponse</li>
        </ol>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Asthme non contrôlé</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Vérifier adhérence et technique d'inhalation</li>
              <li>Éliminer facteurs aggravants/déclenchants</li>
              <li>Confirmer le diagnostic d'asthme</li>
              <li>Augmenter d'un palier (step-up)</li>
              <li>Réévaluation après 2-3 mois</li>
            </ul>
          </div>
          
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Asthme partiellement contrôlé</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Optimiser le traitement actuel</li>
              <li>Envisager une adaptation selon le rapport bénéfice/risque</li>
              <li>Considérer des traitements additionnels</li>
              <li>Éducation thérapeutique</li>
              <li>Réévaluation après 1-3 mois</li>
            </ul>
          </div>
          
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Asthme bien contrôlé</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Maintenir le traitement actuel</li>
              <li>Envisager une réduction progressive après 3 mois de bon contrôle</li>
              <li>Ne pas arrêter complètement les CSI</li>
              <li>Déterminer le traitement minimal efficace</li>
              <li>Réévaluation après 3-6 mois</li>
            </ul>
          </div>
        </div>
        
        <h3 class="text-lg font-medium mb-2">Réduction progressive du traitement (step-down)</h3>
        <p class="mb-4">La réduction progressive vise à identifier le traitement minimal efficace pour maintenir le contrôle :</p>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">Timing</span> : envisager après 3 mois de bon contrôle</li>
          <li><span class="font-medium">Période favorable</span> : absence d'infection respiratoire, de voyage, de grossesse</li>
          <li><span class="font-medium">Stratégie</span> :
            <ul class="list-circle list-inside ml-6">
              <li>CSI-LABA à haute dose → réduire la dose de CSI de 50% en maintenant le LABA</li>
              <li>CSI-LABA à faible dose → passer à une prise quotidienne unique</li>
              <li>CSI à dose faible-moyenne en monothérapie → réduire de 50% la dose</li>
              <li>CSI faible dose + ARLT → arrêter l'ARLT</li>
              <li>CSI faible dose quotidienne → passer à une prise intermittente (asthme léger)</li>
            </ul>
          </li>
          <li><span class="font-medium">Éducation</span> : informer le patient sur les signes d'alerte et la conduite à tenir</li>
          <li><span class="font-medium">Suivi</span> : réévaluation clinique et fonctionnelle après 2-4 semaines</li>
        </ul>
        
        <div class="bg-white rounded-lg border border-gray-200 p-4 mb-6">
          <h4 class="font-medium text-primary mb-2">Points clés pour l'adaptation du traitement</h4>
          <ul class="list-disc list-inside space-y-1">
            <li>Préférer l'ajout d'un LABA à l'augmentation de la dose de CSI</li>
            <li>Envisager les traitements additionnels (ARLT, tiotropium) avant de passer au palier 5</li>
            <li>Pour les CSI-LABA, la réduction se fait généralement sur la dose de CSI, non sur le LABA</li>
            <li>Ne jamais interrompre complètement les CSI dans l'asthme persistant</li>
            <li>Tenir compte des préférences du patient et des effets secondaires potentiels</li>
          </ul>
        </div>
      `,
    },
    {
      id: "m3_traitements_specifiques",
      type: ContentType.TEXT,
      title: "Traitements spécifiques",
      content: `
        <h3 class="text-lg font-medium mb-2">Biothérapies dans l'asthme sévère</h3>
        <p class="mb-4">Les biothérapies représentent une avancée majeure dans la prise en charge de l'asthme sévère réfractaire :</p>
        
        <div class="overflow-x-auto mb-6">
          <table class="min-w-full bg-white border border-gray-200">
            <thead>
              <tr class="bg-primary bg-opacity-10">
                <th class="py-2 px-4 border-b text-left font-medium">Biothérapie</th>
                <th class="py-2 px-4 border-b text-left font-medium">Cible</th>
                <th class="py-2 px-4 border-b text-left font-medium">Phénotype d'asthme</th>
                <th class="py-2 px-4 border-b text-left font-medium">Biomarqueurs</th>
                <th class="py-2 px-4 border-b text-left font-medium">Bénéfices cliniques</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="py-2 px-4 border-b font-medium">Omalizumab</td>
                <td class="py-2 px-4 border-b">IgE</td>
                <td class="py-2 px-4 border-b">Asthme allergique sévère</td>
                <td class="py-2 px-4 border-b">IgE totales élevées<br>Tests cutanés positifs</td>
                <td class="py-2 px-4 border-b">↓ exacerbations<br>↓ corticoïdes oraux<br>↑ qualité de vie</td>
              </tr>
              <tr>
                <td class="py-2 px-4 border-b font-medium">Mepolizumab<br>Reslizumab</td>
                <td class="py-2 px-4 border-b">IL-5</td>
                <td class="py-2 px-4 border-b">Asthme éosinophilique sévère</td>
                <td class="py-2 px-4 border-b">Éosinophiles sanguins ≥ 300/μL<br>FeNO élevé</td>
                <td class="py-2 px-4 border-b">↓ exacerbations<br>↓ dose de CSO<br>↑ VEMS</td>
              </tr>
              <tr>
                <td class="py-2 px-4 border-b font-medium">Benralizumab</td>
                <td class="py-2 px-4 border-b">Récepteur de l'IL-5 (IL-5Rα)</td>
                <td class="py-2 px-4 border-b">Asthme éosinophilique sévère</td>
                <td class="py-2 px-4 border-b">Éosinophiles sanguins ≥ 300/μL</td>
                <td class="py-2 px-4 border-b">↓ exacerbations<br>↓ dose de CSO<br>↑ VEMS<br>Déplétion rapide des éosinophiles</td>
              </tr>
              <tr>
                <td class="py-2 px-4 border-b font-medium">Dupilumab</td>
                <td class="py-2 px-4 border-b">Récepteur de l'IL-4/IL-13 (IL-4Rα)</td>
                <td class="py-2 px-4 border-b">Asthme T2-high<br>Asthme avec polypose nasale<br>Dermatite atopique associée</td>
                <td class="py-2 px-4 border-b">Éosinophiles ≥ 150/μL<br>FeNO ≥ 25 ppb<br>Polypose nasale</td>
                <td class="py-2 px-4 border-b">↓ exacerbations<br>↑ VEMS<br>↓ dose de CSO<br>Amélioration de la polypose nasale</td>
              </tr>
              <tr>
                <td class="py-2 px-4 border-b font-medium">Tezepelumab</td>
                <td class="py-2 px-4 border-b">TSLP (Thymic stromal lymphopoietin)</td>
                <td class="py-2 px-4 border-b">Asthme sévère T2-high et T2-low</td>
                <td class="py-2 px-4 border-b">Efficace indépendamment des biomarqueurs T2</td>
                <td class="py-2 px-4 border-b">↓ exacerbations<br>↑ VEMS<br>Efficace même sans éosinophilie</td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <h3 class="text-lg font-medium mb-2">Sélection des patients pour les biothérapies</h3>
        <p class="mb-4">Le choix d'une biothérapie repose sur une démarche rigoureuse :</p>
        <ol class="list-decimal list-inside space-y-1 mb-4">
          <li>Confirmer le diagnostic d'asthme sévère réfractaire</li>
          <li>Optimiser le traitement conventionnel (adhérence, comorbidités, facteurs aggravants)</li>
          <li>Phénotyper l'asthme (profil inflammatoire, biomarqueurs)</li>
          <li>Sélectionner la biothérapie selon le phénotype et les comorbidités</li>
          <li>Évaluer la réponse (exacerbations, contrôle, qualité de vie, biomarqueurs)</li>
          <li>Poursuivre le suivi sur le long terme et ajuster si nécessaire</li>
        </ol>
        
        <h3 class="text-lg font-medium mb-2">Autres approches thérapeutiques</h3>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">Thermoplastie bronchique</span> <span class="text-red-500 font-bold" title="Information importante">⚠️</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Application d'énergie thermique contrôlée aux voies respiratoires</li>
              <li>Réduit la masse musculaire lisse bronchique</li>
              <li>Option pour asthme sévère non éosinophilique réfractaire</li>
              <li>Efficacité à long terme démontrée chez patients sélectionnés</li>
              <li class="text-orange-700">Utilisation marginale en pratique, préférence pour biothérapies</li>
            </ul>
          </li>
          <li><span class="font-medium">Macrolides (azithromycine)</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Effet immunomodulateur et anti-inflammatoire</li>
              <li>Considéré pour asthme sévère neutrophilique ou non T2</li>
              <li>Administration 3 fois/semaine (hors AMM)</li>
              <li>Surveillance des interactions médicamenteuses et de la résistance bactérienne</li>
            </ul>
          </li>
          <li><span class="font-medium">Corticothérapie orale</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Dernier recours dans l'asthme sévère</li>
              <li>Dose minimale efficace après essai des autres options</li>
              <li>Surveillance étroite des effets secondaires</li>
              <li>Stratégies d'épargne cortisonique (biothérapies)</li>
            </ul>
          </li>
          <li><span class="font-medium">Immunothérapie allergénique</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Pour asthme allergique avec sensibilisation démontré et cliniquement significative</li>
              <li>Contrôle satisfaisant de l'asthme sous CSI avant initiation</li>
              <li>Efficace principalement sur les symptômes allergiques</li>
              <li>Effet préventif sur le développement de nouvelles sensibilisations</li>
            </ul>
          </li>
        </ul>
        
        <div class="bg-blue-50 p-4 rounded-md mb-6">
          <h5 class="text-blue-800 font-medium mb-2">Approche personnalisée</h5>
          <p class="text-blue-700">
            Le traitement de l'asthme évolue vers une médecine de précision, avec une personnalisation 
            croissante basée sur les endotypes (mécanismes pathophysiologiques) et les biomarqueurs. 
            Cette approche permet d'optimiser l'efficacité thérapeutique tout en minimisant les effets 
            indésirables, particulièrement pour les patients atteints d'asthme sévère.
          </p>
        </div>
      `,
    },
    {
      id: "m3_prise_charge_specifique",
      type: ContentType.TEXT,
      title: "Situations particulières",
      content: `
        <h3 class="text-lg font-medium mb-2">Asthme et grossesse</h3>
        <p class="mb-4">La prise en charge de l'asthme pendant la grossesse nécessite une attention particulière :</p>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">Principe</span> : le bénéfice du traitement de l'asthme l'emporte sur les risques potentiels</li>
          <li><span class="font-medium">Risques</span> : asthme non contrôlé augmente le risque de prééclampsie, prématurité, petit poids de naissance</li>
          <li><span class="font-medium">Évolution</span> : peut s'améliorer, s'aggraver ou rester stable (règle des tiers)</li>
          <li><span class="font-medium">Traitement</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Les CSI, SABA et LABA habituels sont considérés sûrs (budésonide le mieux documenté)</li>
              <li>Maintenir le traitement habituel, y compris les biothérapies si essentielles</li>
              <li>Suivi plus rapproché (idéalement mensuel)</li>
              <li>Plan d'action écrit et éducation renforcée</li>
            </ul>
          </li>
        </ul>
        
        <h3 class="text-lg font-medium mb-2">Asthme du sujet âgé</h3>
        <p class="mb-4">L'asthme chez la personne âgée présente des particularités :</p>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">Diagnostic</span> : souvent sous-diagnostiqué ou confondu avec la BPCO (syndrome de chevauchement asthme-BPCO)</li>
          <li><span class="font-medium">Comorbidités</span> : cardiovasculaires, ostéoporose, troubles cognitifs influençant la prise en charge</li>
          <li><span class="font-medium">Traitement</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Mêmes principes que chez l'adulte jeune mais attention aux effets secondaires et interactions</li>
              <li>Vérification systématique de la technique d'inhalation</li>
              <li>Adaptation des dispositifs d'inhalation (force inspiratoire, coordination, arthrose)</li>
              <li>Vigilance accrue aux effets systémiques des CSI à forte dose (ostéoporose, fragilité cutanée)</li>
            </ul>
          </li>
        </ul>
        
        <h3 class="text-lg font-medium mb-2">Asthme et comorbidités</h3>
        <p class="mb-4">La gestion des comorbidités est essentielle pour optimiser le contrôle de l'asthme :</p>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Rhinosinusite chronique et polypose nasale</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Traitement par corticoïdes nasaux</li>
              <li>Antihistaminiques si composante allergique</li>
              <li>Considérer les biothérapies ciblant l'IL-4/IL-13 (dupilumab)</li>
              <li>Traitement chirurgical si nécessaire</li>
            </ul>
          </div>
          
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Reflux gastro-œsophagien (RGO)</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Mesures hygiéno-diététiques</li>
              <li>Inhibiteurs de la pompe à protons (IPP)</li>
              <li>Surélévation de la tête du lit</li>
              <li>Éviter les médicaments favorisant le RGO</li>
            </ul>
          </div>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Obésité</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Perte de poids (améliore contrôle et fonction respiratoire)</li>
              <li>Adaptation des doses de médicaments</li>
              <li>Attention à l'asthme non-T2 plus fréquent</li>
              <li>Dépistage et traitement du SAOS associé</li>
            </ul>
          </div>
          
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Anxiété et dépression</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Dépistage systématique</li>
              <li>Prise en charge psychologique</li>
              <li>Traitement pharmacologique si nécessaire</li>
              <li>Techniques de relaxation et gestion du stress</li>
            </ul>
          </div>
        </div>
        
        <h3 class="text-lg font-medium mb-2">Asthme difficile à contrôler</h3>
        <p class="mb-4">Avant de conclure à un asthme sévère réfractaire, exclure systématiquement :</p>
        <ol class="list-decimal list-inside space-y-1 mb-4">
          <li><span class="font-medium">Diagnostic incorrect</span> : confirmer le diagnostic (syndrome d'hyperventilation, dysfonction des cordes vocales)</li>
          <li><span class="font-medium">Mauvaise adhérence thérapeutique</span> : évaluer et améliorer l'observance (compteurs d'inhalations, dosages urinaires)</li>
          <li><span class="font-medium">Technique d'inhalation incorrecte</span> : vérifier et corriger systématiquement</li>
          <li><span class="font-medium">Facteurs déclenchants persistants</span> : allergènes, irritants, médicaments (AINS, bêta-bloquants)</li>
          <li><span class="font-medium">Comorbidités non traitées</span> : rhinosinusite, RGO, SAOS, obésité, anxiété/dépression</li>
        </ol>
        
        <div class="bg-yellow-50 p-4 rounded-md mb-6">
          <h5 class="text-yellow-800 font-medium mb-2">Points clés</h5>
          <p class="text-yellow-700 mb-2">
            La prise en charge de l'asthme repose sur:
          </p>
          <ul class="text-yellow-700 list-disc list-inside space-y-1">
            <li>Une approche globale intégrant traitement médicamenteux et non médicamenteux</li>
            <li>Une adaptation thérapeutique régulière selon le niveau de contrôle</li>
            <li>Une personnalisation selon le phénotype, les biomarqueurs et les comorbidités</li>
            <li>Une éducation thérapeutique et un partenariat avec le patient</li>
            <li>Un recours aux centres spécialisés pour les formes sévères ou difficiles à contrôler</li>
          </ul>
        </div>
      `,
    },
    {
      id: "m3_quiz_chapitre2",
      type: ContentType.QUIZ,
      title: "Quiz: Stratégies thérapeutiques et recommandations",
      content:
        "Testez vos connaissances sur les stratégies thérapeutiques et les recommandations actuelles de prise en charge de l'asthme.",
      quizData: m3_chapitre2Quiz,
    },
  ],
};

// Quiz pour le module 3 (Pharmacologie des médicaments de l'asthme)
const m3_chapitre1Quiz: QuizData = {
  questions: [
    {
      id: "q1_m3ch1",
      text: "Quel est le principal mécanisme d'action des bêta-2 agonistes ?",
      type: "multiple-choice",
      options: [
        { id: "a", text: "Inhibition de la phosphodiestérase" },
        { id: "b", text: "Activation des récepteurs bêta-2 adrénergiques" },
        { id: "c", text: "Blocage des récepteurs muscariniques" },
        { id: "d", text: "Inhibition de la synthèse des leucotriènes" },
      ],
      correctAnswer: "b",
      explanation:
        "Les bêta-2 agonistes agissent en se liant aux récepteurs bêta-2 adrénergiques présents sur les cellules musculaires lisses bronchiques. Cette liaison active l'adénylate cyclase, augmentant les niveaux d'AMP cyclique intracellulaire, ce qui conduit à la relaxation du muscle lisse et à la bronchodilatation.",
      points: 10,
    },
    {
      id: "q2_m3ch1",
      text: "Quel est l'effet indésirable le plus fréquent des corticoïdes inhalés à doses standard ?",
      type: "multiple-choice",
      options: [
        { id: "a", text: "Ostéoporose" },
        { id: "b", text: "Cataracte" },
        { id: "c", text: "Candidose oropharyngée" },
        { id: "d", text: "Insuffisance surrénalienne" },
      ],
      correctAnswer: "c",
      explanation:
        "La candidose oropharyngée est l'effet indésirable local le plus fréquemment rapporté avec les corticoïdes inhalés à doses standard. Elle est due au dépôt du médicament dans la cavité buccale et le pharynx. L'utilisation d'une chambre d'inhalation et le rinçage de la bouche après inhalation réduisent ce risque. Les autres effets cités surviennent principalement avec des doses élevées utilisées au long cours.",
      points: 10,
    },
  ],
};

// Module 3 : Pharmacologie des médicaments de l'asthme
const m3_chapitre1: ModuleSection = {
  id: "m3_chapitre1",
  title: "Classes thérapeutiques et mécanismes d'action",
  order: 1,
  blocks: [
    {
      id: "m3_intro_c1",
      type: ContentType.TEXT,
      title: "Introduction",
      content: `
        <h2 class="text-xl font-bold mb-3">Classes thérapeutiques et mécanismes d'action</h2>
        <p class="mb-4">Ce chapitre détaille les différentes classes de médicaments utilisés dans le traitement de l'asthme, leurs mécanismes d'action et leurs effets pharmacologiques.</p>
        
        <div class="bg-blue-50 p-4 rounded-md mb-6">
          <h4 class="text-blue-800 font-medium mb-2">Objectifs d'apprentissage</h4>
          <ul class="text-blue-700 list-disc list-inside">
            <li>Comprendre les mécanismes d'action des principales classes thérapeutiques</li>
            <li>Connaître les différentes molécules disponibles et leurs spécificités</li>
            <li>Distinguer les médicaments de secours et de fond</li>
            <li>Appréhender les effets indésirables des traitements</li>
          </ul>
        </div>
      `,
    },
    {
      id: "m3_bronchodilatateurs",
      type: ContentType.TEXT,
      title: "Bronchodilatateurs",
      content: `
        <h3 class="text-lg font-medium mb-2">Bêta-2 agonistes</h3>
        <p class="mb-4">Principal groupe de bronchodilatateurs utilisés dans l'asthme :</p>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Mécanisme d'action</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Liaison aux récepteurs β2-adrénergiques sur les cellules musculaires lisses bronchiques</li>
              <li>Activation de l'adénylate cyclase</li>
              <li>Augmentation de l'AMP cyclique intracellulaire</li>
              <li>Relaxation du muscle lisse bronchique</li>
              <li>Effet bronchodilatateur rapide</li>
            </ul>
          </div>
          
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Effets pharmacologiques</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Bronchodilatation rapide et puissante</li>
              <li>Inhibition de la libération de médiateurs par les mastocytes</li>
              <li>Augmentation de la clairance mucociliaire</li>
              <li>Diminution de la perméabilité capillaire</li>
              <li>Protection contre les bronchospasmes induits par divers stimuli</li>
            </ul>
          </div>
        </div>
        
        <h4 class="font-medium mb-2">Classification selon la durée d'action</h4>
        <div class="overflow-x-auto mb-6">
          <table class="min-w-full bg-white border border-gray-200">
            <thead>
              <tr class="bg-primary bg-opacity-10">
                <th class="py-2 px-4 border-b text-left font-medium">Type</th>
                <th class="py-2 px-4 border-b text-left font-medium">Molécules</th>
                <th class="py-2 px-4 border-b text-left font-medium">Durée d'action</th>
                <th class="py-2 px-4 border-b text-left font-medium">Utilisation</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="py-2 px-4 border-b font-medium">SABA<br>(β2 à courte durée d'action)</td>
                <td class="py-2 px-4 border-b">Salbutamol<br>Terbutaline</td>
                <td class="py-2 px-4 border-b">4-6 heures</td>
                <td class="py-2 px-4 border-b">Traitement de secours<br>Crise d'asthme</td>
              </tr>
              <tr>
                <td class="py-2 px-4 border-b font-medium">LABA<br>(β2 à longue durée d'action)</td>
                <td class="py-2 px-4 border-b">Salmétérol<br>Formotérol<br>Vilantérol</td>
                <td class="py-2 px-4 border-b">12-24 heures</td>
                <td class="py-2 px-4 border-b">Traitement de fond<br>(toujours associés à des CSI)</td>
              </tr>
              <tr>
                <td class="py-2 px-4 border-b font-medium">ULTRA-LABA</td>
                <td class="py-2 px-4 border-b">Indacatérol<br>Olodatérol</td>
                <td class="py-2 px-4 border-b">≥ 24 heures</td>
                <td class="py-2 px-4 border-b">Principalement utilisés dans la BPCO</td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <h4 class="font-medium mb-2">Effets indésirables et précautions</h4>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">Effets systémiques</span> : Tachycardie, tremblements, hypokaliémie, hyperglycémie</li>
          <li><span class="font-medium">Tolérance</span> : Diminution progressive de l'effet bronchodilatateur avec l'usage régulier (surtout SABA)</li>
          <li><span class="font-medium">Début d'action</span> : Rapide pour formotérol et SABA (3-5 min), plus lent pour salmétérol (15-20 min)</li>
          <li><span class="font-medium">Précautions</span> : Prudence chez les patients cardiaques, les hyperthyroïdiens et les diabétiques</li>
        </ul>
        
        <h3 class="text-lg font-medium mb-2">Anticholinergiques</h3>
        <p class="mb-4">Bronchodilatateurs agissant par un mécanisme différent des β2-agonistes :</p>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">Mécanisme d'action</span> : Blocage des récepteurs muscariniques (principalement M3)</li>
          <li><span class="font-medium">Effet</span> : Inhibition du tonus cholinergique bronchoconstricteur</li>
          <li><span class="font-medium">Molécules</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Courte durée d'action : Ipratropium (6-8h)</li>
              <li>Longue durée d'action : Tiotropium (24h), Uméclidinium, Aclidinium</li>
            </ul>
          </li>
          <li><span class="font-medium">Place dans l'asthme</span> : 
            <ul class="list-circle list-inside ml-6">
              <li>Traitement additif dans l'asthme sévère mal contrôlé</li>
              <li>Alternative pour les patients intolérants aux β2-agonistes</li>
              <li>Efficaces dans les exacerbations aiguës sévères</li>
            </ul>
          </li>
          <li><span class="font-medium">Effets indésirables</span> : Bouche sèche, goût métallique, rétention urinaire (rare)</li>
        </ul>
        
        <h3 class="text-lg font-medium mb-2">Théophylline</h3>
        <p class="mb-4">Bronchodilatateur d'usage plus limité aujourd'hui :</p>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">Mécanisme d'action</span> : Inhibition des phosphodiestérases, augmentation de l'AMPc</li>
          <li><span class="font-medium">Effets</span> : Bronchodilatation modérée, effet anti-inflammatoire à faible dose</li>
          <li><span class="font-medium">Préparations</span> : Formes à libération prolongée pour usage quotidien</li>
          <li><span class="font-medium">Limites</span> : 
            <ul class="list-circle list-inside ml-6">
              <li>Marge thérapeutique étroite (10-20 mg/L)</li>
              <li>Nombreuses interactions médicamenteuses</li>
              <li>Nécessité de surveillance des taux sériques</li>
            </ul>
          </li>
          <li><span class="font-medium">Effets indésirables</span> : Nausées, vomissements, tachycardie, arythmies, convulsions</li>
          <li><span class="font-medium">Place actuelle</span> : Traitement de 3e ou 4e ligne, usage restreint</li>
        </ul>
      `,
    },
    {
      id: "m3_anti_inflammatoires",
      type: ContentType.TEXT,
      title: "Anti-inflammatoires",
      content: `
        <h3 class="text-lg font-medium mb-2">Corticostéroïdes inhalés (CSI)</h3>
        <p class="mb-4">Pilier du traitement de fond de l'asthme :</p>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Mécanisme d'action</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Liaison au récepteur cytoplasmique des glucocorticoïdes</li>
              <li>Translocation du complexe vers le noyau</li>
              <li>Régulation de la transcription génique (activation/répression)</li>
              <li>Inhibition des facteurs de transcription pro-inflammatoires (NF-κB, AP-1)</li>
              <li>Réduction de la production de cytokines et médiateurs inflammatoires</li>
            </ul>
          </div>
          
          <div class="bg-white rounded-lg border border-gray-200 p-4">
            <h4 class="font-medium text-primary mb-2">Effets anti-inflammatoires</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Diminution du nombre et de l'activation des cellules inflammatoires</li>
              <li>Réduction de la perméabilité vasculaire et de l'œdème muqueux</li>
              <li>Diminution de la sécrétion de mucus</li>
              <li>Réduction de l'hyperréactivité bronchique</li>
              <li>Prévention du remodelage bronchique</li>
            </ul>
          </div>
        </div>
        
        <h4 class="font-medium mb-2">Principales molécules</h4>
        <div class="overflow-x-auto mb-6">
          <table class="min-w-full bg-white border border-gray-200">
            <thead>
              <tr class="bg-primary bg-opacity-10">
                <th class="py-2 px-4 border-b text-left font-medium">Molécule</th>
                <th class="py-2 px-4 border-b text-left font-medium">Puissance relative</th>
                <th class="py-2 px-4 border-b text-left font-medium">Dose quotidienne faible (μg)</th>
                <th class="py-2 px-4 border-b text-left font-medium">Dose quotidienne moyenne (μg)</th>
                <th class="py-2 px-4 border-b text-left font-medium">Dose quotidienne élevée (μg)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="py-2 px-4 border-b">Béclométasone (HFA)</td>
                <td class="py-2 px-4 border-b">+++</td>
                <td class="py-2 px-4 border-b">100-200</td>
                <td class="py-2 px-4 border-b">200-400</td>
                <td class="py-2 px-4 border-b">>400</td>
              </tr>
              <tr>
                <td class="py-2 px-4 border-b">Budésonide</td>
                <td class="py-2 px-4 border-b">++</td>
                <td class="py-2 px-4 border-b">200-400</td>
                <td class="py-2 px-4 border-b">400-800</td>
                <td class="py-2 px-4 border-b">>800</td>
              </tr>
              <tr>
                <td class="py-2 px-4 border-b">Fluticasone propionate</td>
                <td class="py-2 px-4 border-b">++++</td>
                <td class="py-2 px-4 border-b">100-250</td>
                <td class="py-2 px-4 border-b">250-500</td>
                <td class="py-2 px-4 border-b">>500</td>
              </tr>
              <tr>
                <td class="py-2 px-4 border-b">Ciclésonide</td>
                <td class="py-2 px-4 border-b">++++</td>
                <td class="py-2 px-4 border-b">80-160</td>
                <td class="py-2 px-4 border-b">160-320</td>
                <td class="py-2 px-4 border-b">>320</td>
              </tr>
              <tr>
                <td class="py-2 px-4 border-b">Mométasone furoate</td>
                <td class="py-2 px-4 border-b">++++</td>
                <td class="py-2 px-4 border-b">100-200</td>
                <td class="py-2 px-4 border-b">200-400</td>
                <td class="py-2 px-4 border-b">>400</td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <h4 class="font-medium mb-2">Effets indésirables</h4>
        <ul class="list-disc list-inside space-y-1">
          <li><span class="font-medium">Effets locaux</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Candidose oropharyngée (5-10%)</li>
              <li>Dysphonie (altération de la voix)</li>
              <li>Toux, irritation pharyngée</li>
              <li>Prévention : rinçage buccal, chambre d'inhalation</li>
            </ul>
          </li>
          <li><span class="font-medium">Effets systémiques (doses élevées)</span> :
            <ul class="list-circle list-inside ml-6">
              <li>Suppression de l'axe hypothalamo-hypophyso-surrénalien</li>
              <li>Diminution de la densité osseuse</li>
              <li>Retard de croissance (enfants, généralement rattrapé)</li>
              <li>Cataracte, glaucome</li>
              <li>Ecchymoses faciles</li>
            </ul>
          </li>
        </ul>
        
        <h3 class="text-lg font-medium mb-2">Antagonistes des récepteurs des leucotriènes (ARLT)</h3>
        <p class="mb-4">Anti-inflammatoires non stéroïdiens :</p>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">Mécanisme d'action</span> : Blocage des récepteurs cysLT1 des leucotriènes</li>
          <li><span class="font-medium">Effets</span> : 
            <ul class="list-circle list-inside ml-6">
              <li>Bronchodilatation légère</li>
              <li>Réduction de l'inflammation des voies aériennes</li>
              <li>Diminution de la production de mucus</li>
              <li>Réduction de l'hyperréactivité bronchique</li>
            </ul>
          </li>
          <li><span class="font-medium">Molécules</span> : Montélukast, Zafirlukast, Pranlukast</li>
          <li><span class="font-medium">Place dans le traitement</span> : 
            <ul class="list-circle list-inside ml-6">
              <li>Alternative aux CSI à faible dose dans l'asthme léger</li>
              <li>Traitement additif aux CSI</li>
              <li>Particulièrement efficaces dans l'asthme induit par l'aspirine</li>
              <li>Bonne efficacité dans l'asthme induit par l'exercice</li>
            </ul>
          </li>
          <li><span class="font-medium">Avantages</span> : Administration orale, bon profil de tolérance</li>
          <li><span class="font-medium">Effets indésirables</span> : Céphalées, troubles digestifs, élévation transitoire des enzymes hépatiques</li>
          <li><span class="font-medium">Mises en garde</span> : Risque de réactions neuropsychiatriques (anxiété, dépression)</li>
        </ul>
      `,
    },
    {
      id: "m3_therapies_biologiques",
      type: ContentType.TEXT,
      title: "Biothérapies ciblées",
      content: `
        <h3 class="text-lg font-medium mb-2">Anti-IgE : Omalizumab</h3>
        <p class="mb-4">Premier anticorps monoclonal approuvé pour l'asthme :</p>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">Mécanisme d'action</span> : Liaison aux IgE circulantes, empêchant leur fixation aux récepteurs FcεRI</li>
          <li><span class="font-medium">Effets</span> : 
            <ul class="list-circle list-inside ml-6">
              <li>Diminution des IgE circulantes libres</li>
              <li>Régulation négative des récepteurs FcεRI</li>
              <li>Réduction de la dégranulation mastocytaire</li>
              <li>Diminution de l'inflammation médiée par les IgE</li>
            </ul>
          </li>
          <li><span class="font-medium">Indications</span> : Asthme allergique sévère, avec sensibilisation allergénique et taux d'IgE élevés</li>
          <li><span class="font-medium">Administration</span> : Injections sous-cutanées toutes les 2-4 semaines (dose selon poids et taux d'IgE)</li>
          <li><span class="font-medium">Efficacité</span> : Réduction des exacerbations, diminution des doses de CSI, amélioration de la qualité de vie</li>
          <li><span class="font-medium">Effets indésirables</span> : Réactions au site d'injection, céphalées, risque anaphylactique faible</li>
        </ul>
        
        <h3 class="text-lg font-medium mb-2">Anti-IL5 : Mépolizumab, Reslizumab</h3>
        <p class="mb-4">Anticorps monoclonaux ciblant la voie IL-5 :</p>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">Mécanisme d'action</span> : Liaison à l'IL-5, empêchant son interaction avec son récepteur</li>
          <li><span class="font-medium">Effets</span> : 
            <ul class="list-circle list-inside ml-6">
              <li>Réduction du recrutement, de l'activation et de la survie des éosinophiles</li>
              <li>Diminution de l'inflammation éosinophilique</li>
            </ul>
          </li>
          <li><span class="font-medium">Indications</span> : Asthme éosinophilique sévère réfractaire (éosinophiles sanguins ≥ 300/μL)</li>
          <li><span class="font-medium">Administration</span> : 
            <ul class="list-circle list-inside ml-6">
              <li>Mépolizumab : injections sous-cutanées mensuelles</li>
              <li>Reslizumab : perfusions intraveineuses mensuelles</li>
            </ul>
          </li>
          <li><span class="font-medium">Efficacité</span> : Réduction significative des exacerbations, épargne cortisonique</li>
          <li><span class="font-medium">Effets indésirables</span> : Céphalées, réactions d'hypersensibilité, susceptibilité aux infections parasitaires</li>
        </ul>
        
        <h3 class="text-lg font-medium mb-2">Anti-IL5R : Benralizumab</h3>
        <p class="mb-4">Anticorps monoclonal dirigé contre la sous-unité α du récepteur de l'IL-5 :</p>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">Mécanisme d'action</span> : Liaison au récepteur IL-5Rα et déplétion des éosinophiles par cytotoxicité cellulaire dépendante des anticorps (ADCC)</li>
          <li><span class="font-medium">Avantage</span> : Déplétion rapide et profonde des éosinophiles (dans les 24h)</li>
          <li><span class="font-medium">Indications</span> : Asthme éosinophilique sévère réfractaire</li>
          <li><span class="font-medium">Administration</span> : Injections sous-cutanées toutes les 4 semaines pour les 3 premières doses, puis toutes les 8 semaines</li>
          <li><span class="font-medium">Efficacité</span> : Réduction des exacerbations, amélioration de la fonction pulmonaire</li>
        </ul>
        
        <h3 class="text-lg font-medium mb-2">Anti-IL4R : Dupilumab</h3>
        <p class="mb-4">Anticorps monoclonal ciblant la sous-unité α du récepteur de l'IL-4 (partagée avec le récepteur de l'IL-13) :</p>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li><span class="font-medium">Mécanisme d'action</span> : Inhibition de la signalisation de l'IL-4 et de l'IL-13</li>
          <li><span class="font-medium">Effets</span> : 
            <ul class="list-circle list-inside ml-6">
              <li>Réduction de l'inflammation de type 2</li>
              <li>Diminution de la production de cytokines Th2</li>
              <li>Réduction de la production d'IgE</li>
              <li>Diminution de l'hyperplasie des cellules caliciformes</li>
            </ul>
          </li>
          <li><span class="font-medium">Indications</span> : Asthme éosinophilique ou avec inflammation de type 2 (FeNO élevé)</li>
          <li><span class="font-medium">Particularité</span> : Efficace dans la dermatite atopique et la polypose nasosinusienne (comorbidités fréquentes)</li>
          <li><span class="font-medium">Administration</span> : Injections sous-cutanées bimensuelles</li>
          <li><span class="font-medium">Effets indésirables</span> : Réactions au site d'injection, conjonctivite, hyperéosinophilie transitoire</li>
        </ul>
        
        <div class="bg-yellow-50 p-4 rounded-md mb-6">
          <h5 class="text-yellow-800 font-medium mb-2">Évolution des biothérapies</h5>
          <p class="text-yellow-700">
            Les biothérapies représentent une avancée majeure dans la prise en charge de l'asthme sévère, permettant 
            un traitement personnalisé selon le phénotype inflammatoire. Leur coût élevé limite cependant leur utilisation 
            aux patients les plus sévères, ne répondant pas de façon satisfaisante aux traitements conventionnels optimisés.
          </p>
        </div>
      `,
    },
    {
      id: "m3_quiz_chapitre1",
      type: ContentType.QUIZ,
      title: "Quiz: Classes thérapeutiques et mécanismes d'action",
      content:
        "Testez vos connaissances sur les classes thérapeutiques et les mécanismes d'action des médicaments de l'asthme.",
      quizData: m3_chapitre1Quiz,
    },
  ],
};

// Définition du contenu de tous les modules
export const moduleContent = {
  module1: [chapitre1, chapitre2, chapitre3, chapitre4],
  module2: [m2_chapitre1, m2_chapitre2, m2_chapitre3],
  module3: [m3_chapitre1, m3_chapitre2],
  module4: [
    {
      id: "m4_chapitre1",
      title: "Exacerbations et prise en charge d'urgence",
      order: 1,
      blocks: [
        {
          id: "m4_intro_c1",
          type: ContentType.TEXT,
          title: "Introduction",
          content: `
            <h2 class="text-xl font-bold mb-3">Exacerbations asthmatiques et prise en charge d'urgence</h2>
            <p class="mb-4">Les exacerbations d'asthme, communément appelées "crises d'asthme", sont des épisodes aigus ou subaigus d'aggravation progressive des symptômes respiratoires, associés à une diminution du débit expiratoire.</p>
            
            <div class="bg-blue-50 p-4 rounded-md mb-6">
              <h4 class="text-blue-800 font-medium mb-2">Objectifs d'apprentissage</h4>
              <ul class="text-blue-700 list-disc list-inside">
                <li>Comprendre la physiopathologie des exacerbations asthmatiques</li>
                <li>Reconnaître les signes de gravité d'une crise d'asthme</li>
                <li>Maîtriser le protocole de prise en charge d'urgence</li>
                <li>Connaître les critères d'hospitalisation et la stratégie post-exacerbation</li>
              </ul>
            </div>
            
            <h3 class="text-lg font-medium mb-2">Définition et mécanismes</h3>
            <p class="mb-4">L'exacerbation d'asthme est caractérisée par:</p>
            <ul class="list-disc list-inside space-y-1 mb-4">
              <li>Une augmentation de l'inflammation des voies aériennes</li>
              <li>Une contraction accrue du muscle lisse bronchique</li>
              <li>Une hypersécrétion de mucus</li>
              <li>Une formation d'œdème de la paroi bronchique</li>
            </ul>
            
            <p class="mb-4">Ces phénomènes conduisent à une obstruction sévère des voies aériennes, entraînant une limitation du débit d'air, particulièrement à l'expiration, et une ventilation inadéquate.</p>
            
            <h3 class="text-lg font-medium mb-2">Facteurs déclenchants des exacerbations</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div class="bg-white rounded-lg border border-gray-200 p-4">
                <h4 class="font-medium text-primary mb-2">Facteurs environnementaux</h4>
                <ul class="list-disc list-inside space-y-1">
                  <li>Infections virales respiratoires (70-80% des cas)</li>
                  <li>Allergènes (pollens, acariens, animaux)</li>
                  <li>Polluants atmosphériques</li>
                  <li>Tabagisme actif ou passif</li>
                  <li>Variations climatiques</li>
                </ul>
              </div>
              
              <div class="bg-white rounded-lg border border-gray-200 p-4">
                <h4 class="font-medium text-primary mb-2">Facteurs intrinsèques</h4>
                <ul class="list-disc list-inside space-y-1">
                  <li>Mauvaise observance du traitement de fond</li>
                  <li>Technique d'inhalation incorrecte</li>
                  <li>Asthme sévère ou non contrôlé</li>
                  <li>Stress et facteurs psychologiques</li>
                  <li>Comorbidités non traitées (rhinosinusite, RGO)</li>
                </ul>
              </div>
            </div>
          `,
        },
        {
          id: "m4_evaluation_gravite",
          type: ContentType.TEXT,
          title: "Évaluation de la gravité",
          content: `
            <h3 class="text-lg font-medium mb-2">Évaluation clinique de la gravité</h3>
            <p class="mb-4">L'évaluation rapide et précise de la gravité d'une exacerbation est essentielle pour orienter la prise en charge. Elle se base sur plusieurs paramètres cliniques et paracliniques.</p>
            
            <div class="overflow-x-auto mb-6">
              <table class="min-w-full bg-white border border-gray-200">
                <thead>
                  <tr class="bg-primary bg-opacity-10">
                    <th class="py-2 px-4 border-b text-left font-medium">Paramètre</th>
                    <th class="py-2 px-4 border-b text-left font-medium">Légère à modérée</th>
                    <th class="py-2 px-4 border-b text-left font-medium">Sévère</th>
                    <th class="py-2 px-4 border-b text-left font-medium">Mise en jeu du pronostic vital</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td class="py-2 px-4 border-b font-medium">Conscience</td>
                    <td class="py-2 px-4 border-b">Normale</td>
                    <td class="py-2 px-4 border-b">Agitation possible</td>
                    <td class="py-2 px-4 border-b">Confusion, somnolence</td>
                  </tr>
                  <tr>
                    <td class="py-2 px-4 border-b font-medium">Parole</td>
                    <td class="py-2 px-4 border-b">Phrases normales</td>
                    <td class="py-2 px-4 border-b">Phrases entrecoupées</td>
                    <td class="py-2 px-4 border-b">Mots isolés ou impossibilité de parler</td>
                  </tr>
                  <tr>
                    <td class="py-2 px-4 border-b font-medium">Fréquence respiratoire</td>
                    <td class="py-2 px-4 border-b">Augmentée</td>
                    <td class="py-2 px-4 border-b">Souvent > 30/min</td>
                    <td class="py-2 px-4 border-b">Bradypnée ou gasps</td>
                  </tr>
                  <tr>
                    <td class="py-2 px-4 border-b font-medium">Utilisation des muscles accessoires</td>
                    <td class="py-2 px-4 border-b">Absente ou modérée</td>
                    <td class="py-2 px-4 border-b">Présente, marquée</td>
                    <td class="py-2 px-4 border-b">Épuisement respiratoire, respiration paradoxale</td>
                  </tr>
                  <tr>
                    <td class="py-2 px-4 border-b font-medium">Fréquence cardiaque</td>
                    <td class="py-2 px-4 border-b">< 120/min</td>
                    <td class="py-2 px-4 border-b">≥ 120/min</td>
                    <td class="py-2 px-4 border-b">Bradycardie relative</td>
                  </tr>
                  <tr>
                    <td class="py-2 px-4 border-b font-medium">SpO2 (air ambiant)</td>
                    <td class="py-2 px-4 border-b">≥ 94%</td>
                    <td class="py-2 px-4 border-b">90-94%</td>
                    <td class="py-2 px-4 border-b">< 90%</td>
                  </tr>
                  <tr>
                    <td class="py-2 px-4 border-b font-medium">DEP (% théorique)</td>
                    <td class="py-2 px-4 border-b">≥ 50%</td>
                    <td class="py-2 px-4 border-b">33-50%</td>
                    <td class="py-2 px-4 border-b">< 33%</td>
                  </tr>
                </tbody>
              </table>
            </div>
            
            <h3 class="text-lg font-medium mb-2">L'asthme aigu grave (AAG)</h3>
            <p class="mb-4">L'asthme aigu grave est une urgence vitale nécessitant une prise en charge immédiate. Il est défini par la présence d'au moins un des critères suivants :</p>
            
            <div class="bg-red-50 p-4 rounded-md mb-6">
              <h4 class="text-red-800 font-medium mb-2">Critères de gravité (GINA)</h4>
              <ul class="text-red-700 list-disc list-inside">
                <li>DEP < 33% de la meilleure valeur personnelle ou de la valeur théorique</li>
                <li>SpO2 < 92% sous oxygène</li>
                <li>PaO2 < 60 mmHg</li>
                <li>PaCO2 > 45 mmHg (hypercapnie = signe de gravité extrême)</li>
                <li>Silence auscultatoire</li>
                <li>Troubles de la conscience</li>
                <li>Épuisement respiratoire, respiration paradoxale</li>
                <li>Cyanose</li>
                <li>Absence de réponse au traitement initial</li>
              </ul>
            </div>
          `,
        },
        {
          id: "m4_prise_en_charge",
          type: ContentType.TEXT,
          title: "Prise en charge d'urgence",
          content: `
            <h3 class="text-lg font-medium mb-2">Protocole de prise en charge</h3>
            <p class="mb-4">La prise en charge d'une exacerbation d'asthme suit un protocole standardisé, adapté à la gravité de la situation.</p>
            
            <div class="space-y-6 mb-6">
              <div class="bg-white rounded-lg border border-gray-200 p-4">
                <h4 class="font-medium text-primary mb-2">Exacerbation légère à modérée</h4>
                <ol class="list-decimal list-inside space-y-1">
                  <li>Administrer un BDCA (bronchodilatateur de courte durée d'action) : 2-4 bouffées de salbutamol toutes les 20 minutes pendant 1 heure</li>
                  <li>Instaurer ou augmenter la corticothérapie inhalée</li>
                  <li>Considérer une corticothérapie orale si pas d'amélioration rapide (prednisone 40-50 mg/j pendant 5-7 jours)</li>
                  <li>Assurer un suivi dans les 24-48 heures</li>
                </ol>
              </div>
              
              <div class="bg-white rounded-lg border border-gray-200 p-4">
                <h4 class="font-medium text-primary mb-2">Exacerbation sévère</h4>
                <ol class="list-decimal list-inside space-y-1">
                  <li>Oxygénothérapie pour maintenir SpO2 ≥ 94%</li>
                  <li>BDCA à haute dose : nébulisation de salbutamol 5 mg toutes les 20 minutes ou 2,5 mg en continu</li>
                  <li>Anticholinergique associé : bromure d'ipratropium 0,5 mg en nébulisation</li>
                  <li>Corticothérapie systémique : méthylprednisolone 40-80 mg IV ou prednisone 40-50 mg PO</li>
                  <li>Envisager sulfate de magnésium IV (1-2 g) si pas de réponse au traitement initial</li>
                  <li>Surveillance continue (clinique, SpO2, FR, FC, PA)</li>
                  <li>Hospitalisation si pas d'amélioration dans les 2-4 heures</li>
                </ol>
              </div>
              
              <div class="bg-red-50 p-4 rounded-md">
                <h4 class="text-red-800 font-medium mb-2">Asthme aigu grave (en réanimation)</h4>
                <ol class="list-decimal list-inside space-y-1 text-red-700">
                  <li>Traitement médical maximal (salbutamol + ipratropium en nébulisation continue)</li>
                  <li>Corticothérapie IV à haute dose</li>
                  <li>Sulfate de magnésium IV</li>
                  <li>Envisager ventilation non invasive (VNI) si absence d'amélioration et épuisement respiratoire</li>
                  <li>Intubation et ventilation mécanique si échec de la VNI ou critères d'intubation d'emblée</li>
                  <li>Sédation adaptée pour éviter le bronchospasme</li>
                  <li>Ventilation protectrice (volume courant bas, pression plateau limitée)</li>
                  <li>Envisager curares si hypoxémie sévère réfractaire</li>
                </ol>
              </div>
            </div>
            
            <h3 class="text-lg font-medium mb-2">Surveillance et critères d'amélioration</h3>
            <p class="mb-4">La surveillance d'un patient en exacerbation doit être régulière et minutieuse, à la recherche de signes d'amélioration ou d'aggravation.</p>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div class="bg-white rounded-lg border border-gray-200 p-4">
                <h4 class="font-medium text-green-600 mb-2">Signes d'amélioration</h4>
                <ul class="list-disc list-inside space-y-1">
                  <li>Diminution de la dyspnée</li>
                  <li>Amélioration de la SpO2</li>
                  <li>Normalisation de la fréquence respiratoire</li>
                  <li>Diminution de la fréquence cardiaque</li>
                  <li>Amélioration du DEP > 60-70% du prédit</li>
                  <li>Diminution des sibilants</li>
                  <li>Capacité à terminer des phrases</li>
                </ul>
              </div>
              
              <div class="bg-white rounded-lg border border-gray-200 p-4">
                <h4 class="font-medium text-red-600 mb-2">Signes d'aggravation</h4>
                <ul class="list-disc list-inside space-y-1">
                  <li>Majoration de la dyspnée</li>
                  <li>Baisse de la SpO2 malgré l'oxygénothérapie</li>
                  <li>Augmentation ou diminution de la fréquence respiratoire</li>
                  <li>Fatigue, épuisement respiratoire</li>
                  <li>Apparition d'un silence auscultatoire</li>
                  <li>Cyanose</li>
                  <li>Altération de la conscience</li>
                </ul>
              </div>
            </div>
          `,
        },
        {
          id: "m4_chapitre1_quiz",
          type: ContentType.QUIZ,
          title: "Quiz: Exacerbations et prise en charge d'urgence",
          content:
            "Testez vos connaissances sur les exacerbations asthmatiques et leur prise en charge d'urgence.",
          quizData: {
            questions: [
              {
                id: "q1_m4ch1",
                text: "Quel est le principal facteur déclenchant des exacerbations d'asthme ?",
                type: "multiple-choice",
                options: [
                  { id: "a", text: "Infections virales respiratoires" },
                  { id: "b", text: "Pollution atmosphérique" },
                  { id: "c", text: "Stress psychologique" },
                  { id: "d", text: "Exercice physique" },
                ],
                correctOptionId: "a",
                explanation:
                  "Les infections virales respiratoires sont responsables de 70 à 80% des exacerbations d'asthme, notamment les rhinovirus qui sont la cause la plus fréquente du rhume banal.",
              },
              {
                id: "q2_m4ch1",
                text: "Parmi les signes suivants, lequel indique une exacerbation mettant en jeu le pronostic vital ?",
                type: "multiple-choice",
                options: [
                  { id: "a", text: "Fréquence respiratoire à 25/min" },
                  { id: "b", text: "SpO2 à 93%" },
                  { id: "c", text: "PaCO2 > 45 mmHg" },
                  { id: "d", text: "DEP à 40% de la valeur théorique" },
                ],
                correctOptionId: "c",
                explanation:
                  "Une PaCO2 > 45 mmHg (hypercapnie) est un signe d'hypoventilation alvéolaire sévère indiquant un épuisement respiratoire et une mise en jeu du pronostic vital immédiate. C'est un signe tardif et de gravité extrême.",
              },
              {
                id: "q3_m4ch1",
                text: "Quelle est la posologie correcte de la corticothérapie orale lors d'une exacerbation ?",
                type: "multiple-choice",
                options: [
                  {
                    id: "a",
                    text: "10-20 mg/jour de prednisone pendant 10-14 jours",
                  },
                  {
                    id: "b",
                    text: "40-50 mg/jour de prednisone pendant 5-7 jours",
                  },
                  {
                    id: "c",
                    text: "100-120 mg/jour de prednisone pendant 3 jours",
                  },
                  { id: "d", text: "5 mg/jour de prednisone pendant 1 mois" },
                ],
                correctOptionId: "b",
                explanation:
                  "La posologie recommandée est de 40-50 mg/jour de prednisone (ou équivalent) pendant 5-7 jours, sans nécessité de diminution progressive pour cette durée courte de traitement.",
              },
              {
                id: "q4_m4ch1",
                text: "Quel médicament de seconde ligne peut être administré en cas d'asthme aigu grave ne répondant pas au traitement standard ?",
                type: "multiple-choice",
                options: [
                  { id: "a", text: "Aminophylline intraveineuse" },
                  { id: "b", text: "Sulfate de magnésium intraveineux" },
                  { id: "c", text: "Adrénaline sous-cutanée" },
                  { id: "d", text: "Terbutaline intraveineuse" },
                ],
                correctOptionId: "b",
                explanation:
                  "Le sulfate de magnésium IV (1-2 g en perfusion unique) peut être administré dans l'asthme aigu grave ne répondant pas au traitement initial. Il a un effet bronchodilatateur et anti-inflammatoire.",
              },
            ],
          },
        },
      ],
    },
    {
      id: "m4_chapitre2",
      title: "Suivi post-exacerbation et prévention",
      order: 2,
      blocks: [
        {
          id: "m4_intro_c2",
          type: ContentType.TEXT,
          title: "Introduction",
          content: `
            <h2 class="text-xl font-bold mb-3">Suivi post-exacerbation et prévention des récidives</h2>
            <p class="mb-4">La période qui suit une exacerbation d'asthme est cruciale pour prévenir les récidives et optimiser le contrôle à long terme de la maladie. Une approche structurée est nécessaire pour identifier les facteurs déclenchants, ajuster le traitement et éduquer le patient.</p>
            
            <div class="bg-blue-50 p-4 rounded-md mb-6">
              <h4 class="text-blue-800 font-medium mb-2">Objectifs d'apprentissage</h4>
              <ul class="text-blue-700 list-disc list-inside">
                <li>Comprendre les enjeux de la phase post-exacerbation</li>
                <li>Maîtriser la stratégie d'ajustement thérapeutique</li>
                <li>Connaître les éléments essentiels de l'éducation thérapeutique</li>
                <li>Identifier les patients à risque de récidive</li>
              </ul>
            </div>
            
            <h3 class="text-lg font-medium mb-2">Planification du suivi</h3>
            <p class="mb-4">Après une exacerbation, un suivi médical rapproché est indispensable :</p>
            <ul class="list-disc list-inside space-y-1 mb-6">
              <li>Consultation médicale de contrôle dans les 2-7 jours après une exacerbation sévère ou une hospitalisation</li>
              <li>Réévaluation à 1 mois pour tous les patients ayant présenté une exacerbation</li>
              <li>Orientation vers un pneumologue en cas d'exacerbation sévère ou récidivante</li>
              <li>Mise en place d'un suivi régulier tous les 1-3 mois jusqu'à stabilisation</li>
            </ul>
          `,
        },
        {
          id: "m4_ajustement_traitement",
          type: ContentType.TEXT,
          title: "Ajustement du traitement",
          content: `
            <h3 class="text-lg font-medium mb-2">Optimisation du traitement de fond</h3>
            <p class="mb-4">L'ajustement thérapeutique après une exacerbation vise à prévenir les récidives et améliorer le contrôle global de l'asthme :</p>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div class="bg-white rounded-lg border border-gray-200 p-4">
                <h4 class="font-medium text-primary mb-2">Principes d'ajustement</h4>
                <ul class="list-disc list-inside space-y-1">
                  <li>Réévaluer la sévérité et le niveau de contrôle de l'asthme</li>
                  <li>Vérifier l'adhérence au traitement antérieur</li>
                  <li>Évaluer la technique d'inhalation</li>
                  <li>Rechercher les facteurs ayant déclenché l'exacerbation</li>
                  <li>Réviser le traitement de fond selon l'approche par paliers du GINA</li>
                </ul>
              </div>
              
              <div class="bg-white rounded-lg border border-gray-200 p-4">
                <h4 class="font-medium text-primary mb-2">Modifications thérapeutiques courantes</h4>
                <ul class="list-disc list-inside space-y-1">
                  <li>Augmentation de la dose de CSI (corticostéroïdes inhalés)</li>
                  <li>Passage à une association CSI + LABA (bronchodilatateur de longue durée d'action)</li>
                  <li>Ajout d'un antileucotriene en cas d'asthme allergique</li>
                  <li>Considérer un traitement add-on (tiotropium, anti-IgE) en cas d'asthme sévère</li>
                  <li>Maintien du traitement optimisé pendant au moins 3 mois</li>
                </ul>
              </div>
            </div>
            
            <h3 class="text-lg font-medium mb-2">Traitement des comorbidités</h3>
            <p class="mb-4">Les comorbidités non contrôlées peuvent contribuer aux exacerbations et doivent être prises en charge activement :</p>
            
            <div class="overflow-x-auto mb-6">
              <table class="min-w-full bg-white border border-gray-200">
                <thead>
                  <tr class="bg-primary bg-opacity-10">
                    <th class="py-2 px-4 border-b text-left font-medium">Comorbidité</th>
                    <th class="py-2 px-4 border-b text-left font-medium">Impact sur l'asthme</th>
                    <th class="py-2 px-4 border-b text-left font-medium">Prise en charge</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td class="py-2 px-4 border-b font-medium">Rhinosinusite/Polypose nasale</td>
                    <td class="py-2 px-4 border-b">Inflammation des voies respiratoires supérieures contribuant à l'hyperréactivité bronchique</td>
                    <td class="py-2 px-4 border-b">Corticoïdes nasaux, antihistaminiques, traitement des infections sinusiennes</td>
                  </tr>
                  <tr>
                    <td class="py-2 px-4 border-b font-medium">Reflux gastro-œsophagien (RGO)</td>
                    <td class="py-2 px-4 border-b">Micro-aspirations provoquant une inflammation et un bronchospasme</td>
                    <td class="py-2 px-4 border-b">IPP, mesures hygiéno-diététiques, élévation de la tête du lit</td>
                  </tr>
                  <tr>
                    <td class="py-2 px-4 border-b font-medium">Obésité</td>
                    <td class="py-2 px-4 border-b">Effet mécanique sur les volumes pulmonaires, état pro-inflammatoire systémique</td>
                    <td class="py-2 px-4 border-b">Programme de perte de poids, activité physique adaptée</td>
                  </tr>
                  <tr>
                    <td class="py-2 px-4 border-b font-medium">Anxiété/Dépression</td>
                    <td class="py-2 px-4 border-b">Impact sur la perception des symptômes et l'adhérence au traitement</td>
                    <td class="py-2 px-4 border-b">Soutien psychologique, anxiolytiques/antidépresseurs si nécessaire</td>
                  </tr>
                </tbody>
              </table>
            </div>
          `,
        },
        {
          id: "m4_prevention",
          type: ContentType.TEXT,
          title: "Mesures préventives",
          content: `
            <h3 class="text-lg font-medium mb-2">Plan d'action personnalisé écrit</h3>
            <p class="mb-4">Tout patient ayant subi une exacerbation doit bénéficier d'un plan d'action écrit, élément central de l'éducation thérapeutique :</p>
            
            <div class="bg-white rounded-lg border border-gray-200 p-4 mb-6">
              <h4 class="font-medium text-primary mb-2">Éléments du plan d'action</h4>
              <ul class="list-disc list-inside space-y-1">
                <li>Traitements quotidiens de fond à prendre régulièrement</li>
                <li>Signes et symptômes d'alerte d'une aggravation</li>
                <li>Modifications temporaires du traitement en cas de symptômes</li>
                <li>Quand et comment intensifier le traitement</li>
                <li>Quand consulter en urgence ou appeler les secours</li>
                <li>Coordonnées des professionnels de santé à contacter</li>
              </ul>
            </div>
            
            <h3 class="text-lg font-medium mb-2">Éviction des facteurs déclenchants</h3>
            <p class="mb-4">L'identification et l'éviction des facteurs déclenchants sont essentielles pour prévenir les récidives :</p>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div class="bg-white rounded-lg border border-gray-200 p-4">
                <h4 class="font-medium text-primary mb-2">Mesures générales</h4>
                <ul class="list-disc list-inside space-y-1">
                  <li>Arrêt du tabagisme actif et évitement du tabagisme passif</li>
                  <li>Éviction des allergènes identifiés (acariens, pollens, animaux)</li>
                  <li>Précautions lors des activités sportives (échauffement, traitement préventif)</li>
                  <li>Vaccination antigrippale annuelle</li>
                  <li>Vaccination anti-pneumococcique chez les patients à risque</li>
                </ul>
              </div>
              
              <div class="bg-white rounded-lg border border-gray-200 p-4">
                <h4 class="font-medium text-primary mb-2">Mesures professionnelles</h4>
                <ul class="list-disc list-inside space-y-1">
                  <li>Identification des expositions professionnelles à risque</li>
                  <li>Aménagement du poste de travail si possible</li>
                  <li>Port d'équipements de protection respiratoire</li>
                  <li>Évaluation de l'aptitude au poste de travail</li>
                  <li>Déclaration en maladie professionnelle si applicable</li>
                </ul>
              </div>
            </div>
            
            <h3 class="text-lg font-medium mb-2">Éducation thérapeutique du patient</h3>
            <p class="mb-4">L'éducation thérapeutique est un élément clé pour prévenir les exacerbations futures :</p>
            
            <div class="bg-blue-50 p-4 rounded-md mb-6">
              <h4 class="text-blue-800 font-medium mb-2">Programme d'éducation post-exacerbation</h4>
              <ul class="text-blue-700 list-disc list-inside">
                <li>Renforcement des connaissances sur l'asthme et son traitement</li>
                <li>Vérification et correction de la technique d'inhalation</li>
                <li>Mesure régulière du DEP et tenue d'un journal des symptômes</li>
                <li>Reconnaissance précoce des signes d'aggravation</li>
                <li>Adhérence au traitement de fond et importance de sa régularité</li>
                <li>Consultation médicale régulière même en l'absence de symptômes</li>
              </ul>
            </div>
          `,
        },
        {
          id: "m4_chapitre2_quiz",
          type: ContentType.QUIZ,
          title: "Quiz: Suivi post-exacerbation et prévention",
          content:
            "Testez vos connaissances sur le suivi post-exacerbation et la prévention des récidives.",
          quizData: {
            questions: [
              {
                id: "q1_m4ch2",
                text: "Dans quel délai doit avoir lieu la consultation de suivi après une exacerbation sévère ayant nécessité une hospitalisation ?",
                type: "multiple-choice",
                options: [
                  { id: "a", text: "Dans les 24 heures suivant la sortie" },
                  { id: "b", text: "Dans les 2-7 jours suivant la sortie" },
                  { id: "c", text: "Dans les 2-3 semaines suivant la sortie" },
                  { id: "d", text: "Dans les 1-3 mois suivant la sortie" },
                ],
                correctOptionId: "b",
                explanation:
                  "Après une exacerbation sévère ou une hospitalisation, il est recommandé de revoir le patient dans les 2-7 jours pour évaluer sa récupération, ajuster son traitement et renforcer son éducation thérapeutique.",
              },
              {
                id: "q2_m4ch2",
                text: "Quelle est la durée minimale recommandée pour maintenir le traitement optimisé après une exacerbation ?",
                type: "multiple-choice",
                options: [
                  { id: "a", text: "2-4 semaines" },
                  { id: "b", text: "6-8 semaines" },
                  { id: "c", text: "Au moins 3 mois" },
                  { id: "d", text: "Au moins 6 mois" },
                ],
                correctOptionId: "c",
                explanation:
                  "Il est recommandé de maintenir le traitement optimisé pendant au moins 3 mois après une exacerbation pour stabiliser l'asthme et réduire le risque de récidive. Une réévaluation sera faite à ce moment pour envisager une éventuelle désescalade.",
              },
              {
                id: "q3_m4ch2",
                text: "Parmi les comorbidités suivantes, laquelle a le plus d'impact sur le contrôle de l'asthme ?",
                type: "multiple-choice",
                options: [
                  { id: "a", text: "Hypertension artérielle" },
                  { id: "b", text: "Rhinosinusite chronique" },
                  { id: "c", text: "Arthrose" },
                  { id: "d", text: "Hypercholestérolémie" },
                ],
                correctOptionId: "b",
                explanation:
                  "La rhinosinusite chronique a un impact majeur sur le contrôle de l'asthme en raison de la continuité des voies aériennes. L'inflammation des voies aériennes supérieures contribue à l'hyperréactivité bronchique et au mauvais contrôle de l'asthme.",
              },
              {
                id: "q4_m4ch2",
                text: "Quel élément est indispensable dans un plan d'action écrit pour l'asthme ?",
                type: "multiple-choice",
                options: [
                  { id: "a", text: "Une liste des aliments à éviter" },
                  { id: "b", text: "Des exercices respiratoires détaillés" },
                  {
                    id: "c",
                    text: "Les modifications temporaires du traitement en cas de symptômes",
                  },
                  { id: "d", text: "Un calendrier de visites chez le médecin" },
                ],
                correctOptionId: "c",
                explanation:
                  "Un plan d'action écrit doit impérativement inclure les modifications temporaires du traitement en cas d'aggravation des symptômes, permettant au patient d'agir rapidement et de manière appropriée pour éviter l'évolution vers une exacerbation sévère.",
              },
            ],
          },
        },
      ],
    },
  ],
  module5: [
    {
      id: "m5_chapitre1",
      title: "Asthme et comorbidités",
      order: 1,
      blocks: [
        {
          id: "m5_intro_c1",
          type: ContentType.TEXT,
          title: "Introduction",
          content: `
            <h2 class="text-xl font-bold mb-3">Asthme et comorbidités : interactions cliniques</h2>
            <p class="mb-4">L'asthme est souvent associé à diverses comorbidités qui peuvent influencer son expression clinique, son contrôle et sa réponse aux traitements. La reconnaissance et la prise en charge de ces comorbidités sont essentielles pour une approche globale et efficace du patient asthmatique.</p>
            
            <div class="bg-blue-50 p-4 rounded-md mb-6">
              <h4 class="text-blue-800 font-medium mb-2">Objectifs d'apprentissage</h4>
              <ul class="text-blue-700 list-disc list-inside">
                <li>Identifier les principales comorbidités associées à l'asthme</li>
                <li>Comprendre leur impact sur le contrôle de la maladie</li>
                <li>Maîtriser l'approche diagnostique des comorbidités</li>
                <li>Connaître les spécificités de la prise en charge de l'asthme avec comorbidités</li>
              </ul>
            </div>
            
            <h3 class="text-lg font-medium mb-2">Prévalence et impact des comorbidités</h3>
            <p class="mb-4">Les comorbidités sont fréquentes chez les patients asthmatiques et peuvent :</p>
            <ul class="list-disc list-inside space-y-1 mb-6">
              <li>Mimer ou aggraver les symptômes d'asthme</li>
              <li>Diminuer la réponse aux traitements standards</li>
              <li>Contribuer à un mauvais contrôle de la maladie</li>
              <li>Augmenter le risque d'exacerbations</li>
              <li>Réduire la qualité de vie des patients</li>
            </ul>
            
            <p class="mb-4">Selon plusieurs études épidémiologiques, plus de 80% des patients asthmatiques présentent au moins une comorbidité significative, et ce pourcentage augmente avec l'âge et la sévérité de l'asthme.</p>
          `,
        },
        {
          id: "m5_comorbidites_vr",
          type: ContentType.TEXT,
          title: "Comorbidités des voies respiratoires",
          content: `
            <h3 class="text-lg font-medium mb-2">Rhinite allergique et rhinosinusite</h3>
            <p class="mb-4">Les pathologies des voies aériennes supérieures sont extrêmement fréquentes chez les asthmatiques et ont un impact majeur sur le contrôle de la maladie.</p>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div class="bg-white rounded-lg border border-gray-200 p-4">
                <h4 class="font-medium text-primary mb-2">Rhinite allergique</h4>
                <ul class="list-disc list-inside space-y-1">
                  <li>Présente chez 60-80% des asthmatiques</li>
                  <li>Mécanisme commun d'inflammation médiée par les lymphocytes Th2</li>
                  <li>Concept de "voies aériennes uniques, maladie unique"</li>
                  <li>Le traitement de la rhinite améliore le contrôle de l'asthme</li>
                  <li>Prise en charge : corticoïdes nasaux, antihistaminiques, anti-leucotriènes</li>
                </ul>
              </div>
              
              <div class="bg-white rounded-lg border border-gray-200 p-4">
                <h4 class="font-medium text-primary mb-2">Rhinosinusite chronique et polypose nasale</h4>
                <ul class="list-disc list-inside space-y-1">
                  <li>Prévalence de 40-60% chez les asthmatiques</li>
                  <li>Fréquente dans l'asthme sévère et à début tardif</li>
                  <li>Association forte avec l'asthme à éosinophiles et l'AINS-EXA</li>
                  <li>Diagnostic : endoscopie nasale, scanner des sinus</li>
                  <li>Traitement : corticoïdes nasaux, lavages, chirurgie, biothérapies ciblées</li>
                </ul>
              </div>
            </div>
            
            <h3 class="text-lg font-medium mb-2">Autres pathologies respiratoires</h3>
            <div class="overflow-x-auto mb-6">
              <table class="min-w-full bg-white border border-gray-200">
                <thead>
                  <tr class="bg-primary bg-opacity-10">
                    <th class="py-2 px-4 border-b text-left font-medium">Comorbidité</th>
                    <th class="py-2 px-4 border-b text-left font-medium">Caractéristiques</th>
                    <th class="py-2 px-4 border-b text-left font-medium">Impact sur l'asthme</th>
                    <th class="py-2 px-4 border-b text-left font-medium">Approche thérapeutique</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td class="py-2 px-4 border-b font-medium">BPCO (Syndrome de chevauchement Asthme-BPCO)</td>
                    <td class="py-2 px-4 border-b">Inflammation mixte, obstruction partiellement réversible, remodelage bronchique</td>
                    <td class="py-2 px-4 border-b">Symptômes plus sévères, exacerbations plus fréquentes, déclin accéléré de la fonction pulmonaire</td>
                    <td class="py-2 px-4 border-b">CSI + LABA + LAMA, réhabilitation respiratoire, arrêt du tabac</td>
                  </tr>
                  <tr>
                    <td class="py-2 px-4 border-b font-medium">Bronchectasies</td>
                    <td class="py-2 px-4 border-b">Dilatation anormale et permanente des bronches, infections récurrentes</td>
                    <td class="py-2 px-4 border-b">Exacerbations plus fréquentes, moins bonne réponse aux CSI, colonisation bactérienne chronique</td>
                    <td class="py-2 px-4 border-b">Drainage bronchique, antibiotiques, macrolides au long cours</td>
                  </tr>
                  <tr>
                    <td class="py-2 px-4 border-b font-medium">Dysfonction des cordes vocales</td>
                    <td class="py-2 px-4 border-b">Adduction paradoxale des cordes vocales pendant la respiration</td>
                    <td class="py-2 px-4 border-b">Mimique l'asthme, résistance aux traitements anti-asthmatiques, surdiagnostic d'asthme sévère</td>
                    <td class="py-2 px-4 border-b">Orthophonie, thérapie respiratoire, traitement de l'anxiété</td>
                  </tr>
                </tbody>
              </table>
            </div>
          `,
        },
        {
          id: "m5_comorbidites_systémiques",
          type: ContentType.TEXT,
          title: "Comorbidités systémiques",
          content: `
            <h3 class="text-lg font-medium mb-2">Reflux gastro-œsophagien (RGO)</h3>
            <p class="mb-4">Le RGO est particulièrement fréquent chez les asthmatiques et peut contribuer significativement au mauvais contrôle de l'asthme.</p>
            
            <div class="bg-white rounded-lg border border-gray-200 p-4 mb-6">
              <h4 class="font-medium text-primary mb-2">Asthme et RGO : relation bidirectionnelle</h4>
              <ul class="list-disc list-inside space-y-1">
                <li>Prévalence de 40-80% chez les asthmatiques (vs 10-20% dans la population générale)</li>
                <li>Mécanismes : micro-aspirations acides, réflexe vagal, inflammation neurogène</li>
                <li>L'asthme peut aggraver le RGO (pression thoracique négative, aplatissement diaphragmatique)</li>
                <li>Certains médicaments anti-asthmatiques peuvent aggraver le RGO (théophylline, bêta-2 agonistes)</li>
                <li>Le RGO nocturne est associé à un asthme plus sévère et à des symptômes nocturnes</li>
                <li>Traitement : IPP, mesures hygiéno-diététiques, considérer la pH-métrie pour les cas réfractaires</li>
              </ul>
            </div>
            
            <h3 class="text-lg font-medium mb-2">Obésité</h3>
            <p class="mb-4">L'obésité est une comorbidité majeure qui modifie la présentation et la physiopathologie de l'asthme.</p>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <h4 class="font-medium text-primary mb-2">Impact sur l'asthme</h4>
                <ul class="list-disc list-inside space-y-1">
                  <li>Phénotype d'asthme spécifique (asthme obèse non-éosinophilique)</li>
                  <li>Diminution des volumes pulmonaires et de la compliance thoracique</li>
                  <li>État pro-inflammatoire systémique (TNF-α, IL-6, leptine)</li>
                  <li>Moindre réponse aux corticostéroïdes</li>
                  <li>Symptômes plus sévères malgré une inflammation moindre</li>
                  <li>Dyspnée souvent multifactorielle (déconditionnement, faiblesse musculaire)</li>
                </ul>
              </div>
              
              <div>
                <h4 class="font-medium text-primary mb-2">Approche thérapeutique</h4>
                <ul class="list-disc list-inside space-y-1">
                  <li>La perte de poids améliore le contrôle de l'asthme</li>
                  <li>Augmentation des doses de CSI souvent nécessaire</li>
                  <li>Bénéfice des anti-leucotriènes dans ce phénotype</li>
                  <li>Programme d'activité physique adaptée</li>
                  <li>Réhabilitation respiratoire</li>
                  <li>Chirurgie bariatrique dans les cas d'obésité morbide</li>
                </ul>
              </div>
            </div>
            
            <h3 class="text-lg font-medium mb-2">Autres comorbidités systémiques</h3>
            <div class="space-y-4 mb-6">
              <div class="bg-white rounded-lg border border-gray-200 p-4">
                <h4 class="font-medium text-primary mb-2">Syndrome d'apnées du sommeil (SAOS)</h4>
                <p class="mb-2">Présent chez 30-50% des asthmatiques, particulièrement si obésité associée. L'hypoxie intermittente aggrave l'inflammation bronchique et le remodelage. Le traitement par PPC améliore le contrôle de l'asthme nocturne.</p>
              </div>
              
              <div class="bg-white rounded-lg border border-gray-200 p-4">
                <h4 class="font-medium text-primary mb-2">Anxiété et dépression</h4>
                <p class="mb-2">Touchent jusqu'à 40% des asthmatiques. Ces troubles modifient la perception des symptômes, l'adhérence au traitement et sont associés à une moins bonne qualité de vie. Une prise en charge psychologique est souvent nécessaire.</p>
              </div>
              
              <div class="bg-white rounded-lg border border-gray-200 p-4">
                <h4 class="font-medium text-primary mb-2">Allergies alimentaires</h4>
                <p class="mb-2">Plus fréquentes chez les asthmatiques, surtout chez l'enfant. Elles peuvent déclencher ou aggraver l'asthme via des mécanismes d'hypersensibilité immédiate. L'éviction des allergènes identifiés est essentielle.</p>
              </div>
            </div>
          `,
        },
        {
          id: "m5_chapitre1_quiz",
          type: ContentType.QUIZ,
          title: "Quiz: Asthme et comorbidités",
          content:
            "Testez vos connaissances sur les comorbidités de l'asthme et leur impact sur la prise en charge.",
          quizData: {
            questions: [
              {
                id: "q1_m5ch1",
                text: "Quelle est la comorbidité la plus fréquente chez les patients asthmatiques ?",
                type: "multiple-choice",
                options: [
                  { id: "a", text: "Hypertension artérielle" },
                  { id: "b", text: "Rhinite allergique" },
                  { id: "c", text: "Diabète" },
                  { id: "d", text: "Maladie coronarienne" },
                ],
                correctOptionId: "b",
                explanation:
                  'La rhinite allergique est présente chez 60 à 80% des patients asthmatiques, ce qui en fait la comorbidité la plus fréquente. Cette forte association s\'explique par le concept de "voies aériennes uniques, maladie unique".',
              },
              {
                id: "q2_m5ch1",
                text: "Parmi les mécanismes suivants, lequel explique l'aggravation de l'asthme par le reflux gastro-œsophagien ?",
                type: "multiple-choice",
                options: [
                  {
                    id: "a",
                    text: "Destruction des cellules ciliées dans les bronches",
                  },
                  {
                    id: "b",
                    text: "Augmentation de la production de monoxyde d'azote",
                  },
                  {
                    id: "c",
                    text: "Micro-aspirations acides déclenchant un bronchospasme",
                  },
                  {
                    id: "d",
                    text: "Augmentation de la résistance aux corticoïdes",
                  },
                ],
                correctOptionId: "c",
                explanation:
                  "Les micro-aspirations de contenu gastrique acide dans les voies respiratoires peuvent directement irriter la muqueuse bronchique et déclencher un bronchospasme réflexe, aggravant ainsi les symptômes d'asthme.",
              },
              {
                id: "q3_m5ch1",
                text: "Comment l'obésité affecte-t-elle la réponse aux corticostéroïdes inhalés dans l'asthme ?",
                type: "multiple-choice",
                options: [
                  { id: "a", text: "Elle augmente leur efficacité" },
                  { id: "b", text: "Elle réduit leur efficacité" },
                  { id: "c", text: "Elle n'a aucun effet sur leur efficacité" },
                  {
                    id: "d",
                    text: "Elle augmente uniquement leur absorption systémique",
                  },
                ],
                correctOptionId: "b",
                explanation:
                  "L'obésité est associée à une réduction de l'efficacité des corticostéroïdes inhalés dans l'asthme. Cette résistance relative est liée à plusieurs facteurs : état pro-inflammatoire systémique, altération de la mécanique respiratoire, et modifications dans l'expression des récepteurs aux glucocorticoïdes.",
              },
              {
                id: "q4_m5ch1",
                text: "Quelle comorbidité peut mimer des symptômes d'asthme et conduire à un diagnostic erroné d'asthme non contrôlé ?",
                type: "multiple-choice",
                options: [
                  { id: "a", text: "Dysfonction des cordes vocales" },
                  { id: "b", text: "Hypothyroïdie" },
                  { id: "c", text: "Arthrose" },
                  { id: "d", text: "Dermatite atopique" },
                ],
                correctOptionId: "a",
                explanation:
                  "La dysfonction des cordes vocales (adduction paradoxale pendant la respiration) peut provoquer une dyspnée, une respiration sifflante et une sensation d'oppression thoracique qui miment l'asthme. Cette condition est souvent mal diagnostiquée comme un asthme sévère non contrôlé, conduisant à une escalade thérapeutique inutile.",
              },
            ],
          },
        },
      ],
    },
    {
      id: "m5_chapitre2",
      title: "Suivi à long terme et perspectives",
      order: 2,
      blocks: [
        {
          id: "m5_intro_c2",
          type: ContentType.TEXT,
          title: "Introduction",
          content: `
            <h2 class="text-xl font-bold mb-3">Suivi à long terme et perspectives thérapeutiques</h2>
            <p class="mb-4">L'asthme étant une maladie chronique, sa prise en charge ne s'arrête pas à la prescription initiale d'un traitement. Elle nécessite un suivi régulier et une adaptation constante de la stratégie thérapeutique pour maintenir un contrôle optimal tout en minimisant les risques à long terme.</p>
            
            <div class="bg-blue-50 p-4 rounded-md mb-6">
              <h4 class="text-blue-800 font-medium mb-2">Objectifs d'apprentissage</h4>
              <ul class="text-blue-700 list-disc list-inside">
                <li>Comprendre les enjeux du suivi à long terme de l'asthme</li>
                <li>Maîtriser les stratégies d'adaptation du traitement dans le temps</li>
                <li>Connaître les innovations thérapeutiques récentes</li>
                <li>Appréhender les perspectives d'avenir dans la prise en charge de l'asthme</li>
              </ul>
            </div>
            
            <h3 class="text-lg font-medium mb-2">Objectifs du suivi à long terme</h3>
            <p class="mb-4">Le suivi à long terme des patients asthmatiques vise plusieurs objectifs complémentaires :</p>
            <ul class="list-disc list-inside space-y-1 mb-6">
              <li>Maintenir un contrôle optimal des symptômes</li>
              <li>Prévenir les exacerbations</li>
              <li>Préserver la fonction respiratoire</li>
              <li>Minimiser les effets indésirables des traitements</li>
              <li>Optimiser la qualité de vie</li>
              <li>Identifier et traiter précocement les comorbidités</li>
              <li>Adapter le traitement selon l'évolution naturelle de la maladie</li>
            </ul>
          `,
        },
        {
          id: "m5_suivi_long_terme",
          type: ContentType.TEXT,
          title: "Stratégies de suivi",
          content: `
            <h3 class="text-lg font-medium mb-2">Organisation du suivi</h3>
            <p class="mb-4">Le suivi de l'asthme repose sur une approche structurée et personnalisée :</p>
            
            <div class="overflow-x-auto mb-6">
              <table class="min-w-full bg-white border border-gray-200">
                <thead>
                  <tr class="bg-primary bg-opacity-10">
                    <th class="py-2 px-4 border-b text-left font-medium">Niveau de contrôle</th>
                    <th class="py-2 px-4 border-b text-left font-medium">Fréquence des consultations</th>
                    <th class="py-2 px-4 border-b text-left font-medium">Éléments à évaluer</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td class="py-2 px-4 border-b font-medium">Bien contrôlé</td>
                    <td class="py-2 px-4 border-b">Tous les 3-6 mois</td>
                    <td class="py-2 px-4 border-b">Contrôle des symptômes, technique d'inhalation, adhérence, EFR annuelle</td>
                  </tr>
                  <tr>
                    <td class="py-2 px-4 border-b font-medium">Partiellement contrôlé</td>
                    <td class="py-2 px-4 border-b">Tous les 2-3 mois</td>
                    <td class="py-2 px-4 border-b">Évaluation SABA, exacerbations, facteurs de risque, EFR, ajustement thérapeutique</td>
                  </tr>
                  <tr>
                    <td class="py-2 px-4 border-b font-medium">Non contrôlé</td>
                    <td class="py-2 px-4 border-b">Mensuelle jusqu'à stabilisation</td>
                    <td class="py-2 px-4 border-b">Réévaluation diagnostique, facteurs aggravants, comorbidités, EFR, adaptation traitement</td>
                  </tr>
                  <tr>
                    <td class="py-2 px-4 border-b font-medium">Après exacerbation</td>
                    <td class="py-2 px-4 border-b">1-2 semaines après l'événement</td>
                    <td class="py-2 px-4 border-b">Facteurs déclenchants, plan d'action, observance, technique, EFR</td>
                  </tr>
                </tbody>
              </table>
            </div>
            
            <h3 class="text-lg font-medium mb-2">Outils de suivi</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div class="bg-white rounded-lg border border-gray-200 p-4">
                <h4 class="font-medium text-primary mb-2">Évaluation clinique</h4>
                <ul class="list-disc list-inside space-y-1">
                  <li>Questionnaires de contrôle (ACT, ACQ)</li>
                  <li>Évaluation des symptômes nocturnes</li>
                  <li>Utilisation de SABA (≤2 fois/semaine = bien contrôlé)</li>
                  <li>Limitations d'activité liées à l'asthme</li>
                  <li>Exacerbations depuis la dernière visite</li>
                  <li>Effets secondaires des traitements</li>
                </ul>
              </div>
              
              <div class="bg-white rounded-lg border border-gray-200 p-4">
                <h4 class="font-medium text-primary mb-2">Évaluation paraclinique</h4>
                <ul class="list-disc list-inside space-y-1">
                  <li>Spirométrie (VEMS, CVF, rapport VEMS/CVF)</li>
                  <li>Mesure du DEP et sa variabilité</li>
                  <li>Test de réversibilité bronchique</li>
                  <li>FENO dans l'asthme à phénotype éosinophilique</li>
                  <li>NFS avec formule leucocytaire (éosinophilie)</li>
                  <li>IgE totales et spécifiques si indiqué</li>
                </ul>
              </div>
            </div>
            
            <h3 class="text-lg font-medium mb-2">Stratégie d'ajustement thérapeutique</h3>
            <p class="mb-4">L'ajustement du traitement suit le principe du "step-up/step-down" selon le niveau de contrôle :</p>
            
            <div class="bg-white rounded-lg border border-gray-200 p-4 mb-6">
              <div class="flex flex-col md:flex-row">
                <div class="md:w-1/3 p-2">
                  <h4 class="font-medium text-primary mb-2">Step-up (intensification)</h4>
                  <ul class="list-disc list-inside space-y-1">
                    <li>Si asthme non contrôlé malgré bonne adhérence et technique</li>
                    <li>Envisager un palier supérieur selon GINA</li>
                    <li>Considérer les phénotypes pour guider le choix thérapeutique</li>
                    <li>Réévaluer après 2-3 mois</li>
                  </ul>
                </div>
                <div class="md:w-1/3 p-2">
                  <h4 class="font-medium text-primary mb-2">Traitement maintenance</h4>
                  <ul class="list-disc list-inside space-y-1">
                    <li>Si asthme bien contrôlé depuis 3-6 mois</li>
                    <li>Continuer le traitement actuel</li>
                    <li>Optimiser les facteurs modifiables</li>
                    <li>Renforcer l'éducation thérapeutique</li>
                  </ul>
                </div>
                <div class="md:w-1/3 p-2">
                  <h4 class="font-medium text-primary mb-2">Step-down (désescalade)</h4>
                  <ul class="list-disc list-inside space-y-1">
                    <li>Si asthme bien contrôlé depuis ≥3 mois</li>
                    <li>Réduction progressive de 25-50% de la dose de CSI</li>
                    <li>Maintenir CSI faible dose plutôt que arrêt complet</li>
                    <li>Contrôle rapproché lors de la réduction</li>
                  </ul>
                </div>
              </div>
            </div>
          `,
        },
        {
          id: "m5_innovations",
          type: ContentType.TEXT,
          title: "Innovations thérapeutiques",
          content: `
            <h3 class="text-lg font-medium mb-2">Biothérapies ciblées</h3>
            <p class="mb-4">Les dernières années ont vu l'émergence de traitements biologiques ciblant spécifiquement les voies inflammatoires de l'asthme sévère :</p>
            
            <div class="overflow-x-auto mb-6">
              <table class="min-w-full bg-white border border-gray-200">
                <thead>
                  <tr class="bg-primary bg-opacity-10">
                    <th class="py-2 px-4 border-b text-left font-medium">Biothérapie</th>
                    <th class="py-2 px-4 border-b text-left font-medium">Cible</th>
                    <th class="py-2 px-4 border-b text-left font-medium">Indications</th>
                    <th class="py-2 px-4 border-b text-left font-medium">Bénéfices</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td class="py-2 px-4 border-b font-medium">Anti-IgE<br>(Omalizumab)</td>
                    <td class="py-2 px-4 border-b">IgE circulantes</td>
                    <td class="py-2 px-4 border-b">Asthme allergique sévère avec sensibilisation perannuelle</td>
                    <td class="py-2 px-4 border-b">↓ 50-60% des exacerbations, amélioration de la qualité de vie</td>
                  </tr>
                  <tr>
                    <td class="py-2 px-4 border-b font-medium">Anti-IL-5<br>(Mepolizumab, Reslizumab)</td>
                    <td class="py-2 px-4 border-b">Interleukine-5</td>
                    <td class="py-2 px-4 border-b">Asthme éosinophilique sévère (≥300 éosinophiles/μL)</td>
                    <td class="py-2 px-4 border-b">↓ 50-70% des exacerbations, ↓ CSO, amélioration VEMS</td>
                  </tr>
                  <tr>
                    <td class="py-2 px-4 border-b font-medium">Anti-IL-5Rα<br>(Benralizumab)</td>
                    <td class="py-2 px-4 border-b">Récepteur IL-5</td>
                    <td class="py-2 px-4 border-b">Asthme éosinophilique sévère avec exacerbations fréquentes</td>
                    <td class="py-2 px-4 border-b">Déplétion rapide des éosinophiles, ↓ exacerbations, ↓ CSO</td>
                  </tr>
                  <tr>
                    <td class="py-2 px-4 border-b font-medium">Anti-IL-4Rα<br>(Dupilumab)</td>
                    <td class="py-2 px-4 border-b">Récepteur IL-4/IL-13</td>
                    <td class="py-2 px-4 border-b">Asthme T2 sévère (éosinophilique ou FeNO élevé)</td>
                    <td class="py-2 px-4 border-b">↓ exacerbations, ↑ VEMS, ↓ CSO, efficace sur dermatite atopique et polypose nasale</td>
                  </tr>
                </tbody>
              </table>
            </div>
            
            <h3 class="text-lg font-medium mb-2">Nouvelles stratégies non pharmacologiques</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div class="bg-white rounded-lg border border-gray-200 p-4">
                <h4 class="font-medium text-primary mb-2">Thermoplastie bronchique ⚠️</h4>
                
                <div class="mb-4 p-3 bg-yellow-50 border-l-4 border-yellow-400 rounded-r">
                  <p class="font-medium text-orange-800 mb-1">Information importante</p>
                  <p class="text-sm text-gray-600 mb-2">Cette thérapie présente d'importantes limitations :</p>
                  <ul class="list-disc list-inside space-y-1 text-sm text-gray-600">
                    <li>Non abandonnée mais d'usage très marginal aujourd'hui</li>
                    <li>Concurrence des biothérapies plus efficaces (anti-IgE, anti-IL5...)</li>
                    <li>Réservée aux patients avec asthme sévère après échec des biothérapies</li>
                    <li>Bénéfice clinique controversé (peu d'études randomisées solides)</li>
                    <li>Accessibilité limitée (centres experts uniquement)</li>
                  </ul>
                </div>
                
                <p class="mb-2">Traitement endoscopique utilisant l'énergie thermique pour réduire la masse du muscle lisse bronchique hypertrophié dans l'asthme sévère.</p>
                <ul class="list-disc list-inside space-y-1">
                  <li>Indiquée dans l'asthme sévère non contrôlé malgré traitement optimal</li>
                  <li>Trois séances de traitement par bronchoscopie</li>
                  <li>Réduction des exacerbations et des hospitalisations</li>
                  <li>Amélioration de la qualité de vie</li>
                  <li>Effets durables > 5 ans</li>
                </ul>
              </div>
              
              <div class="bg-white rounded-lg border border-gray-200 p-4">
                <h4 class="font-medium text-primary mb-2">Réentraînement à l'effort</h4>
                <p class="mb-2">Programme d'activité physique adaptée pour améliorer la capacité fonctionnelle et réduire les symptômes d'asthme.</p>
                <ul class="list-disc list-inside space-y-1">
                  <li>Amélioration de la capacité cardiorespiratoire</li>
                  <li>Réduction de l'hyperventilation et de la dyspnée</li>
                  <li>Diminution de l'inflammation bronchique</li>
                  <li>Désensibilisation à l'asthme d'effort</li>
                  <li>Amélioration de la qualité de vie</li>
                  <li>Approche complémentaire aux traitements pharmacologiques</li>
                </ul>
              </div>
            </div>
            
            <h3 class="text-lg font-medium mb-2">Perspectives d'avenir</h3>
            <p class="mb-4">La recherche sur l'asthme avance rapidement, avec plusieurs pistes prometteuses pour l'avenir :</p>
            
            <div class="bg-blue-50 p-4 rounded-md mb-6">
              <h4 class="text-blue-800 font-medium mb-2">Innovations en développement</h4>
              <ul class="text-blue-700 list-disc list-inside">
                <li>Nouvelles biothérapies ciblant TSLP, IL-33, IL-25 (cytokines épithéliales)</li>
                <li>Thérapies ciblant l'inflammation non-T2 (anti-IL-17, anti-TNF-α)</li>
                <li>Médicaments ciblant le remodelage bronchique</li>
                <li>Nouvelles formulations inhalées et systèmes d'administration intelligents</li>
                <li>Immunothérapie épigénétique</li>
                <li>Médecine de précision basée sur les biomarqueurs et le phénotypage moléculaire</li>
                <li>Applications connectées et télémédecine pour le suivi personnalisé</li>
              </ul>
            </div>
          `,
        },
        {
          id: "m5_chapitre2_quiz",
          type: ContentType.QUIZ,
          title: "Quiz: Suivi à long terme et innovations",
          content:
            "Testez vos connaissances sur le suivi à long terme de l'asthme et les innovations thérapeutiques.",
          quizData: {
            questions: [
              {
                id: "q1_m5ch2",
                text: "Quelle est la fréquence recommandée des consultations de suivi pour un patient avec un asthme bien contrôlé ?",
                type: "multiple-choice",
                options: [
                  { id: "a", text: "Tous les 3-6 mois" },
                  { id: "b", text: "Une fois par an" },
                  { id: "c", text: "Tous les mois" },
                  { id: "d", text: "Seulement en cas de symptômes" },
                ],
                correctOptionId: "a",
                explanation:
                  "Pour un asthme bien contrôlé, un suivi tous les 3-6 mois est recommandé pour évaluer le maintien du contrôle, l'adhérence au traitement, la technique d'inhalation et envisager une éventuelle désescalade thérapeutique.",
              },
              {
                id: "q2_m5ch2",
                text: "Quand peut-on envisager une désescalade thérapeutique (step-down) dans l'asthme ?",
                type: "multiple-choice",
                options: [
                  { id: "a", text: "Dès que les symptômes s'améliorent" },
                  { id: "b", text: "Après au moins 3 mois de bon contrôle" },
                  { id: "c", text: "Uniquement pendant la saison estivale" },
                  {
                    id: "d",
                    text: "Seulement chez les patients sans comorbidités",
                  },
                ],
                correctOptionId: "b",
                explanation:
                  "Une désescalade thérapeutique peut être envisagée après au moins 3 mois de bon contrôle de l'asthme, avec une réduction progressive de 25-50% de la dose de corticostéroïdes inhalés et un suivi rapproché pour surveiller la stabilité du contrôle.",
              },
              {
                id: "q3_m5ch2",
                text: "Quelle biothérapie cible spécifiquement les récepteurs de l'IL-4 et de l'IL-13 ?",
                type: "multiple-choice",
                options: [
                  { id: "a", text: "Omalizumab" },
                  { id: "b", text: "Mepolizumab" },
                  { id: "c", text: "Dupilumab" },
                  { id: "d", text: "Benralizumab" },
                ],
                correctOptionId: "c",
                explanation:
                  "Le dupilumab est un anticorps monoclonal qui cible la sous-unité alpha du récepteur de l'IL-4, bloquant ainsi la signalisation de l'IL-4 et de l'IL-13, deux cytokines clés dans l'inflammation de type 2. Il est indiqué dans l'asthme T2 sévère, qu'il soit éosinophilique ou avec un FeNO élevé.",
              },
              {
                id: "q4_m5ch2",
                text: "Quel est le principe de la thermoplastie bronchique dans le traitement de l'asthme sévère ?",
                type: "multiple-choice",
                options: [
                  {
                    id: "a",
                    text: "Refroidissement des bronches pour réduire l'inflammation",
                  },
                  {
                    id: "b",
                    text: "Application d'énergie thermique pour réduire la masse du muscle lisse bronchique",
                  },
                  {
                    id: "c",
                    text: "Injection de corticoïdes directement dans la paroi bronchique",
                  },
                  {
                    id: "d",
                    text: "Dilatation mécanique des bronches par ballonnet",
                  },
                ],
                correctOptionId: "b",
                explanation:
                  "La thermoplastie bronchique est une technique endoscopique qui consiste à appliquer de l'énergie thermique contrôlée (chaleur) à la paroi bronchique pour réduire la masse du muscle lisse bronchique hypertrophié dans l'asthme sévère. Cela diminue la capacité des bronches à se contracter excessivement lors des crises d'asthme.",
              },
            ],
          },
        },
      ],
    },
  ],
};
