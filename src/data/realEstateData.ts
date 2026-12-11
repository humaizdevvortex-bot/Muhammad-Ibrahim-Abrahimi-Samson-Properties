export interface AgentProfile {
  name: string;
  shortBrand: string;
  brokerage: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  addressLine1: string;
  addressLine2: string;
  fullAddress: string;
  serviceRegion: string;
}

export const AGENT_PROFILE: AgentProfile = {
  name: 'Muhammad Ibrahim Abrahimi',
  shortBrand: 'M. Ibrahim Abrahimi',
  brokerage: 'Samson Properties',
  phoneDisplay: '(571) 621-0755',
  phoneHref: 'tel:+15716210755',
  email: 'muhammadi.abrahimi@gmail.com',
  addressLine1: '4500 Pond Way, Suite 100',
  addressLine2: 'Woodbridge, VA 22192',
  fullAddress: '4500 Pond Way STE 100, Woodbridge, Virginia 22192',
  serviceRegion: 'Woodbridge & Northern Virginia',
};

export type CommunityFilter =
  | 'All'
  | 'Potomac Shores'
  | 'Lake Ridge'
  | 'Occoquan'
  | 'Woodbridge';

export interface PropertyShowcase {
  id: string;
  title: string;
  neighborhood: Exclude<CommunityFilter, 'All'>;
  locationLabel: string;
  price: number;
  beds: number;
  baths: number;
  sqft: number;
  lotSize: string;
  yearBuilt: number;
  propertyType: string;
  image: string;
  interiorImage: string;
  summary: string;
  highlights: string[];
  commuteNote: string;
}

export const PROPERTY_SHOWCASES: PropertyShowcase[] = [
  {
    id: 'potomac-shores-craftsman',
    title: 'Riverview Stone & Timber Craftsman',
    neighborhood: 'Potomac Shores',
    locationLabel: 'Potomac Shores · Woodbridge, VA 22191',
    price: 985000,
    beds: 5,
    baths: 4.5,
    sqft: 4420,
    lotSize: '0.32 Acres',
    yearBuilt: 2022,
    propertyType: 'Single-Family Residence',
    image: '/src/assets/images/property_potomac_shores_1797001573892.jpg',
    interiorImage: '/src/assets/images/interior_living_showcase_1797001574367.jpg',
    summary:
      'Elevated coastal-craftsman floor plan near the Jack Nicklaus Signature Golf Course and Potomac Shores Social Barn, featuring wide-plank white oak flooring, a covered stone porch, and private wooded rear exposure.',
    highlights: [
      'Chef’s kitchen with marble waterfall island and butler’s pantry',
      'Main-level guest suite with en-suite bath and sunlit study',
      'Finished walk-out lower level with recreation room and wet bar',
      'Minutes from the upcoming Potomac Shores VRE station and marina',
    ],
    commuteNote: '6 min to I-95 Express Lanes · 12 min to Rippon VRE',
  },
  {
    id: 'lake-ridge-colonial',
    title: 'Oak Canopy Classic Colonial',
    neighborhood: 'Lake Ridge',
    locationLabel: 'Lake Ridge · Woodbridge, VA 22192',
    price: 765000,
    beds: 4,
    baths: 3.5,
    sqft: 3480,
    lotSize: '0.38 Acres',
    yearBuilt: 2004,
    propertyType: 'Single-Family Residence',
    image: '/src/assets/images/property_lake_ridge_1797001574632.jpg',
    interiorImage: '/src/assets/images/interior_living_showcase_1797001574367.jpg',
    summary:
      'Timeless brick-and-siding colonial set beneath mature oak trees in established Lake Ridge, pairing classic center-hall proportions with a renovated kitchen, slate walkway, and two-car carriage garage.',
    highlights: [
      'Renovated gourmet kitchen opening onto a sunlit family room',
      'Primary bedroom suite with dual walk-in closets and soaking tub',
      'Private fenced rear terrace bordering wooded parkland',
      'Access to Lake Ridge pools, boat ramp, and Occoquan Reservoir trails',
    ],
    commuteNote: '4 min to Prince William Pkwy · 10 min to Woodbridge VRE',
  },
  {
    id: 'occoquan-federal-townhome',
    title: 'Historic Village Brick Townhome',
    neighborhood: 'Occoquan',
    locationLabel: 'Occoquan Riverfront · VA 22125',
    price: 689000,
    beds: 3,
    baths: 3.5,
    sqft: 2640,
    lotSize: 'Townhome Lot',
    yearBuilt: 2019,
    propertyType: 'Brick Townhome',
    image: '/src/assets/images/property_occoquan_townhome_1797001574772.jpg',
    interiorImage: '/src/assets/images/interior_living_showcase_1797001574367.jpg',
    summary:
      'All-brick Federal-inspired residence steps from Occoquan’s waterfront dining, boardwalk, and independent boutiques, offering low-maintenance riverfront living with direct I-95 commuter convenience.',
    highlights: [
      'Four finished levels including a rooftop terrace with river views',
      'Custom millwork, wrought-iron entry railings, and gas fireplace',
      'Rear-load two-car garage with EV charging readiness',
      'Walkable access to Occoquan Historic District and kayak launch',
    ],
    commuteNote: '3 min to Route 123 & I-95 · 15 min to Fort Belvoir',
  },
  {
    id: 'woodbridge-estate-manor',
    title: 'Belmont Bay Brick & Limestone Manor',
    neighborhood: 'Woodbridge',
    locationLabel: 'Woodbridge · VA 22191',
    price: 1190000,
    beds: 5,
    baths: 5.5,
    sqft: 5280,
    lotSize: '0.65 Acres',
    yearBuilt: 2021,
    propertyType: 'Executive Estate',
    image: '/src/assets/images/hero_woodbridge_estate_1797001573502.jpg',
    interiorImage: '/src/assets/images/interior_living_showcase_1797001574367.jpg',
    summary:
      'Distinguished brick and limestone manor featuring symmetrical architectural proportions, arched portico entry, three-car side-load garage, and expansive indoor-outdoor entertaining terraces.',
    highlights: [
      'Two-story limestone fireplace and coffered great room ceiling',
      'Dedicated executive library with custom built-in shelving',
      'Dual laundry rooms and upper-level loft retreat',
      'Proximity to Occoquan Bay National Wildlife Refuge and marina',
    ],
    commuteNote: '5 min to Woodbridge VRE · Direct I-95 North Express access',
  },
];

