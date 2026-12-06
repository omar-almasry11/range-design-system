// Shapes for the Awards & Recognition design-system components. They mirror
// what RecognitionResolver sends, with every optional CMS field optional here.

export interface AwardItem {
  id: string
  /** Category and winning work, e.g. Photo Essay — “Postcards from Antarctica”. */
  title: string
  /** Gold, Silver, Honorable Mention… */
  level?: string | null
  /** Issue or brand, e.g. Vol. 10 or Range Stays. */
  tag?: string | null
  /** Results page or article about the win. */
  link?: string | null
}

export interface AwardOrganization {
  id: string
  name: string
  description?: string | null
  /** Awards program page; makes the name a link. */
  link?: string | null
  awards: AwardItem[]
}

export interface AwardYear {
  year: string
  /** Calculated server-side: listed awards plus featured awards from the year. */
  awardCount: number
  organizations: AwardOrganization[]
}

export interface FeaturedAward {
  id: string
  title: string
  /** Awards program page; makes the title a link. */
  link?: string | null
  awardLevel?: string | null
  year?: string | null
  imageUrl?: string | null
  imageAlt?: string | null
  awards: AwardItem[]
}
