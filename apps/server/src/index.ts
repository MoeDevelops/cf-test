import { Elysia } from "elysia"
import { staticPlugin } from '@elysia/static'
import { NODE_ENV } from "./lib/env"

const assets = NODE_ENV === "production" ? "web/" : "../../build/web/"

const app = new Elysia().use(staticPlugin({
    assets,
    prefix: "/web",
    indexHTML: true,
    alwaysStatic: true
})).get("/", ({ redirect }) => redirect("/web"))

app.listen(3000)

console.log("Listening on http://localhost:3000")

export default typeof app