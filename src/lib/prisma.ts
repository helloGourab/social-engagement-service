// src/lib/prisma.ts

import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../generated/prisma/client";

// Extend the globalThis type to include the prisma property
declare global {
  var prisma: PrismaClient | undefined;
}

const connectionString = process.env.DATABASE_URL!;

const adapter = new PrismaPg({ connectionString });

let prisma: PrismaClient;

if (!globalThis.prisma) {
  globalThis.prisma = new PrismaClient({ adapter });
}

prisma = globalThis.prisma;

export { prisma };
