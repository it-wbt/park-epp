import Link from 'next/link';
import StructuredData from './StructuredData';
import {faqSchema} from '../lib/faq-schema';
import styles from './StackableDeliveryFaq.module.css';

const questions=[
  {question:'Can PARK develop EPP packaging for both lithium-ion cells and battery modules?',answer:'PARK can discuss fitted EPP trays for individual cells and protective inserts for battery modules. Share the cell format or module drawing, dimensions, loaded weight, quantity per pack and handling route so the pocket layout, support surfaces and removal access can be reviewed.'},
  {question:'Does an EPP tray by itself make a battery shipment compliant?',answer:'The complete shipment must meet the requirements for the battery and transport route. Specify terminal protection, required electrical properties, the outer packaging, documentation and validation with your responsible shipping specialist. EPP material selection and pocket fit are part of the packaging brief.'},
  {question:'What should I provide for a custom battery-packaging quotation?',answer:'Send your drawing or dimensions, cell or module weight, pack quantity, connector and terminal clearances, stacking requirements, cleaning conditions and expected order quantity. Tooling requirements, pricing and delivery timing are confirmed for the specific project.'},
  {question:'How should reusable EPP battery trays be evaluated?',answer:'Agree the test plan for the complete loaded pack, including part retention, handling, vibration, drops, stacking and the intended cleaning and return cycle. Define inspection and replacement criteria, and confirm any electrical or other application-specific requirements for the selected grade.'},
] as const;

export default function BatteryPackagingFaq() {
  return <section className={styles.section} aria-labelledby="battery-packaging-faq-heading">
    <h2 id="battery-packaging-faq-heading">EPP battery packaging: buyer FAQs</h2>
    {questions.map(({question,answer})=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
    <Link href="/contact/">Discuss cell trays and battery-module packaging &rarr;</Link>
    <StructuredData data={faqSchema(questions)}/>
  </section>;
}
