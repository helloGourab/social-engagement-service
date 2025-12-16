import { Router } from "express";
import { commentController } from "../controllers/comment.controller.js";

const router = Router();

router.post("/", commentController.create);

// GET /api/comments/:postId?cursor=cmt_123&limit=10
router.get("/:postId", commentController.getTopLevel);

// GET /api/comments/replies/:commentId?cursor=cmt_999&limit=10
router.get("/replies/:commentId", commentController.getReplies);

router.patch("/:commentId", commentController.update);
router.delete("/:commentId", commentController.delete);

export default router;
