import { Router } from 'express'
import { validateBody } from '../validation/validate.js'
import { createTopicSchema, updateTopicSchema } from '../validation/topicSchemas.js'
import { requirePermission } from '../middleware/permissions.js'
import { topicController } from '../container.js'

const router = Router()

router.get('/topics', requirePermission('read'), topicController.getAll)
router.get('/topics/path', requirePermission('read'), topicController.getShortestPath)
router.get('/topics/:id/children', requirePermission('read'), topicController.getChildren)
router.get('/topics/:id/tree', requirePermission('read'), topicController.getTree)
router.get('/topics/:id/versions', requirePermission('read'), topicController.getVersions)
router.get('/topics/:id', requirePermission('read'), topicController.getById)
router.post('/topics', requirePermission('create'), validateBody(createTopicSchema), topicController.create)
router.put('/topics/:id', requirePermission('update'), validateBody(updateTopicSchema), topicController.update)
router.delete('/topics/:id', requirePermission('delete'), topicController.delete)

export default router
