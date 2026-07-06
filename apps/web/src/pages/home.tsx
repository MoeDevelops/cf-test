import { createResource } from "solid-js"
import { client } from "../lib/client"

export default function Home() {
  const [hello] = createResource(async () => {
    const response = await client.api.hello.get()
    return response.data
  })

  return (
    <div>
      <div>Home</div>
      <div>{hello.loading ? "Loading..." : (hello() ?? "No response")}</div>
    </div>
  )
}
