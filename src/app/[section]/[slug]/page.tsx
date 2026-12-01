import {productVisual} from '../../../lib/content';
import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {markets,allMarkets,activeProducts,materials,products,expertise,solutions,articles,origin} from '../../../lib/catalog';
import {Breadcrumb,CTA,PageHero} from '../../../components/shared';
import {Icon,ProductCard,Film} from '../../../components/ui';
import {marketGuides} from '../../../lib/content';
import {marketImagePath} from '../../../lib/navigation';
import {resourcePages,aboutPages,customExpertise} from '../../../lib/resource-pages';
import {marketPages,additionalMarketGuides,marketProductSlugs,isDrainageProduct} from '../../../lib/market-pages';
import technicalData from '../../../lib/technical-guides.json';
import FormatExplorer from '../../../components/FormatExplorer';
import {DetailedGuide} from '../../../components/ReferenceDetails';
import EppMaterialGuide from '../../../components/EppMaterialGuide';
import ReuseGuide from '../../../components/ReuseGuide';
import EppGradeSelectionGuide,{eppGradeSelectionGuideSections,eppGradeSelectionTakeaways} from '../../../components/EppGradeSelectionGuide';
import EppVsEpsBlog,{eppVsEpsBlogIntro,eppVsEpsGuideSections,eppVsEpsTakeaways} from '../../../components/EppVsEpsBlog';
import EvBatteryPackagingBlog,{evBatteryBlogIntro,evBatteryGuideSections,evBatteryTakeaways} from '../../../components/EvBatteryPackagingBlog';
import ResourceBlogHeader from '../../../components/ResourceBlogHeader';
import ResourceBlogLayout from '../../../components/ResourceBlogLayout';
import ResourceArticleHero from '../../../components/ResourceArticleHero';
import IndustryDetail from '../../../components/IndustryDetail';
import EppProductDetail from '../../../components/EppProductDetail';
import {industryStories} from '../../../lib/industry-stories';
const tables={markets:[...allMarkets,...marketPages],materials,products,expertise:[...expertise,customExpertise],solutions,resources:[...articles,...resourcePages],about:aboutPages};
type Section=keyof typeof tables;
const seoOverrides:Record<string,{title?:string;description:string}>={
 'resources/ev-battery-packaging-epp-foam':{description:'Custom molded EPP trays for lithium-ion battery cells and modules. Explore cell handling, transit packaging, grade selection and returnable formats with PARK.'},
 'resources/epp-vs-eps-durability-cost-reusability':{title:'EPP Foam vs EPS Foam: Cost, Durability & Reuse',description:'Compare EPP foam vs EPS foam for packaging, impact response, cost per shipment and reuse. See when EPP may suit returnable dunnage and trays.'},
 'markets/logistics-handling':{title:'EPP Dunnage & Custom Trays for Logistics | PARK',description:'Returnable EPP trays, dunnage, and protective packaging for industrial logistics and material handling by PARK Nonwoven. Engineered for multi-trip durability and lower transit damage.'},
 'markets/mobility':{title:'Automotive EPP Components India',description:'Custom molded EPP automotive components & EV battery inserts for global OEMs. Bumper cores, seat cushions, trunk boxes & returnable dunnage. Fast tooling & PPAP support.'},
 'markets/hvac':{title:'EPP HVAC Insulation Components',description:'Explore EPP HVAC insulation components, moulded air ducts and fitted housings for thermal management and practical equipment integration.'},
 'markets/sports-leisure':{title:'Lightweight EPP Toys & Sports Products',description:'Multi-impact molded EPP helmet liners, sports protective gear, yoga rollers & lightweight consumer components. Custom density (20–200 g/L) & color molding. Get a B2B quote.'},
 'markets/defence':{title:'EPP Protective Packaging for Defence Equipment',description:'Explore EPP protective packaging for defence equipment and authorised applications, developed around fit, handling, storage and applicable requirements.'},
 'materials/expanded-polypropylene':{title:'Expanded Polypropylene (EPP): Properties and Uses',description:'Learn about expanded polypropylene, EPP foam properties, density and grades, the bead moulding process, applications and material selection.'},
 'materials/epp-grade-selection':{title:'EPP Foam Grades & Material Selection Guide',description:'Compare EPP foam grades, moulded density, geometry and operating conditions with this practical material selection guide.'},
 'materials/circular-material-options':{title:'EPP Foam Recycling & Circular Material Options',description:'Review recycled-content EPP options, traceability and recovery routes. Assess material choices against the finished part and local collection systems.'},
 'products/lithium-ion-cell-epp-trays':{title:'Custom EPP Trays for Lithium-Ion Cells | PARK',description:'Custom EPP foam trays for lithium-ion cell packaging, production-line transfer and handling. Plan cell pockets, terminal clearance and tray layout with PARK.'},
 'products/custom-cushioning-foams':{title:'Custom EPP Protective Packaging & Inserts | PARK',description:'Explore custom EPP protective packaging, cushioning and moulded inserts for industrial components. Discuss part fit, handling and packaging requirements with PARK.'},
 'products/reusable-industrial-containers':{title:'Reusable EPP Dunnage & Transport Containers | PARK',description:'Custom EPP dunnage and reusable industrial transport containers for component storage, handling and return routes. Discuss dimensions and volumes with PARK.'},
 'products/battery-protective-inserts':{title:'EPP Battery Protection Inserts | PARK',description:'Fitted EPP battery inserts for module positioning and cushioning during handling. Specify battery dimensions, terminals, connectors and transport requirements.'},
 'products/stackable-delivery-boxes':{title:'Reusable EPP Takeaway Boxes for Meal Delivery',description:'Reusable stackable EPP delivery boxes and takeaway containers by PARK Nonwoven \u2014 lightweight, insulated, and impact-resistant solutions built for cloud kitchens, catering, and food logistics.'},
 'products/lithium-ion-battery-packaging':{title:'EPP Lithium-Ion Battery Packaging for Modules',description:'Custom EPP packaging for lithium-ion battery modules, shaped around module dimensions, connector clearance and handling requirements. Discuss your project brief with PARK.'},
 'products/moulded-air-ducts':{title:'EPP Moulded Air Ducts for HVAC Equipment | PARK',description:'Explore custom EPP moulded air ducts and HVAC components designed around airflow paths, insulation, connections and equipment assembly.'},
 'products/custom-hvac-components':{title:'Custom EPP HVAC Components & Insulation | PARK',description:'Custom EPP HVAC components, moulded housings and insulation parts developed around airflow, thermal interfaces, equipment fit and service access.'},
 'products/hvac-insulation-housings':{title:'EPP HVAC Insulation Housings | PARK',description:'Lightweight EPP insulation housings for HVAC equipment, shaped around thermal interfaces, connection points and practical assembly requirements.'},
 'products/vehicle-floor-panels':{title:'EPP Vehicle Floor Panels & Automotive Components | PARK',description:'Lightweight EPP vehicle floor panels and moulded automotive foam components designed around footwell geometry, assembly interfaces and application loads.'},
 'products/vehicle-energy-absorbers':{title:'EPP Automotive Energy Absorbers | PARK',description:'Explore moulded EPP automotive energy absorber components developed around defined load cases, vehicle interfaces and programme validation requirements.'},
 'products/energy-absorbers-for-bumpers':{title:'EPP Bumper Energy Absorbers | PARK',description:'Moulded EPP bumper absorber concepts shaped around vehicle geometry, load cases and complete-assembly validation requirements.'},
 'products/lightweight-foam-pallets':{title:'Reusable EPP Foam Pallets for Logistics | PARK',description:'Lightweight EPP pallet formats for packaging and unit-load handling. Review footprint, fork access, load support and return logistics with PARK.'},
 'products/industrial-pallet-boxes':{title:'EPP Industrial Pallet Boxes & Containers | PARK',description:'Reusable EPP pallet boxes for organising and protecting components through storage, handling and return transport.'},
 'products/sports-helmet-foam-liners':{title:'EPP Sports Helmet Foam Liners | PARK',description:'Lightweight EPP helmet liner components developed around fit, ventilation and integration into the complete helmet design.'},
 'products/insulated-food-transport-boxes':{title:'EPP Food Transport & Insulated Boxes | PARK',description:'Reusable EPP food transport containers and insulated boxes shaped around payload, route duration, cleaning and the required temperature profile.'},
 'products/catering-transport-boxes':{title:'Reusable EPP Catering Transport Boxes | PARK',description:'Reusable insulated EPP catering boxes for meal transport and food distribution. Plan pack size, handling and route requirements with PARK.'},
 'products/insulated-food-delivery-boxes':{title:'Insulated EPP Food Delivery Boxes',description:'Reusable insulated EPP food delivery boxes for prepared meals and catering. Specify payload, route duration, cleaning and temperature requirements.'},
 'products/foldable-insulated-boxes':{title:'Reusable EPP Foldable Insulated Boxes | PARK',description:'Reusable insulated EPP boxes designed around payload protection, temperature needs and reduced empty storage on return journeys.'},
 'products/ice-cube-boxes':{title:'Reusable EPP Ice Boxes & Cooler Boxes | PARK',description:'Reusable EPP ice boxes and cooler boxes for transporting ice. Discuss payload, route duration, cleaning and the complete pack configuration.'},
 'resources/epp-grade-selection':{title:'EPP Foam Grades & Material Selection Guide',description:'Use this EPP material selection guide to compare grade, moulded density, geometry, operating conditions and validation needs for your component.'},
 'resources/cold-chain-packaging-brief':{title:'EPP Cold Chain Packaging: Build a Shipping Brief',description:'Plan EPP cold-chain packaging around payload, coolant, journey duration and ambient conditions. Use a practical brief before validating the full pack.'},
 'resources/design-for-reuse':{title:'Reusable EPP Packaging: Design for the Return Journey',description:'Plan reusable EPP packaging around transport, cleaning, inspection, return logistics and real reuse data before selecting a returnable format.'},
 'expertise/custom-epp-parts':{title:'Custom Moulded EPP Components & Parts | PARK',description:'PARK develops custom EPP moulded components around geometry, interfaces and operating conditions, from application brief through prototype and validation.'},
 'expertise/foam-moulding':{title:'EPP Foam Moulding & Custom Components | PARK',description:'Explore EPP bead moulding for custom components, protective packaging and insulation. Start with geometry, density, tooling and application requirements.'},
 'products/reusable-industrial-coolers':{title:'Reusable EPP Cooler Boxes',description:'Explore reusable EPP cooler box formats for temperature-sensitive transport, storage and returnable delivery routes.'},
 'products/drone-components':{title:'EPP Drone Components & Drone Packaging',description:'Ultra-lightweight custom molded EPP drone airframes, UAV wings & shockproof transit case inserts. High strength-to-weight ratio & rapid prototyping. Upload CAD for a quote.'},
 'products/hard-disks-packaging':{description:'Reusable, shock-absorbing molded EPP trays for hard disks (HDD/SSD) & sensitive electronics. Static-safe, dust-free & custom-fitted cavities. Request samples & bulk pricing.'},
 'products/ammunition-packaging':{description:'High-energy-absorption molded EPP defence & ammunition transit inserts. Waterproof, chemical-resistant (-40°C to +110°C) & built for rugged military cases. Enquire now.'}
};
export function generateStaticParams(){return Object.entries(tables).flatMap(([section,rows])=>rows.map(row=>({section,slug:row.slug})));}
export const dynamicParams=false;
export async function generateMetadata({params}:{params:Promise<{section:string,slug:string}>}):Promise<Metadata>{
 const {section,slug}=await params;
 const row=tables[section as Section]?.find(x=>x.slug===slug);
 if(!row)return {};
 let title='title' in row?row.title:row.name;
 let description=section==='markets'&&industryStories[slug]?industryStories[slug].intro:'summary' in row?row.summary:'intro' in row?row.intro:row.text;
 if(section==='markets'&&slug==='sports-leisure'){
  title='Living: Toys, Sports & Play EPP Products';
  description='Explore lightweight EPP products for toys, sports, play and drone applications. Share your design, fit and use requirements with PARK.';
 }
 const seo=seoOverrides[`${section}/${slug}`];
 if(seo){if(seo.title)title=seo.title;description=seo.description;}
 const archived=(section==='markets'&&!markets.some(m=>m.slug===slug))||(section==='products'&&!activeProducts.some(p=>p.slug===slug));
 return {title,description,...(archived?{robots:{index:false,follow:true}}:{}),alternates:{canonical:`/${section}/${slug}/`},openGraph:{title,description,...(section==='products'?{images:[{url:productVisual(products.find(p=>p.slug===slug)!),alt:title}]}:{}),...(section==='markets'&&industryStories[slug]?{images:[{url:industryStories[slug].heroImage,width:1440,height:960,alt:industryStories[slug].heroAlt}]}:{}),...(section==='resources'&&slug==='epp-vs-eps-durability-cost-reusability'?{images:[{url:'/images/epp-vs-eps-packaging.webp',width:1672,height:941,alt:'Molded EPP dunnage and EPS protective packaging'}]}:{}),url:`/${section}/${slug}/`,type:section==='resources'?'article':'website'}};
}
export default async function Detail({params}:{params:Promise<{section:string,slug:string}>}){
 const {section,slug}=await params;
 const row=tables[section as Section]?.find(x=>x.slug===slug);
 if(!row)notFound();
 const name='title' in row?row.title:row.name;
 const productForSchema=section==='products'?products.find(item=>item.slug===slug):undefined;
 const breadcrumbSchema={'@type':'BreadcrumbList',itemListElement:[
  {'@type':'ListItem',position:1,name:'Home',item:origin},
  {'@type':'ListItem',position:2,name:section,item:`${origin}/${section}/`},
  {'@type':'ListItem',position:3,name,item:`${origin}/${section}/${slug}/`},
 ]};
 const serviceSchema=productForSchema?{
  '@type':'Service',
  '@id':`${origin}/products/${productForSchema.slug}/#service`,
  name:productForSchema.name,
  description:productForSchema.summary,
  serviceType:productForSchema.name,
  provider:{'@type':'Organization',name:'PARK Nonwoven'},
  areaServed:'Worldwide',
  url:`${origin}/products/${productForSchema.slug}/`,
 }:undefined;
 const schema=serviceSchema
  ?{'@context':'https://schema.org','@graph':[{'@type':'WebPage','@id':`${origin}/${section}/${slug}/#webpage`,url:`${origin}/${section}/${slug}/`,name,about:{'@id':serviceSchema['@id']},publisher:{'@id':`${origin}/#organization`}},serviceSchema,breadcrumbSchema]}
  :{'@context':'https://schema.org',...breadcrumbSchema};
 const crumbs=[{name:section.charAt(0).toUpperCase()+section.slice(1),href:`/${section}/`},{name}];
 if(section==='products'){
  const product=products.find(item=>item.slug===slug)!;
  // Quote-only product pages use Service markup, not incomplete Product rich-result data.
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/><div className="container"><Breadcrumb items={crumbs}/></div><EppProductDetail product={product}/></>;
 }
 if(section==='markets'&&industryStories[slug]){return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/><div className="container"><Breadcrumb items={crumbs}/></div><IndustryDetail story={industryStories[slug]}/></>;}
 if(section==='markets'){const m=[...allMarkets,...marketPages].find(x=>x.slug===slug)!;const guide=additionalMarketGuides[m.slug as keyof typeof additionalMarketGuides]||marketGuides[m.slug];return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/><div className="container"><Breadcrumb items={crumbs}/></div><PageHero eyebrow={`MARKET ${m.number} / ${m.name.toUpperCase()}`} title={`Possibilities for ${m.name.toLowerCase()}.`} text={m.intro} image={marketImagePath(m.slug)}/><section className="section detail-body"><div><p className="eyebrow">BUILT AROUND THE APPLICATION</p><h2>Understand the need.<br/>Then shape the answer.</h2><p>{guide.overview}</p><h3>Application areas</h3><ul>{guide.applications.map(a=><li key={a}>{a}</li>)}</ul><p>{m.need}</p><p>Bring dimensions, operating conditions, assembly constraints and the expected service life into your brief. Compare candidate designs using representative samples and agreed acceptance criteria.</p></div><aside className="aside-box"><h3>Ask the right questions.</h3><p>What must the component protect, support or insulate? How will it be installed, transported and recovered?</p><Link href="/contact/">Create your project brief →</Link></aside></section><section className="section tight-top"><div className="focus-grid">{guide.priorities.map(([h,t])=><div key={h}><h3>{h}</h3><p>{t}</p></div>)}</div></section><section className="section tight-top"><div className="section-heading"><h2>Explore product families.</h2><span>{m.products.length} application starting points</span></div><div className="product-grid">{products.filter(p=>marketProductSlugs(m.slug).includes(p.marketSlug)&&(m.slug!=='revegetation-drainage'||isDrainageProduct(p.name))).map(p=><ProductCard key={p.slug} product={p}/>)}</div></section><CTA/></>;}
 if(section==='resources'&&slug==='design-for-reuse'){const article=articles.find(item=>item.slug===slug)!;return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/><div className="container"><Breadcrumb items={crumbs}/></div><ResourceArticleHero category={article.category} title={article.title} intro={article.intro} readMinutes={'readMinutes' in article?article.readMinutes:3} image={article.heroImage} imageAlt={article.heroAlt}/><ReuseGuide/><CTA/></>;}
 if(section==='resources'&&slug==='epp-grade-selection'){const article=articles.find(item=>item.slug===slug)!;return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/><div className="container"><Breadcrumb items={[{name:'Resources',href:'/resources/'},{name:'Buying guide'}]}/></div><ResourceBlogHeader category={article.category} title={article.title} intro={article.intro} readMinutes={'readMinutes' in article?article.readMinutes:3}/><ResourceBlogLayout sections={eppGradeSelectionGuideSections} takeaways={eppGradeSelectionTakeaways}><EppGradeSelectionGuide consider={article.sections[0][1]}/></ResourceBlogLayout><CTA/></>;}
 if(section==='resources'&&slug==='epp-vs-eps-durability-cost-reusability'){const article=articles.find(item=>item.slug===slug)!;return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/><div className="container"><Breadcrumb items={[{name:'Resources',href:'/resources/'},{name:'Buying guide'}]}/></div><ResourceBlogHeader category={article.category} title={article.title} intro={eppVsEpsBlogIntro} readMinutes={'readMinutes' in article?article.readMinutes:3}/><ResourceBlogLayout sections={eppVsEpsGuideSections} takeaways={eppVsEpsTakeaways}><EppVsEpsBlog/></ResourceBlogLayout><CTA/></>;}
 if(section==='resources'&&slug==='ev-battery-packaging-epp-foam'){const article=articles.find(item=>item.slug===slug)!;return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/><div className="container"><Breadcrumb items={[{name:'Resources',href:'/resources/'},{name:'Buying guide'}]}/></div><ResourceBlogHeader category={article.category} title={article.title} intro={evBatteryBlogIntro} readMinutes={'readMinutes' in article?article.readMinutes:3}/><ResourceBlogLayout sections={evBatteryGuideSections} takeaways={evBatteryTakeaways}><EvBatteryPackagingBlog/></ResourceBlogLayout><CTA/></>;}
 if(section==='resources'||section==='about'){const a=[...articles,...resourcePages,...aboutPages].find(x=>x.slug===slug)!;const article=section==='resources'?articles.find(item=>item.slug===slug):undefined;const readMinutes=article&&'readMinutes' in article?article.readMinutes:3;return <><div className="container"><Breadcrumb items={crumbs}/></div>{article?<ResourceArticleHero category={article.category} title={article.title} intro={article.intro} readMinutes={readMinutes} image={article.heroImage} imageAlt={article.heroAlt}/>:<PageHero eyebrow={`${a.category.toUpperCase()} / 3 MIN READ`} title={a.title} text={a.intro}/>}{slug==='standard-catalogue'&&<FormatExplorer/>}<article className={`editorial article-body${article?' resource-article-content':''}`} id={article?'article-content':undefined}>{a.sections.map(([h,t])=><section key={h}><h2>{h}</h2><p>{t}</p></section>)}{"download" in a&&<a className="button" href={String(a.download)} download>Download PDF guide <Icon kind="download"/></a>}{"video" in a&&<div className="park-download"><Film/></div>}<aside className="article-note">This guide provides general design considerations. Confirm application suitability and test requirements with your supplier or technical adviser.</aside><Link className="button" href="/contact/">Turn this into a brief <Icon kind="arrow"/></Link></article><CTA/></>;}
 if(section==='materials'&&slug==='epp-grade-selection'){const material=materials.find(item=>item.slug===slug)!;const article=articles.find(item=>item.slug===slug)!;return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/><div className="container"><Breadcrumb items={crumbs}/></div><ResourceBlogHeader category={article.category} title={material.name} intro={material.text} readMinutes={'readMinutes' in article?article.readMinutes:3}/><ResourceBlogLayout sections={eppGradeSelectionGuideSections} takeaways={eppGradeSelectionTakeaways}><EppGradeSelectionGuide consider={material.consider}/></ResourceBlogLayout><CTA/></>;}
 if(section==='materials'&&slug==='expanded-polypropylene'){const material=materials.find(item=>item.slug===slug)!;return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/><div className="container"><Breadcrumb items={crumbs}/></div><PageHero className="epp-material-hero" eyebrow="MATERIALS / EPP" title="Expanded Polypropylene (EPP)" text={material.text} image="/images/generated/factory-beads.webp" imageAlt="Expanded polypropylene beads beside moulding equipment"/><EppMaterialGuide/><CTA/></>;}
 const v=(section==='materials'?materials:section==='expertise'?[...expertise,customExpertise]:solutions).find(x=>x.slug===slug)!;return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/><div className="container"><Breadcrumb items={crumbs}/></div><PageHero eyebrow={section.toUpperCase()} title={v.name} text={v.text} image={section==='materials'?'technical':undefined}/><section className="section detail-body"><div><p className="eyebrow">A PRACTICAL STARTING POINT</p><h2>{section==='materials'?'Choose around the application.':section==='expertise'?'Connect the process to the purpose.':'Define what a better result means.'}</h2><p>{'consider' in v?String(v.consider):'details' in v?String(v.details):'Start by documenting the existing design, the specific problem and how an improvement will be measured. Include operating conditions, assembly constraints and the intended service life.'}</p><h3>Questions to bring to the conversation</h3><ul><li>What is the application, and which requirements are essential?</li><li>How will the finished component be manufactured and assembled?</li><li>Which conditions should be represented in testing?</li><li>What happens at the end of the useful service life?</li></ul><p>Any performance, food-contact or environmental claim needs evidence for the specific grade and application. Agree the validation and documentation requirements before selecting a final design.</p></div><aside className="aside-box"><Icon kind="layers"/><h3>See the possibilities.</h3><p>Explore product families and industries to build a more specific brief.</p><Link href="/products/">Browse products →</Link><Link href="/markets/">Explore industries →</Link></aside></section><DetailedGuide guide={technicalData.find(g=>g.slug===slug&&g.section===section)}/><CTA/></>;}
