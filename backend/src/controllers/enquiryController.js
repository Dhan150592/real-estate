import prisma from '../prismaClient.js'

export async function getEnquiries(_req, res) {
  try {
    const enquiries = await prisma.enquiry.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        property: { select: { id: true, name: true } },
      },
    })
    return res.status(200).json(enquiries)
  } catch (error) {
    console.error('Error fetching enquiries:', error)
    return res.status(500).json({ message: 'Failed to fetch enquiries.' })
  }
}

export async function createEnquiry(req, res) {
  try {
    const { name, mobile, message, propertyTitle, propertyId } = req.body

    if (!name || !mobile || !message || !propertyTitle) {
      return res.status(400).json({ message: 'Missing required enquiry fields.' })
    }

    const parsedPropertyId =
      propertyId !== undefined && propertyId !== null && propertyId !== ''
        ? Number.parseInt(propertyId, 10)
        : null

    if (parsedPropertyId !== null && Number.isNaN(parsedPropertyId)) {
      return res.status(400).json({ message: 'Invalid property id.' })
    }

    const enquiry = await prisma.enquiry.create({
      data: {
        name: name.trim(),
        mobile: mobile.trim(),
        message: message.trim(),
        propertyTitle: propertyTitle.trim(),
        propertyId: parsedPropertyId,
      },
    })

    return res.status(201).json({
      message: 'Enquiry submitted successfully.',
      enquiry,
    })
  } catch (error) {
    console.error('Error creating enquiry:', error)
    return res.status(500).json({ message: 'Failed to submit enquiry.' })
  }
}
