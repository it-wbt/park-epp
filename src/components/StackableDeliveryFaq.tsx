import Link from 'next/link';
import StructuredData from './StructuredData';
import {faqSchema} from '../lib/faq-schema';
import styles from './StackableDeliveryFaq.module.css';

const faqs = [
  ['Are reusable EPP takeaway boxes suitable for hot and cold food transport?', 'PARK EPP has an operating temperature range of -40°C to +110°C. The complete container and packing method should be evaluated for the required hot or chilled route, payload and duration; this range alone does not promise a holding time.'],
  ['How do reusable EPP boxes compare with single-use EPS?', 'PARK EPP is closed-cell, washable and suited to returnable container designs. The standard returnable dunnage range is engineered for 100+ trips. Compare the complete system, including collection, cleaning and inspection, with the intended single-use packaging.'],
  ['Can PARK discuss custom delivery containers for a catering fleet?', 'Yes. Share the required container dimensions, payload, fleet route and reuse plan through the contact page to discuss a project-specific design.'],
] as const;
export default function StackableDeliveryFaq() {
  const schema = faqSchema(faqs.map(([question,answer])=>({question,answer})));
  return <section className={styles.section} aria-labelledby="stackable-faq-heading"><h2 id="stackable-faq-heading">Reusable EPP Takeaway Boxes &amp; Stackable Delivery Containers</h2>
    {faqs.map(([question,answer])=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
    <p>Compare <Link href="/resources/epp-vs-eps-durability-cost-reusability/">EPP vs EPS durability and reuse</Link> and <Link href="/resources/blog/epp-vs-eps-insulated-food-delivery-boxes/">EPP vs EPS insulated food delivery boxes</Link>.</p>
    <Link href="/contact/">Discuss a custom fleet order &rarr;</Link>
    <StructuredData data={schema}/>
  </section>;
}
