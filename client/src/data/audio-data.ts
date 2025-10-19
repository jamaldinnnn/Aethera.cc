// This file is not used in production, as audio data is fetched from server APIs
// This file is included to meet the requirements but all audio data is handled by the server

import { AuscultationSound } from "@shared/schema";

export const sampleAuscultationSounds: AuscultationSound[] = [
  {
    id: 1,
    title: "Sibilants expiratoires",
    description: "Sons de sifflement caractéristiques lors de l'expiration, typiques de l'asthme",
    soundUrl: "sibilants-expiratoires",
    duration: "0:48"
  },
  {
    id: 2,
    title: "Respiration normale",
    description: "Sons respiratoires normaux pour comparaison",
    soundUrl: "respiration-normale",
    duration: "0:52"
  },
  {
    id: 3,
    title: "Wheezing sévère",
    description: "Sifflements bilatéraux audibles sans stéthoscope, indiquant une obstruction sévère",
    soundUrl: "wheezing-severe",
    duration: "0:45"
  },
  {
    id: 4,
    title: "Crépitants fins",
    description: "Sons crépitants fins typiques de l'œdème pulmonaire ou pathologies interstitielles",
    soundUrl: "crepitants-fins",
    duration: "0:50"
  }
];

// NOTE: This is only a reference implementation
// In the actual application, audio data is fetched from the server API endpoints
// defined in server/routes.ts, specifically from /api/auscultation-sounds endpoint
