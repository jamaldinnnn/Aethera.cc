import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { Express } from "express";
import session from "express-session";
import { scrypt, randomBytes, timingSafeEqual } from "crypto";
import { promisify } from "util";
import { storage } from "./storage";
import { User as SelectUser } from "@shared/schema";

declare global {
  namespace Express {
    interface User extends SelectUser {}
  }
}

const scryptAsync = promisify(scrypt);

async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const buf = (await scryptAsync(password, salt, 64)) as Buffer;
  return `${buf.toString("hex")}.${salt}`;
}

async function comparePasswords(supplied: string, stored: string) {
  const [hashed, salt] = stored.split(".");
  const hashedBuf = Buffer.from(hashed, "hex");
  const suppliedBuf = (await scryptAsync(supplied, salt, 64)) as Buffer;
  return timingSafeEqual(hashedBuf, suppliedBuf);
}

export function setupAuth(app: Express) {
  const sessionSettings: session.SessionOptions = {
    secret: process.env.SESSION_SECRET || "asthmalearn-secret-key",
    resave: false,
    saveUninitialized: false,
    store: storage.sessionStore,
    cookie: {
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    }
  };

  app.set("trust proxy", 1);
  app.use(session(sessionSettings));
  app.use(passport.initialize());
  app.use(passport.session());

  passport.use(
    new LocalStrategy(async (username, password, done) => {
      try {
        const user = await storage.getUserByUsername(username);
        if (!user || !(await comparePasswords(password, user.password))) {
          return done(null, false);
        } else {
          return done(null, user);
        }
      } catch (err) {
        return done(err);
      }
    }),
  );

  passport.serializeUser((user, done) => done(null, user.id));
  passport.deserializeUser(async (id: number, done) => {
    try {
      const user = await storage.getUser(id);
      done(null, user);
    } catch (err) {
      done(err);
    }
  });

  app.post("/api/register", async (req, res, next) => {
    try {
      const existingUser = await storage.getUserByUsername(req.body.username);
      if (existingUser) {
        return res.status(400).send("Ce nom d'utilisateur existe déjà");
      }

      const user = await storage.createUser({
        ...req.body,
        password: await hashPassword(req.body.password),
      });

      // Award the "Débutant" badge automatically
      await storage.awardBadge(user.id, 1);

      req.login(user, (err) => {
        if (err) return next(err);
        res.status(201).json(user);
      });
    } catch (err) {
      next(err);
    }
  });

  app.post("/api/login", passport.authenticate("local"), (req, res) => {
    res.status(200).json(req.user);
  });

  app.post("/api/logout", (req, res, next) => {
    req.logout((err) => {
      if (err) return next(err);
      res.sendStatus(200);
    });
  });

  app.get("/api/user", (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    res.json(req.user);
  });
  
  // Route pour permettre à l'utilisateur de passer manuellement au niveau suivant
  app.post("/api/user/level-up", (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const userId = req.user!.id;
      
      // Déterminer le niveau suivant en fonction des XP actuelles
      let newLevel = req.user!.level;
      
      if (req.user!.xpPoints >= 5000 && req.user!.level !== "Professeur") {
        newLevel = "Professeur";
      } else if (req.user!.xpPoints >= 2500 && req.user!.level !== "Chef de clinique") {
        newLevel = "Chef de clinique";
      } else if (req.user!.xpPoints >= 1000 && req.user!.level !== "Interne") {
        newLevel = "Interne";
      } else if (req.user!.xpPoints >= 500 && req.user!.level !== "Externe avancé") {
        newLevel = "Externe avancé";
      } else {
        return res.status(400).json({ message: "Vous n'avez pas assez d'XP pour passer au niveau suivant" });
      }
      
      // Mettre à jour le niveau de l'utilisateur
      if (newLevel !== req.user!.level) {
        storage.updateUserLevel(userId, newLevel)
          .then(updatedUser => {
            res.json(updatedUser);
          })
          .catch(error => {
            console.error("Erreur lors de la mise à niveau :", error);
            res.status(500).json({ message: "Erreur lors de la mise à niveau" });
          });
      } else {
        res.status(400).json({ message: "Vous êtes déjà au niveau maximum pour votre XP actuel" });
      }
    } catch (error) {
      console.error("Erreur lors de la mise à niveau :", error);
      res.status(500).json({ message: "Erreur lors de la mise à niveau" });
    }
  });
}
