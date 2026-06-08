import { seed } from '../src/lib/db';

try {
  seed();
  console.log('Database seeded successfully.');
} catch (error) {
  console.error('Error seeding database:', error);
  process.exit(1);
}
