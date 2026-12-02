import type {Metadata} from 'next';
export const metadata:Metadata={title:'EPP Manufacturer in India | PARK Nonwoven',description:'PARK Nonwoven manufactures custom moulded EPP components, protective packaging, trays and insulation in India. Discuss your OEM requirements.',alternates:{canonical:'/'}};
import Home from '../components/Home';
import CompanyPageStructuredData from '../components/CompanyPageStructuredData';
export default function Page(){return <><CompanyPageStructuredData/><Home/></>;}
