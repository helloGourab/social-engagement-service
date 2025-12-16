import { Request, Response } from "express";
import { commentService } from "../services/comment.service.js";
import {
  createCommentSchema,
  updateCommentSchema,
  fetchPaginationSchema,
} from "../schemas/comment.schema.js";

export const commentController = {
  create: async (req: Request, res: Response) => {
    console.log("Received request to create a comment:", req.body);
    const parse = createCommentSchema.safeParse(req.body);
    if (!parse.success) {
      console.error("Validation failed for create comment:", parse.error.format());
      return res.status(400).json(parse.error.format());
    }

    try {
      const comment = await commentService.create(parse.data);
      console.log("Comment created successfully:", comment);
      return res.json(comment);
    } catch (error) {
      console.error("Error creating comment:", error);
      return res.status(500).json({ error: "Failed to create comment" });
    }
  },

  getTopLevel: async (req: Request, res: Response) => {
    console.log("Received request to fetch top-level comments for post:", req.params.postId);
    const { postId } = req.params;

    const parse = fetchPaginationSchema.safeParse(req.query);
    if (!parse.success) {
      console.error("Validation failed for fetching top-level comments:", parse.error.format());
      return res.status(400).json(parse.error.format());
    }

    const { cursor, limit } = parse.data;
    const parsedLimit = limit ? parseInt(limit) : 10;

    try {
      const comments = await commentService.getTopLevel(postId, cursor, parsedLimit);
      console.log("Fetched top-level comments successfully:", comments);
      return res.json(comments);
    } catch (error) {
      console.error("Error fetching top-level comments:", error);
      return res.status(500).json({ error: "Failed to fetch top-level comments" });
    }
  },

  getReplies: async (req: Request, res: Response) => {
    console.log("Received request to fetch replies for comment:", req.params.commentId);
    const { commentId } = req.params;

    const parse = fetchPaginationSchema.safeParse(req.query);
    if (!parse.success) {
      console.error("Validation failed for fetching replies:", parse.error.format());
      return res.status(400).json(parse.error.format());
    }

    const { cursor, limit } = parse.data;
    const parsedLimit = limit ? parseInt(limit) : 10;

    try {
      const replies = await commentService.getReplies(commentId, cursor, parsedLimit);
      console.log("Fetched replies successfully:", replies);
      return res.json(replies);
    } catch (error) {
      console.error("Error fetching replies:", error);
      return res.status(500).json({ error: "Failed to fetch replies" });
    }
  },

  update: async (req: Request, res: Response) => {
    console.log("Received request to update comment:", req.params.commentId, req.body);
    const parse = updateCommentSchema.safeParse(req.body);
    if (!parse.success) {
      console.error("Validation failed for updating comment:", parse.error.format());
      return res.status(400).json(parse.error.format());
    }

    const { commentId } = req.params;

    try {
      const updated = await commentService.update(commentId, parse.data.content);
      console.log("Comment updated successfully:", updated);
      return res.json(updated);
    } catch (error) {
      console.error("Error updating comment:", error);
      return res.status(500).json({ error: "Failed to update comment" });
    }
  },

  delete: async (req: Request, res: Response) => {
    console.log("Received request to delete comment:", req.params.commentId);
    const { commentId } = req.params;

    try {
      await commentService.delete(commentId);
      console.log("Comment deleted successfully:", commentId);
      return res.json({ success: true });
    } catch (error) {
      console.error("Error deleting comment:", error);
      return res.status(500).json({ error: "Failed to delete comment" });
    }
  },
};
