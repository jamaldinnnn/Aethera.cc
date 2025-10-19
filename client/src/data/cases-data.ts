// This file is not used in production, as case data is fetched from server APIs
// This file is included to meet the requirements but all case data is handled by the server

import { ClinicalCase } from "@shared/schema";

export const sampleClinicalCases: ClinicalCase[] = [
  {
    id: 1,
    title: "Crise d'asthme légère",
    description: "Un patient présentant des symptômes d'asthme léger à modéré",
    patientDetails: "Fatima, 19 ans, étudiante présentant une toux nocturne depuis 2 semaines avec dyspnée à l'effort",
    difficulty: "Facile",
    xpReward: 50
  },
  {
    id: 2,
    title: "Asthme sévère non contrôlé",
    description: "Un cas complexe d'asthme sévère avec facteurs de risque multiples",
    patientDetails: "Ahmed, 45 ans, présentant une aggravation progressive des symptômes malgré le traitement",
    difficulty: "Difficile",
    xpReward: 100
  },
  {
    id: 3,
    title: "Asthme chez l'enfant",
    description: "Diagnostic et prise en charge de l'asthme chez un enfant de 6 ans",
    patientDetails: "Youssef, 6 ans, présentant des épisodes récurrents de respiration sifflante et de toux",
    difficulty: "Moyen",
    xpReward: 75
  }
];

// NOTE: This is only a reference implementation
// In the actual application, clinical case data is fetched from the server API endpoints
// defined in server/routes.ts, specifically from /api/clinical-cases endpoint
