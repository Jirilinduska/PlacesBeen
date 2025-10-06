export type ViewMode = "feed" | "grid"

const VIEW_MODE_KEY = "profileViewMode"

export const getViewMode = (): ViewMode => {
  if (typeof window === "undefined") return "feed"
  const saved = localStorage.getItem(VIEW_MODE_KEY)
  return saved === "grid" ? "grid" : "feed"
}

export const toggleViewMode = () => {
  if (typeof window === "undefined") return
  const newMode: ViewMode = getViewMode() === "feed" ? "grid" : "feed"
  localStorage.setItem(VIEW_MODE_KEY, newMode)
  window.dispatchEvent(new CustomEvent("viewModeChanged", { detail: newMode }))
}
