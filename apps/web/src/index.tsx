import "./index.css"

import { Router } from "@solidjs/router"
import { render } from "solid-js/web"
import App from "./app"
import { routes } from "./routes"

const app = document.getElementById("app")

if (!app) {
  throw new Error("App element not found.")
}

render(
  () => <Router root={(props) => <App>{props.children as Element}</App>}>{routes}</Router>,
  app,
)
