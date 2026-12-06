import { defineAsyncComponent } from 'vue'

// Each icon is its own small file, fetched when a page first draws it:
// one shared file of all of them was 178 KB on nearly every page.
const AirportsIllustration = defineAsyncComponent(() => import('./Illustrations/AirportsIllustration.vue'))
const AttractionsIllustrations = defineAsyncComponent(() => import('./Illustrations/AttractionsIllustrations.vue'))
const CulinaryIllustration = defineAsyncComponent(() => import('./Illustrations/CulinaryIllustration.vue'))
const CurrencyIllustration = defineAsyncComponent(() => import('./Illustrations/CurrencyIllustration.vue'))
const DepartureIllustration = defineAsyncComponent(() => import('./Illustrations/DepartureIllustration.vue'))
const DurationIllustration = defineAsyncComponent(() => import('./Illustrations/DurationIllustration.vue'))
const EventsIllustration = defineAsyncComponent(() => import('./Illustrations/EventsIllustration.vue'))
const ExperiencesIllustration = defineAsyncComponent(() => import('./Illustrations/ExperiencesIllustration.vue'))
const HotelsIllustration = defineAsyncComponent(() => import('./Illustrations/HotelsIllustration.vue'))
const LanguageIllustration = defineAsyncComponent(() => import('./Illustrations/LanguageIllustration.vue'))
const MapIllustration = defineAsyncComponent(() => import('./Illustrations/MapIllustration.vue'))
const LocationIllustration = defineAsyncComponent(() => import('./Illustrations/LocationIllustration.vue'))
const PowerSourceIllustration = defineAsyncComponent(() => import('./Illustrations/PowerSourceIllustration.vue'))
const RoomIllustration = defineAsyncComponent(() => import('./Illustrations/RoomIllustration.vue'))
const RouteIllustration = defineAsyncComponent(() => import('./Illustrations/RouteIllustration.vue'))
const ShipIllustration = defineAsyncComponent(() => import('./Illustrations/ShipIllustration.vue'))
const TippingIllustration = defineAsyncComponent(() => import('./Illustrations/TippingIllustration.vue'))
const WeatherIllustration = defineAsyncComponent(() => import('./Illustrations/WeatherIllustration.vue'))
const inexpensive = defineAsyncComponent(() => import('./Illustrations/inexpensive.vue'))
const fineDining = defineAsyncComponent(() => import('./Illustrations/fine-dining.vue'))
const expensive = defineAsyncComponent(() => import('./Illustrations/expensive.vue'))
const vegetarianFriendly = defineAsyncComponent(() => import('./Illustrations/vegetarian-friendly.vue'))
const culturalInstitution = defineAsyncComponent(() => import('./Illustrations/cultural-institution.vue'))
const family = defineAsyncComponent(() => import('./Illustrations/family.vue'))
const moderatelyExpensive = defineAsyncComponent(() => import('./Illustrations/moderately-expensive.vue'))
const casual = defineAsyncComponent(() => import('./Illustrations/casual.vue'))
const accessibility = defineAsyncComponent(() => import('./Illustrations/accessibility.vue'))
const hotelStarRating = defineAsyncComponent(() => import('./Illustrations/hotel-star-rating.vue'))
const loyaltyProgram = defineAsyncComponent(() => import('./Illustrations/loyalty-program.vue'))
const walkabilityScore = defineAsyncComponent(() => import('./Illustrations/walkability-score.vue'))
const ensembleExclusive = defineAsyncComponent(() => import('./Illustrations/ensemble-exclusive.vue'))
const ensembleExclusive2 = defineAsyncComponent(() => import('./Illustrations/ensemble-exclusive-2.vue'))
const ensembleExclusive3 = defineAsyncComponent(() => import('./Illustrations/ensemble-exclusive-3.vue'))
const boutique = defineAsyncComponent(() => import('./Illustrations/boutique.vue'))
const sustainability = defineAsyncComponent(() => import('./Illustrations/sustainability.vue'))
const petFriendly = defineAsyncComponent(() => import('./Illustrations/pet-friendly.vue'))
const wellness = defineAsyncComponent(() => import('./Illustrations/wellness.vue'))
const value = defineAsyncComponent(() => import('./Illustrations/value.vue'))
const price = defineAsyncComponent(() => import('./Illustrations/price.vue'))
const art = defineAsyncComponent(() => import('./Illustrations/art.vue'))
const culture = defineAsyncComponent(() => import('./Illustrations/culture.vue'))
const history = defineAsyncComponent(() => import('./Illustrations/history.vue'))
const shopping = defineAsyncComponent(() => import('./Illustrations/shopping.vue'))
const nature = defineAsyncComponent(() => import('./Illustrations/nature.vue'))
const entertainment = defineAsyncComponent(() => import('./Illustrations/entertainment.vue'))
const culinary = defineAsyncComponent(() => import('./Illustrations/culinary.vue'))
const mustDo = defineAsyncComponent(() => import('./Illustrations/must-do.vue'))
const sport = defineAsyncComponent(() => import('./Illustrations/sport.vue'))
const music = defineAsyncComponent(() => import('./Illustrations/music.vue'))
const levelOfActivity = defineAsyncComponent(() => import('./Illustrations/level-of-activity.vue'))
const BeachIllustration = defineAsyncComponent(() => import('./Illustrations/beach-illustration.vue'))
const BeachIllustration2 = defineAsyncComponent(() => import('./Illustrations/beach-illustration2.vue'))
const AdventureIllustration = defineAsyncComponent(() => import('./Illustrations/adventure-illustration.vue'))
const WeddingIllustration2 = defineAsyncComponent(() => import('./Illustrations/wedding-illustration-2.vue'))
const CruiseIllustrationSM = defineAsyncComponent(() => import('./Illustrations/cruise-illustration-sm.vue'))
const ArtandCulture = defineAsyncComponent(() => import('./Illustrations/art-culture.vue'))
const lgb = defineAsyncComponent(() => import('./Illustrations/lgb.vue'))
const wellnessandspiritual = defineAsyncComponent(() => import('./Illustrations/wellnessandspiritual.vue'))
const educational = defineAsyncComponent(() => import('./Illustrations/educational.vue'))
const religious = defineAsyncComponent(() => import('./Illustrations/religious.vue'))
const sports = defineAsyncComponent(() => import('./Illustrations/sports.vue'))
const solo = defineAsyncComponent(() => import('./Illustrations/solo.vue'))
const heritage = defineAsyncComponent(() => import('./Illustrations/heritage.vue'))
const FamilyIllustration2 = defineAsyncComponent(() => import('./Illustrations/family-illustration-2.vue'))
const groups = defineAsyncComponent(() => import('./Illustrations/groups.vue'))
const youth = defineAsyncComponent(() => import('./Illustrations/youth.vue'))
const countryFlag = defineAsyncComponent(() => import('./Illustrations/countryFlag.vue'))
const cityBuildings = defineAsyncComponent(() => import('./Illustrations/cityBuildings.vue'))
const hotels = defineAsyncComponent(() => import('./Illustrations/hotels.vue'))
const hotelsm = defineAsyncComponent(() => import('./Illustrations/hotelsm.vue'))
const hotelBlackStars = defineAsyncComponent(() => import('./Illustrations/hotelBlackStars.vue'))
const circleArrowLeft = defineAsyncComponent(() => import('./Illustrations/circleArrowLeft.vue'))
const circleArrowRight = defineAsyncComponent(() => import('./Illustrations/circleArrowRight.vue'))
const hotelRoomsIllustration = defineAsyncComponent(() => import('./Illustrations/hotelRoomsIllustration.vue'))
const anchorIllustrationSM = defineAsyncComponent(() => import('./Illustrations/anchor-illustration-sm.vue'))
const shipIllustrationSM = defineAsyncComponent(() => import('./Illustrations/shipIllustrationSM.vue'))
const rudderIllustration = defineAsyncComponent(() => import('./Illustrations/rudderIllustration.vue'))
const smallestShipillustration = defineAsyncComponent(() => import('./Illustrations/smallestShipillustration.vue'))
const largestShipIllustration = defineAsyncComponent(() => import('./Illustrations/largestShipIllustration.vue'))
const newestShipIllustration = defineAsyncComponent(() => import('./Illustrations/newestShipIllustration.vue'))
const anchorIllustration = defineAsyncComponent(() => import('./Illustrations/anchor-illustration.vue'))
const entertainment2 = defineAsyncComponent(() => import('./Illustrations/entertainment-2.vue'))
const inclusions = defineAsyncComponent(() => import('./Illustrations/inclusions.vue'))
const sustainability2 = defineAsyncComponent(() => import('./Illustrations/otherIllustration.vue'))
const sustainability3 = defineAsyncComponent(() => import('./Illustrations/sustainability3.vue'))
const newIllustration = defineAsyncComponent(() => import('./Illustrations/newIllustration.vue'))
const themeIllustration = defineAsyncComponent(() => import('./Illustrations/themeIllustration.vue'))
const LugaggeIllustration = defineAsyncComponent(() => import('./Illustrations/LugaggeIllustration.vue'))
const HalfBlackStar = defineAsyncComponent(() => import('./Illustrations/HotelHalfBlackStar.vue'))
// LUCIDE

