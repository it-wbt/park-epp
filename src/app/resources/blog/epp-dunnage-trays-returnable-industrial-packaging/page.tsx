import type {Metadata} from 'next';
import {Breadcrumb} from '../../../../components/shared';
import ResourceBlogHeader from '../../../../components/ResourceBlogHeader';
import ResourceBlogLayout from '../../../../components/ResourceBlogLayout';
import EppDunnageTraysBlog from '../../../../components/EppDunnageTraysBlog';
import {eppDunnageArticle as article,eppDunnageDescription as description,eppDunnageSections,eppDunnageTakeaways,eppDunnageFaqs} from '../../../../lib/epp-dunnage-guide';
import {origin} from '../../../../lib/catalog';

const siteOrigin=origin.replace(/\/$/,'');
const title='EPP Trays & Custom Dunnage Boxes in India | PARK Nonwoven';
export const metadata:Metadata={
  title:{absolute:title},description,
  alternates:{canonical:article.href},
  openGraph:{title,description,url:article.href,type:'article',images:[{url:article.heroImage,alt:article.heroAlt}]},
};

const structuredData={'@context':'https://schema.org','@graph':[
  {'@type':'Article','@id':`${siteOrigin}${article.href}#article`,headline:article.title,description,
    mainEntityOfPage:{'@type':'WebPage','@id':`${siteOrigin}${article.href}`},
    image:[`${siteOrigin}${article.heroImage}`],
    author:{'@type':'Organization',name:'PARK Nonwoven',url:`${siteOrigin}/`},
    publisher:{'@id':`${siteOrigin}/#organization`},datePublished:'2026-12-01',dateModified:'2026-12-01'},
  {'@type':'BreadcrumbList',itemListElement:[
    {'@type':'ListItem',position:1,name:'Home',item:`${siteOrigin}/`},
    {'@type':'ListItem',position:2,name:'Resources',item:`${siteOrigin}/resources/`},
    {'@type':'ListItem',position:3,name:article.title,item:`${siteOrigin}${article.href}`},
  ]},
  {'@type':'FAQPage','@id':`${siteOrigin}${article.href}#faq`,mainEntity:eppDunnageFaqs.map(({question,answer})=>({'@type':'Question',name:question,acceptedAnswer:{'@type':'Answer',text:answer}}))},
]};

export default function EppDunnageTraysArticle() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData).replace(/</g,'\\u003c')}}/>
    <div className="container"><Breadcrumb items={[{name:'Resources',href:'/resources/'},{name:'Buying guide'}]}/></div>
    <ResourceBlogHeader category={article.category} title={article.title} intro={article.bodyIntro} readMinutes={article.readMinutes}/>
    <ResourceBlogLayout sections={eppDunnageSections} takeaways={eppDunnageTakeaways} takeawaysHeading="Key Engineering Takeaways"><EppDunnageTraysBlog/></ResourceBlogLayout>
  </>;
}
