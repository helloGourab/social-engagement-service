import { z } from "zod";

export const likeBodySchema = z.object({
  userId: z.string().min(1),
  postId: z.string().min(1),
});

export const likeCheckQuerySchema = z.object({
  userId: z.string().min(1),
  postId: z.string().min(1),
});