import {
  Facebook,
  Instagram,
  Linkedin,
  Plus,
  Minus,
  XIcon,
  X,
  Plane,
  LocateIcon,
  Luggage,
  ShieldBan,
  MapPin,
  Globe,
  Star,
} from 'lucide-vue-next'
const CruiseIllustration = defineAsyncComponent(() => import('./Illustrations/CruiseIllustration.vue'))
const WeddingIllustration = defineAsyncComponent(() => import('./Illustrations/WeddingIllustration.vue'))
const LuxuryIllustration = defineAsyncComponent(() => import('./Illustrations/LuxuryIllustration.vue'))
const LuxuryIllustration2 = defineAsyncComponent(() => import('./Illustrations/LuxuryIllustration2.vue'))
const XIllustration = defineAsyncComponent(() => import('./Illustrations/XIllustration.vue'))
const PinterestIllustration = defineAsyncComponent(() => import('./Illustrations/PinterestIllustration.vue'))
const TiktokIllustration = defineAsyncComponent(() => import('./Illustrations/TiktokIllustration.vue'))
const FamilyIllustration = defineAsyncComponent(() => import('./Illustrations/FamilyIllustration.vue'))
const artandculturesm = defineAsyncComponent(() => import('./Illustrations/art-and-culture-sm.vue'))
const sportssm = defineAsyncComponent(() => import('./Illustrations/sportssm.vue'))
const lgbsm = defineAsyncComponent(() => import('./Illustrations/lgbsm.vue'))
const wellnessandpiritualsm = defineAsyncComponent(() => import('./Illustrations/wellnessandpiritualsm.vue'))
const educationalsm = defineAsyncComponent(() => import('./Illustrations/educationalsm.vue'))
const religioussm = defineAsyncComponent(() => import('./Illustrations/religioussm.vue'))
const culinarysm = defineAsyncComponent(() => import('./Illustrations/culinarysm.vue'))
const solosm = defineAsyncComponent(() => import('./Illustrations/solosm.vue'))
const heritagesm = defineAsyncComponent(() => import('./Illustrations/heritagesm.vue'))
const groupssm = defineAsyncComponent(() => import('./Illustrations/groupssm.vue'))
const youthsm = defineAsyncComponent(() => import('./Illustrations/youthsm.vue'))
const adventuresm = defineAsyncComponent(() => import('./Illustrations/adventuresm.vue'))
const otherIllustration = defineAsyncComponent(() => import('./Illustrations/otherIllustration.vue'))
const ratioIllustration = defineAsyncComponent(() => import('./Illustrations/ratioIllustration.vue'))
const CaptainIllustration = defineAsyncComponent(() => import('./Illustrations/captainIllustration.vue'))
const BackpackIllustration = defineAsyncComponent(() => import('./Illustrations/backpackIllustration.vue'))
const BarIllustration = defineAsyncComponent(() => import('./Illustrations/barIllustration.vue'))
const Accommodationillustration = defineAsyncComponent(() => import('./Illustrations/accommodationillustration.vue'))
const SpaIllustration = defineAsyncComponent(() => import('./Illustrations/spaIllustration.vue'))
const lightbulbIllustration = defineAsyncComponent(() => import('./Illustrations/lightbulbIllustration.vue'))
const captainIllustrationsm = defineAsyncComponent(() => import('./Illustrations/captainIllustration-sm.vue'))
const fleetIllustration = defineAsyncComponent(() => import('./Illustrations/fleeIllustration-sm.vue'))
// CUSTOM FIGMA ILLUSTRATIONS

