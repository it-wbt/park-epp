import type {Metadata} from 'next';
import EppTakeawayBoxesBlog, {EppTakeawayBoxesHero} from '../../../../components/EppTakeawayBoxesBlog';
import ResourceBlogHeader from '../../../../components/ResourceBlogHeader';
import ResourceBlogLayout from '../../../../components/ResourceBlogLayout';
import StructuredData from '../../../../components/StructuredData';
import {Breadcrumb} from '../../../../components/shared';
import {origin} from '../../../../lib/catalog';
import {organizationId} from '../../../../lib/company';
import {eppTakeawayArticle as article, eppTakeawayDescription as articleDescription, eppTakeawayFaqs, eppTakeawaySections, eppTakeawayTakeaways} from '../../../../lib/epp-takeaway-boxes-guide';
import {faqSchema} from '../../../../lib/faq-schema';

const title = 'EPP Food Boxes & Insulated Containers: B2B Guide | PARK';
const description = 'Specify EPP food boxes and insulated containers for takeaway and catering fleets. Compare materials, plan return routes and prepare a bulk quote brief.';
const siteOrigin = origin.replace(/\/$/,'');
const articleUrl = `${siteOrigin}${article.href}`;

export const metadata: Metadata = {
  title:{absolute:title},
  description,
  alternates:{canonical:article.href},
  openGraph:{title,description,url:article.href,type:'article',images:[{url:article.heroImage,alt:article.heroAlt,width:article.heroWidth,height:article.heroHeight}]},
};

const articleSchema = {
  '@context':'https://schema.org',
  '@type':'Article',
  '@id':`${articleUrl}#article`,
  mainEntityOfPage:{'@type':'WebPage','@id':articleUrl},
  headline:article.title,
  description:articleDescription,
  image:[`${siteOrigin}${article.heroImage}`],
  author:{'@id':organizationId},
  publisher:{'@id':organizationId},
  datePublished:'2026-12-21',
  dateModified:'2026-12-21',
};

const breadcrumbSchema = {
  '@context':'https://schema.org',
  '@type':'BreadcrumbList',
  itemListElement:[
    {'@type':'ListItem',position:1,name:'Home',item:`${siteOrigin}/`},
    {'@type':'ListItem',position:2,name:'Resources',item:`${siteOrigin}/resources/`},
    {'@type':'ListItem',position:3,name:article.title,item:articleUrl},
  ],
};

export default function EppTakeawayBoxesArticle() {
  return <>
    <StructuredData data={articleSchema}/>
    <StructuredData data={faqSchema(eppTakeawayFaqs,`${articleUrl}#faqs`)}/>
    <StructuredData data={breadcrumbSchema}/>
    <div className="container"><Breadcrumb items={[{name:'Resources',href:'/resources/'},{name:'Buying guide'}]}/></div>
    <ResourceBlogHeader category={article.category} title={article.title} intro={article.bodyIntro} readMinutes={article.readMinutes}/>
    <ResourceBlogLayout sections={eppTakeawaySections} takeaways={eppTakeawayTakeaways} beforeTakeaways={<EppTakeawayBoxesHero/>} takeawaysHeading="Key Engineering Takeaways" takeawaysAsList>
      <EppTakeawayBoxesBlog/>
    </ResourceBlogLayout>
  </>;
}
