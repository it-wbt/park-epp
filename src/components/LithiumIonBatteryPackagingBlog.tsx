import Link from 'next/link';
import {batteryBlogSections,batteryEngineeringFaqs} from '../lib/battery-blog-content';
import styles from './LithiumIonBatteryPackagingBlog.module.css';

export const lithiumBatteryGuideSections=batteryBlogSections.map(({id,label})=>({id,label}));
export const lithiumBatteryFaqs=batteryEngineeringFaqs;
export const lithiumBatteryTakeaways=[
  'Use EPP battery trays for defined cell positioning and repeated handling; compare molded pulp under the same humidity and load conditions.',
  'Choose density with pocket geometry, payload and stack loads rather than cell format alone.',
  'Specify electrical properties and transport requirements separately, then validate the complete loaded pack.',
];

function SectionHeading({id}:{id:typeof batteryBlogSections[number]['id']}) {
  const index=batteryBlogSections.findIndex(section=>section.id===id);
  const section=batteryBlogSections[index];
  return <><span className={styles.sectionIndex}>{String(index+1).padStart(2,'0')}</span><h2>{section.question}</h2><p className={styles.answer}>{section.answer}</p></>;
}
function CheckMark(){return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4 10 4 4 8-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>;}
function BatteryPackagingCta({position}:{position:'mid-article'|'end-of-article'}) {
  return <aside className={styles.articleCta} aria-label="Explore PARK lithium-ion battery packaging">
    <div><p>{position==='mid-article'?'EPP BATTERY PACKAGING':'READY TO DISCUSS YOUR BATTERY TRAY?'}</p><h2>{position==='mid-article'?'Explore molded EPP battery packaging':'Take your battery packaging brief to PARK'}</h2></div>
    <nav aria-label="Battery packaging next steps"><Link href="/products/lithium-ion-battery-packaging/">EPP battery packaging</Link><Link href="/products/lithium-ion-cell-epp-trays/">Lithium-ion cell EPP trays</Link><Link href="/certifications/">Quality certifications</Link><Link href="/contact/">Contact PARK</Link></nav>
  </aside>;
}

