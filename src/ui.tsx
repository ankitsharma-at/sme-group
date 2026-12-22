import {useState,ReactNode} from 'react';import {Link,useLocation} from 'react-router-dom'
export function Photo({src,label,className='aspect-video'}:{src:string,label:string,className?:string}){
const[bad,set]=useState(false)
return bad?<div className={'bg-coal text-stone/70 grid place-items-center text-sm p-4 '+className}>Photo to be added: {label}</div>:<img src={src} alt={label} loading="lazy" onError={()=>set(true)} className={'w-full object-cover '+className}/>}
export function Side({title,links,children}:{title:string,links:string[][],children:ReactNode}){
const{hash}=useLocation()
const list=links.map(([id,n])=><Link key={id} to={'#'+id} className={'block py-2 pl-3 border-l-2 '+(hash==='#'+id?'border-gold font-bold':'border-stone')}>{n}</Link>)
return <div className="wrap py-12 md:grid md:grid-cols-[14rem_1fr] gap-10"><aside><details className="md:hidden mb-6"><summary className="font-bold">{title} menu</summary>{list}</details><nav aria-label={title} className="hidden md:block sticky top-28">{list}</nav></aside><div className="space-y-14"><h1>{title}</h1>{children}</div></div>}
