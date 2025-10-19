import { db } from "./db";
import { badges, userBadges, users, userProgress, userCaseProgress, quizSessions } from "../shared/schema";
import { eq, and, count, sql, isNotNull } from "drizzle-orm";
import { Badge, UserBadge } from "../shared/schema";

export class BadgeService {
  
  // Vérifier et attribuer automatiquement les badges éligibles pour un utilisateur
  async checkAndAwardBadges(userId: number): Promise<UserBadge[]> {
    const newBadges: UserBadge[] = [];
    
    // Récupérer les statistiques de l'utilisateur
    const userStats = await this.getUserStats(userId);
    
    // Récupérer tous les badges disponibles
    const availableBadges = await db.select().from(badges).where(eq(badges.isActive, true));
    
    // Récupérer les badges déjà obtenus
    const earnedBadgeIds = await db.select({ badgeId: userBadges.badgeId })
      .from(userBadges)
      .where(eq(userBadges.userId, userId));
    
    const earnedIds = earnedBadgeIds.map(b => b.badgeId);
    
    for (const badge of availableBadges) {
      // Skip si déjà obtenu
      if (earnedIds.includes(badge.id)) continue;
      
      // Vérifier les critères d'éligibilité
      if (this.isEligibleForBadge(badge, userStats)) {
        const newBadge = await this.awardBadge(userId, badge.id);
        newBadges.push(newBadge);
      }
    }
    
    return newBadges;
  }
  
  // Obtenir les statistiques complètes d'un utilisateur
  private async getUserStats(userId: number) {
    try {
      // XP total
      const user = await db.select().from(users).where(eq(users.id, userId)).limit(1);
      const xpPoints = user[0]?.xpPoints || 0;
      
      // Modules terminés
      const completedModules = await db.select({ count: count() })
        .from(userProgress)
        .where(and(eq(userProgress.userId, userId), eq(userProgress.completed, true)));
      
      // Cas cliniques résolus
      const completedCases = await db.select({ count: count() })
        .from(userCaseProgress)
        .where(and(
          eq(userCaseProgress.userId, userId),
          eq(userCaseProgress.completed, true)
        ));
      
      // Quiz terminés avec succès (sessions avec completedAt défini)
      const completedQuizzes = await db.select({ count: count() })
        .from(quizSessions)
        .where(and(
          eq(quizSessions.userId, userId),
          isNotNull(quizSessions.completedAt)
        ));
      
      const stats = {
        xpPoints,
        completedModules: completedModules[0]?.count || 0,
        completedCases: completedCases[0]?.count || 0,
        completedQuizzes: completedQuizzes[0]?.count || 0
      };
      
      console.log(`User ${userId} stats:`, stats);
      return stats;
    } catch (error) {
      console.error("Error getting user stats:", error);
      return {
        xpPoints: 0,
        completedModules: 0,
        completedCases: 0,
        completedQuizzes: 0
      };
    }
  }
  
  // Vérifier si un utilisateur est éligible pour un badge
  private isEligibleForBadge(badge: Badge, userStats: any): boolean {
    // Vérifier XP requis
    if (badge.xpRequired && userStats.xpPoints < badge.xpRequired) {
      return false;
    }
    
    // Vérifier modules requis
    if (badge.modulesRequired && userStats.completedModules < badge.modulesRequired) {
      return false;
    }
    
    // Vérifier cas cliniques requis
    if (badge.casesRequired && userStats.completedCases < badge.casesRequired) {
      return false;
    }
    
    // Vérifier quiz requis
    if (badge.quizzesRequired && userStats.completedQuizzes < badge.quizzesRequired) {
      return false;
    }
    
    return true;
  }
  
  // Attribuer un badge à un utilisateur
  private async awardBadge(userId: number, badgeId: number): Promise<UserBadge> {
    const result = await db.insert(userBadges)
      .values({
        userId,
        badgeId,
        earnedAt: new Date()
      })
      .returning();
    
    return result[0];
  }
  
  // Attribuer automatiquement le badge "Premier Pas" aux nouveaux utilisateurs
  async awardWelcomeBadge(userId: number): Promise<UserBadge | null> {
    try {
      const welcomeBadge = await db.select()
        .from(badges)
        .where(eq(badges.name, "Premier Pas"))
        .limit(1);
      
      if (welcomeBadge.length === 0) return null;
      
      return await this.awardBadge(userId, welcomeBadge[0].id);
    } catch (error) {
      console.error("Erreur lors de l'attribution du badge de bienvenue:", error);
      return null;
    }
  }
  
