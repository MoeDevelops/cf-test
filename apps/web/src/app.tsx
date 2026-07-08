import { A } from "@solidjs/router"
import { type Component, Suspense } from "solid-js"
import { InstallBanner } from "./components/install-banner"

const App: Component<{ children: Element }> = (props) => {
  return (
    <>
      <nav class="px-4">
        <ul class="flex items-center">
          <li class="px-4 py-2">
            <A href="/" class="no-underline hover:underline">
              Home
            </A>
          </li>
          <li class="px-4 py-2">
            <A href="/about" class="no-underline hover:underline">
              About
            </A>
          </li>
        </ul>
      </nav>

      <main class="m-8">
        <Suspense fallback={<div class="opacity-50">Loading...</div>}>{props.children}</Suspense>
      </main>

      <InstallBanner />
    </>
  )
}

export default App
