import path from 'path'
import config from '@payload-config'
import { fileURLToPath } from 'url'
import { getPayload as vendorGetPayload } from 'payload'

type StatInput = {
  heading: string
  body: string
}

export type WorkSeedInput = {
  title: string
  thumbnail: string
}

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

async function getPayload() {
  const payload = await vendorGetPayload({ config })
  return payload
}

const uploadImage = async (payload: any, filePath: string, fileName: string) => {
  console.info(`Uploading file "${fileName}" to "${filePath}"`)
  return payload.create({
    collection: 'media',
    data: {
      alt: fileName,
    },
    filePath,
  })
}

export const seedWork = async (payload: any, data: WorkSeedInput) => {
  console.info(`Seeding work "${data.title}"...`)

  const fileName = path.basename(data.thumbnail)
  const thumbFile = await uploadImage(payload, data.thumbnail, fileName)

  const work = await payload.create({
    collection: 'works',
    data: {
      title: data.title,
      thumbnail: thumbFile.id,
    },
  })

  console.info('Seeded work:', work.id)
  return thumbFile.id
}

const acmeWork: WorkSeedInput = {
  title: 'Acme Co. Website',
  thumbnail: path.resolve(__dirname, './beach.jpg'),
}

export async function seedWorks() {
  console.log('Seeding works...')
  const payload = await getPayload()!
  await seedWork(payload, acmeWork)
  // await (payload.db as any).destroy()
  console.info('All works seeded')
}
