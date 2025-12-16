import { prisma } from "../lib/prisma.js";

export const likeService = {
  likePost: async (userId: string, postId: string) => {
    return prisma.like.create({
      data: { userId, postId },
    });
  },

  unlikePost: async (userId: string, postId: string) => {
    return prisma.like.deleteMany({
      where: { userId, postId },
    });
  },

  isLiked: async (userId: string, postId: string) => {
    const like = await prisma.like.findUnique({
      where: { postId_userId: { postId, userId } },
    });
    return !!like;
  },

  countLikes: async (postId: string) => {
    return prisma.like.count({
      where: { postId },
    });
  },
};
