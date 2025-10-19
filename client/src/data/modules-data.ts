// This file is not used in production, as module data is fetched from server APIs
// This file is included to meet the requirements but all module data is handled by the server

import { Module } from "@shared/schema";

export const sampleModules: Module[] = [
  {
    id: 1,
    title: "Physiopathologie de l'asthme",
    description: "Découvrez les mécanismes fondamentaux de l'asthme, l'inflammation bronchique et les facteurs de risque.",
    duration: "3h",
    quizCount: 4,
    order: 1,
    isAvailable: true
  },
  {
    id: 2,
    title: "Diagnostic clinique",
    description: "Maîtrisez l'examen clinique, la spirométrie et les autres examens complémentaires pour diagnostiquer l'asthme.",
    duration: "4h",
    quizCount: 5,
    order: 2,
    isAvailable: true
  },
  {
    id: 3,
    title: "Traitements et prise en charge",
    description: "Apprenez les stratégies thérapeutiques modernes et les recommandations pour le traitement de l'asthme.",
    duration: "5h",
    quizCount: 6,
    order: 3,
    isAvailable: true
  },
  {
    id: 4,
    title: "Cas particuliers et urgences",
    description: "Gérez les situations complexes et les urgences liées à l'asthme.",
    duration: "4h",
    quizCount: 5,
    order: 4,
    isAvailable: true
  },
  {
    id: 5,
    title: "Suivi et éducation thérapeutique",
    description: "Maîtrisez le suivi des patients et l'éducation thérapeutique pour améliorer l'adhérence au traitement.",
    duration: "3h",
    quizCount: 4,
    order: 5,
    isAvailable: true
  }
];

// NOTE: This is only a reference implementation
// In the actual application, module data is fetched from the server API endpoints
// defined in server/routes.ts, specifically from /api/modules endpoint
