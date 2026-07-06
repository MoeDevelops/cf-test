import Elysia from "elysia"
import { NODE_ENV } from "./lib/env"

export const api = new Elysia({
  prefix: "/api",
})
  .get("/hello", () => "Hi!")
  .get("/env", () => NODE_ENV)

export type Api = typeof api

export default api