export const illustrationsMap = {
  'airports-illustration': AirportsIllustration,
  'adventure-illustration': AdventureIllustration,
  'attractions-illustration': AttractionsIllustrations,
  'culinary-illustration': CulinaryIllustration,
  'currency-illustration': CurrencyIllustration,
  'beach-illustration': BeachIllustration,
  'beach-illustration-sm': BeachIllustration2,
  'events-illustration': EventsIllustration,
  'experiences-illustration': ExperiencesIllustration,
  'hotels-illustration': HotelsIllustration,
  'language-illustration': LanguageIllustration,
  'location-illustration': LocationIllustration,
  'power-source-illustration': PowerSourceIllustration,
  'tipping-illustration': TippingIllustration,
  'weather-illustration': WeatherIllustration,
  'map-illustration': MapIllustration,
  'room-illustration': RoomIllustration,
  'departure-illustration': DepartureIllustration,
  'route-illustration': RouteIllustration,
  'ship-illustration': ShipIllustration,
  'duration-illustration': DurationIllustration,
  'cruise-illustration': CruiseIllustration,
  'cruise-illustration-sm': CruiseIllustrationSM,
  'art-and-culture': ArtandCulture,
  'lgb': lgb,
  'wellnessandspiritual': wellnessandspiritual,
  'sports': sports,
  'solo': solo,
  'heritage': heritage,
  'groups': groups,
  'youth': youth,
  'educational': educational,
  'religious': religious,
  'wedding-illustration': WeddingIllustration,
  'family-illustration-2': FamilyIllustration2,
  'wedding-illustration-2': WeddingIllustration2,
  'luxury-illustration': LuxuryIllustration,
  'luxury-illustration-l': LuxuryIllustration2,
  'x-illustration': XIllustration,
  'pinterest-illustration': PinterestIllustration,
  'tiktok-illustration': TiktokIllustration,
  'inexpensive': inexpensive,
  'fine-dining': fineDining,
  'expensive': expensive,
  'vegetarian-friendly': vegetarianFriendly,
  'cultural-institution': culturalInstitution,
  'family': family,
  'moderately-expensive': moderatelyExpensive,
  'casual': casual,
  'accessibility': accessibility,
  'hotel-star-rating': hotelStarRating,
  'loyalty-program': loyaltyProgram,
  'walkability-score': walkabilityScore,
  'ensemble-exclusive': ensembleExclusive,
  'ensemble-exclusive-2': ensembleExclusive2,
  'ensemble-exclusive-3': ensembleExclusive3,
  'boutique': boutique,
  'sustainability': sustainability,
  'pet-friendly': petFriendly,
  'wellness': wellness,
  'value': value,
  'price': price,
  'art': art,
  'culture': culture,
  'history': history,
  'shopping': shopping,
  'nature': nature,
  'entertainment': entertainment,
  'culinary': culinary,
  'must-do': mustDo,
  'sport': sport,
  'music': music,
  'level-of-activity': levelOfActivity,
  'level-of-activity-easy': levelOfActivity,
  'level-of-activity-moderate': levelOfActivity,
  'level-of-activity-hard': levelOfActivity,
  'family-illustration': FamilyIllustration,
  'art-and-culture-sm': artandculturesm,
  'sportssm': sportssm,
  'lgbsm': lgbsm,
  'wellnessandpiritualsm': wellnessandpiritualsm,
  'educationalsm': educationalsm,
  'religioussm': religioussm,
  'culinarysm': culinarysm,
  'solosm': solosm,
  'heritagesm': heritagesm,
  'groupssm': groupssm,
  'youthsm': youthsm,
  'adventuresm': adventuresm,
  'country-flag': countryFlag,
  'city-buildings': cityBuildings,
  'hotels': hotels,
  'hotel-black-stars': hotelBlackStars,
  'circle-arrow-left': circleArrowLeft,
  'circle-arrow-right': circleArrowRight,
  'hotel-rooms-illustration': hotelRoomsIllustration,
  'hotels-sm': hotelsm,
  'anchor-illustration-sm': anchorIllustrationSM,
  'ship-illustration-sm': shipIllustrationSM,
  'rudder-illustration': rudderIllustration,
  'smallest-ship-illustration': smallestShipillustration,
  'largest-ship-illustration': largestShipIllustration,
  'newest-ship-illustration': newestShipIllustration,
  'anchor-illustration': anchorIllustration,
  'entertainment-2': entertainment2,
  'inclusions': inclusions,
  'sustainability-2': sustainability2,
  'sustainability-3': sustainability3,
  'new-illustration' : newIllustration,
  'theme-illustration': themeIllustration,
  'other-illustration' : otherIllustration,
  'lugagge-illustration': LugaggeIllustration,
  'ratio-illustration': ratioIllustration,
  'captain-illustration': CaptainIllustration,
  'backpack-illustration': BackpackIllustration,
  'bar-illustration': BarIllustration,
  'accommodation-illustration': Accommodationillustration,
  'spa-illustration': SpaIllustration,
  'lightbulb-illustration': lightbulbIllustration,
  'hotel-half-black-star': HalfBlackStar,
  'captain-illustration-sm': captainIllustrationsm,
  'fleet-illustration-sm':fleetIllustration,
}

export const iconsMap = {
  facebook: Facebook,
  instagram: Instagram,
  linkedin: Linkedin,
  plus: Plus,
  minus: Minus,
  xicon: XIcon,
  x: X,
  plane: Plane,
  location: LocateIcon,
  luggage: Luggage,
  shieldcheck: ShieldBan,
  mapPin: MapPin,
  Globe: Globe,
  star: Star,
}

export default {
  iconsMap,
  illustrationsMap,
}
