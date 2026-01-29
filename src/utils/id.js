
export function createId(prefix = 'id') {
  const time = Date.now()
  const random = Math.random().toString(16).slice(2)
  return `${prefix}_${time}_${random}`
}

