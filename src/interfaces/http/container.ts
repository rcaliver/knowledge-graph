import { TopicRepository } from '../../infrastructure/persistence/lowdb/TopicRepository.js'
import { ResourceRepository } from '../../infrastructure/persistence/lowdb/ResourceRepository.js'
import { UserRepository } from '../../infrastructure/persistence/lowdb/UserRepository.js'
import { TopicService } from '../../domain/topics/services/TopicService.js'
import { ResourceService } from '../../domain/resources/services/ResourceService.js'
import { UserService } from '../../domain/users/services/UserService.js'
import { TopicController } from './controllers/TopicController.js'
import { ResourceController } from './controllers/ResourceController.js'
import { UserController } from './controllers/UserController.js'
import { AuthController } from './controllers/AuthController.js'

const topicRepository = new TopicRepository()
const resourceRepository = new ResourceRepository()
const userRepository = new UserRepository()

const topicService = new TopicService(topicRepository)
const resourceService = new ResourceService(resourceRepository)
const userService = new UserService(userRepository)

export const topicController = new TopicController(topicService)
export const resourceController = new ResourceController(resourceService)
export const userController = new UserController(userService)
export const authController = new AuthController()
