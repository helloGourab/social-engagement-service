import { prisma } from "../lib/prisma.js";

export const commentService = {
  create: (data: { postId: string; userId: string; content: string; parentId?: string }) => {
    return prisma.comment.create({ data });
  },

  getTopLevel: (postId: string, cursor?: string, limit = 10) => {
    return prisma.comment.findMany({
      where: { postId, parentId: null },
      orderBy: { createdAt: "desc" },
      take: limit,
      skip: cursor ? 1 : 0,
      cursor: cursor ? { id: cursor } : undefined,
    });
  },

  getReplies: (commentId: string, cursor?: string, limit = 10) => {
    return prisma.comment.findMany({
      where: { parentId: commentId },
      orderBy: { createdAt: "asc" },
      take: limit,
      skip: cursor ? 1 : 0,
      cursor: cursor ? { id: cursor } : undefined,
    });
  },

  update: (commentId: string, content: string) => {
    return prisma.comment.update({
      where: { id: commentId },
      data: { content },
    });
  },

  delete: (commentId: string) => {
    return prisma.comment.delete({
      where: { id: commentId },
    });
  },
};
