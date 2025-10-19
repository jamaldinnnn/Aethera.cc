import { ContentBlock, ContentType, DiagramData, ModuleSection, QuizData } from "@shared/schema";

// Diagramme anatomique des voies respiratoires
const respiratorySystemDiagram: DiagramData = {
  type: 'anatomy',
  elements: [
    { id: 'nose', x: 50, y: 20, width: 30, height: 20, label: 'Nez', description: 'Point d\'entrée de l\'air dans le système respiratoire' },
    { id: 'pharynx', x: 50, y: 50, width: 30, height: 20, label: 'Pharynx', description: 'Passage commun pour l\'air et la nourriture' },
    { id: 'larynx', x: 50, y: 80, width: 30, height: 20, label: 'Larynx', description: 'Boîte vocale et protection des voies respiratoires' },
    { id: 'trachea', x: 50, y: 110, width: 30, height: 30, label: 'Trachée', description: 'Conduit principal de l\'air vers les poumons' },
    { id: 'bronchus', x: 50, y: 150, width: 60, height: 20, label: 'Bronches', description: 'Divisions principales de la trachée vers les poumons' },
    { id: 'bronchiole', x: 30, y: 180, width: 40, height: 20, label: 'Bronchioles', description: 'Petites voies aériennes sans cartilage' },
    { id: 'alveoli', x: 80, y: 180, width: 40, height: 20, label: 'Alvéoles', description: 'Sites d\'échange gazeux dans les poumons' },
    { id: 'lung_l', x: 20, y: 130, width: 40, height: 80, label: 'Poumon G', description: 'Poumon gauche, plus petit avec 2 lobes' },
    { id: 'lung_r', x: 80, y: 130, width: 40, height: 80, label: 'Poumon D', description: 'Poumon droit, plus grand avec 3 lobes' },
  ],
  connections: [
    { from: 'nose', to: 'pharynx' },
    { from: 'pharynx', to: 'larynx' },
    { from: 'larynx', to: 'trachea' },
    { from: 'trachea', to: 'bronchus' },
    { from: 'bronchus', to: 'bronchiole' },
    { from: 'bronchiole', to: 'alveoli' },
    { from: 'bronchus', to: 'lung_l' },
    { from: 'bronchus', to: 'lung_r' },
  ],
  svgContent: `<svg width="200" height="250" viewBox="0 0 200 250" xmlns="http://www.w3.org/2000/svg">
    <path d="M100 30 L100 60 L100 90 L100 120 L100 150" stroke="#333" stroke-width="3" fill="none"/>
    <path d="M100 150 L70 180" stroke="#333" stroke-width="2" fill="none"/>
    <path d="M100 150 L130 180" stroke="#333" stroke-width="2" fill="none"/>
    <path d="M70 180 L50 200" stroke="#333" stroke-width="1.5" fill="none"/>
    <path d="M130 180 L150 200" stroke="#333" stroke-width="1.5" fill="none"/>
    <circle cx="100" cy="30" r="15" fill="#f8d7da" stroke="#333"/>
    <rect x="85" y="60" width="30" height="20" rx="5" fill="#d1e7dd" stroke="#333"/>
    <rect x="85" y="90" width="30" height="20" rx="5" fill="#d1e7dd" stroke="#333"/>
    <rect x="85" y="120" width="30" height="20" rx="5" fill="#cfe2ff" stroke="#333"/>
    <path d="M70 150 L50 180 L40 220 L70 220 L80 180 Z" fill="#cfe2ff" stroke="#333" stroke-width="1.5" fill-opacity="0.7"/>
    <path d="M130 150 L150 180 L160 220 L130 220 L120 180 Z" fill="#cfe2ff" stroke="#333" stroke-width="1.5" fill-opacity="0.7"/>
    <circle cx="50" cy="200" r="8" fill="#f8d7da" stroke="#333"/>
    <circle cx="150" cy="200" r="8" fill="#f8d7da" stroke="#333"/>
  </svg>`
};

