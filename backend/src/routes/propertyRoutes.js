import { Router } from 'express'
import fs from 'fs'
import multer from 'multer'
import path from 'path'
import { fileURLToPath } from 'url'
import {
  createProperty,
  deleteProperty,
  getProperties,
  getPropertyById,
  patchProperty,
  updateProperty,
} from '../controllers/propertyController.js'
import { createEnquiry, getEnquiries } from '../controllers/enquiryController.js'

const router = Router()
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const uploadsDir = path.resolve(__dirname, '../../uploads')

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    fs.mkdirSync(uploadsDir, { recursive: true })
    cb(null, uploadsDir)
  },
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
router.put('/properties/:id', upload.single('image'), updateProperty)
router.patch('/properties/:id', patchProperty)
router.delete('/properties/:id', deleteProperty)
router.get('/enquiries', getEnquiries)
router.post('/enquiries', createEnquiry)

export default router
