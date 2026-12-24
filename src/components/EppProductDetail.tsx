import StackableDeliveryFaq from './StackableDeliveryFaq';
import BatteryPackagingFaq from './BatteryPackagingFaq';
import ResponsiveImage from './ResponsiveImage';
import Link from 'next/link';
import {marketSourceSlugs,activeProducts,publicMarketFor} from '../lib/catalog';
import {productVisual,productVisualAlt,productCopy,type Product} from '../lib/content';
import salesCopy from '../lib/product-sales-copy.json';
import {Icon} from './ui';
import ProductImage from './ProductImage';
import ProductQuoteForm from './ProductQuoteForm';
import styles from './EppProductDetail.module.css';

const productHeadings:Record<string,string>={
 'stackable-delivery-boxes':'Stackable EPP Takeaway Boxes',
 'lithium-ion-cell-epp-trays':'Lithium-Ion Cell EPP Trays',
 'lithium-ion-battery-packaging':'EPP Lithium-Ion Battery Packaging',
 'custom-cushioning-foams':'Custom EPP Protective Packaging Inserts',
 'reusable-industrial-containers':'Reusable EPP Transport Containers',
 'custom-hvac-components':'Custom EPP HVAC Components',
 'moulded-air-ducts':'EPP Moulded Air Ducts',
 'hvac-insulation-housings':'EPP HVAC Insulation Housings',
 'vehicle-floor-panels':'EPP Vehicle Floor Panels',
 'vehicle-energy-absorbers':'EPP Automotive Energy Absorbers',
 'energy-absorbers-for-bumpers':'EPP Bumper Energy Absorbers',
 'sports-helmet-foam-liners':'EPP Sports Helmet Foam Liners',
 'catering-transport-boxes':'EPP Insulated Catering Food Boxes',
 'foldable-insulated-boxes':'Foldable EPP Insulated Boxes',
 'reusable-industrial-coolers':'Reusable EPP Insulated Cooler Boxes',
 'insulated-food-transport-boxes':'Insulated EPP Food Transport Boxes',
 'ice-cube-boxes':'Reusable EPP Ice Boxes',
 'insulated-food-delivery-boxes':'Insulated EPP Food Delivery Boxes',
 'battery-protective-inserts':'EPP Battery Protection Inserts',
 'drone-components':'EPP Drone Components',
 'lightweight-foam-pallets':'Lightweight EPP Pallets',
 'industrial-pallet-boxes':'EPP Industrial Pallet Boxes',
 'solar-cells-packaging':'EPP Solar Cells Packaging',
 'mobility-foam-components':'EPP Automotive Components',
 'door-impact-pad':'EPP Automotive Door Impact Pad',
 'head-absorber':'EPP Automotive Head Absorber',
 'energy-absorbers':'EPP Automotive Energy Absorbers'
};

export default function EppProductDetail({product}:{product:Product}) {
 const marketSlug=publicMarketFor(product.marketSlug)?.slug || product.marketSlug;
 const copy=salesCopy[product.slug as keyof typeof salesCopy];
 const related=activeProducts.filter(item=>marketSourceSlugs(marketSlug).includes(item.marketSlug)&&item.slug!==product.slug).slice(0,3);
 const heading=productHeadings[product.slug]||product.name;
 return <article className={styles.page}>
  <section className={styles.hero} aria-labelledby="product-title">
   <div className={styles.visual}><ProductImage product={product}/></div>
   <div className={styles.productCopy}>
    <Link className={styles.eyebrow} href={`/markets/${marketSlug}/`}>{product.market}</Link>
    <h1 id="product-title">{heading}</h1>
    <span className={styles.material}>EPP &middot; Expanded Polypropylene</span>
    <div className={styles.actions}><a className={styles.button} href="#enquire">Get a quote <Icon kind="arrow"/></a><a className={styles.email} href={`mailto:sales@parknonwoven.com?subject=${encodeURIComponent(product.name+' enquiry')}`}>Email our team</a></div>
    <p>{copy?.summary || product.summary}</p>
    <ul className={styles.features}>{(copy?.benefits || ['Lightweight construction','Moulded product fit','Resilient foam structure']).map(item=><li key={item}><Icon kind="check"/>{item}</li>)}</ul>

    {copy && <p className={styles.uses}><strong>Ideal for</strong> {copy.uses}.</p>}
   </div>
  </section>
  <section className={styles.details} aria-labelledby="product-details-heading">
   <div><p className={styles.eyebrow}>A CLOSER LOOK</p><h2 id="product-details-heading">Why choose this product?</h2><p>{copy?.detail}</p></div>
   <div className={styles.detailsCard}><h3>Product details</h3><dl>
    <div><dt>Material</dt><dd>Expanded Polypropylene (EPP)</dd></div>
    <div><dt>Design features</dt><dd>{(productCopy[product.name]?.focus || ['Moulded fit','Lightweight structure']).join(' · ')}</dd></div>
    <div><dt>Your requirement</dt><dd>Share the size, quantity and intended use for a product-specific quote.</dd></div>
   </dl></div>
  </section>
  {product.slug==='stackable-delivery-boxes'&&<StackableDeliveryFaq/>}
  {product.slug==='lithium-ion-battery-packaging'&&<BatteryPackagingFaq/>}
  <section id="enquire" className={styles.enquiry} aria-labelledby="product-enquiry-heading">
   <div><p className={styles.eyebrow}>LET’S TALK</p><h2 id="product-enquiry-heading">Get your quote.</h2><p>Share your quantity and size requirements.</p></div>
   <ProductQuoteForm product={product.name}/>
  </section>
  {related.length>0 && <section className={styles.related} aria-labelledby="related-products-heading">
   <div className={styles.relatedHeading}><h2 id="related-products-heading">You may also need</h2><Link className={styles.email} href="/products/">All products <Icon kind="arrow"/></Link></div>
   <div className={styles.relatedGrid}>{related.map(item=><Link key={item.slug} href={`/products/${item.slug}/`} className={styles.relatedCard}><ResponsiveImage src={productVisual(item)} alt={productVisualAlt(item)} width={480} height={320} loading="lazy"/><span>{item.name}<Icon kind="arrow"/></span></Link>)}</div>
  </section>}
 </article>;
}
