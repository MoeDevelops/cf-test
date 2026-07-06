import type { RouteDefinition } from "@solidjs/router"
import { lazy } from "solid-js"

const Home = lazy(() => import("./pages/home"))
const About = lazy(() => import("./pages/about"))

export const routes: RouteDefinition[] = [
  {
    path: "/",
    component: Home,
  },
  {
    path: "/about",
    component: About,
  },
]
