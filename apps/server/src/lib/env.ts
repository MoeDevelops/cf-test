import { z } from "zod"

export const NODE_ENV = z.enum(["development", "production", "test"]).default("production").parse(Bun.env.NODE_ENV)