import Elysia from "elysia"

export const api = new Elysia({
  prefix: "/api",
}).get("/hello", () => "Hi!")

export type Api = typeof api

export default api
