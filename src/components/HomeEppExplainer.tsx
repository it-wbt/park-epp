import ResponsiveImage from './ResponsiveImage';
import Link from 'next/link';
import {Icon} from './Icon';
import styles from './HomeEppExplainer.module.css';

export default function HomeEppExplainer() {
  return <section id="technology" className={styles.section} aria-labelledby="home-epp-title">
    <div className={styles.copy}>
      <p className={styles.eyebrow}>EPP SOLUTIONS FOR YOUR BUSINESS</p>
      <h2 id="home-epp-title">Lightweight products.<br/><span>Made for your needs.</span></h2>
      <p className={styles.description}>Work with an EPP foam manufacturer and supplier in India for custom components and bulk orders. Discuss EPP production, tooling and delivery requirements with PARK.</p>
      <ul className={styles.benefits}><li><Icon kind="check"/>Impact protection</li><li><Icon kind="check"/>Thermal insulation</li><li><Icon kind="check"/>Custom shapes & sizes</li></ul>
      <div className={styles.actions}><Link className={styles.primary} href="/products/">Explore products <Icon kind="arrow"/></Link><Link className={styles.secondary} href="/contact/">Get a quote <Icon kind="arrow"/></Link></div>
      <nav className={styles.related} aria-label="Featured EPP guides and company information"><Link href="/resources/epp-vs-eps-durability-cost-reusability/">EPP vs EPS</Link><Link href="/markets/logistics-handling/">Logistics packaging</Link><Link href="/products/stackable-delivery-boxes/">Delivery boxes</Link><Link href="/materials/epp-grade-selection/">Grade selection</Link><Link href="/resources/blog/lithium-ion-battery-packaging-epp-trays/">Battery tray guide</Link><Link href="/about/">About PARK</Link></nav>
    </div>
    <ResponsiveImage className={styles.image} src="/images/generated/epp-material-closeup.webp" alt="Moulded EPP component with lightweight foam beads" width={1440} height={960} sizes="(max-width: 640px) 320px, 36vw" loading="lazy"/>
  </section>;
}
