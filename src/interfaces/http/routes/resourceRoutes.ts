import { Router } from 'express'
import { validateBody } from '../validation/validate.js'
import { createResourceSchema, updateResourceSchema } from '../validation/resourceSchemas.js'
import { requirePermission } from '../middleware/permissions.js'
import { resourceController } from '../container.js'

const router = Router()

router.post('/resources', requirePermission('create'), validateBody(createResourceSchema), resourceController.create)
router.get('/resources/:id', requirePermission('read'), resourceController.getById)
router.get('/topics/:topicId/resources', requirePermission('read'), resourceController.getByTopic)
router.put('/resources/:id', requirePermission('update'), validateBody(updateResourceSchema), resourceController.update)
router.delete('/resources/:id', requirePermission('delete'), resourceController.delete)

export default router
