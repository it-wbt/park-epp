import {organizationId} from './company';

/** Quote-only pages describe the service without inventing commercial offers or reviews. */
export function servicePageSchema({name,description,url,breadcrumb}:{name:string;description:string;url:string;breadcrumb:object}) {
  return {
    '@context':'https://schema.org',
    '@graph':[
      {'@type':'WebPage','@id':`${url}#webpage`,url,name,
        mainEntity:{'@id':`${url}#service`},publisher:{'@id':organizationId}},
      {'@type':'Service','@id':`${url}#service`,name,description,serviceType:name,
        provider:{'@id':organizationId},areaServed:{'@type':'Country',name:'India'},url},
      breadcrumb,
    ],
  };
}
