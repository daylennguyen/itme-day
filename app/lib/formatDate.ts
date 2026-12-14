const dateFormatter = new Intl.DateTimeFormat('en-US', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

export function formatDate(dateString: string) {
  return dateFormatter.format(new Date(`${dateString}T00:00:00Z`))
}
