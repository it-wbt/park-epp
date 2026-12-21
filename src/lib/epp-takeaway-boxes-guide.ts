import type {FaqQuestion} from './faq-schema';

export const eppTakeawayArticle = {
  slug: 'epp-takeaway-boxes-guide-hot-cold-food-delivery',
  href: '/resources/blog/epp-takeaway-boxes-guide-hot-cold-food-delivery/',
  title: 'EPP Takeaway Boxes & Reusable Insulated Transport Containers: A Complete B2B Guide',
  category: 'Insulated food transport',
  intro: 'Plan reusable EPP takeaway boxes around your trays, delivery routes, cleaning process and return trips. Compare EPP with single-use thermocol before requesting a quote.',
  bodyIntro: 'EPP takeaway boxes are lightweight insulated carriers for moving packed meals and chilled goods in bulk. This guide shows fleet buyers what to check before replacing disposable thermocol boxes, from stacking loaded containers to bringing empty ones back for the next run.',
  readMinutes: 6,
  heroImage: '/images/products/branded/stackable-delivery-boxes.webp',
  heroAlt: 'PARK Nonwoven stackable grey EPP takeaway box with a removable lid for commercial food delivery',
  heroWidth: 1536,
  heroHeight: 1024,
};

export const eppTakeawayDescription = 'Beginner-friendly B2B guide to reusable EPP takeaway boxes and insulated transport containers. Learn how EPP solves thermocol breakage across -40°C to +110°C and 100+ trips.';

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
  'EPP takeaway boxes are insulated outer carriers for packed meals and chilled goods. The foam can spring back after handling knocks, which makes it worth comparing with single-use thermocol on routes where boxes come back.',
  'Start with one repeat route and review the loaded stack, the temperature profile and the cleaning process before committing to a fleet rollout.',
];

export const eppTakeawayFaqs: readonly FaqQuestion[] = [
  {
    question:'How do EPP vs EPS insulated delivery boxes compare for commercial fleets?',
    answer:'EPP can recover after handling impacts. PARK standard returnable dunnage is engineered for 100+ closed-loop trips, while single-use EPS (thermocol) is typically discarded after delivery and may crack or crush on impact. Verify the finished box’s service life on your route.',
  },
  {
    question:'Can a hot and cold food transport box for B2B use handle extreme temperatures?',
    answer:'PARK lists an operating range of -40°C to +110°C for closed-cell EPP. That material range can inform designs for hot meals and chilled loads. Test the packed box on each route to confirm the required food temperature profile.',
  },
  {
    question:'How can bulk buyers work with an EPP insulated box manufacturer in India?',
    answer:'Use PARK’s contact page to share your tray dimensions, loaded weight, delivery and return routes, and required quantities. PARK custom moulds EPP across 20–200 g/L and can discuss geometry and grade around your application.',
  },
];

export const eppTakeawayComparison = [
  ['Reuse life', 'PARK standard returnable dunnage is engineered for 100+ trips. Confirm the target for the finished box.', 'Single-use EPS boxes are typically specified for one delivery.'],
  ['Operating temperature', '-40°C to +110°C for PARK EPP. Validate the packed container on the route.', 'Ask for the supplier’s limit for the specific EPS box.'],
  ['Impact recovery and cracking', 'Resilient foam can recover after knocks. Inspect lids and stack points between trips.', 'Foam can crack or crush after a damaging impact.'],
  ['Moisture and oil exposure', 'Closed cells limit moisture uptake. Check lid fit, residues and wash compatibility.', 'Check the box, seams and surface condition for water or oil from spills.'],
  ['End-of-life recyclability', 'Mono-material EPP is 100% recyclable as Resin Code 5. Confirm local collection.', 'Ask which local facilities accept the used EPS box and in what condition.'],
] as const;