// Diagramme du processus inflammatoire
const inflammationProcessDiagram: DiagramData = {
  type: 'process',
  elements: [
    { id: 'trigger', x: 30, y: 30, width: 80, height: 30, label: 'Déclencheur', description: 'Allergène, irritant, ou infection' },
    { id: 'activation', x: 30, y: 80, width: 80, height: 30, label: 'Activation', description: 'Cellules dendritiques et mastocytes' },
    { id: 'th2', x: 30, y: 130, width: 80, height: 30, label: 'Réponse Th2', description: 'Libération de IL-4, IL-5, IL-13' },
    { id: 'mediators', x: 30, y: 180, width: 80, height: 30, label: 'Médiateurs', description: 'Histamine, leucotriènes, prostaglandines' },
    { id: 'effects', x: 30, y: 230, width: 80, height: 30, label: 'Effets', description: 'Bronchospasme, œdème, hypersécrétion' },
  ],
  connections: [
    { from: 'trigger', to: 'activation', label: 'Active' },
    { from: 'activation', to: 'th2', label: 'Induit' },
    { from: 'th2', to: 'mediators', label: 'Libère' },
    { from: 'mediators', to: 'effects', label: 'Provoque' },
  ],
  svgContent: `<svg width="200" height="280" viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg">
    <rect x="40" y="30" width="120" height="30" rx="5" fill="#f8d7da" stroke="#333"/>
    <rect x="40" y="80" width="120" height="30" rx="5" fill="#d1e7dd" stroke="#333"/>
    <rect x="40" y="130" width="120" height="30" rx="5" fill="#cfe2ff" stroke="#333"/>
    <rect x="40" y="180" width="120" height="30" rx="5" fill="#fff3cd" stroke="#333"/>
    <rect x="40" y="230" width="120" height="30" rx="5" fill="#e2e3e5" stroke="#333"/>
    <path d="M100 60 L100 80" stroke="#333" stroke-width="2" fill="none" marker-end="url(#arrowhead)"/>
    <path d="M100 110 L100 130" stroke="#333" stroke-width="2" fill="none" marker-end="url(#arrowhead)"/>
    <path d="M100 160 L100 180" stroke="#333" stroke-width="2" fill="none" marker-end="url(#arrowhead)"/>
    <path d="M100 210 L100 230" stroke="#333" stroke-width="2" fill="none" marker-end="url(#arrowhead)"/>
    <text x="100" y="45" text-anchor="middle" dominant-baseline="middle" font-size="12">Déclencheur</text>
    <text x="100" y="95" text-anchor="middle" dominant-baseline="middle" font-size="12">Activation</text>
    <text x="100" y="145" text-anchor="middle" dominant-baseline="middle" font-size="12">Réponse Th2</text>
    <text x="100" y="195" text-anchor="middle" dominant-baseline="middle" font-size="12">Médiateurs</text>
    <text x="100" y="245" text-anchor="middle" dominant-baseline="middle" font-size="12">Effets</text>
    <defs>
      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
        <polygon points="0 0, 10 3.5, 0 7" fill="#333"/>
      </marker>
    </defs>
  </svg>`
};

// Quiz pour le chapitre 1
const chapitre1Quiz: QuizData = {
  questions: [
    {
      id: 'q1_ch1',
      text: 'Quelle est la prévalence estimée de l\'asthme au Maroc ?',
      type: 'multiple-choice',
      options: [
        { id: 'a', text: '1-2%' },
        { id: 'b', text: '3-5%' },
        { id: 'c', text: '10-12%' },
        { id: 'd', text: '15-20%' }
      ],
      correctAnswer: 'c',
      explanation: 'La prévalence de l\'asthme au Maroc est estimée entre 10 et 12% de la population, ce qui représente plus d\'un million de personnes affectées.',
      points: 10
    },
    {
      id: 'q2_ch1',
      text: 'Laquelle de ces structures n\'est PAS une composante des voies respiratoires inférieures ?',
      type: 'multiple-choice',
      options: [
        { id: 'a', text: 'Bronchioles' },
        { id: 'b', text: 'Pharynx' },
        { id: 'c', text: 'Alvéoles' },
        { id: 'd', text: 'Bronches' }
      ],
      correctAnswer: 'b',
      explanation: 'Le pharynx fait partie des voies respiratoires supérieures, tandis que les bronches, bronchioles et alvéoles appartiennent aux voies respiratoires inférieures.',
      points: 10
    },
    {
      id: 'q3_ch1',
      text: 'Quelle structure est principalement responsable des échanges gazeux ?',
      type: 'multiple-choice',
      options: [
        { id: 'a', text: 'Trachée' },
        { id: 'b', text: 'Bronches' },
        { id: 'c', text: 'Bronchioles' },
        { id: 'd', text: 'Alvéoles' }
      ],
      correctAnswer: 'd',
      explanation: 'Les alvéoles sont le site principal des échanges gazeux entre l\'air et le sang grâce à leur paroi extrêmement fine et leur vaste surface d\'échange.',
      points: 10
    }
  ]
};

