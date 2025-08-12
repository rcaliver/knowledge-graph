import { Router } from 'express'
import { validateBody } from '../validation/validate.js'
import { loginSchema } from '../validation/authSchemas.js'
import { authController } from '../container.js'

const router = Router()

router.post('/auth/login', validateBody(loginSchema), authController.login)
router.get('/auth/me', authController.me)

export default router
