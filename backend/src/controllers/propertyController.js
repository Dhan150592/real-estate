import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'
import prisma from '../prismaClient.js'

function parseAvailability(raw) {
  if (raw === true || raw === 'true' || raw === 1 || raw === '1') return true
  if (raw === false || raw === 'false' || raw === 0 || raw === '0') return false
  return Boolean(raw)
}

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const uploadsDir = path.resolve(__dirname, '../../uploads')

async function unlinkUploadIfExists(imageUrl) {
  if (!imageUrl || typeof imageUrl !== 'string' || !imageUrl.startsWith('/uploads/')) return
  const base = path.basename(imageUrl)
  if (!base || base.includes('..')) return
  const full = path.join(uploadsDir, base)
  try {
    await fs.unlink(full)
  } catch (err) {
    if (err.code !== 'ENOENT') console.error('Failed to unlink upload:', err)
  }
}

export async function createProperty(req, res) {
  try {
    const body = req.body ?? {}
    const { name, city, subCategory, category, sqft, description } = body

    if (!name || !city || !subCategory || !category || !sqft || !req.file) {
      return res.status(400).json({ message: 'Missing required fields or image file.' })
    }

    const parsedSqft = Number.parseInt(sqft, 10)
    if (Number.isNaN(parsedSqft) || parsedSqft <= 0) {
      return res.status(400).json({ message: 'SQFT must be a valid positive number.' })
    }

    // Store root-relative path only; frontend resolves against current origin
    // (avoids wrong host / http vs https and /eesa-builders/ relative resolution bugs)
    const imageUrl = `/uploads/${req.file.filename}`

    const property = await prisma.property.create({
      data: {
        name: name.trim(),
        city: city.trim(),
        subCategory,
        category,
        sqft: parsedSqft,
        description: description?.trim() || null,
        imageUrl,
      },
    })

    return res.status(201).json({
      message: 'Property uploaded successfully.',
      property,
    })
  } catch (error) {
    console.error('Error creating property:', error)
    return res.status(500).json({ message: 'Failed to upload property.' })
  }
}

export async function getProperties(req, res) {
  try {
    const properties = await prisma.property.findMany({
      orderBy: { createdAt: 'desc' },
    })

    return res.status(200).json(properties)
  } catch (error) {
    console.error('Error fetching properties:', error)
    return res.status(500).json({ message: 'Failed to fetch properties.' })
  }
}

export async function getPropertyById(req, res) {
  try {
    const id = Number.parseInt(req.params.id, 10)

    if (Number.isNaN(id)) {
      return res.status(400).json({ message: 'Invalid property id.' })
    }

    const property = await prisma.property.findUnique({
      where: { id },
    })

    if (!property) {
      return res.status(404).json({ message: 'Property not found.' })
    }

    return res.status(200).json(property)
  } catch (error) {
    console.error('Error fetching property by id:', error)
    return res.status(500).json({ message: 'Failed to fetch property.' })
  }
}

export async function updateProperty(req, res) {
  try {
    const id = Number.parseInt(req.params.id, 10)
    if (Number.isNaN(id)) {
      return res.status(400).json({ message: 'Invalid property id.' })
    }

    const body = req.body ?? {}
    const { name, city, subCategory, category, sqft, description } = body
    const availabilityRaw = body.availability

    if (!name || !city || !subCategory || !category || sqft == null || sqft === '') {
      return res.status(400).json({ message: 'Missing required fields.' })
    }

    const parsedSqft = Number.parseInt(sqft, 10)
    if (Number.isNaN(parsedSqft) || parsedSqft <= 0) {
      return res.status(400).json({ message: 'SQFT must be a valid positive number.' })
    }

    const existing = await prisma.property.findUnique({ where: { id } })
    if (!existing) {
      return res.status(404).json({ message: 'Property not found.' })
    }

    let imageUrl = existing.imageUrl
    if (req.file) {
      await unlinkUploadIfExists(existing.imageUrl)
      imageUrl = `/uploads/${req.file.filename}`
    }

    const hasAvailability =
      availabilityRaw !== undefined &&
      availabilityRaw !== null &&
      String(availabilityRaw).trim() !== ''
    const availability = hasAvailability ? parseAvailability(availabilityRaw) : existing.availability

    const property = await prisma.property.update({
      where: { id },
      data: {
        name: String(name).trim(),
        city: String(city).trim(),
        subCategory: String(subCategory),
        category: String(category),
        sqft: parsedSqft,
        description: description != null && String(description).trim() !== '' ? String(description).trim() : null,
        imageUrl,
        availability,
      },
    })

    return res.status(200).json(property)
  } catch (error) {
    console.error('Error updating property:', error)
    return res.status(500).json({ message: 'Failed to update property.' })
  }
}

export async function patchProperty(req, res) {
  try {
    const id = Number.parseInt(req.params.id, 10)
    if (Number.isNaN(id)) {
      return res.status(400).json({ message: 'Invalid property id.' })
    }

    const body = req.body ?? {}
    const allowed = ['name', 'city', 'subCategory', 'category', 'sqft', 'description', 'availability']
    const data = {}

    for (const key of allowed) {
      if (!(key in body)) continue
      if (key === 'availability') {
        data.availability = parseAvailability(body.availability)
        continue
      }
      if (key === 'sqft') {
        const parsedSqft = Number.parseInt(body.sqft, 10)
        if (Number.isNaN(parsedSqft) || parsedSqft <= 0) {
          return res.status(400).json({ message: 'SQFT must be a valid positive number.' })
        }
        data.sqft = parsedSqft
        continue
      }
      if (key === 'description') {
        const v = body.description
        data.description = v == null || String(v).trim() === '' ? null : String(v).trim()
        continue
      }
      const v = body[key]
      if (v == null || String(v).trim() === '') {
        return res.status(400).json({ message: `Invalid value for ${key}.` })
      }
      data[key] = String(v).trim()
    }

    if (Object.keys(data).length === 0) {
      return res.status(400).json({ message: 'No fields to update.' })
    }

    const existing = await prisma.property.findUnique({ where: { id }, select: { id: true } })
    if (!existing) {
      return res.status(404).json({ message: 'Property not found.' })
    }

    const property = await prisma.property.update({
      where: { id },
      data,
    })

    return res.status(200).json(property)
  } catch (error) {
    console.error('Error patching property:', error)
    return res.status(500).json({ message: 'Failed to update property.' })
  }
}

export async function deleteProperty(req, res) {
  try {
    const id = Number.parseInt(req.params.id, 10)
    if (Number.isNaN(id)) {
      return res.status(400).json({ message: 'Invalid property id.' })
    }

    const existing = await prisma.property.findUnique({ where: { id } })
    if (!existing) {
      return res.status(404).json({ message: 'Property not found.' })
    }

    await prisma.property.delete({ where: { id } })
    await unlinkUploadIfExists(existing.imageUrl)

    return res.status(200).json({ message: 'Property deleted.' })
  } catch (error) {
    console.error('Error deleting property:', error)
    return res.status(500).json({ message: 'Failed to delete property.' })
  }
}
