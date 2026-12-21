import Link from 'next/link';
import ResponsiveImage from './ResponsiveImage';
import {eppTakeawayArticle, eppTakeawayComparison, eppTakeawayFaqs} from '../lib/epp-takeaway-boxes-guide';
import styles from './InsulatedFoodTransportBoxesBlog.module.css';
import blogStyles from './EppTakeawayBoxesBlog.module.css';

function TakeawayBoxPhoto({src,alt,width,height,caption,loading='lazy'}:{src:string;alt:string;width:number;height:number;caption?:string;loading?:'eager'|'lazy'}) {
  return <figure className={blogStyles.figure}>
    <ResponsiveImage src={src} alt={alt} width={width} height={height} sizes="(max-width: 400px) 180px, (max-width: 667px) 45vw, 300px" loading={loading}/>
    {caption && <figcaption>{caption}</figcaption>}
  </figure>;
}

export function EppTakeawayBoxesHero() {
  return <TakeawayBoxPhoto src={eppTakeawayArticle.heroImage} alt={eppTakeawayArticle.heroAlt} width={eppTakeawayArticle.heroWidth} height={eppTakeawayArticle.heroHeight} loading="eager"/>;
}

export default function EppTakeawayBoxesBlog() {
  return <article className={styles.article}>
    <section id="what-are-epp-boxes" className={styles.section}>
      <span className={styles.sectionIndex}>01</span>
      <h2>What Are EPP Takeaway Boxes?</h2>
      <p>Expanded polypropylene, or EPP, is a lightweight foam made from moulded beads. Its closed cells contain air, which helps slow heat transfer. The surface feels firm enough to handle and has some give when knocked. That springiness is one reason buyers familiar with thermocol consider EPP when they want the same outer box to make another delivery.</p>
      <p>Think of it as the carrier that goes on the van or trolley. Sealed meal trays, catering pans or chilled packs go inside. <Link href="/products/stackable-delivery-boxes/">Stackable EPP delivery boxes</Link> are a starting point when you need a consistent footprint for dispatch, storage and empty returns.</p>
    </section>

    <section id="thermocol-fleet-problems" className={styles.section}>
      <span className={styles.sectionIndex}>02</span>
      <h2>The Real Problems B2B Fleets Face With Single-Use Thermocol (EPS)</h2>
      <p>Single-use EPS can insulate a one-way shipment. A repeat catering route brings different problems to the packing bench:</p>
      <ul>
        <li><strong>Chips and cracks.</strong> A damaged corner can make the next stack sit unevenly or keep the lid from seating properly.</li>
        <li><strong>Disposal.</strong> Receiving sites need to handle empty boxes after every run when the packs are designed for one trip.</li>
        <li><strong>Spills and moisture.</strong> Check where liquid or food residue collects, especially in broken edges and around the lid.</li>
        <li><strong>Temperature drift.</strong> Test the longest route and the last stop. Lid openings, packing and ambient conditions affect both materials.</li>
        <li><strong>Recurring purchases.</strong> Compare the replacement spend per trip with the cost of collecting, washing and inspecting reusable boxes.</li>
      </ul>
      <p><strong>Reusable EPP cost per trip</strong> = (box purchase + collection + washing + inspection + replacement) ÷ completed delivery trips.</p>
      <p><strong>Single-use EPS cost per trip</strong> = (box purchases + disposal) ÷ completed delivery trips. Use the same period, route and load for both totals.</p>
    </section>

    <section id="custom-moulded-epp" className={styles.section}>
      <span className={styles.sectionIndex}>03</span>
      <h2>How PARK Nonwoven Solves These Problems With Custom-Moulded EPP</h2>
      <ol className={blogStyles.processSteps} role="list">
        <li>
          <span className={blogStyles.stepNumber} aria-hidden="true">01</span>
          <div>
            <h3>Fit the stack to the route.</h3>
            <p>Share the tray footprint, loaded weight, trolley dimensions and how staff lift the boxes. Review a loaded sample for grip access, lid fit and stack stability.</p>
          </div>
        </li>
        <li>
          <span className={blogStyles.stepNumber} aria-hidden="true">02</span>
          <div>
            <h3>Choose a density around the handling task.</h3>
            <p>PARK’s custom moulding range is 20–200 g/L. Work through <Link href="/materials/epp-grade-selection/">EPP density and grade selection</Link> with the box geometry, load and expected handling in view.</p>
          </div>
        </li>
        <li>
          <span className={blogStyles.stepNumber} aria-hidden="true">03</span>
          <div>
            <h3>Plan the return loop.</h3>
            <p>PARK uses 100+ closed-loop trips as an engineering target for industrial returnable EPP packaging (dunnage). Establish the takeaway box’s service life on your own route, using its geometry, handling and washing routine.</p>
          </div>
        </li>
        <li>
          <span className={blogStyles.stepNumber} aria-hidden="true">04</span>
          <div>
            <h3>Test the packed box.</h3>
            <p>PARK lists a material operating range of -40°C to +110°C. Validate the lid, load, packing method and route together against your temperature and hygiene requirements.</p>
          </div>
        </li>
        <li>
          <span className={blogStyles.stepNumber} aria-hidden="true">05</span>
          <div>
            <h3>Arrange recovery.</h3>
            <p>Mono-material EPP is 100% recyclable as Resin Code 5. Confirm who will collect retired boxes and which condition they must be in.</p>
          </div>
        </li>
      </ol>
    </section>

    <section id="epp-vs-eps" className={styles.section}>
      <span className={styles.sectionIndex}>04</span>
      <h2>EPP vs. EPS (Thermocol): Bulk Food Transport Comparison</h2>
      <TakeawayBoxPhoto src="/images/products/branded/eps-transport-boxes.webp" alt="White EPS thermocol transport box with its lid lifted" width={1536} height={1024} caption="An EPS transport box. Compare its lid, corners and stacking surfaces with the EPP carrier above."/>
      <div className={styles.tableWrap} role="region" aria-label="EPP and EPS delivery box comparison" tabIndex={0}>
        <table>
          <thead><tr><th scope="col">Decision point</th><th scope="col">Moulded EPP</th><th scope="col">Single-use EPS / thermocol</th></tr></thead>
          <tbody>{eppTakeawayComparison.map(([label,epp,eps])=><tr key={label}><th scope="row">{label}</th><td>{epp}</td><td>{eps}</td></tr>)}</tbody>
        </table>
      </div>
      <p>Use the <Link href="/resources/epp-vs-eps-durability-cost-reusability/">EPP vs EPS durability and reusability comparison</Link> to review costs across multiple trips. See the guide to <Link href="/resources/blog/epp-vs-eps-insulated-food-delivery-boxes/">EPP vs EPS insulated food delivery boxes</Link> for box formats, cleaning questions and how other foams compare.</p>
    </section>

    <section id="fleet-applications" className={styles.section}>
      <span className={styles.sectionIndex}>05</span>
      <h2>Where Reusable EPP Food &amp; Cold-Chain Boxes Fit Best</h2>
      <ul>
        <li><strong>Bulk catering.</strong> Compare <Link href="/products/catering-transport-boxes/">catering transport boxes</Link> for sealed pans with <Link href="/products/stackable-delivery-boxes/">stackable insulated delivery boxes</Link> for packed meals. Share your pan dimensions or Gastronorm (GN) size so PARK can check fit. Match the box to unloading order and agree who collects the empties.</li>
        <li><strong>Central kitchens and institutional meal routes.</strong> Consider <Link href="/products/foldable-insulated-boxes/">foldable insulated boxes</Link> when empty returns take up vehicle space. Check loaded stack height and the folded footprint.</li>
        <li><strong>Chilled supply chains.</strong> Compare <Link href="/products/reusable-industrial-coolers/">reusable industrial coolers</Link> for chilled loads and <Link href="/products/ice-cube-boxes/">ice cube boxes</Link> for ice. During route trials, check lid seal fit and drainage where applicable. If you use phase-change coolant plates, trial their size and placement with the actual load through the final stop.</li>
      </ul>
      <TakeawayBoxPhoto src="/images/products/branded/catering-transport-boxes.webp" alt="PARK Nonwoven front-loading EPP catering transport box with rails for pans" width={1312} height={1199}/>
      <p>Pick a route where the kitchen can count outgoing and returned boxes. Have the people who load and wash them try the sample. Run separate checks for hot and chilled loads, using the quality team’s temperature and cleaning criteria.</p>
    </section>

    <section id="choosing-park" className={`${styles.section} ${styles.enquiry}`}>
      <span className={styles.eyebrow}>06 / REQUEST A CUSTOM QUOTE</span>
      <h2>Choosing PARK Nonwoven as Your EPP Insulated Box Manufacturer in India</h2>
      <p>PARK Group was founded in 1997, is headquartered in Panipat and has 12+ manufacturing plants. Review the named sites and certificate scopes for its <Link href="/certifications/">ISO-certified manufacturing standards</Link>, including ISO 9001:2015, ISO 14001:2015 and ISO 45001:2018, alongside MSME ZED Gold.</p>
      <p>Review PARK’s <Link href="/expertise/">custom moulding and tooling expertise</Link>, then share your tray sizes, quantities, loads, delivery conditions and return process to discuss a design.</p>
      <div><Link href="/contact/">Request Custom B2B EPP Box Quote</Link></div>
    </section>

    <section id="faqs" className={`${styles.section} ${styles.faq}`}>
      <span className={styles.sectionIndex}>07</span>
      <h2>Frequently Asked Questions</h2>
      {eppTakeawayFaqs.map(({question,answer},index)=><details key={question} open={index===0}>
        <summary>{question}</summary><p>{answer}</p>
      </details>)}
    </section>
  </article>;
}
