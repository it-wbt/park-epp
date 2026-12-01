import StructuredData from './StructuredData';
import {companyUrl,organizationId} from '../lib/company';

export default function CompanyPageStructuredData({about=false}:{about?:boolean}) {
  const url=about?`${companyUrl}about/`:companyUrl;
  return <StructuredData data={{
    '@context':'https://schema.org',
    '@type':about?'AboutPage':'WebPage',
    '@id':`${url}#webpage`,url,
    name:about?'About Park Nonwoven Pvt. Ltd.':'Park Nonwoven Pvt. Ltd.',
    mainEntity:{'@id':organizationId},
    publisher:{'@id':organizationId},
  }}/>;
}
