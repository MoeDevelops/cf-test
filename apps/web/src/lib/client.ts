import { edenTreaty } from "@elysia/eden"
import type { Api } from "../../../../apps/server/src/api"

export const client = edenTreaty<Api>(window.location.origin)
