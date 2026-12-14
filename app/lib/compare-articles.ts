export function compareArticles(
  a: { date: string; slug: string },
  z: { date: string; slug: string },
) {
  let byDate = +new Date(z.date) - +new Date(a.date)
  if (byDate !== 0) return byDate
  if (a.slug < z.slug) return -1
  if (a.slug > z.slug) return 1
  return 0
}
