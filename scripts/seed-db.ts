import { storage } from "../server/storage";

async function main() {
  try {
    console.log("Starting database seeding...");
    await storage.seedInitialData();
    console.log("Database seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
}

main();