export interface AdvisoryService {
  index: string;
  title: string;
  summary: string;
  deliverables: string;
}

export const ADVISORY_SERVICES: AdvisoryService[] = [
  {
    index: '01',
    title: 'Seller Representation & Pricing Strategy',
    summary:
      'Data-backed comparative market analysis tailored to micro-neighborhood demand in Woodbridge, Lake Ridge, and greater Prince William County.',
    deliverables: 'Pre-listing staging plan · Architectural media · Targeted buyer outreach',
  },
  {
    index: '02',
    title: 'Buyer Advisory & Commuter Relocation',
    summary:
      'Structured representation for Northern Virginia families, military transferees, and D.C. commuters evaluating school zones, VRE proximity, and HOA structures.',
    deliverables: 'Off-market sourcing · Contract negotiation · Inspection & closing coordination',
  },
  {
    index: '03',
    title: 'New Construction & Master-Planned Homes',
    summary:
      'Independent buyer advocacy when navigating builder contracts, lot premiums, and structural upgrades in Potomac Shores and surrounding developments.',
    deliverables: 'Builder contract review · Design center guidance · Pre-drywall walkthroughs',
  },
  {
    index: '04',
    title: 'Residential Investment & Portfolio Guidance',
    summary:
      'Long-term yield assessment, Northern Virginia rental absorption benchmarks, and acquisition strategy for townhomes and single-family rentals.',
    deliverables: 'Cap-rate modeling · Rent comp benchmarking · Resale horizon planning',
  },
];

export interface CommunityGuide {
  id: Exclude<CommunityFilter, 'All'> | 'Montclair';
  name: string;
  zipCodes: string;
  character: string;
  commute: string;
  amenities: string;
  housingStock: string;
  typicalRange: string;
}

export const COMMUNITY_GUIDES: CommunityGuide[] = [
  {
    id: 'Potomac Shores',
    name: 'Potomac Shores',
    zipCodes: '22191',
    character:
      'Master-planned waterfront and golf community spanning 1,920 acres along the Potomac River, designed around Tidewater architecture and front-porch streetscapes.',
    commute:
      'Direct access to Route 1 and I-95 Express Lanes; minutes from Rippon VRE and planned on-site VRE station.',
    amenities:
      'Jack Nicklaus Signature Golf Course, Shores Club pools and fitness barn, 10+ miles of trails, and Potomac River shoreline.',
    housingStock: 'Craftsman single-family estates, active-adult residences, and three-story luxury townhomes.',
    typicalRange: '$560,000 – $1,250,000',
  },
  {
    id: 'Lake Ridge',
    name: 'Lake Ridge',
    zipCodes: '22192',
    character:
      'Wooded, established residential neighborhoods overlooking the Occoquan Reservoir, minutes from Samson Properties’ Pond Way office and Prince William Parkway.',
    commute:
      'Quick connection to I-95 via Old Bridge Rd or Prince William Pkwy; commuter lot networks and Woodbridge VRE nearby.',
    amenities:
      'Lake Ridge Parks & Recreation Association pools, boat launch, sports courts, and Occoquan Regional Park.',
    housingStock: 'Classic colonials, split-levels on mature lots, and brick townhomes.',
    typicalRange: '$430,000 – $875,000',
  },
  {
    id: 'Occoquan',
    name: 'Occoquan Historic District',
    zipCodes: '22125 · 22192',
    character:
      'Walkable 18th-century riverfront village known for brick sidewalks, independent restaurants, kayak rentals, and quiet residential enclaves above the mill.',
    commute:
      'Immediate access to I-95 at Exit 160 and Route 123 toward Fairfax County, Tysons, and Fort Belvoir.',
    amenities:
      'Riverfront boardwalk, artisan galleries, Mamie Davis Park, and direct paddling on the Occoquan River.',
    housingStock: 'Historic cottages, Federal-style brick townhomes, and river-view residences.',
    typicalRange: '$515,000 – $950,000',
  },
  {
    id: 'Montclair',
    name: 'Montclair & Dumfries',
    zipCodes: '22025 · 22026',
    character:
      'Private lake-centered community built around 108-acre Lake Montclair, offering quiet cul-de-sacs, sandy beaches, and proximity to Prince William Forest Park.',
    commute:
      'Convenient to Route 234 (Dumfries Rd), I-95 Express Lanes, and Marine Corps Base Quantico.',
    amenities:
      'Three private beaches, fishing piers, golf & country club, and 15,000 acres of neighboring national forest trails.',
    housingStock: 'Lakefront homes, spacious colonials, and contemporary ranch residences.',
    typicalRange: '$485,000 – $920,000',
  },
];
