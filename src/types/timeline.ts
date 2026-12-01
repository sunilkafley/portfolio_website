export interface TimelineItem {
  id: number
  year: string
  title: string
  description: string
  current?: boolean
  detail?: string
  link?: { href: string; label: string }
}
