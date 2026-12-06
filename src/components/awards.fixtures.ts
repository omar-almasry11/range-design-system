// Sample content for the Awards & Recognition stories, taken from the page's
// seed (database/contentful/recognition.php).
import type {
  AwardOrganization,
  AwardYear,
  FeaturedAward,
} from './awards.types'
import { PHOTOS } from './stories/photos'

const natja: AwardOrganization = {
  id: 'natja-2026',
  name: 'North American Travel Journalists Association (NATJA)',
  link: 'https://www.natja.org/awards/',
  description:
    'The NATJA Travel Media Awards recognize the year’s best travel journalism, photography and publications from across North America.',
  awards: [
    {
      id: 'n1',
      level: 'Gold',
      title: 'Cover or Feature Photo — “Sailing the Cyclades,” Marco Argüello',
      tag: 'Vol. 9',
      link: 'https://www.natja.org/awards/',
    },
    {
      id: 'n2',
      level: 'Gold',
      title:
        'Action and Adventure Photography — “Postcards from Antarctica,” Michael George',
      tag: 'Vol. 10',
      link: 'https://www.natja.org/awards/',
    },
    {
      id: 'n3',
      level: 'Silver',
      title:
        'Architecture and Cityscape Photography — “Lanzarote’s Force of Nature,” Maya Visnyei',
      tag: 'Vol. 10',
    },
    {
      id: 'n4',
      level: 'Honorable Mention',
      title:
        'Portrait Photography — “Island Paradise,” Michael George; “Stay Coola,” Lara Shea',
      tag: 'Vols. 9 & 8',
    },
  ],
}

const nma: AwardOrganization = {
  id: 'nma-2026',
  name: 'National Magazine Awards (Canada)',
  description:
    'Canada’s National Magazine Awards celebrate the best writing, photography and design in Canadian magazines.',
  awards: [
    {
      id: 'm1',
      level: 'Honorable Mention',
      title: 'Short Feature Writing — “A New Crop of Stars,” Ivy Lerner-Frank',
    },
    {
      id: 'm2',
      level: 'Honorable Mention',
      title:
        'Lifestyle Photography — “Lanzarote’s Force of Nature,” Maya Visnyei',
      tag: 'Vol. 10',
    },
  ],
}

export const awardYear: AwardYear = {
  year: '2026',
  awardCount: 7,
  organizations: [natja, nma],
}

export const awardRows = natja.awards

/** Rows with every optional field missing, linked to their source. */
export const sparseAwardRows = [
  {
    id: 's1',
    title: 'Travel Photography Series',
    link: 'https://www.appliedartsmag.com/',
  },
  { id: 's2', level: 'Winner', title: 'Sports Photography Series' },
]

const image = `${PHOTOS}/quebecrestaurants_images/quebec_restaurants_parcelles_farm_eastern_townships.jpg`

export const featuredAwards: FeaturedAward[] = [
  {
    id: 'f1',
    title: '34th Annual NATJA Travel Media Awards',
    link: 'https://www.natja.org/awards/',
    awardLevel: 'Bronze Award',
    year: '2026',
    imageUrl: image,
    imageAlt:
      'Parcelles farm overlooking Lake Memphremagog in Quebec’s Eastern Townships',
    awards: [
      {
        id: 'f1a',
        title:
          'Travel Magazine — Range named among North America’s top three travel magazines for the second time',
      },
    ],
  },
  {
    id: 'f2',
    title: '34th Annual NATJA Travel Media Awards',
    link: 'https://www.natja.org/awards/',
    awardLevel: 'Gold Awards',
    year: '2026',
    imageUrl: image,
    imageAlt: '',
    awards: natja.awards.slice(0, 2),
  },
  {
    id: 'f3',
    title: 'Applied Arts Awards',
    awardLevel: 'Winner',
    year: '2025',
    imageUrl: '',
    awards: [
      { id: 'f3a', title: 'Nature/Landscape & Wildlife Series' },
      { id: 'f3b', title: 'Travel Photography Series' },
    ],
  },
]
