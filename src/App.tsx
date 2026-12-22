import {useEffect,useState} from 'react';
import {Link,NavLink,Route,Routes,useLocation} from 'react-router-dom';
import { Menu, X,  } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import * as P from './pages';
import {nav} from './data/site';
import {company} from './data/company';
import {businesses} from './data/businesses'
export default function App(){const[open,set]=useState(false),{pathname,hash}=useLocation()
useEffect(()=>{set(false);const el=hash&&document.getElementById(hash.slice(1));el?el.scrollIntoView():scrollTo(0,0)},[pathname,hash])
const links=nav.map(([to,n])=><div key={to} className="relative group"><NavLink to={to} className={({isActive})=>'block py-2 border-b-2 '+(isActive?'border-gold':'border-transparent')}>{n}</NavLink>{to==='/businesses'&&<div className="hidden xl:group-hover:block xl:group-focus-within:block absolute top-full bg-white shadow-lg w-72 p-3">{businesses.map(b=><Link key={b.id} className="block py-2" to={'/businesses#'+b.id}>{b.name}</Link>)}</div>}</div>)
return <><div className="bg-coal text-stone text-xs"><div className="wrap py-2 flex flex-wrap gap-x-6 gap-y-1"><a href={'mailto:'+company.email}>{company.email}</a><a href="tel:+919413056500">{company.phones[0]}</a><span>{company.city}</span><Link className="ml-auto" to="/contact">Business Enquiry</Link></div></div>
<header className="sticky top-0 z-20 bg-white border-b border-stone"><div className="wrap flex items-center justify-between py-2 !max-w-7xl"><Link to="/" className="flex items-center gap-2 font-serif font-bold text-forest"><img src="/assets/branding/group.webp" alt="SME Group logo" className="w-14"/>SME GROUP</Link>
<nav className="hidden xl:flex gap-5 text-sm">{links}</nav><Link className="btn hidden xl:block text-sm" to="/contact">Business Enquiry</Link><button className="xl:hidden p-2" aria-label="Menu" aria-expanded={open} onClick={()=>set(!open)}>{open?<X/>:<Menu/>}</button></div>{open&&<nav className="xl:hidden wrap pb-4">{links}</nav>}</header>
<main><Routes><Route path="/" element={<P.Home/>}/><Route path="/about" element={<P.About/>}/><Route path="/businesses" element={<P.Businesses/>}/><Route path="/products" element={<P.Products/>}/><Route path="/infrastructure" element={<P.Infrastructure/>}/><Route path="/branches" element={<P.Branches/>}/><Route path="/faqs" element={<P.Faqs/>}/><Route path="/contact" element={<P.Contact/>}/><Route path="*" element={<div className="wrap py-20"><h1>Page not found</h1><Link to="/">Go to the home page</Link></div>}/></Routes></main>
<footer className="bg-forest text-stone mt-10"><div className="wrap py-10 grid md:grid-cols-3 gap-8"><p><b className="font-serif">SME GROUP</b><br/>Mining, infrastructure, mineral processing, trading and export.</p><nav>{nav.map(([to,n])=><Link className="block" key={to} to={to}>{n}</Link>)}</nav><address className="not-italic">{company.address}<br/>{company.phones.join(', ')}<br/>{company.email}</address></div></footer><a
  href="https://wa.me/919413056500"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Chat with SME Group on WhatsApp"
  className="fixed bottom-6 right-6 z-50 flex items-center justify-center
             w-14 h-14 rounded-full bg-[#25D366] text-white
             shadow-lg hover:bg-[#1ebe5d] hover:scale-110
             transition-all duration-300"
>
  <FaWhatsapp size={32} />
</a></>}
