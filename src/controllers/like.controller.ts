import { Request, Response } from "express";
import { likeService } from "../services/like.service.js";
import { likeBodySchema, likeCheckQuerySchema } from "../schemas/like.schema.js";

export const likeController = {
  like: async (req: Request, res: Response) => {
    console.log("Received request to like a post:", req.body);

    const parse = likeBodySchema.safeParse(req.body);
    if (!parse.success) {
      console.error("Validation error in like request:", parse.error.format());
      return res.status(400).json(parse.error.format());
    }

    const { userId, postId } = parse.data;

    try {
      const like = await likeService.likePost(userId, postId);
      console.log("Post liked successfully:", { userId, postId });
      return res.json(like);
    } catch (err: any) {
      console.error("Error liking post:", err);
      if (err.code === "P2002") {
        return res.status(409).json({ error: "Already liked" });
      }
      return res.status(500).json({ error: "Server error" });
    }
  },

  unlike: async (req: Request, res: Response) => {
    console.log("Received request to unlike a post:", req.body);

    const parse = likeBodySchema.safeParse(req.body);
    if (!parse.success) {
      console.error("Validation error in unlike request:", parse.error.format());
      return res.status(400).json(parse.error.format());
    }

    const { userId, postId } = parse.data;

    try {
      await likeService.unlikePost(userId, postId);
      console.log("Post unliked successfully:", { userId, postId });
      return res.json({ success: true });
    } catch (err: any) {
      console.error("Error unliking post:", err);
      return res.status(500).json({ error: "Server error" });
    }
  },

  isLiked: async (req: Request, res: Response) => {
    console.log("Received request to check if post is liked:", req.query);

    const parse = likeCheckQuerySchema.safeParse(req.query);
    if (!parse.success) {
      console.error("Validation error in isLiked request:", parse.error.format());
      return res.status(400).json(parse.error.format());
    }

    const { userId, postId } = parse.data;

    try {
      const liked = await likeService.isLiked(userId, postId);
      console.log("Checked like status successfully:", { userId, postId, liked });
      return res.json({ liked });
    } catch (err: any) {
      console.error("Error checking like status:", err);
      return res.status(500).json({ error: "Server error" });
    }
  },

  count: async (req: Request, res: Response) => {
    console.log("Received request to count likes for post:", req.params);

    const { postId } = req.params;
    if (!postId) {
      console.error("Missing postId in count request");
      return res.status(400).json({ error: "Missing postId" });
    }

    try {
      const count = await likeService.countLikes(postId);
      console.log("Counted likes successfully:", { postId, count });
      return res.json({ count });
    } catch (err: any) {
      console.error("Error counting likes:", err);
      return res.status(500).json({ error: "Server error" });
    }
  },
};
