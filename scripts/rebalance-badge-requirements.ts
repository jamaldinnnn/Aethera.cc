import { db } from "../server/db";
import { badges } from "../shared/schema";
import { eq } from "drizzle-orm";

async function rebalanceBadgeRequirements() {
  console.log("⚖️ Rééquilibrage des exigences des badges...");

  // Mise à jour des badges avec des exigences réalistes
  const badgeUpdates = [
    // Ajuster "Diagnosticien" - 5 cas au lieu de trop
    {
      name: "Diagnosticien",
      casesRequired: 3, // Réduit de 5 à 3
    },
    
    // Ajuster "Clinicien Expert" - réduire de 15 à 6
    {
      name: "Clinicien Expert", 
      casesRequired: 6, // Réduit de 15 à 6
    },
    
    // Ajuster "Perfectionniste" - réduire de 20 à 8 (tous les cas)
    {
      name: "Perfectionniste",
      casesRequired: 8, // Réduit de 20 à 8 (tous les cas disponibles)
    },
    
    // Ajuster les exigences XP pour être plus atteignables
    {
      name: "Explorer",
      xpRequired: 50, // Réduit de 100 à 50
    },
    
    {
      name: "Érudit", 
      xpRequired: 300, // Réduit de 500 à 300
    },
    
    {
      name: "Maître d'Aethera",
      xpRequired: 600, // Réduit de 1000 à 600
    },
    
    // Ajuster les exigences de quiz
    {
      name: "Maître des Quiz",
      quizzesRequired: 5, // Réduit de 10 à 5
    },
    
    {
      name: "Déterminé",
      quizzesRequired: 10, // Réduit de 20 à 10
    }
  ];

  console.log("📝 Mise à jour des exigences des badges...");
  
  for (const update of badgeUpdates) {
    const updateData: any = {};
    
    if (update.casesRequired !== undefined) {
      updateData.casesRequired = update.casesRequired;
    }
    if (update.xpRequired !== undefined) {
      updateData.xpRequired = update.xpRequired;
    }
    if (update.quizzesRequired !== undefined) {
      updateData.quizzesRequired = update.quizzesRequired;
    }
    
    await db.update(badges)
      .set(updateData)
      .where(eq(badges.name, update.name));
    
    console.log(`✅ Badge mis à jour: ${update.name}`);
    if (update.casesRequired !== undefined) {
      console.log(`   📋 Cas requis: ${update.casesRequired}`);
    }
    if (update.xpRequired !== undefined) {
      console.log(`   🎯 XP requis: ${update.xpRequired}`);
    }
    if (update.quizzesRequired !== undefined) {
      console.log(`   🧠 Quiz requis: ${update.quizzesRequired}`);
    }
  }

  console.log("🎉 Rééquilibrage terminé !");
  console.log("📊 Les badges sont maintenant adaptés au contenu disponible");
  console.log("🏆 Progression plus réaliste et motivante pour les étudiants");
}

rebalanceBadgeRequirements().catch(console.error);