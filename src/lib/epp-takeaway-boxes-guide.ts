import type {FaqQuestion} from './faq-schema';

export const eppTakeawayArticle = {
  slug: 'epp-takeaway-boxes-guide-hot-cold-food-delivery',
  href: '/resources/blog/epp-takeaway-boxes-guide-hot-cold-food-delivery/',
  title: 'EPP Takeaway Boxes & Reusable Insulated Transport Containers: A Complete B2B Guide',
  category: 'Insulated food transport',
  intro: 'Plan reusable EPP takeaway boxes around your trays, delivery routes, cleaning process and return trips. Compare EPP with single-use thermocol before requesting a quote.',
  bodyIntro: 'An EPP takeaway box is a lightweight thermal box for food delivery, used to move packed meals and chilled goods in bulk. This guide shows fleet buyers what to check before replacing disposable thermocol boxes, from stacking loaded EPP delivery boxes to bringing empty ones back for the next run.',
  readMinutes: 6,
  heroImage: '/images/products/branded/stackable-delivery-boxes.webp',
  heroAlt: 'PARK Nonwoven stackable grey EPP takeaway box with a removable lid for commercial food delivery',
  heroWidth: 1536,
  heroHeight: 1024,
};

export const eppTakeawayDescription = 'A B2B guide to EPP takeaway boxes for hot meals and chilled deliveries. Compare EPP with thermocol, plan route trials and estimate packaging cost per trip.';

export const eppTakeawaySections = [
  {id:'what-are-epp-boxes',label:'What EPP boxes are'},
  {id:'thermocol-fleet-problems',label:'Single-use thermocol on fleet routes'},
  {id:'custom-moulded-epp',label:'How to specify custom EPP'},
  {id:'epp-vs-eps',label:'EPP vs EPS comparison'},
  {id:'fleet-applications',label:'Catering and cold-chain uses'},
  {id:'choosing-park',label:'Request a custom quote'},
  {id:'faqs',label:'Buyer FAQs'},
] as const;

export const eppTakeawayTakeaways = [
  'Repeat handling. Moulded closed-cell EPP can recover after knocks that may crack single-use EPS (thermocol).',
  'Material specifications. PARK custom moulds EPP at 20–200 g/L. The material operates from -40°C to +110°C, and mono-material EPP is recyclable as Resin Code 5.',
  'Temperature trials. Check lid fit, load weight and any coolant together on your longest route, including the last stop.',
  'Fleet rollout. Pilot one route to check reusable packaging logistics and compare total cost per trip before expanding.',
];

export const eppTakeawayFaqs: readonly FaqQuestion[] = [
  {
    question:'How do moulded EPP delivery boxes compare to single-use EPS for commercial fleets?',
    answer:'Moulded EPP can recover after handling impacts and can be designed for return trips. Single-use EPS (thermocol) may crack or crush after a hard knock and is typically discarded after delivery. Compare finished boxes for stacking, cleaning and service life on your route.',
  },
  {
    question:'Can reusable EPP food transport boxes handle both hot meals and chilled loads?',
    answer:'EPP boxes can be designed for hot meals or chilled loads. PARK’s closed-cell EPP has a material operating range of -40°C to +110°C. Test the fully packed box separately for each use to confirm that it maintains the temperature your route requires.',
  },
  {
    question:'What should bulk buyers include in an EPP box quote request?',
    answer:'Use PARK’s contact page or email sales@parknonwoven.com with your tray dimensions, loaded weight, delivery and return routes, and required quantities. PARK custom moulds EPP across 20–200 g/L and can discuss geometry and grade around your application.',
  },
];

export const eppTakeawayComparison = [
  ['Reuse life', 'Designed for repeat routes. Set the service life of the finished box through route trials and inspection.', 'Single-use EPS boxes are typically specified for one delivery.'],
  ['Operating temperature', '-40°C to +110°C for PARK EPP. Validate the packed container on the route.', 'Ask for the supplier’s limit for the specific EPS box.'],
  ['Impact recovery and cracking', 'Resilient foam can recover after knocks. Inspect lids and stack points between trips.', 'Foam can crack or crush after a damaging impact.'],
  ['Moisture and oil exposure', 'Closed cells limit moisture uptake. Check lid fit, residues and wash compatibility.', 'Check the box, seams and surface condition for water or oil from spills.'],
  ['End-of-life recyclability', 'Mono-material EPP is 100% recyclable as Resin Code 5. Confirm local collection.', 'Ask which local facilities accept the used EPS box and in what condition.'],
] as const;