// Quiz pour le chapitre 2
const chapitre2Quiz: QuizData = {
  questions: [
    {
      id: 'q1_ch2',
      text: 'Quelle cellule joue un rôle central dans l\'inflammation asthmatique ?',
      type: 'multiple-choice',
      options: [
        { id: 'a', text: 'Érythrocytes' },
        { id: 'b', text: 'Éosinophiles' },
        { id: 'c', text: 'Hépatocytes' },
        { id: 'd', text: 'Adipocytes' }
      ],
      correctAnswer: 'b',
      explanation: 'Les éosinophiles sont des cellules inflammatoires clés dans l\'asthme, particulièrement dans les formes allergiques. Leur présence en nombre élevé dans les voies respiratoires est caractéristique de l\'inflammation asthmatique.',
      points: 10
    },
    {
      id: 'q2_ch2',
      text: 'Lequel de ces médiateurs inflammatoires est produit par les mastocytes ?',
      type: 'multiple-choice',
      options: [
        { id: 'a', text: 'Insuline' },
        { id: 'b', text: 'Histamine' },
        { id: 'c', text: 'Cortisol' },
        { id: 'd', text: 'Adrénaline' }
      ],
      correctAnswer: 'b',
      explanation: 'L\'histamine est un médiateur inflammatoire majeur libéré par les mastocytes lors de leur dégranulation, provoquant une bronchoconstriction, un œdème muqueux et une augmentation de la sécrétion de mucus.',
      points: 10
    },
    {
      id: 'q3_ch2',
      text: 'Quelle cytokine est particulièrement importante dans le recrutement des éosinophiles vers les voies respiratoires ?',
      type: 'multiple-choice',
      options: [
        { id: 'a', text: 'IL-5' },
        { id: 'b', text: 'INF-γ' },
        { id: 'c', text: 'TNF-α' },
        { id: 'd', text: 'IL-10' }
      ],
      correctAnswer: 'a',
      explanation: 'L\'interleukine-5 (IL-5) est une cytokine produite principalement par les lymphocytes Th2 qui joue un rôle crucial dans la différenciation, l\'activation et le recrutement des éosinophiles vers les sites d\'inflammation.',
      points: 10
    },
    {
      id: 'q4_ch2',
      text: 'Quel changement structurel caractérise le remodelage des voies respiratoires dans l\'asthme chronique ?',
      type: 'multiple-choice',
      options: [
        { id: 'a', text: 'Atrophie du muscle lisse' },
        { id: 'b', text: 'Réduction des glandes à mucus' },
        { id: 'c', text: 'Hyperplasie et hypertrophie du muscle lisse' },
        { id: 'd', text: 'Amincissement de la membrane basale' }
      ],
      correctAnswer: 'c',
      explanation: 'L\'hyperplasie (augmentation du nombre) et l\'hypertrophie (augmentation de la taille) des cellules du muscle lisse bronchique sont des caractéristiques essentielles du remodelage des voies respiratoires dans l\'asthme chronique, contribuant à l\'obstruction bronchique et à l\'hyperréactivité.',
      points: 10
    },
    {
      id: 'q5_ch2',
      text: 'Comment l\'épigénétique contribue-t-elle au développement de l\'asthme ?',
      type: 'multiple-choice',
      options: [
        { id: 'a', text: 'Par des mutations directes de l\'ADN' },
        { id: 'b', text: 'Par des modifications de l\'expression génique sans altération de la séquence d\'ADN' },
        { id: 'c', text: 'Par la création de nouveaux gènes' },
        { id: 'd', text: 'Par la suppression complète de gènes' }
      ],
      correctAnswer: 'b',
      explanation: 'Les mécanismes épigénétiques modifient l\'expression des gènes sans changer la séquence d\'ADN, notamment par méthylation de l\'ADN, modification des histones et régulation par microARN. Ces changements peuvent être influencés par des facteurs environnementaux et contribuer au développement et à la persistance de l\'asthme.',
      points: 10
    }
  ]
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
      `
    },
    {
      id: "lecon1_1",
      type: ContentType.TEXT,
      title: "Leçon 1.1: Définition de l'asthme et épidémiologie au Maroc",
      content: `
        <h2 class="text-xl font-bold mb-3">Définition moderne de l'asthme</h2>
        <div class="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
          <p class="italic">Selon les recommandations GINA 2023 (Global Initiative for Asthma), l'asthme est défini comme :</p>
          <p class="font-medium mt-2">"Une maladie hétérogène caractérisée par une inflammation chronique des voies respiratoires, définie par l'histoire de symptômes respiratoires variables tels que sifflements, essoufflement, oppression thoracique et toux, associés à une limitation variable du débit expiratoire."</p>
        </div>
        
        <p class="mb-4">Cette définition met en évidence plusieurs caractéristiques clés de l'asthme :</p>
        <ul class="list-disc list-inside space-y-1 mb-6">
          <li><span class="font-medium">Hétérogénéité</span> : L'asthme n'est pas une maladie unique mais regroupe différents phénotypes</li>
          <li><span class="font-medium">Inflammation chronique</span> : Processus inflammatoire persistant même en l'absence de symptômes</li>
          <li><span class="font-medium">Symptômes variables</span> : Intensité et fréquence fluctuantes dans le temps</li>
          <li><span class="font-medium">Limitation réversible</span> : Obstruction bronchique qui peut s'améliorer spontanément ou avec un traitement</li>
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
      `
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
      `
    },
    {
      id: "diagramme_respir",
      type: ContentType.DIAGRAM,
      title: "Anatomie du système respiratoire",
      content: "Ce diagramme interactif illustre l'anatomie du système respiratoire humain. Cliquez sur chaque élément pour plus de détails.",
      diagramData: respiratorySystemDiagram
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
      imageUrl: "https://www.researchgate.net/profile/Richard-Hopkins-2/publication/267929551/figure/fig5/AS:667813870325768@1536231028886/Normal-bronchial-epithelium-illustration-Respiratory-bronchioles-extend-from-terminal_W640.jpg"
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
              <li>Constricteurs : histamine, leucotriènes, prostaglandines, acétylcholine</li>
              <li>Dilatateurs : adrénaline, NO, VIP, PGE2</li>
            </ul>
          </li>
        </ul>
        
        <div class="bg-yellow-50 border-l-4 border-yellow-500 p-4 mb-4">
          <p class="font-medium">Point important :</p>
          <p>Dans l'asthme, cette régulation fine du tonus bronchique est perturbée, avec une hyperréactivité bronchique aux stimuli qui sont normalement bien tolérés.</p>
        </div>
      `
    },
    {
      id: "quiz_chapitre1",
      type: ContentType.QUIZ,
      title: "Quiz : Bases fondamentales",
      content: "Testez vos connaissances sur les bases fondamentales de l'asthme et l'anatomie respiratoire.",
      quizData: chapitre1Quiz
    }
  ]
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
      `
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
      `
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
      `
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
      `
    },
    {
      id: "diagramme_inflamm",
      type: ContentType.DIAGRAM,
      title: "Processus inflammatoire dans l'asthme",
      content: "Ce diagramme interactif illustre la cascade inflammatoire dans l'asthme. Cliquez sur chaque élément pour plus de détails.",
      diagramData: inflammationProcessDiagram
    },
    {
      id: "simulation_3d",
      type: ContentType.INTERACTIVE,
      title: "Simulation interactive 3D: Voyage au cœur d'une bronche asthmatique",
      content: `
        <h3 class="text-lg font-medium mb-2">Simulation interactive</h3>
        <p class="mb-4">Cette simulation vous permet d'explorer une bronche en 3D et d'observer les changements qui se produisent pendant une crise d'asthme.</p>
        
        <div class="bg-gray-100 p-6 rounded-lg mb-6">
          <p class="text-center text-gray-500 italic">La simulation 3D sera chargée ici...</p>
          <div class="flex justify-center space-x-4 mt-4">
            <button class="px-4 py-2 bg-primary text-white rounded hover:bg-primary-dark">Bronche normale</button>
            <button class="px-4 py-2 bg-primary text-white rounded hover:bg-primary-dark">Bronche asthmatique</button>
            <button class="px-4 py-2 bg-primary text-white rounded hover:bg-primary-dark">Animation de crise</button>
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
              <li>Production normale de mucus</li>
            </ul>
          </div>
          <div>
            <h4 class="font-medium mb-2">Bronche asthmatique</h4>
            <ul class="list-disc list-inside space-y-1">
              <li>Rétrécissement de la lumière bronchique</li>
              <li>Épithélium endommagé</li>
              <li>Infiltration par cellules inflammatoires</li>
              <li>Hypertrophie du muscle lisse</li>
              <li>Hypersécrétion de mucus</li>
            </ul>
          </div>
        </div>
        
        <p class="italic text-sm mb-4">Note : Cette simulation vise à illustrer de manière simplifiée les changements morphologiques et cellulaires qui se produisent dans l'asthme. Les proportions et couleurs sont adaptées à des fins pédagogiques.</p>
      `
    },
    {
      id: "quiz_chapitre2",
      type: ContentType.QUIZ,
      title: "Quiz : Mécanismes inflammatoires",
      content: "Testez vos connaissances sur les mécanismes inflammatoires impliqués dans l'asthme.",
      quizData: chapitre2Quiz
    }
  ]
};

