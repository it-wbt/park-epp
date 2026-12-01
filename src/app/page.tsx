import type {Metadata} from 'next';
export const metadata:Metadata={title:'EPP Manufacturer in India | PARK Nonwoven',description:'PARK Nonwoven is an EPP manufacturer and supplier in India, developing custom moulded EPP components, protective packaging, trays, insulation and reusable formats.',alternates:{canonical:'/'}};
import Home from '../components/Home';
import CompanyPageStructuredData from '../components/CompanyPageStructuredData';
export default function Page(){return <><CompanyPageStructuredData/><Home/></>;}
