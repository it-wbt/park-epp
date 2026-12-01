import Link from 'next/link';
import ResponsiveImage from './ResponsiveImage';
import {activeProducts} from '../lib/catalog';
import {canonicalProductSlug} from '../lib/canonical-routes';
import {productVisual,productVisualAlt} from '../lib/content';
import styles from './RelatedBlogProducts.module.css';

export default function RelatedBlogProducts({slugs,imageAlts}:{slugs:string[],imageAlts?:Record<string,string>}) {
  const products=[...new Set(slugs.map(canonicalProductSlug))].flatMap(slug=>{const product=activeProducts.find(item=>item.slug===slug);return product?[product]:[];});
  if(!products.length)return null;
  return <section className={styles.section} aria-labelledby="related-blog-products-heading">
    <p className={styles.eyebrow}>EXPLORE THE PRODUCTS</p>
    <h2 id="related-blog-products-heading">Related EPP products</h2>
    <div className={styles.grid}>{products.map(product=><Link className={styles.card} href={`/products/${product.slug}/`} key={product.slug}>
      <div className={styles.image}><ResponsiveImage src={productVisual(product)} alt={imageAlts?.[product.slug] || productVisualAlt(product)} width={480} height={320} sizes="(max-width: 600px) 85vw, (max-width: 1000px) 40vw, 25vw" loading="lazy"/></div>
      <div className={styles.copy}><h3>{product.name}</h3><span>View product <span aria-hidden="true">&rarr;</span></span></div>
    </Link>)}</div>
  </section>;
}
