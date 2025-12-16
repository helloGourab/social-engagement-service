import express from "express";
import cors from "cors";
import likeRoutes from "./routes/like.routes.js";
import commentRoutes from "./routes/comment.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/likes", likeRoutes);
app.use("/api/comments", commentRoutes);

app.get("/", (_req, res) => {
  res.json({ status: "engagement service running" });
});

export default app;
