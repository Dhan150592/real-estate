import prisma from '../prismaClient.js'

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