export default function LithiumIonBatteryPackagingBlog() {
  return <article className={styles.article}>
    <section className={styles.section} id="fiber-comparison">
      <SectionHeading id="fiber-comparison"/>
      <p>EPP foam and molded fiber/pulp are different packaging materials. The choice for an EV battery production loop starts with moisture exposure, repeated loading and the ability to keep cells supported in the same position after each journey.</p>
      <div className={styles.tableWrap} role="region" aria-label="EPP foam versus molded fiber and pulp for EV battery packaging" tabIndex={0}>
        <table><caption>Engineering comparison for battery trays and returnable dunnage</caption><thead><tr><th scope="col">Buyer requirement</th><th scope="col">Standard molded fiber/pulp</th><th scope="col">Molded EPP foam</th></tr></thead><tbody>
          <tr><th scope="row">Moisture resistance</th><td>Untreated fibers absorb moisture; stiffness and compression strength can change. Coated or reinforced grades need separate assessment.</td><td>Closed-cell EPP resists water uptake. Confirm the selected grade and tray against the actual fluids, wash cycle and drying process.</td></tr>
          <tr><th scope="row">Structural vibration damping</th><td>Support ribs can cushion a load, but moisture, crushing or fatigue can change their stiffness and the pack's vibration response.</td><td>Resilient pockets support repeated handling. Validate transmitted vibration and retention with the real cells; density alone does not establish damping performance.</td></tr>
          <tr><th scope="row">Reusable dunnage loops</th><td>Ordinary pulp trays are a weak fit for repeated wet cleaning or for reuse after permanent deformation. Assess any specialist reusable design separately.</td><td>Moulded supports can be designed for cleaning, inspection and repeated returns, with acceptance criteria for worn or damaged pockets.</td></tr>
        </tbody></table>
      </div>
      <p>Fiber packaging can still work for a suitably protected dry shipment. The reason to switch to EPP is a defined handling requirement, not a claim that every pulp design fails. Compare finished packs after conditioning, vibration and the intended reuse cycle.</p>
    </section>

    <section className={styles.section} id="density-selection">
      <SectionHeading id="density-selection"/>
      <p>PARK's published EPP portfolio includes density options of 20-200 g/L. This is a general material range, not a battery-tray recommendation. Select the actual grade around the cell, pocket layout and validation plan using the <Link href="/materials/epp-grade-selection/">EPP grade-selection guide</Link>.</p>
      <div className={styles.tableWrap} role="region" aria-label="Density selection inputs for cylindrical and prismatic battery cells" tabIndex={0}><table><thead><tr><th scope="col">Cell format</th><th scope="col">Geometry to specify</th><th scope="col">Validation focus</th></tr></thead><tbody>
        <tr><th scope="row">Cylindrical cells</th><td>Cell diameter and height, pocket pitch, support depth, removal access and terminal clearance. State the actual dimensions for formats such as 18650, 21700 or 4680.</td><td>Retention without excessive contact force, movement under vibration and the load path through stacked trays.</td></tr>
        <tr><th scope="row">Prismatic cells and modules</th><td>Envelope dimensions, tolerances, permitted support faces, connector positions, loaded weight and required clearance.</td><td>Load distribution, restraint, protection of vulnerable surfaces and stack stability over the agreed dwell time.</td></tr>
      </tbody></table></div>
      <p>For <Link href="/products/lithium-ion-battery-packaging/">custom EPP lithium-ion battery trays</Link>, send the drawing and loading arrangement rather than selecting a density from the cell shape alone. Pocket geometry and the outer pack are part of the same engineering decision.</p>
    </section>

    <BatteryPackagingCta position="mid-article"/>

    <section className={styles.section} id="regulations">
      <SectionHeading id="regulations"/>
      <div className={styles.tableWrap} role="region" aria-label="Lithium battery UN number classifications" tabIndex={0}><table><thead><tr><th scope="col">UN number</th><th scope="col">Battery type</th><th scope="col">Typical configuration</th></tr></thead><tbody>
        <tr><th scope="row">UN 3480</th><td>Lithium-ion</td><td>Batteries shipped by themselves</td></tr>
        <tr><th scope="row">UN 3481</th><td>Lithium-ion</td><td>Batteries packed with equipment or contained in equipment</td></tr>
        <tr><th scope="row">UN 3090</th><td>Lithium metal</td><td>Batteries shipped by themselves</td></tr>
        <tr><th scope="row">UN 3091</th><td>Lithium metal</td><td>Batteries packed with equipment or contained in equipment</td></tr>
      </tbody></table></div>
      <p>UN 38.3 concerns tests for the cell or battery design. Obtain the battery supplier's test summary and confirm the route-specific requirements with your dangerous-goods specialist. Air, sea and road transport can require different packing instructions, state-of-charge limits, marks and documents.</p>
    </section>

    <section className={styles.section} id="requirements">
      <SectionHeading id="requirements"/>
      <ul className={styles.checklist}>
        <li><CheckMark/><span><strong>Terminal protection:</strong> identify every exposed contact and the measures required to prevent short circuits.</span></li>
        <li><CheckMark/><span><strong>Cell restraint:</strong> define pockets, separation and clearances that control harmful movement without loading vulnerable surfaces.</span></li>
        <li><CheckMark/><span><strong>Stack load path:</strong> carry loads through the designed supports rather than terminals, connectors or adjacent cells.</span></li>
        <li><CheckMark/><span><strong>Outer-pack integration:</strong> provide the usable internal box or tote dimensions, closures and the permitted loaded configuration.</span></li>
      </ul>
      <p>For returnable production handling, also specify how operators load, identify and remove cells. For regulated shipments, have the responsible specialist confirm the complete inner and outer packaging arrangement.</p>
    </section>

    <section className={styles.section} id="packing-steps">
      <SectionHeading id="packing-steps"/>
      <ol className={styles.steps}>
        <li><strong>Identify the battery.</strong> Record chemistry, cell or module type, watt-hour rating, quantity and condition. Refer damaged or defective batteries to a specialist before packing.</li>
        <li><strong>Confirm the route.</strong> Provide origin, destination, transport modes and carrier. Confirm the current classification, packing instruction and any applicable state-of-charge limits.</li>
        <li><strong>Design the inner tray.</strong> Document dimensions, weight, terminal positions, quantity per tray and unloading access. Check pocket retention with representative parts.</li>
        <li><strong>Evaluate the complete pack.</strong> Combine the tray with the required outer packaging and protection, then perform the agreed mechanical and handling validation.</li>
        <li><strong>Release the shipment.</strong> Check marks, labels and documentation against the applicable instructions and retain the required records.</li>
      </ol>
    </section>

    <section className={styles.section} id="epp-trays">
      <SectionHeading id="epp-trays"/>
      <p>A repeated production loop needs a tray that remains usable after loading, transport, unloading, cleaning and inspection. Agree those conditions before selecting pocket layout and material. Compare finished designs for cell movement and wear after representative cycles.</p>
      <p>For larger assemblies, <Link href="/products/lithium-ion-battery-packaging/">moulded EPP battery module packaging</Link> can be developed around support faces, connector clearances and the outer container. Keep the requested electrical, cleanliness and transport performance in the same brief.</p>
      <p>If anti-static, conductive or fire-performance properties are required, specify the test and acceptance criteria for the selected grade and finished assembly. Standard EPP does not automatically establish an ESD rating or provide a fire-containment system.</p>
    </section>

    <section className={styles.section} id="checklist">
      <SectionHeading id="checklist"/>
      <ul className={styles.checklist}>
        <li><CheckMark/><span>Battery chemistry, UN number, condition and watt-hour rating are confirmed.</span></li>
        <li><CheckMark/><span>Route, mode, carrier and current packing instructions have been checked.</span></li>
        <li><CheckMark/><span>Terminals, connectors, cell separation and removal clearances match the approved design.</span></li>
        <li><CheckMark/><span>Loaded-pack validation covers retention, vibration, stacking and the agreed handling exposure.</span></li>
        <li><CheckMark/><span>Outer packaging, closures, marks, labels and documents match the shipment configuration.</span></li>
        <li><CheckMark/><span>Returnable trays have defined cleaning, inspection and replacement criteria.</span></li>
      </ul>
    </section>

    <section className={`${styles.section} ${styles.question}`} id="faqs">
      <SectionHeading id="faqs"/>
      {lithiumBatteryFaqs.map(({question,answer},index)=><details key={question} open={index===0}><summary>{question}</summary><p>{answer}</p></details>)}
    </section>

    <section className={styles.enquiry} id="request-quote">
      <SectionHeading id="request-quote"/>
      <ul>
        <li>Cell or module CAD, dimensions, tolerances and terminal positions</li>
        <li>Individual weight, loaded tray weight, cavity count and stacking loads</li>
        <li>Outer-container footprint, unloading access and route conditions</li>
        <li>Cleaning, electrical requirements, return arrangements and expected quantity</li>
      </ul>
      <p>When shortlisting an <Link href="/products/lithium-ion-battery-packaging/">EV battery dunnage manufacturer in India</Link>, start with this engineering brief. PARK can review the application and discuss the design, tooling requirements and project-specific quotation.</p>
      <div><Link href="/contact/">Request a custom battery-packaging quote</Link></div>
    </section>
    <BatteryPackagingCta position="end-of-article"/>
  </article>;
}
