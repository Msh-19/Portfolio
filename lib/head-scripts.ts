// Inline scripts that run in <head> before first paint. They live in a plain
// module (not a "use client" file) because the server layout needs the actual
// strings; importing a non-component export from a client module only gives
// the server a stub.

export const THEME_STORAGE_KEY = "theme"
export const INTRO_STORAGE_KEY = "intro-seen"

/** Applies the saved theme, or the OS setting, so there's no light/dark flash. */
export const themeScript = `try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`

/** Marks returning visitors so CSS hides the intro screen before it can flash. */
export const introSeenScript = `try{if(sessionStorage.getItem("${INTRO_STORAGE_KEY}"))document.documentElement.dataset.introSeen=""}catch(e){}`
