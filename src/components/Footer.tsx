import ResponsiveImage from './ResponsiveImage';
import Link from 'next/link';
import styles from './Footer.module.css';

const exploreLinks = [
  ['Industries we serve', '/markets/'],
  ['Products & applications', '/products/'],
  ['Understand EPP', '/materials/expanded-polypropylene/'],
  ['Our expertise', '/expertise/'],
  ['Resources & insights', '/resources/'],
  ['About PARK', '/about/'],
  ['Certificates & awards', '/certifications/'],
];

const socialLinks = [
  {name:'LinkedIn',href:'https://in.linkedin.com/company/park-non-woven-pvt-ltd',icon:'linkedin'},
  {name:'YouTube',href:'https://www.youtube.com/@parknonwoven5472',icon:'youtube'},
  {name:'Facebook',href:'https://www.facebook.com/parknonwovenofficial/',icon:'facebook'},
  {name:'X',href:'https://x.com/ParkWoven',icon:'x'},
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.main}>
        <div>
          <Link className={styles.brand} href="/" aria-label="PARK Nonwoven EPP home">
            <ResponsiveImage className={styles.logo} src="/images/park-nonwoven-logo.png" alt="PARK Nonwoven" width={768} height={126} loading="lazy"/>
          </Link>
          <p>EPP components · Protective packaging.<br/>Engineered polymer solutions.</p>
          <div className={styles.credentials}>
            <Link href="/certifications/#other-plant-certificates" aria-label="View IATF 16949 plant certificates"><ResponsiveImage src="/certificates/marks/iatf-mark.jpg" alt="" width={88} height={64} loading="lazy"/><span>IATF 16949</span></Link>
            <Link href="/certifications/#karnal-certificates" aria-label="View ISO 9001, ISO 14001 and ISO 45001 certificates for the Begampur plant"><ResponsiveImage src="/certificates/marks/kvqa-mark.png" alt="" width={88} height={64} loading="lazy"/><span>ISO 9001 &middot; 14001 &middot; 45001</span></Link>
            <Link href="/certifications/#karnal-certificates" aria-label="View ZED Gold certificate for the Begampur plant"><ResponsiveImage src="/certificates/marks/zed-gold-mark.png" alt="" width={88} height={64} loading="lazy"/><span>ZED Gold</span></Link>
          </div>
        </div>
        <div className={styles.explore}>
          <h4>Explore</h4>
          {exploreLinks.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          <a href="/brochures/park-group-brochure.pdf" target="_blank" rel="noopener noreferrer">PARK Group brochure (PDF)</a>
        </div>
        <div className={styles.connect}>
          <h4>Connect with us</h4>
          <address className={styles.location}>Panipat, India</address>
          <a href="mailto:sales@parknonwoven.com">sales@parknonwoven.com ↗</a>
          <Link href="/products/">Explore EPP products &#8599;</Link>
          <nav className={styles.social} aria-label="PARK social media">{socialLinks.map(social => <a key={social.icon} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={`PARK on ${social.name} (opens in a new tab)`} title={social.name}><ResponsiveImage src={`/icons/social/${social.icon}.svg`} width={20} height={20} alt="" loading="lazy"/><span>{social.name}</span></a>)}</nav>
        </div>
      </div>
      <div className={styles.bottom}>
        <span>© {new Date().getFullYear()} PARK Nonwoven. All rights reserved.</span>
        <span>Engineered around your application.</span>
      </div>
    </footer>
  );
}
