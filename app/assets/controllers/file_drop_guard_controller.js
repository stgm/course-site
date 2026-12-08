import { Controller } from "@hotwired/stimulus"

// Blocks folders that are dropped onto a file input, because browsers
// either upload nothing or an unreadable placeholder for them.
export default class extends Controller {
  static values = {
    message: { type: String, default: "Folders aren't supported. Please select a file." }
  }

  drop(event) {
    if (!(event.target instanceof HTMLInputElement) || event.target.type !== "file") return
    if (!event.dataTransfer) return

    const hasDirectory = [...event.dataTransfer.items].some(
      item => item.webkitGetAsEntry?.()?.isDirectory
    )

    if (hasDirectory) {
      event.preventDefault()
      alert(this.messageValue)
    }
  }
}
