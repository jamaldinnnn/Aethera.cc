import { useState, useCallback, memo, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { DesktopNavigation } from "@/components/ui/DesktopNavigation";
import { MobileNavigation } from "@/components/ui/MobileNavigation";
import { Play, X, ChevronLeft, ChevronRight, AlertCircle, Loader2 } from "lucide-react";

interface InhalationDevice {
  id: string;
  name: string;
  frenchName: string;
  description: string;
  videoUrl?: string;
  imageUrl: string;
  keyFeatures: string[];
  commonMedications: string[];
  availableInMorocco?: boolean;
}

// Lazy loading component for YouTube videos
const LazyVideoFrame = memo(({ videoUrl, title }: { videoUrl: string; title: string }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [thumbnailLoaded, setThumbnailLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const videoId = videoUrl.split('/embed/')[1]?.split('?')[0];
  const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
  const fallbackThumbnailUrl = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;

  if (!isLoaded) {
    return (
      <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center relative overflow-hidden">
        {!thumbnailLoaded && !hasError && (
          <div className="absolute inset-0 flex items-center justify-center">
            <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
          </div>
        )}
        <img
          src={hasError ? fallbackThumbnailUrl : thumbnailUrl}
          alt={`Thumbnail ${title}`}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-200 ${
            thumbnailLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          loading="lazy"
          onLoad={() => setThumbnailLoaded(true)}
          onError={() => {
            if (!hasError) {
              setHasError(true);
            } else {
              setThumbnailLoaded(true); // Show fallback
            }
          }}
        />
        <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
          <Button
            onClick={() => setIsLoaded(true)}
            variant="secondary"
            size="lg"
            className="bg-white/90 hover:bg-white shadow-lg"
            disabled={!thumbnailLoaded && !hasError}
          >
            <Play className="w-6 h-6 mr-2" />
            Regarder la vidéo
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="aspect-video">
      <iframe
        src={videoUrl}
        title={title}
        className="w-full h-full rounded-lg"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        loading="lazy"
      />
    </div>
  );
});

LazyVideoFrame.displayName = 'LazyVideoFrame';

// Memoized device card component for better performance
const DeviceCard = memo(({ device, index, onClick }: { 
  device: InhalationDevice; 
  index: number; 
  onClick: () => void;
}) => {
  return (
    <motion.div
      key={device.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }} // Reduced delay for faster animations
    >
      <Card 
        className={`h-full hover:shadow-lg transition-all duration-200 cursor-pointer relative ${
          device.availableInMorocco === false ? 'opacity-75' : ''
        }`}
        onClick={onClick}
      >
        {device.availableInMorocco === false && (
          <div className="absolute top-2 right-2 z-10">
            <div className="bg-red-500 text-white rounded-full p-1" title="Non disponible au Maroc">
              <X className="w-4 h-4" />
            </div>
          </div>
        )}
        <CardHeader className="text-center pb-2">
          <div className="text-4xl mb-2 select-none">{device.imageUrl}</div>
          <CardTitle className="text-lg font-semibold text-gray-900">
            {device.frenchName}
          </CardTitle>
          <p className="text-sm text-gray-500">{device.name}</p>
        </CardHeader>
        <CardContent className="pt-2">
          <p className="text-sm text-gray-600 line-clamp-2 mb-3">
            {device.description}
          </p>
          <div className="flex flex-wrap gap-1">
            {device.keyFeatures.slice(0, 2).map((feature, featureIndex) => (
              <Badge key={featureIndex} variant="secondary" className="text-xs">
                {feature}
              </Badge>
            ))}
            {device.keyFeatures.length > 2 && (
              <Badge variant="outline" className="text-xs">
                +{device.keyFeatures.length - 2}
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
});

DeviceCard.displayName = 'DeviceCard';

const inhalationDevices: InhalationDevice[] = [
  {
    id: "mdi",
    name: "MDI (Metered Dose Inhaler)",
    frenchName: "Aérosol Doseur",
    description: "L'inhalateur doseur pressurisé le plus couramment utilisé. Nécessite une coordination entre l'activation et l'inspiration.",
    videoUrl: "https://www.youtube.com/embed/1KfbIQfpZf8?si=XjiVeDiCfxH0Cx-L",
    imageUrl: "💨",
    keyFeatures: [
      "Activation manuelle",
      "Coordination inspiration-activation",
      "Compact et portable",
      "Compteur de doses"
    ],
    commonMedications: [
      "Salbutamol",
      "Beclométasone",
      "Fluticasone"
    ]
  },
  {
    id: "mdi-spacer",
    name: "MDI avec entretoise",
    frenchName: "Chambre d'inhalation",
    description: "MDI utilisé avec une chambre d'inhalation pour améliorer la déposition pulmonaire et réduire les effets secondaires locaux.",
    videoUrl: "https://www.youtube.com/embed/t9G4J2rcCS8?si=8d1rRZxFVB2AChGm",
    imageUrl: "🔧",
    keyFeatures: [
      "Améliore la déposition",
      "Réduit les effets locaux",
      "Facilite l'utilisation",
      "Idéal pour enfants"
    ],
    commonMedications: [
      "Salbutamol + chambre",
      "Corticostéroïdes inhalés",
      "Bronchodilatateurs"
    ]
  },
  {
    id: "diskus",
    name: "Diskus",
    frenchName: "Diskus",
    description: "Inhalateur de poudre sèche en forme de disque, facile à utiliser avec un débit inspiratoire modéré.",
    videoUrl: "https://www.youtube.com/embed/aH5LN1bwvrM?si=HVrYVpkSxgnsOl28",
    imageUrl: "💿",
    keyFeatures: [
      "Poudre sèche",
      "Compteur de doses",
      "Débit inspiratoire modéré",
      "Facile à utiliser"
    ],
    commonMedications: [
      "Salmétérol/Fluticasone",
      "Formotérol/Budésonide",
      "Vilanterol/Fluticasone"
    ]
  },
  {
    id: "respimat",
    name: "Respimat",
    frenchName: "Respimat",
    description: "Inhalateur à brouillard doux qui génère un spray lent et prolongé, facilitant l'inhalation.",
    videoUrl: "https://www.youtube.com/embed/4brO2frPtgE?si=CncBwEljbWPTTAPF",
    imageUrl: "🌪️",
    keyFeatures: [
      "Brouillard doux",
      "Vitesse lente",
      "Coordination facile",
      "Cartouche rechargeable"
    ],
    commonMedications: [
      "Tiotropium",
      "Olodatérol/Tiotropium",
      "Ipratropium/Salbutamol"
    ]
  },
  {
    id: "aerolizer",
    name: "Aerolizer",
    frenchName: "Aerolizer",
    description: "Inhalateur de poudre sèche utilisant des gélules, nécessitant un débit inspiratoire élevé.",
    videoUrl: "https://www.youtube.com/embed/iskvkObqQa4?si=l3GLzlVrvHrCO7L3",
    imageUrl: "💊",
    keyFeatures: [
      "Système à gélules",
      "Débit inspiratoire élevé",
      "Son audible",
      "Dose visible"
    ],
    commonMedications: [
      "Formotérol",
      "Indacatérol",
      "Glycopyrronium"
    ]
  },
  {
    id: "pressair",
    name: "Pressair",
    frenchName: "Pressair",
    description: "Inhalateur de poudre sèche multidose avec feedback visuel et tactile pour confirmer l'inhalation.",
    videoUrl: "https://www.youtube.com/embed/81oiAUKSbd8?si=rI1Ueb0L8tviBMiI",
    imageUrl: "📱",
    keyFeatures: [
      "Feedback visuel",
      "Feedback tactile",
      "Multidose",
      "Compteur de doses"
    ],
    commonMedications: [
      "Mométasone",
      "Mométasone/Indacatérol",
      "Glycopyrronium/Indacatérol"
    ],
    availableInMorocco: false
  },
  {
    id: "handihaler",
    name: "HandiHaler",
    frenchName: "HandiHaler",
    description: "Inhalateur spécialement conçu pour les gélules de tiotropium avec un mécanisme de perforation.",
    videoUrl: "https://www.youtube.com/embed/Uwm7xfvx864?si=oCgl55rhgfNRU6SX",
    imageUrl: "🖐️",
    keyFeatures: [
      "Spécifique tiotropium",
      "Perforation de gélule",
      "Design ergonomique",
      "Son de confirmation"
    ],
    commonMedications: [
      "Tiotropium"
    ]
  },
  {
    id: "twisthaler",
    name: "Twisthaler",
    frenchName: "Twisthaler",
    description: "Inhalateur de poudre sèche avec mécanisme de rotation pour préparer la dose.",
    videoUrl: "https://www.youtube.com/embed/D0j2lSED6go?si=8ASeZ4vnBH8t-yg6",
    imageUrl: "🔄",
    keyFeatures: [
      "Mécanisme de rotation",
      "Poudre sèche",
      "Compteur de doses",
      "Débit modéré"
    ],
    commonMedications: [
      "Mométasone",
      "Formotérol"
    ],
    availableInMorocco: false
  },
  {
    id: "autohaler",
    name: "Autohaler",
    frenchName: "Autohaler",
    description: "Inhalateur doseur à déclenchement automatique activé par l'inspiration, éliminant le besoin de coordination.",
    videoUrl: "https://www.youtube.com/embed/mXg-AoL8D_k?si=Nd45EeF5dRJ3d5la",
    imageUrl: "🤖",
    keyFeatures: [
      "Déclenchement automatique",
      "Pas de coordination",
      "Inspiration activée",
      "Indicateur de dose"
    ],
    commonMedications: [
      "Salbutamol",
      "Pirbutérol",
      "Beclométasone"
    ],
    availableInMorocco: false
  },
  {
    id: "flexhaler",
    name: "Flexhaler",
    frenchName: "Flexhaler",
    description: "Inhalateur de poudre sèche multidose avec mécanisme de rotation et feedback sonore.",
    videoUrl: "https://www.youtube.com/embed/XJmXsVUZnaI?si=PwVqVpcvq0TN7DfE",
    imageUrl: "💪",
    keyFeatures: [
      "Rotation pour charger",
      "Feedback sonore",
      "Multidose",
      "Débit inspiratoire modéré"
    ],
    commonMedications: [
      "Budésonide",
      "Formotérol/Budésonide"
    ],
    availableInMorocco: false
  },
  {
    id: "neohaler",
    name: "Neohaler",
    frenchName: "Neohaler",
    description: "Inhalateur de poudre sèche moderne utilisant des gélules avec feedback visuel et sonore.",
    videoUrl: "https://www.youtube.com/embed/w2tdf5EUHNY?si=ZbZrl_nPMUr-zwpd",
    imageUrl: "🆕",
    keyFeatures: [
      "Système à gélules",
      "Feedback visuel",
      "Feedback sonore",
      "Design moderne"
    ],
    commonMedications: [
      "Indacatérol",
      "Glycopyrronium",
      "Indacatérol/Glycopyrronium"
    ],
    availableInMorocco: false
  },
  {
    id: "ellipta",
    name: "Ellipta",
    frenchName: "Ellipta",
    description: "Inhalateur de poudre sèche innovant avec couvercle coulissant et compteur de doses intégré.",
    videoUrl: "https://www.youtube.com/embed/_t2FyXZaL44?si=_4XjnBYX-Cc4HcrX",
    imageUrl: "📋",
    keyFeatures: [
      "Couvercle coulissant",
      "Une inspiration simple",
      "Compteur intégré",
      "Design innovant"
    ],
    commonMedications: [
      "Fluticasone/Vilanterol",
      "Umeclidinium/Vilanterol",
      "Fluticasone/Umeclidinium/Vilanterol"
    ]
  },
  {
    id: "turbuhaler",
    name: "Turbuhaler",
    frenchName: "Turbuhaler",
    description: "Inhalateur de poudre sèche avec mécanisme de rotation et système multidose, nécessitant un débit inspiratoire modéré à élevé.",
    videoUrl: "https://www.youtube.com/embed/C9UOnS0n23o?si=LVs1HyH4wj0xQI0z",
    imageUrl: "🌪️",
    keyFeatures: [
      "Mécanisme de rotation",
      "Multidose",
      "Débit inspiratoire modéré",
      "Compteur de doses"
    ],
    commonMedications: [
      "Budésonide",
      "Terbutaline",
      "Formotérol/Budésonide"
    ]
  },
  {
    id: "breezhaler",
    name: "Breezhaler",
    frenchName: "Breezhaler",
    description: "Inhalateur de poudre sèche moderne utilisant des gélules avec un design ergonomique et feedback sonore.",
    videoUrl: "https://www.youtube.com/embed/1Nn69RCI094?si=8-WVFe_Spiex_DlH",
    imageUrl: "💨",
    keyFeatures: [
      "Système à gélules",
      "Design ergonomique",
      "Feedback sonore",
      "Facilité d'utilisation"
    ],
    commonMedications: [
      "Indacatérol",
      "Glycopyrronium",
      "Indacatérol/Glycopyrronium"
    ]
  },
  {
    id: "nexthaler",
    name: "Nexthaler",
    frenchName: "Nexthaler",
    description: "Inhalateur de poudre sèche innovant avec mécanisme de poussée et feedback visuel pour confirmer l'inhalation.",
    videoUrl: "https://www.youtube.com/embed/z85IYGGzcxM?si=dnA5ykDlHdHEI2Hk",
    imageUrl: "⏭️",
    keyFeatures: [
      "Mécanisme de poussée",
      "Feedback visuel",
      "Multidose",
      "Design moderne"
    ],
    commonMedications: [
      "Beclométasone",
      "Formotérol/Beclométasone"
    ]
  }
];

export default function InhalationDevicesPage() {
  const [selectedDevice, setSelectedDevice] = useState<InhalationDevice | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = [
    { value: "all", label: "Tous les dispositifs" },
    { value: "mdi", label: "Aérosols doseurs" },
    { value: "powder", label: "Poudres sèches" },
    { value: "soft-mist", label: "Brouillard doux" }
  ];

  const getCategoryForDevice = (device: InhalationDevice): string => {
    if (device.id === "mdi" || device.id === "mdi-spacer" || device.id === "autohaler") return "mdi";
    if (device.id === "respimat") return "soft-mist";
    return "powder";
  };

  const filteredDevices = useMemo(() => {
    const searchLower = searchTerm.toLowerCase();
    return inhalationDevices.filter(device => {
      const matchesSearch = searchTerm === "" || 
                          device.name.toLowerCase().includes(searchLower) ||
                          device.frenchName.toLowerCase().includes(searchLower) ||
                          device.description.toLowerCase().includes(searchLower);
      
      const matchesCategory = selectedCategory === "all" || getCategoryForDevice(device) === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const getNextDevice = () => {
    if (!selectedDevice) return null;
    const currentIndex = inhalationDevices.findIndex(d => d.id === selectedDevice.id);
    return inhalationDevices[(currentIndex + 1) % inhalationDevices.length];
  };

  const getPrevDevice = () => {
    if (!selectedDevice) return null;
    const currentIndex = inhalationDevices.findIndex(d => d.id === selectedDevice.id);
    return inhalationDevices[(currentIndex - 1 + inhalationDevices.length) % inhalationDevices.length];
  };

  return (
    <div className="flex flex-col min-h-screen bg-pattern text-neutral-800">
      <DesktopNavigation />
      
      <main className="flex-1 pt-6 pb-20 md:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
          >
            Simulateur de Dispositifs d'Inhalation
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-600 max-w-3xl mx-auto"
          >
            Explorez et apprenez à utiliser différents types d'inhalateurs avec nos tutoriels vidéo interactifs
          </motion.p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 bg-white rounded-lg p-6 shadow-md">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Rechercher un dispositif..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="md:w-64">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Devices Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredDevices.map((device, index) => (
            <DeviceCard
              key={device.id}
              device={device}
              index={index}
              onClick={() => setSelectedDevice(device)}
            />
          ))}
        </div>

        {/* Device Details Modal */}
        <Dialog open={!!selectedDevice} onOpenChange={() => setSelectedDevice(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            {selectedDevice && (
              <>
                <DialogHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="text-3xl">{selectedDevice.imageUrl}</div>
                      <div>
                        <DialogTitle className="text-2xl font-bold">
                          {selectedDevice.frenchName}
                        </DialogTitle>
                        <p className="text-gray-500">{selectedDevice.name}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.preventDefault();
                          setSelectedDevice(getPrevDevice());
                        }}
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.preventDefault();
                          setSelectedDevice(getNextDevice());
                        }}
                      >
                        <ChevronRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </DialogHeader>

                <div className="space-y-6">
                  {/* Video */}
                  {selectedDevice.videoUrl && (
                    <LazyVideoFrame 
                      videoUrl={selectedDevice.videoUrl}
                      title={`Tutoriel ${selectedDevice.frenchName}`}
                    />
                  )}

                  {/* Availability */}
                  {selectedDevice.availableInMorocco === false && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <X className="w-5 h-5 text-red-500" />
                        <h3 className="text-lg font-semibold text-red-700">Non disponible au Maroc</h3>
                      </div>
                      <p className="text-red-600 text-sm">
                        Ce dispositif d'inhalation n'est actuellement pas commercialisé au Maroc. 
                        Les informations sont fournies à titre éducatif.
                      </p>
                    </div>
                  )}

                  {/* Description */}
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Description</h3>
                    <p className="text-gray-600">{selectedDevice.description}</p>
                  </div>

                  {/* Key Features */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Caractéristiques principales</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {selectedDevice.keyFeatures.map((feature, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span className="text-sm text-gray-600">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Common Medications */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Médicaments courants</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedDevice.commonMedications.map((medication, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {medication}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>

        {/* No Results */}
        {filteredDevices.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Aucun dispositif trouvé
            </h3>
            <p className="text-gray-600">
              Essayez de modifier vos critères de recherche
            </p>
          </div>
        )}

        {/* Footer */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="text-center text-sm text-gray-600">
            <p>
              Vidéos gracieusement fournies par{" "}
              <a 
                href="https://www.asthmaandlung.org.uk/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 underline"
              >
                Asthma + Lung UK
              </a>
              {" "}et{" "}
              <a 
                href="https://use-inhalers.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 underline"
              >
                use-inhalers.com
              </a>
            </p>
          </div>
        </div>
        </div>
      </main>

      <MobileNavigation />
    </div>
  );
}