import { JSONFilePreset } from 'lowdb/node'
import { Low } from 'lowdb'
import type { IResource } from './domain/resources/entities/Resource.js'
import type { IUser } from './domain/users/entities/User.js'
import type { ITopicVersion } from './domain/topics/entities/TopicVersion.js'
import type { ITopic } from './domain/topics/entities/Topic.js'

interface IDB {
  topics: ITopic[]
  topicVersions: ITopicVersion[]
  resources: IResource[]
  users: IUser[]
}

const defaultData: IDB = { topics: [], topicVersions: [], resources: [], users: [] }
const db: Low<IDB> = await JSONFilePreset<IDB>('db.json', defaultData)

export default db
