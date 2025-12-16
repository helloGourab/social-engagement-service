import { Router } from "express";
import { likeController } from "../controllers/like.controller.js";

const router = Router();

router.post("/", likeController.like);
router.delete("/", likeController.unlike);
router.get("/check", likeController.isLiked);
router.get("/count/:postId", likeController.count);

export default router;
