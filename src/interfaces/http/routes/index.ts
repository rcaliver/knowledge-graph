import { Router } from 'express'
import topicRoutes from './topicRoutes.js'
import resourceRoutes from './resourceRoutes.js'
import userRoutes from './userRoutes.js'
import authRoutes from './authRoutes.js'

const router = Router()

router.use(topicRoutes)
router.use(resourceRoutes)
router.use(userRoutes)
router.use(authRoutes)

export default router
