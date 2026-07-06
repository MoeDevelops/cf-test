import { Elysia } from "elysia"
import { staticPlugin } from "@elysia/static"
import api from "./api"
import { z } from "zod"

export const NODE_ENV = z
  .enum(["development", "production", "test"])
  .default("production")
  .parse(Bun.env.NODE_ENV)

const assets = NODE_ENV === "production" ? "web/" : "../../build/web/"

const app = new Elysia()
  .use(
    staticPlugin({
      assets,
      prefix: "/",
      indexHTML: true,
      alwaysStatic: true,
    }),
  )
  .get("/*", () => Bun.file(`${assets}index.html`))
  .use(api)

app.listen(3000)

console.log("Listening on http://localhost:3000")

export default typeof app
