import { PrismaClient } from "@prisma/client"
import { unique } from "next/dist/build/utils"

const gloablForPrisma = globalThis as unknown as {prisma : PrismaClient}

export const db = gloablForPrisma || new PrismaClient()

if(process.env.NODE_ENV !== "production") gloablForPrisma.prisma = db
