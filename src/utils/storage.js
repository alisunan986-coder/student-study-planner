const isBrowser = typeof window !== 'undefined'

export function readJson(key, fallbackValue) {
  if (!isBrowser) return fallbackValue

  try {
    const raw = window.localStorage.getItem(key)
    if (raw === null) return fallbackValue
    return JSON.parse(raw)
  } catch {
    return fallbackValue
  }
}

export function writeJson(key, value) {
  if (!isBrowser) return

  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // ignore quota / unavailable storage errors
  }
}

export function removeKey(key) {
  if (!isBrowser) return
  try {
    window.localStorage.removeItem(key)
  } catch {
    // ignore
  }
}


