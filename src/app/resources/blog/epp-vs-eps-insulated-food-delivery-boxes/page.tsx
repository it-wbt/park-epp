import type {Metadata} from 'next';
import {Breadcrumb} from '../../../../components/shared';
import ResourceBlogHeader from '../../../../components/ResourceBlogHeader';
import ResourceBlogLayout from '../../../../components/ResourceBlogLayout';
import InsulatedFoodTransportBoxesBlog,{foodTransportFaqs,foodTransportGuideSections,foodTransportTakeaways} from '../../../../components/InsulatedFoodTransportBoxesBlog';
import {origin,blogArticles} from '../../../../lib/catalog';

const canonical='/resources/blog/epp-vs-eps-insulated-food-delivery-boxes/';
const siteOrigin=origin.replace(/\/$/,'');
const article=blogArticles.find(item=>item.slug==='epp-vs-eps-insulated-food-delivery-boxes')!;
const title='EPP vs EPS: Insulated & Foldable Food Transport Boxes';
const description='Compare EPP vs EPS (Thermocol) for insulated food delivery boxes, insulated EPP food transport boxes, and foldable cold chain carriers. Reusable, hygienic & lightweight.';

export const metadata:Metadata={
  title:{absolute:title},
  description,
  alternates:{canonical},
  openGraph:{title,description,url:canonical,type:'article',images:[{url:article.heroImage,alt:article.heroAlt}]},
};

const faqSchema={'@context':'https://schema.org','@type':'FAQPage',mainEntity:foodTransportFaqs.map(({question,answer})=>({'@type':'Question',name:question,acceptedAnswer:{'@type':'Answer',text:answer}}))};
const breadcrumbSchema={'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[
  {'@type':'ListItem',position:1,name:'Home',item:siteOrigin},
  {'@type':'ListItem',position:2,name:'Resources',item:`${siteOrigin}/resources/`},
  {'@type':'ListItem',position:3,name:title,item:`${siteOrigin}${canonical}`},
]};

export default function InsulatedFoodTransportBoxesArticle(){
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faqSchema).replace(/</g,'\\u003c')}}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumbSchema).replace(/</g,'\\u003c')}}/>
    <div className="container"><Breadcrumb items={[{name:'Resources',href:'/resources/'},{name:'Buying guide'}]}/></div>
    <ResourceBlogHeader category={article.category} title="EPP vs. EPS: Insulated & Foldable Boxes for Commercial Food Transport & Cold Chain" intro={article.bodyIntro} readMinutes={article.readMinutes}/>
    <ResourceBlogLayout sections={foodTransportGuideSections} takeaways={foodTransportTakeaways}>
      <InsulatedFoodTransportBoxesBlog/>
    </ResourceBlogLayout>
  </>;
}
