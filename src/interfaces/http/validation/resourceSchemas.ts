import { z } from 'zod'

export const createResourceSchema = z.object({
  topicId: z.string().uuid(),
  url: z.string().url(),
  description: z.string(),
  type: z.enum(['video', 'article', 'pdf']),
})

export const updateResourceSchema = z.object({
  url: z.string().url().optional(),
  description: z.string().optional(),
  type: z.enum(['video', 'article', 'pdf']).optional(),
}).refine((v) => v.url !== undefined || v.description !== undefined || v.type !== undefined, {
  message: 'At least one field must be provided',
})
