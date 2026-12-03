export interface TreeService {
  id: string;
  number: string;
  title: string;
  shortLabel: string;
  summary: string;
  highlights: string[];
  image?: string;
  imageAlt?: string;
  featured?: boolean;
}

export interface ServiceCommunity {
  name: string;
  county: string;
  zipCodes: string;
  responseNote: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const BUSINESS_INFO = {
  name: 'Miles Tree LLC',
  phoneDisplay: '(608) 799-5538',
  phoneHref: 'tel:+16087995538',
  email: 'milestreellc@gmail.com',
  emailHref: 'mailto:milestreellc@gmail.com',
  addressLine1: '317 4th St S, Box #287',
  addressLine2: 'La Crosse, WI 54601',
  hoursWeekday: 'Monday – Saturday · 8:00 AM – 8:00 PM',
  hoursSunday: 'Sunday · 8:00 AM – 12:00 PM',
  heroImage: '/src/assets/images/hero_tree_care_1796330012518.jpg',
  bluffImage: '/src/assets/images/craft_storm_care_1796330014545.jpg',
} as const;

export const TREE_SERVICES: TreeService[] = [
  {
    id: 'tree-removal',
    number: '01',
    title: 'Hazardous & Precision Tree Removal',
    shortLabel: 'Tree Removal',
    summary:
      'Controlled sectional rigging and dismantling for dead, storm-compromised, or oversized trees standing close to roofs, garages, fences, and overhead service lines.',
    highlights: [
      'Technical rope-and-rigging drop control',
      'Zero-impact lawn and landscape protection',
      'Full timber haul-away or stacked firewood option',
    ],
    image: '/src/assets/images/service_removal_1796330013852.jpg',
    imageAlt:
      'Miles Tree LLC arborist performing precision sectional tree removal with rigging ropes in a residential yard',
    featured: true,
  },
  {
    id: 'tree-trimming',
    number: '02',
    title: 'Tree Trimming & Structural Pruning',
    shortLabel: 'Trimming & Pruning',
    summary:
      'Selective crown thinning, deadwood clearing, and roofline clearance designed to improve long-term tree vitality, storm wind resistance, and natural yard light.',
    highlights: [
      'Dead, crossing, and diseased limb removal',
      'Roof, siding, and driveway clearance',
      'Canopy balance for mature oaks and maples',
    ],
    image: '/src/assets/images/service_pruning_1796330014288.jpg',
    imageAlt:
      'Healthy mature maple tree in Wisconsin after professional structural pruning and crown thinning',
    featured: true,
  },
  {
    id: 'stump-grinding',
    number: '03',
    title: 'Stump Grinding & Yard Restoration',
    shortLabel: 'Stump Grinding',
    summary:
      'Below-grade grinding that removes unsightly stumps and surface roots cleanly so you can reseed grass, expand garden beds, or reclaim usable yard space.',
    highlights: [
      'Deep root-flare grinding below turf level',
      'Fine mulch leveling or full chip removal',
      'Clean edging around walkways and beds',
    ],
    image: '/src/assets/images/service_stump_1796330013883.jpg',
    imageAlt:
      'Neatly leveled yard space with fresh wood mulch after professional stump grinding',
  },
  {
    id: 'emergency-storm',
    number: '04',
    title: 'Emergency Storm & Hazard Care',
    shortLabel: 'Emergency Care',
    summary:
      'Rapid response for wind-snapped limbs, split trunks, and leaning trees threatening structures across La Crosse County—7 days a week.',
    highlights: [
      'Priority scheduling after severe storms',
      'Safe stabilization of hung or split branches',
      'Clear communication from arrival to cleanup',
    ],
  },
  {
    id: 'aerial-climbing',
    number: '05',
    title: 'Aerial Lift & Rope-Climbing Access',
    shortLabel: 'Aerial & Climbing',
    summary:
      'Specialized climbing and aerial access for backyard trees, steep river-bluff lots, and fenced properties where heavy bucket trucks cannot reach.',
    highlights: [
      'Tight-quarter backyard and bluff-slope access',
      'Minimal turf disturbance without heavy rigs',
      'Precision high-canopy limb rigging',
    ],
  },
  {
    id: 'assessments-cleanup',
    number: '06',
    title: 'Tree Assessments & Lot Beautification',
    shortLabel: 'Assessments & Cleanup',
    summary:
      'Honest on-site tree risk evaluations, brush and sapling clearing, and complete post-project property cleanup that leaves every yard cleaner than we found it.',
    highlights: [
      'Clear written estimates with zero guesswork',
      'Overgrown fenceline and lot clearing',
      'Thorough brush chipping and final lawn rake',
    ],
  },
];

export const SERVICE_COMMUNITIES: ServiceCommunity[] = [
  {
    name: 'La Crosse',
    county: 'La Crosse County',
    zipCodes: '54601 · 54603',
    responseNote: 'Home base · Same-week on-site estimates',
  },
  {
    name: 'Onalaska',
    county: 'La Crosse County',
    zipCodes: '54650',
    responseNote: 'Daily crew coverage · Residential & lakefront lots',
  },
  {
    name: 'Holmen',
    county: 'La Crosse County',
    zipCodes: '54636',
    responseNote: 'Full pruning, removal & stump grinding',
  },
  {
    name: 'West Salem',
    county: 'La Crosse County',
    zipCodes: '54669',
    responseNote: 'Acreage clearing, storm care & trimming',
  },
  {
    name: 'French Island & Campbell',
    county: 'La Crosse County',
    zipCodes: '54603',
    responseNote: 'River-lot mature cottonwood & maple care',
  },
  {
    name: 'Barre Mills & Coulee Region',
    county: 'Surrounding Areas',
    zipCodes: '54614 · 54644',
    responseNote: 'Bluff-side rigging & rural property clearing',
  },
];

export const QUALITY_STANDARDS = [
  {
    number: '01',
    title: 'Veteran-Owned Discipline',
    detail:
      'Every job begins with a clear safety plan, punctual arrival windows, and direct communication with the crew working on your property.',
  },
  {
    number: '02',
    title: 'Fully Insured Protection',
    detail:
      'Full liability coverage protects your home, garage, fencing, and neighboring lots during complex sectional removals and overhead rigging.',
  },
  {
    number: '03',
    title: 'Fair, Transparent Estimates',
    detail:
      'We inspect the tree in person, explain what actually needs work versus what can stay healthy, and provide straightforward written pricing.',
  },
  {
    number: '04',
    title: 'Leave-It-Spotless Cleanup',
    detail:
      'Branches are chipped, heavy timber is hauled cleanly, and lawns and driveways are raked and blown clear before we pull away.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Do you offer free tree service estimates in La Crosse County?',
    answer:
      'Yes. Miles Tree LLC provides free, no-obligation on-site estimates across La Crosse, Onalaska, Holmen, West Salem, and nearby Coulee Region neighborhoods. We walk your property with you and give clear upfront pricing.',
  },
  {
    question: 'Is Miles Tree LLC fully insured for hazardous tree removal near homes?',
    answer:
      'Yes. Miles Tree LLC is veteran-owned and fully insured for residential and commercial tree care, including tight-quarter removals above roofs, sheds, fences, and service drops.',
  },
  {
    question: 'Do you haul away branches, logs, and brush after the job?',
    answer:
      'Every project includes thorough post-job cleanup. We chip brush, haul logs off-site, and rake and clear your yard and driveway—or leave neatly bucked firewood and mulch chips if you prefer to keep them.',
  },
  {
    question: 'When is the best time to trim oak and maple trees in Wisconsin?',
    answer:
      'Dormant late fall through early spring is ideal for oak pruning in Wisconsin to prevent oak wilt, while deadwood clearing, safety pruning, and hazardous removals can be scheduled year-round.',
  },
  {
    question: 'What are your hours for estimates and storm-damage emergencies?',
    answer:
      'We operate Monday through Saturday from 8:00 AM to 8:00 PM and Sunday from 8:00 AM to 12:00 PM, with priority scheduling whenever severe storms bring down limbs or compromise standing trees.',
  },
];
