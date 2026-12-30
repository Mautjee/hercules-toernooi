export function teamTotal(count: string, event: { minimum: number; price: number }) {
  const total = Number(count) * event.price
  return /^\d+$/.test(count) && Number(count) >= event.minimum && Number.isSafeInteger(total)
    ? total
    : null
}

export function preview(search: Record<string, unknown>): { closed?: boolean } {
  return search.closed === true ? { closed: true } : {}
}
