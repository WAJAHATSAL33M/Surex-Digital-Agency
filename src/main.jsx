import React,{useState,useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import * as Pages from './Pages.jsx';
import './style.css';

const services=[['content-writing','Content Writing'],['video-editing','Video Editing'],['voice-over','Voice Over'],['graphic-design','Graphic Design'],['web-development','Web Development'],['app-development','App Development']];
const agency=[['about','About'],['work','Portfolio'],['process','Our Process'],['pricing','Pricing']];
const resources=[['faq','FAQ'],['contact','Contact'],['privacy','Privacy']];
const routes={index:['Home',Pages.IndexPage],services:['Services',Pages.ServicesPage],...Object.fromEntries([...services,...agency,...resources].map(([slug,label])=>[slug,[label,Pages[slug.split('-').map(x=>x[0].toUpperCase()+x.slice(1)).join('')+'Page']]]))};
function routeKey(){return decodeURIComponent(location.pathname).replace(/^\/|\/$/g,'').replace(/\.html$/,'')||'index'}
function pathFor(slug){return slug==='index'?'/':'/'+slug+'.html'}
function Links({items}){return items.map(([slug,label])=><a key={slug} href={pathFor(slug)}>{label}</a>)}
function Header({route}){
 const [open,setOpen]=useState(false);
 useEffect(()=>setOpen(false),[route]);
 return <header><div className="nav wrap"><a href="/" aria-label="SUREX home"><img className="logo" src="/assets/logo.svg" alt="SUREX Digital Agency"/></a><button type="button" className="menu" aria-expanded={open} aria-controls="navigation" onClick={()=>setOpen(!open)}>Menu</button><nav id="navigation" className={open?'open':''}>{[['index','Home'],['services','Services'],['work','Work'],['about','About'],['pricing','Pricing'],['contact','Contact']].map(([slug,label])=><a key={slug} href={pathFor(slug)} aria-current={route===slug?'page':undefined}>{label}</a>)}</nav><a className="btn" href="/contact.html">Start a project</a></div></header>
}
function Footer(){return <footer><div className="wrap"><div className="foot"><div><img className="logo" src="/assets/logo.svg" alt="SUREX Digital Agency"/><p>Creative ideas. Digital execution. Independent agency for businesses and creators.</p></div><div><strong>Services</strong><Links items={services}/></div><div><strong>Agency</strong><Links items={agency}/></div><div><strong>Resources</strong><Links items={resources}/><a href="/assets/logo.svg" download>Download logo</a></div></div><div className="copyright">© 2026 SUREX DIGITAL AGENCY. All rights reserved.</div></div></footer>}
function App(){
 const [route,setRoute]=useState(routeKey);
 useEffect(()=>{const pop=()=>setRoute(routeKey());window.addEventListener('popstate',pop);return()=>window.removeEventListener('popstate',pop)},[]);
 useEffect(()=>{document.title=(routes[route]?.[0]||'Page not found')+' | SUREX Digital Agency';window.scrollTo(0,0)},[route]);
 const Page=routes[route]?.[1];
 function navigate(event){const a=event.target.closest('a[href]');if(!a||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.altKey||event.shiftKey||a.hasAttribute('download')||a.target)return;const url=new URL(a.href,location.href);if(url.origin!==location.origin)return;const slug=url.pathname.replace(/^\/|\/$/g,'').replace(/\.html$/,'')||'index';if(!routes[slug])return;event.preventDefault();history.pushState({},'',url.pathname+url.search+url.hash);setRoute(slug);}
 return <div onClick={navigate}><Header route={route}/><main>{Page?<Page/>:<section className="section wrap"><h1>Page not found</h1><a href="/" className="btn">Back to home</a></section>}</main><Footer/></div>
}
createRoot(document.getElementById('root')).render(<App/>);
