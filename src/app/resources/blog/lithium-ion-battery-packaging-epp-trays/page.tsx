import type {Metadata} from 'next';
import {Breadcrumb} from '../../../../components/shared';
import ResourceBlogHeader from '../../../../components/ResourceBlogHeader';
import ResourceBlogLayout from '../../../../components/ResourceBlogLayout';
import LithiumIonBatteryPackagingBlog,{lithiumBatteryFaqs,lithiumBatteryGuideSections,lithiumBatteryTakeaways} from '../../../../components/LithiumIonBatteryPackagingBlog';
import {origin,blogArticles} from '../../../../lib/catalog';
import StructuredData from '../../../../components/StructuredData';
import {faqSchema as buildFaqSchema} from '../../../../lib/faq-schema';
import {organizationId} from '../../../../lib/company';

const canonical='/resources/blog/lithium-ion-battery-packaging-epp-trays/';
const siteOrigin=origin.replace(/\/$/,'');
const article=blogArticles.find(item=>item.slug==='lithium-ion-battery-packaging-epp-trays')!;
const title='Lithium-Ion Battery Packaging: EPP Cell & Pack Trays | PARK';
const headline='Lithium-Ion Battery Packaging: How to Package Cells & Modules Safely with Molded EPP Trays';
const description='Custom EPP trays for lithium-ion battery cell & module packaging by PARK Nonwoven — lightweight shock absorption, thermal protection (-40°C to +110°C), and ISO 9001:2015 quality.';

export const metadata:Metadata={
  title:{absolute:title},
  description,
  alternates:{canonical},
  openGraph:{title,description,url:canonical,type:'article',images:[{url:'/images/lithium-ion-battery-returnable-epp-packaging.webp',alt:'Molded EPP dunnage trays for lithium-ion battery handling'}]},
};

const faqSchema=buildFaqSchema(lithiumBatteryFaqs,`${siteOrigin}${canonical}#faq`);
const articleSchema={
  '@context':'https://schema.org','@type':'Article','@id':`${siteOrigin}${canonical}#article`,
  headline,description,
  mainEntityOfPage:{'@type':'WebPage','@id':`${siteOrigin}${canonical}`},
  author:{'@id':organizationId},publisher:{'@id':organizationId},
  image:[`${siteOrigin}${article.heroImage}`],dateModified:'2026-12-01',
  about:[{'@type':'Thing',name:'Expanded polypropylene (EPP) battery trays'},{'@type':'Thing',name:'Lithium-ion battery packaging'}],
};
const breadcrumbSchema={'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[
  {'@type':'ListItem',position:1,name:'Home',item:siteOrigin},
  {'@type':'ListItem',position:2,name:'Resources',item:`${siteOrigin}/resources/`},
  {'@type':'ListItem',position:3,name:'Lithium-Ion Battery Packaging: How to Package Cells & Modules Safely with Molded EPP Trays',item:`${siteOrigin}${canonical}`},
]};

export default function LithiumBatteryPackagingArticle(){
  return <>
    <StructuredData data={articleSchema}/>
    <StructuredData data={faqSchema}/>
    <StructuredData data={breadcrumbSchema}/>
    <div className="container"><Breadcrumb items={[{name:'Resources',href:'/resources/'},{name:'Buying guide'}]}/></div>
    <ResourceBlogHeader category={article.category} title={headline} intro={article.bodyIntro} readMinutes={article.readMinutes}/>
    <ResourceBlogLayout sections={lithiumBatteryGuideSections} takeaways={lithiumBatteryTakeaways}>
      <LithiumIonBatteryPackagingBlog/>
    </ResourceBlogLayout>
  </>;
}
