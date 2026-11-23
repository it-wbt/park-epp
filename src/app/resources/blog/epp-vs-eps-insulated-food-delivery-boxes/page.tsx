import type {Metadata} from 'next';
import {Breadcrumb} from '../../../../components/shared';
import ResourceBlogHeader from '../../../../components/ResourceBlogHeader';
import ResourceBlogLayout from '../../../../components/ResourceBlogLayout';
import InsulatedFoodTransportBoxesBlog,{foodTransportFaqs,foodTransportGuideSections,foodTransportTakeaways} from '../../../../components/InsulatedFoodTransportBoxesBlog';
import {origin,blogArticles} from '../../../../lib/catalog';

const canonical='/resources/blog/epp-vs-eps-insulated-food-delivery-boxes/';
const siteOrigin=origin.replace(/\/$/,'');
const article=blogArticles.find(item=>item.slug==='epp-vs-eps-insulated-food-delivery-boxes')!;
const title='EPP vs. EPS Insulated Food Delivery Boxes | Park Nonwoven';
const headline='EPP vs. EPS Insulated Food Delivery Boxes: Commercial Buying Guide';
const description='Compare molded EPP vs. EPS insulated food delivery boxes for catering and cold chain: impact durability, washability, foldable logistics, and custom specs.';

export const metadata:Metadata={
  title:{absolute:title},
  description,
  alternates:{canonical},
  openGraph:{title,description,url:canonical,type:'article',images:[{url:article.heroImage,alt:article.heroAlt}]},
};

const structuredData={'@context':'https://schema.org','@graph':[
  {
    '@type':'Article',
    '@id':`${siteOrigin}${canonical}#article`,
    mainEntityOfPage:{'@type':'WebPage','@id':`${siteOrigin}${canonical}`},
    headline,
    description,
    image:[`${siteOrigin}${article.heroImage}`],
    author:{'@type':'Organization',name:'Park Nonwoven',url:`${siteOrigin}/`},
    publisher:{
      '@type':'Organization',
      name:'Park Nonwoven',
      url:`${siteOrigin}/`,
      logo:{'@type':'ImageObject',url:`${siteOrigin}/images/optimized/park-nonwoven-logo-768-65315b4f03.webp`},
    },
    datePublished:'2026-11-23',
    dateModified:'2026-11-23',
  },
  {
    '@type':'BreadcrumbList',
    '@id':`${siteOrigin}${canonical}#breadcrumb`,
    itemListElement:[
      {'@type':'ListItem',position:1,name:'Home',item:`${siteOrigin}/`},
      {'@type':'ListItem',position:2,name:'Resources',item:`${siteOrigin}/resources/`},
      {'@type':'ListItem',position:3,name:headline,item:`${siteOrigin}${canonical}`},
    ],
  },
  {
    '@type':'FAQPage',
    '@id':`${siteOrigin}${canonical}#faq`,
    mainEntity:foodTransportFaqs.map(({question,answer})=>({'@type':'Question',name:question,acceptedAnswer:{'@type':'Answer',text:answer}})),
  },
]};

export default function InsulatedFoodTransportBoxesArticle(){
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData).replace(/</g,'\\u003c')}}/>
    <div className="container"><Breadcrumb items={[{name:'Resources',href:'/resources/'},{name:'Buying guide'}]}/></div>
    <ResourceBlogHeader category={article.category} title={headline} intro={article.bodyIntro} readMinutes={article.readMinutes}/>
    <ResourceBlogLayout sections={foodTransportGuideSections} takeaways={foodTransportTakeaways}>
      <InsulatedFoodTransportBoxesBlog/>
    </ResourceBlogLayout>
  </>;
}
