import {certificationMarks} from '../lib/certification-marks';
import Link from 'next/link';
import CertificationLogo from './CertificationLogo';
import styles from './QualityCertifications.module.css';

export default function QualityCertifications() {
  return <section className={styles.strip} aria-label="Quality certifications">
    <div className={styles.logos}>{certificationMarks.map(mark=><Link key={mark.label} className={styles.mark} href={mark.href} aria-label={`View ${mark.label} certificate and its scope`}>
      <CertificationLogo mark={mark}/>
      <span>{mark.label}</span>
    </Link>)}</div>
    <Link className={styles.documents} href="/certifications/">View certificates &rarr;</Link>
  </section>;
}
