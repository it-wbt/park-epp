import BrochureFeature from '../../components/BrochureFeature';
import HomeContact from '../../components/HomeContact';
import Technology from '../../components/Technology';
import AboutCompany from '../../components/AboutCompany';
import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {Breadcrumb,CTA,PageHero} from '../../components/shared';
import {Catalogue,Icon} from '../../components/ui';
import {markets,materials,expertise,solutions} from '../../lib/catalog';
import {IndustryIndex} from '../../components/IndustryDetail';
import ResourcesIndex from '../../components/ResourcesIndex';
import EngineeringSeoAppendix from '../../components/EngineeringSeoAppendix';
const intro:Record<string,[string,string,string]>={products:['THE PRODUCT EXPLORER','EPP foam packaging and OEM components.','Source custom EPP foam packaging, trays, boxes and moulded OEM components. Compare formats by application, then share dimensions and bulk quantities with PARK for a quote.'],markets:['APPLICATIONS THAT SHAPE OUR THINKING','Different industries. Shared possibilities.','Explore Sports, Leisure & Early Childhood, Logistics & Material Handling, HVAC and Automotive, with product families and practical design considerations for each industry.'],materials:['A FOUNDATION FOR EVERY DESIGN','EPP materials and grade selection.','Browse expanded polypropylene (EPP) material guidance, EPP foam properties, grade selection and circular material options for moulded components and packaging.'],expertise:['FROM CONCEPT TO COMPONENT','Make every design decision count.','Explore EPP moulding, custom component development and manufacturing routes that connect an application brief to a finished part.'],solutions:['START WITH THE CHALLENGE','What does your product need to do?','A useful solution starts with a specific question. Explore the design challenges behind protection, thermal control, presentation and weight.'],resources:['THE KNOWLEDGE LIBRARY','A clearer view. A better brief.','Original practical guides to EPP material selection, packaging development, reusable packaging and the questions worth asking.'],about:['ABOUT PARK GROUP','Material innovation. Built on experience.','Park Nonwoven (Est. 1997): Leading custom EPP foam & packaging manufacturer with 12+ manufacturing plants and global export support. In-house CAD, tooling & lab testing. Request a quote.'],contact:['YOUR NEXT STEP','Let’s start with your challenge.','Send your EPP product requirements directly to our team.'],privacy:['PRIVACY & TRANSPARENCY','How we handle your information.','A plain-language overview of how this website handles information.']};
export function generateStaticParams(){return Object.keys(intro).map(section=>({section}));}
export const dynamicParams=false;
const descriptionOverrides:Record<string,string>={
 products:'EPP box manufacturer and supplier for custom foam packaging, trays and OEM components. Compare formats and request a bulk manufacturing quote from PARK.',
 markets:'Explore EPP applications in logistics, automotive, HVAC, sports and leisure. Compare product families and discuss your requirements with PARK.',
 about:'Learn about PARK Group, founded in 1997, and its EPP packaging, components and insulation for industrial buyers and cold chain suppliers.',
 contact:'Contact PARK Nonwoven, an EPP insulated box supplier in India, for custom moulded components and packaging. Share dimensions, application and quantity.',
 privacy:'Read how PARK Nonwoven handles website enquiries, contact information and chatbot messages, including how your data is used to respond to requests.',
};
const titleOverrides:Record<string,string>={
 products:'EPP Foam Packaging & OEM Components',
 markets:'EPP Applications & Industries',
 materials:'Expanded Polypropylene Materials & Grades',
 expertise:'EPP Moulding & Component Manufacturing',
 contact:'EPP Insulated Box Supplier in India | Contact PARK',
 about:'About PARK Nonwoven | EPP Packaging Manufacturing',
};
export async function generateMetadata({params}:{params:Promise<{section:string}>}):Promise<Metadata>{
 const {section}=await params;
 const v=intro[section];
 const title=titleOverrides[section]||v?.[1]||'Explore';
 return {title:section==='about'||section==='contact'?{absolute:title}:title,description:descriptionOverrides[section]||v?.[2],alternates:{canonical:`/${section}/`}};
}
export default async function Section({params}:{params:Promise<{section:string}>}){const {section}=await params;const info=intro[section];if(!info)notFound();if(section==='about')return <AboutCompany/>;if(section==='expertise')return <Technology/>;if(section==='contact')return <HomeContact standalone/>;return <><div className="container"><Breadcrumb items={[{name:section.charAt(0).toUpperCase()+section.slice(1)}]}/></div><PageHero eyebrow={info[0]} title={info[1]} text={info[2]} image={section==='expertise'?'technical':undefined}/><section className="section index-content">
 {section==='products'&&<><p><a href="/brochures/park-group-brochure.pdf" target="_blank" rel="noopener noreferrer" className="text-link">View PARK Group brochure (PDF) <Icon kind="arrow"/></a></p><Catalogue/></>}
 {section==='markets'&&<IndustryIndex/>}
 {['materials','expertise','solutions'].includes(section)&&<div className="index-grid">{(section==='materials'?materials:section==='expertise'?expertise:solutions).map((v,i)=><Link href={`/${section}/${v.slug}/`} key={v.slug}><span className="index-number">{String(i+1).padStart(2,'0')}</span><Icon kind={section==='materials'?'layers':section==='expertise'?'box':'leaf'}/><h2>{v.name}</h2><p>{v.text}</p><span>Discover more →</span></Link>)}</div>}
 {section==='resources'&&<ResourcesIndex/>}

 {section==='privacy'&&<div className="editorial"><h2>Project enquiry form</h2><p>When you submit an enquiry through an EPP form, your contact details and project information are saved to PARK’s Google Sheet and sent to the PARK team by FormSubmit. Enquiry records include the website, page, product or application, and requirements when provided. Completed chatbot enquiries are handled the same way. Chatbot messages are also stored in the Sheet’s Chat Logs tab with the session, website, speaker and message. PARK uses these details to respond to enquiries. Please avoid submitting confidential drawings or sensitive personal information.</p><h2>Browsing</h2><p>This website uses a Google tag for Google Ads and Google Analytics to measure advertising performance and website activity. Google may use cookies or similar technologies for this measurement. The hosting provider may process standard technical request information to deliver the website and manage access.</p><h2>Illustrative content</h2><p>This website presents illustrative product families. Images are AI-generated illustrations of generic industrial applications. No affiliation with another manufacturer is implied. Product specifications, availability, regulatory suitability and commercial terms require confirmation from a real supplier.</p><h2>Contact details</h2><p>For enquiries about this website or project information, contact sales@parknonwoven.com.</p></div>}
 </section>{section==='resources'&&<BrochureFeature headingId="resources-brochure-title"/>}{!['contact','privacy'].includes(section)&&<CTA/>}{['markets','materials','products','solutions'].includes(section)&&<EngineeringSeoAppendix page={`${section}-index`}/>}</>;}
