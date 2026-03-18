import { Router } from 'express'
import multer from 'multer'
import path from 'path'
import {
  createProperty,
  getProperties,
  getPropertyById,
} from '../controllers/propertyController.js'
import { createEnquiry } from '../controllers/enquiryController.js'

const router = Router()

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (_req, file, cb) => {
    const extension = path.extname(file.originalname)
    const fileName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${extension}`
    cb(null, fileName)
  },
})

const upload = multer({ storage })

router.post('/properties', upload.single('image'), createProperty)
router.get('/properties', getProperties)
router.get('/properties/:id', getPropertyById)
router.post('/enquiries', createEnquiry)

export default router
