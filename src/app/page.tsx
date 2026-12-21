import type {Metadata} from 'next';
export const metadata:Metadata={title:'EPP Foam Manufacturer in India | PARK Nonwoven',description:'PARK Nonwoven is an EPP foam manufacturer in India for custom moulded components, protective packaging, trays and insulation. Discuss your OEM needs.',alternates:{canonical:'/'}};
import Home from '../components/Home';
import CompanyPageStructuredData from '../components/CompanyPageStructuredData';
export default function Page(){return <><CompanyPageStructuredData/><Home/></>;}