  // Vérifier les badges spéciaux basés sur des actions spécifiques
  async checkSpecialBadges(userId: number, action: string, moduleId?: number): Promise<UserBadge[]> {
    const newBadges: UserBadge[] = [];
    
    try {
      switch (action) {
        case 'module_completed':
          // Vérifier les badges liés aux modules spécifiques
          if (moduleId === 1) {
            const anatomoBadge = await db.select()
              .from(badges)
              .where(eq(badges.name, "Anatomo-Pathologiste"))
              .limit(1);
            
            if (anatomoBadge.length > 0) {
              const hasAlready = await db.select()
                .from(userBadges)
                .where(and(
                  eq(userBadges.userId, userId),
                  eq(userBadges.badgeId, anatomoBadge[0].id)
                ))
                .limit(1);
              
              if (hasAlready.length === 0) {
                const newBadge = await this.awardBadge(userId, anatomoBadge[0].id);
                newBadges.push(newBadge);
              }
            }
          }
          
          if (moduleId === 4) {
            const pharmacoBadge = await db.select()
              .from(badges)
              .where(eq(badges.name, "Pharmacologue"))
              .limit(1);
            
            if (pharmacoBadge.length > 0) {
              const hasAlready = await db.select()
                .from(userBadges)
                .where(and(
                  eq(userBadges.userId, userId),
                  eq(userBadges.badgeId, pharmacoBadge[0].id)
                ))
                .limit(1);
              
              if (hasAlready.length === 0) {
                const newBadge = await this.awardBadge(userId, pharmacoBadge[0].id);
                newBadges.push(newBadge);
              }
            }
          }
          break;
          
        case 'auscultation_completed':
          // Badge pour l'auscultation
          const auscultationBadge = await db.select()
            .from(badges)
            .where(eq(badges.name, "Auscultateur"))
            .limit(1);
          
          if (auscultationBadge.length > 0) {
            const hasAlready = await db.select()
              .from(userBadges)
              .where(and(
                eq(userBadges.userId, userId),
                eq(userBadges.badgeId, auscultationBadge[0].id)
              ))
              .limit(1);
            
            if (hasAlready.length === 0) {
              const newBadge = await this.awardBadge(userId, auscultationBadge[0].id);
              newBadges.push(newBadge);
            }
          }
          break;
      }
      
      // Toujours vérifier les badges généraux après une action
      const generalBadges = await this.checkAndAwardBadges(userId);
      newBadges.push(...generalBadges);
      
    } catch (error) {
      console.error("Erreur lors de la vérification des badges spéciaux:", error);
    }
    
    return newBadges;
  }
  
  // Obtenir la liste des badges avec informations sur le progrès
  async getBadgesWithProgress(userId: number): Promise<any[]> {
    try {
      const allBadges = await db.select().from(badges).where(eq(badges.isActive, true));
      const userStats = await this.getUserStats(userId);
      
      const earnedBadges = await db.select({ badgeId: userBadges.badgeId })
        .from(userBadges)
        .where(eq(userBadges.userId, userId));
      
      const earnedIds = earnedBadges.map(b => b.badgeId);
      
      const result = allBadges.map(badge => {
        const progress = this.calculateProgress(badge, userStats);
        const isEligible = this.isEligibleForBadge(badge, userStats);
        const isEarned = earnedIds.includes(badge.id) || isEligible;
        
        return {
          id: badge.id,
          name: badge.name,
          description: badge.description,
          imageUrl: badge.imageUrl,
          category: badge.category,
          xpRequired: badge.xpRequired || 0,
          modulesRequired: badge.modulesRequired || 0,
          casesRequired: badge.casesRequired || 0,
          quizzesRequired: badge.quizzesRequired || 0,
          rarity: badge.rarity || 'common',
          isActive: badge.isActive,
          earned: isEarned,
          progress: progress
        };
      });
      
      console.log(`Returning ${result.length} badges for user ${userId}`);
      return result;
    } catch (error) {
      console.error("Error in getBadgesWithProgress:", error);
      return [];
    }
  }
  
  // Calculer le progrès vers un badge
  private calculateProgress(badge: Badge, userStats: any): number {
    if (badge.casesRequired && badge.casesRequired > 0) {
      return Math.min(100, (userStats.completedCases / badge.casesRequired) * 100);
    }
    
    if (badge.xpRequired && badge.xpRequired > 0) {
      return Math.min(100, (userStats.xpPoints / badge.xpRequired) * 100);
    }
    
    if (badge.modulesRequired && badge.modulesRequired > 0) {
      return Math.min(100, (userStats.completedModules / badge.modulesRequired) * 100);
    }
    
    if (badge.quizzesRequired && badge.quizzesRequired > 0) {
      return Math.min(100, (userStats.completedQuizzes / badge.quizzesRequired) * 100);
    }
    
    return 0;
  }
}

export const badgeService = new BadgeService();