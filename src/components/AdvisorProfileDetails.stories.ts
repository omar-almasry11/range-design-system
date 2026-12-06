import type { Meta, StoryObj } from '@storybook/vue3-vite'
import AdvisorProfileDetails from './AdvisorProfileDetails.vue'

const weekday = (day: string) => ({ day, start: '9:00am', end: '5:00pm' })

const meta = {
  title: 'Features/Advisors/AdvisorProfileDetails',
  component: AdvisorProfileDetails,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'The body of an advisor’s profile: About, languages, business hours, destination specialties, specialization icons and certifications (three, then Show More). Place it in an inset Section.',
      },
    },
  },
  args: {
    aboutHtml:
      '<p>After many years in the travel industry I still love what I do. Travel has given me the chance to experience wonderful destinations and learn something on every trip — and I would love to help you find the one that is right for you.</p>',
    languages: ['English', 'French'],
    hours: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map(
      weekday,
    ),
    timezone: '(GMT-05:00) Eastern Time (US & Canada)',
    destinations: ['Worldwide', 'Caribbean', 'Europe'],
    specialities: [
      { label: 'Cruise', icon: 'cruise-illustration' },
      { label: 'Adventure', icon: 'adventure-illustration' },
      { label: 'Sun & Sand', icon: 'beach-illustration' },
      { label: 'Groups', icon: 'groups' },
      { label: 'Luxury', icon: 'luxury-illustration-l' },
    ],
    certificates: [
      'Caribbean Specialist',
      'Europe River Cruise Specialist',
      'Luxury Travel Specialist',
      'Accessible Travel Advocate',
    ],
  },
  decorators: [
    () => ({
      template:
        '<div style="max-width:1128px;padding:32px 16px"><story /></div>',
    }),
  ],
} satisfies Meta<typeof AdvisorProfileDetails>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/** Only an About on file. */
export const AboutOnly: Story = {
  args: {
    languages: [],
    hours: [],
    destinations: [],
    specialities: [],
    certificates: [],
  },
}
