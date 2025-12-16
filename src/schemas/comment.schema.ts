import { z } from "zod";

export const createCommentSchema = z.object({
  postId: z.string(),
  userId: z.string(),
  content: z.string().min(1),
  parentId: z.string().nullable().optional(),
});

export const updateCommentSchema = z.object({
  content: z.string().min(1),
});

export const fetchPaginationSchema = z.object({
  cursor: z.string().optional(),
  limit: z.string().optional(), // parsed to number in controller
});
