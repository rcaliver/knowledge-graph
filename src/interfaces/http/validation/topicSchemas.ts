import { z } from 'zod'

export const createTopicSchema = z.object({
  name: z.string().min(3),
  content: z.string().min(1),
  parentTopicId: z.string().uuid().nullable().optional(),
})

export const updateTopicSchema = z.object({
  name: z.string().min(3),
  content: z.string().min(1),
  parentTopicId: z.string().uuid().nullable().optional(),
})

export const topicVersionQuerySchema = z.object({
  version: z
    .preprocess((v) => (v === undefined ? undefined : Number(v)), z.number().int().positive())
    .optional(),
})

export const pathQuerySchema = z.object({
  from: z.string().uuid(),
  to: z.string().uuid(),
})
