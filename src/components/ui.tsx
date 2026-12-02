'use client';
import {useEnquirySubmission} from './useEnquirySubmission';
import ResponsiveImage from './ResponsiveImage';
import {productHref} from '../lib/canonical-routes';
import IndustryDropdown from './IndustryDropdown';
import Link from 'next/link';
import {useEffect,useRef,useState} from 'react';
import {markets,products,activeProducts,marketSourceSlugs} from '../lib/catalog';
import {productVisual,productVisualAlt} from '../lib/content';

export function Icon({kind='box',className=''}:{kind?:string,className?:string}) {
 const paths:Record<string,string>={fan:'M12 10C9 6 12 2 15 4c4 3 0 6-3 6Zm0 2c5-2 8 2 6 5-3 4-6 0-6-3Zm-2 0c-1 5-6 6-8 3-2-4 3-6 6-4M14 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0',plane:'m3 13 8-3 1-7h2l1 7 7 3v2l-7-1-1 5 3 2v1l-5-1-5 1v-1l3-2-1-5-6 1v-2Z',chair:'M5 3h14v9H5V3Zm-2 9h18v5H3v-5Zm2 5v5m14-5v5M8 6h8',appliance:'M5 2h14v20H5V2Zm0 5h14M8 5h.1m3 0h.1M16 14a4 4 0 1 1-8 0 4 4 0 0 1 8 0',warehouse:'m2 8 10-6 10 6v14H2V8Zm5 14V11h10v11M7 15h10M7 19h10',ball:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM5 5l14 14M2 13l11-11m-2 20 11-11',toy:'M8 5a3 3 0 1 0-4 4m12-4a3 3 0 1 1 4 4M18 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0ZM8 16l-3 5m11-5 3 5M9 12h.1m6 0h.1M10 15h4',flask:'M9 2h6M10 2v7L4 19c-1 2 1 3 3 3h10c2 0 4-1 3-3L14 9V2M7 15h10m-7 3h.1m4-1h.1',tree:'M12 22v-8M7 18C-1 16 2 8 7 9 5 1 17 1 16 8c8-1 9 9 1 10H7Zm5-4-4-3m4 5 4-4',wind:'M3 8h12a3 3 0 1 0-3-3M2 12h17a3 3 0 1 1-3 3M4 16h5',car:'M3 15V9l3-4h9l4 4h2v6M3 15h18M7 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4m10 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4M6 9h10',factory:'M3 21V7h4v6l5-3v3l5-3v11H3Zm14-11V3h4v18M6 17h1m4 0h1m4 0h1',food:'M3 4v5c0 2 6 2 6 0V4M6 4v17M17 4c-5 4-5 9 0 9h2V4m0 9v8',waves:'M2 6q3-3 6 0t6 0 6 0M2 12q3-3 6 0t6 0 6 0M2 18q3-3 6 0t6 0 6 0',book:'M3 4h6l3 2 3-2h6v16h-6l-3 2-3-2H3V4Zm9 2v16',box:'M3 7l9-5 9 5v10l-9 5-9-5V7zm0 0l9 5 9-5M12 12v10M7 4l10 5',leaf:'M20 3C8 2 3 7 4 14c1 6 8 8 12 3 3-4 4-9 4-14ZM5 19L16 8',arrow:'M4 12h16m-6-6 6 6-6 6',search:'M16 16l5 5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0',layers:'m2 7 10-5 10 5-10 5L2 7Zm0 5 10 5 10-5M2 17l10 5 10-5',shield:'m12 2 9 4v6c0 5-9 10-9 10S3 17 3 12V6l9-4Zm-5 10 3 3 7-7',snow:'M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3',close:'M5 5l14 14M19 5 5 19',play:'m8 4 13 8-13 8V4Z',pause:'M8 4v16M16 4v16',download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',menu:'M3 6h18M3 12h18M3 18h18',check:'m4 12 5 5L20 6'};
 return <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[kind]||paths.box}/></svg>;
}
export function Catalogue({compact=false}:{compact?:boolean}) {
 const [q,setQ]=useState(''),[market,setMarket]=useState('');
 const filtered=activeProducts.filter(p=>(!market||marketSourceSlugs(market).includes(p.marketSlug))&&`${p.name} ${p.material} ${p.market}`.toLowerCase().includes(q.toLowerCase()));
 const result=compact?filtered.slice(0,8):filtered;
 return <><div className="filters epp-only-filters"><label><span>Search products</span><div className="input-icon"><Icon kind="search"/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="What are you looking for?"/></div></label><IndustryDropdown value={market} onChange={setMarket} options={[{value:"",label:"All industries"},...markets.map(item=>({value:item.slug,label:item.name}))]}/></div><div className="result-meta" aria-live="polite"><span>{filtered.length} product families</span><button onClick={()=>{setQ('');setMarket('');}}>Reset filters ↺</button></div><div className="product-grid">{result.map(p=><ProductCard key={p.slug} product={p} headingLevel={compact?3:2}/>)}</div>{!result.length&&<div className="empty"><h2>No products match those filters.</h2><p>Try a broader search or reset the filters.</p></div>}</>;
}
export function ProductCard({product:p,headingLevel=3}:{product:typeof products[number];headingLevel?:2|3}){const Heading=headingLevel===2?'h2':'h3';return <Link href={productHref(p.slug)} className="product-card"><div className={`product-image ${p.image}`}><ResponsiveImage sizes="(max-width: 760px) 50vw, 25vw" src={productVisual(p)} alt={productVisualAlt(p)} loading="lazy"/><span className="round-arrow">↗</span></div><div className="product-copy"><span className="eyebrow">{p.market}</span><Heading>{p.name}</Heading><p>{p.summary}</p><div className="card-bottom"><span>{p.material}</span><span>Explore product →</span></div></div></Link>;}
export function Film(){const [open,setOpen]=useState(false);const dialog=useRef<HTMLDialogElement>(null);useEffect(()=>{if(open)dialog.current?.showModal();else dialog.current?.close();},[open]);return <><button className="film-button" onClick={()=>setOpen(true)}><span><Icon kind="play"/></span>Watch manufacturing process<small>00:24</small></button><dialog ref={dialog} onCancel={()=>setOpen(false)} className="film-dialog"><button className="dialog-close" onClick={()=>setOpen(false)} aria-label="Close film"><Icon kind="close"/></button><h2>From bead to finished shape.</h2>{open&&<video controls autoPlay playsInline poster="/images/epp-manufacturing-poster.webp"><source src="/videos/park-epp-manufacturing.mp4" type="video/mp4"/><track kind="captions" src="/videos/epp-manufacturing.vtt" srcLang="en" label="English" default/></video>}<p>A 3D process illustration of filling, steam fusion, cooling and demoulding. It is not filmed factory footage.</p></dialog></>;}
export function Enquiry({product=''}:{product?:string}) {
 const enquiry=useEnquirySubmission('New EPP project enquiry');
 return <form onSubmit={enquiry.submit} onChange={enquiry.clear} className="enquiry" aria-busy={enquiry.state==='sending'}>
  <input name="botcheck" type="checkbox" tabIndex={-1} style={{display:'none'}} aria-hidden="true"/>
  <div className="form-grid">
   <label>Your name<input name="name" required autoComplete="name" maxLength={100} disabled={enquiry.state==='sending'}/></label>
   <label>Work email<input name="email" required type="email" autoComplete="email" maxLength={254} disabled={enquiry.state==='sending'}/></label>
   <label>Company<input name="company" required autoComplete="organization" maxLength={200} disabled={enquiry.state==='sending'}/></label>
   <label>Product / application<input name="product" defaultValue={product} maxLength={200} disabled={enquiry.state==='sending'}/></label>
  </div>
  <label>Tell us about your project<textarea name="brief" required rows={5} maxLength={4000} disabled={enquiry.state==='sending'} placeholder="Application, quantities, dimensions and the challenge you want to solve."/></label>
  <button className="button" type="submit" disabled={enquiry.disabled}>{enquiry.state==='sending'?'Sending...':'Send enquiry'} <Icon kind="arrow"/></button>
  <p className="form-note" role={enquiry.state==='error'?'alert':'status'}>{enquiry.message || 'Submit your requirements here. PARK will contact you using the email provided.'}</p>
 </form>;
}
