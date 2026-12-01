import Link from 'next/link';
import styles from './StackableDeliveryFaq.module.css';

const faqs = [
  ['Why choose EPP stackable boxes over single-use EPS or thermocol for multi-trip delivery?', 'EPP is resilient under repeated handling and impacts, making it a useful option for returnable delivery systems. Compared with single-use EPS or thermocol, its reuse potential can reduce replacement packaging per trip when boxes are returned, cleaned and inspected. Actual service life and cost depend on the box design and delivery process.'],
  ['Are stackable EPP boxes suitable for hot meals and chilled catering routes?', 'EPP insulation can help slow heat transfer for both hot meals and chilled catering. The complete pack must be validated for the required temperature range, payload, route duration, ambient conditions and opening frequency. Use suitable food containers and confirm food-contact and cleaning requirements for the intended use; no holding time is guaranteed without route testing.'],
  ['Can PARK discuss custom dimensions and OEM tooling?', 'Contact PARK at /contact/ with your container dimensions, loaded weight, stacking requirements, quantity and route conditions to discuss custom dimensions and OEM tooling. Design feasibility, tooling requirements and commercial terms are confirmed for the specific project.'],
] as const;
export default function StackableDeliveryFaq() {
  const schema = {'@context':'https://schema.org','@type':'FAQPage',mainEntity:faqs.map(([question,answer])=>({'@type':'Question',name:question,acceptedAnswer:{'@type':'Answer',text:answer}}))};
  return <section className={styles.section} aria-labelledby="stackable-faq-heading"><h2 id="stackable-faq-heading">Stackable EPP delivery boxes: buyer FAQs</h2>
    {faqs.map(([question,answer])=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
    <Link href="/contact/">Discuss custom dimensions and OEM tooling &rarr;</Link>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
  </section>;
}
