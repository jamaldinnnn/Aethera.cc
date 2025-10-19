import { db } from '../server/db';
import { storage } from '../server/storage';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import { sql } from 'drizzle-orm';

async function main() {
  console.log('Initializing database...');
  
  try {
    // Drop all existing tables if they exist
    console.log('Dropping existing tables...');
    try {
      await db.execute(sql.raw(`
        DROP TABLE IF EXISTS "detailed_clinical_cases" CASCADE;
        DROP TABLE IF EXISTS "module_quizzes" CASCADE;
        DROP TABLE IF EXISTS "module_content" CASCADE;
        DROP TABLE IF EXISTS "auscultation_sounds" CASCADE;
        DROP TABLE IF EXISTS "clinical_cases" CASCADE;
        DROP TABLE IF EXISTS "user_badges" CASCADE;
        DROP TABLE IF EXISTS "badges" CASCADE;
        DROP TABLE IF EXISTS "user_progress" CASCADE;
        DROP TABLE IF EXISTS "modules" CASCADE;
        DROP TABLE IF EXISTS "users" CASCADE;
      `));
      console.log('Tables dropped successfully');
    } catch (dropError) {
      console.error('Error dropping tables:', dropError);
      // Continue with the initialization even if drop fails
    }

    // Read the migration SQL file
    const migrationPath = resolve('./migrations/0000_swift_galactus.sql');
    const migrationSQL = readFileSync(migrationPath, 'utf-8');
    
    // Execute the migration SQL
    console.log('Applying migrations...');
    await db.execute(sql.raw(migrationSQL));
    console.log('Migrations applied successfully');
    
    // Initialize data if needed
    console.log('Seeding initial data...');
    if (storage && typeof storage.seedInitialData === 'function') {
      await storage.seedInitialData();
      console.log('Initial data seeded successfully');
    } else {
      console.log('No seedInitialData method found, skipping');
    }
    
    console.log('Database initialization complete!');
  } catch (error) {
    console.error('Error initializing database:', error);
    process.exit(1);
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error('Unhandled error:', error);
    process.exit(1);
  });