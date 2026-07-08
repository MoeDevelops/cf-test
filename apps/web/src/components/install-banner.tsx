import { Show, createSignal, onCleanup, onMount } from "solid-js"

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>
}

export function InstallBanner() {
  const [installPrompt, setInstallPrompt] = createSignal<BeforeInstallPromptEvent>()
  const [dismissed, setDismissed] = createSignal(false)

  onMount(() => {
    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault()
      setInstallPrompt(event as BeforeInstallPromptEvent)
      setDismissed(false)
    }

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt)

    onCleanup(() => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt)
    })
  })

  const install = async () => {
    const prompt = installPrompt()

    if (!prompt) {
      return
    }

    setInstallPrompt(undefined)
    await prompt.prompt()
    await prompt.userChoice
  }

  return (
    <Show when={!dismissed() && installPrompt()}>
      <div class="rounded-box border-base-300 bg-base-200 fixed inset-x-3 bottom-3 z-50 flex items-center gap-2 border px-3 py-2 text-sm shadow-lg">
        <span class="min-w-0 flex-1 truncate">Install CF-Test for quick access.</span>
        <button type="button" class="btn btn-primary btn-xs shrink-0" onClick={install}>
          Install
        </button>
        <button
          type="button"
          class="btn btn-ghost btn-xs shrink-0 px-2"
          aria-label="Dismiss install banner"
          onClick={() => setDismissed(true)}
        >
          ×
        </button>
      </div>
    </Show>
  )
}
