export const companyUrl='https://www.parknonwoven-epp.com/';
export const organizationId=`${companyUrl}#organization`;
export const companyIdentity='Park Nonwoven Pvt. Ltd. | Manufacturing Plant: Panipat, Haryana, India | PAN India OEM & Bulk Supply';

const address={
  '@type':'PostalAddress',
  addressLocality:'Panipat',
  addressRegion:'Haryana',
  addressCountry:'IN',
};

/** A manufacturer is represented by its Organization, not an invented Schema.org type. */
export const organizationSchema={
  '@context':'https://schema.org',
  '@type':'Organization',
  '@id':organizationId,
  name:'Park Nonwoven Pvt. Ltd.',
  alternateName:['Park Nonwoven','Park Non Woven','ParkNonwoven EPP'],
  url:companyUrl,
  description:'EPP manufacturer in Panipat, Haryana, India, supplying OEM and bulk industrial applications across India.',
  logo:`${companyUrl}images/park-nonwoven-logo.png`,
  email:'sales@parknonwoven.com',
  address,
  location:{'@type':'Place',name:'Manufacturing Plant: Panipat, Haryana, India',address},
  areaServed:{'@type':'Country',name:'India'},
  sameAs:['https://www.parknonwoven.com/','https://www.parknonwoven-filtration.com/'],
};
