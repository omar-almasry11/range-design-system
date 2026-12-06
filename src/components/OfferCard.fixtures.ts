import type { OfferCardItem } from './OfferCard.vue'
import { PHOTOS } from './stories/photos'

const IMAGE_BASE = `${PHOTOS}/ecuador_images`

export const offerFixtures: OfferCardItem[] = [
  {
    name: 'Fourth night free with daily breakfast',
    href: '/offers/fourth-night-free',
    image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-cityscape.jpg`,
    imageAlt: 'City rooftops at dusk',
    partner: 'Andean Collection',
    dateRange: 'Jan 1, 2027 &ndash; Mar 31, 2027',
    duration: '4 Nights',
    destination: 'Ecuador',
    summaryHtml:
      '<p>Stay four nights and pay for three, with breakfast for two each morning.</p>',
    ensembleExclusive: true,
  },
  {
    name: 'Galápagos expedition with onboard credit',
    href: '/offers/galapagos-expedition',
    image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-manonboat.jpg`,
    imageAlt: 'A boatman on the water',
    partner: 'Island Expeditions',
    dateRange: 'Sailings Apr &ndash; Oct 2027',
    duration: '7 Nights',
    route: 'Baltra to San Cristóbal',
    ship: 'Island Explorer',
    destination: 'Galápagos Islands',
    summaryHtml:
      '<p>Up to $500 onboard credit per stateroom on select departures.</p>',
  },
  {
    name: 'Market-to-table culinary weekend',
    href: '/offers/market-to-table',
    image: `${IMAGE_BASE}/ecuador-yolandadscobarjimenez-fruit.jpg`,
    imageAlt: 'Market fruit stall',
    partner: 'Highland Lodges',
    dateRange: 'Year-round',
    destination: 'Quito',
    summaryHtml:
      '<p>A guided market visit and private cooking class for two.</p>',
  },
]
