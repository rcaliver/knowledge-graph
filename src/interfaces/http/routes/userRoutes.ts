import { Router } from 'express'
import { validateBody } from '../validation/validate.js'
import { createUserSchema } from '../validation/userSchemas.js'
import { requirePermission } from '../middleware/permissions.js'
import { userController } from '../container.js'

const router = Router()

router.get('/users', requirePermission('read'), userController.getAll)
router.post('/users', validateBody(createUserSchema), userController.create)
router.get('/users/:id', requirePermission('read'), userController.getById)

export default router
