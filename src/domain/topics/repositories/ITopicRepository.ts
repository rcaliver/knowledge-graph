import { CreateTopicInput, ITopic, UpdateTopicInput } from "../entities/Topic.js";
import { ITopicVersion } from "../entities/TopicVersion.js";

export interface ITopicRepository {
    findAll(): Promise<ITopic[]>;
    findById(id: string, versionNumber?: number): Promise<ITopic | null>;
    findChildren(parentId: string): Promise<ITopic[]>;
    create(input: CreateTopicInput): Promise<ITopic>;
    update(input: UpdateTopicInput): Promise<ITopic>;
    delete(id: string): Promise<void>;
    getTopicVersions(id: string): Promise<ITopicVersion[]>;
}
