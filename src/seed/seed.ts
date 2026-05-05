import { seedWorks } from './works/seed-works'

async function seed() {
  console.log('Seeding...')
  await seedWorks()
  // process.exit(0)
}

seed()
