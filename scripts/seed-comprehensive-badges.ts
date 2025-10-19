import { db } from "../server/db";
import { badges, userBadges } from "../shared/schema";
import { eq } from "drizzle-orm";

async function seedComprehensiveBadges() {
  console.log("🏆 Création du système de badges complet...");

  // Supprimer les anciens badges pour recommencer
  await db.delete(userBadges);
  await db.delete(badges);

  const badgesToInsert = [
    // BADGES DE PROGRESSION (Common)
    {
      name: "Premier Pas",
      description: "Bienvenue dans Aethera ! Votre parcours d'apprentissage commence.",
      imageUrl: "🎯",
      category: "progression",
      xpRequired: 0,
      modulesRequired: 0,
      casesRequired: 0,
      quizzesRequired: 0,
      rarity: "common",
      isActive: true
    },
    {
      name: "Étudiant Assidu",
      description: "Terminez votre premier module de cours.",
      imageUrl: "📚",
      category: "progression",
      xpRequired: 0,
      modulesRequired: 1,
      casesRequired: 0,
      quizzesRequired: 0,
      rarity: "common",
      isActive: true
    },
    {
      name: "Explorer",
      description: "Accumulez 100 points d'expérience.",
      imageUrl: "🚀",
      category: "progression",
      xpRequired: 100,
      modulesRequired: 0,
      casesRequired: 0,
      quizzesRequired: 0,
      rarity: "common",
      isActive: true
    },

    // BADGES DE CONNAISSANCE (Rare)
    {
      name: "Spécialiste Débutant",
      description: "Terminez 3 modules pour approfondir vos connaissances.",
      imageUrl: "🎓",
      category: "connaissance",
      xpRequired: 0,
      modulesRequired: 3,
      casesRequired: 0,
      quizzesRequired: 0,
      rarity: "rare",
      isActive: true
    },
    {
      name: "Maître des Quiz",
      description: "Réussissez 10 quiz pour prouver vos connaissances.",
      imageUrl: "🧠",
      category: "connaissance",
      xpRequired: 0,
      modulesRequired: 0,
      casesRequired: 0,
      quizzesRequired: 10,
      rarity: "rare",
      isActive: true
    },
    {
      name: "Diagnosticien",
      description: "Résolvez 5 cas cliniques avec succès.",
      imageUrl: "🔬",
      category: "clinique",
      xpRequired: 0,
      modulesRequired: 0,
      casesRequired: 5,
      quizzesRequired: 0,
      rarity: "rare",
      isActive: true
    },

    // BADGES D'EXCELLENCE (Epic)
    {
      name: "Érudit",
      description: "Accumulez 500 points d'expérience.",
      imageUrl: "⭐",
      category: "excellence",
      xpRequired: 500,
      modulesRequired: 0,
      casesRequired: 0,
      quizzesRequired: 0,
      rarity: "epic",
      isActive: true
    },
    {
      name: "Expert en Asthme",
      description: "Terminez tous les modules (5) disponibles.",
      imageUrl: "🏆",
      category: "excellence",
      xpRequired: 0,
      modulesRequired: 5,
      casesRequired: 0,
      quizzesRequired: 0,
      rarity: "epic",
      isActive: true
    },
    {
      name: "Clinicien Expert",
      description: "Résolvez 15 cas cliniques pour devenir un expert.",
      imageUrl: "🩺",
      category: "clinique",
      xpRequired: 0,
      modulesRequired: 0,
      casesRequired: 15,
      quizzesRequired: 0,
      rarity: "epic",
      isActive: true
    },

    // BADGES LÉGENDAIRES (Legendary)
    {
      name: "Maître d'Aethera",
      description: "Atteignez 1000 points d'expérience - Un véritable maître !",
      imageUrl: "👑",
      category: "legendary",
      xpRequired: 1000,
      modulesRequired: 0,
      casesRequired: 0,
      quizzesRequired: 0,
      rarity: "legendary",
      isActive: true
    },
    {
      name: "Perfectionniste",
      description: "Terminez TOUS les modules ET résolvez 08 cas cliniques.",
      imageUrl: "💎",
      category: "legendary",
      xpRequired: 0,
      modulesRequired: 5,
      casesRequired: 20,
      quizzesRequired: 0,
      rarity: "legendary",
      isActive: true
    },

    // BADGES SPÉCIALISÉS
    {
      name: "Auscultateur",
      description: "Écoutez 10 sons d'auscultation différents.",
      imageUrl: "🎧",
      category: "specialise",
      xpRequired: 0,
      modulesRequired: 0,
      casesRequired: 0,
      quizzesRequired: 0,
      rarity: "rare",
      isActive: true
    },
    {
      name: "Anatomo-Pathologiste",
      description: "Étudiez la physiopathologie de l'asthme (Module 1).",
      imageUrl: "🫁",
      category: "specialise",
      xpRequired: 0,
      modulesRequired: 1, // Module 1 spécifiquement
      casesRequired: 0,
      quizzesRequired: 0,
      rarity: "rare",
      isActive: true
    },
    {
      name: "Pharmacologue",
      description: "Maîtrisez les traitements de l'asthme (Module 4).",
      imageUrl: "💊",
      category: "specialise",
      xpRequired: 0,
      modulesRequired: 0,
      casesRequired: 0,
      quizzesRequired: 0,
      rarity: "rare",
      isActive: true
    },

    // BADGES DE PERSÉVÉRANCE
    {
      name: "Persévérant",
      description: "Connectez-vous 7 jours consécutifs.",
      imageUrl: "🔥",
      category: "perseverance",
      xpRequired: 0,
      modulesRequired: 0,
      casesRequired: 0,
      quizzesRequired: 0,
      rarity: "rare",
      isActive: true
    },
    {
      name: "Déterminé",
      description: "Réussissez 20 quiz pour montrer votre détermination.",
      imageUrl: "💪",
      category: "perseverance",
      xpRequired: 0,
      modulesRequired: 0,
      casesRequired: 0,
      quizzesRequired: 20,
      rarity: "epic",
      isActive: true
    }
  ];

  console.log("📝 Insertion des badges dans la base de données...");
  
  for (const badge of badgesToInsert) {
    await db.insert(badges).values(badge);
    console.log(`✅ Badge créé: ${badge.name} (${badge.rarity})`);
  }

  console.log("🎉 Système de badges complet créé avec succès !");
  console.log(`📊 Total: ${badgesToInsert.length} badges créés`);
  console.log("🏷️ Catégories: progression, connaissance, excellence, legendary, specialise, perseverance");
  console.log("🎯 Raretés: common, rare, epic, legendary");
}

seedComprehensiveBadges().catch(console.error);