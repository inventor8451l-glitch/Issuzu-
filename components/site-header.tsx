"use client";
import Link from "next/link";
import {useState} from "react";
import {AnimatePresence,motion} from "framer-motion";
const links=[["/","Home"],["/cars","Browse cars"],["/find-car","Find a car"],["/contact","Contact Eve"]];
const phone="+254 706 672784",whatsapp="https://wa.me/254706672784";
export function SiteHeader(){const[open,setOpen]=useState(false);return <header className="site-header"><div className="nav-shell">
<Link href="/" className="brand" aria-label="Isuzu Motors home" onClick={()=>setOpen(false)}><span className="brand-mark"><img src="https://d2ekrm2045sfs2.cloudfront.net/cms/2024/08/15071202/Isuzu-Logo-hIGH-rES.webp" alt="ISUZU"/></span><span className="brand-copy"><strong>MOTORS</strong><small>EAST AFRICA</small></span></Link>
<nav className="desktop-nav" aria-label="Main navigation">{links.slice(1).map(([href,label])=><Link key={href} href={href}>{label}</Link>)}</nav>
<a className="nav-cta liquid-glass" href={whatsapp} target="_blank" rel="noopener noreferrer">Talk to Eve <span>↗</span></a>
<button className={"menu-toggle "+(open?"is-open":"")} type="button" aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open} onClick={()=>setOpen(v=>!v)}><span/><span/></button>
</div>
<AnimatePresence>{open&&<motion.div className="mobile-drawer" initial={{opacity:0,y:-10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}} transition={{duration:.2}}><div className="mobile-drawer-top"><span>EXPLORE ISUZU MOTORS</span><small>EAST AFRICA</small></div>{links.map(([href,label],i)=><Link key={href} href={href} onClick={()=>setOpen(false)}><span>0{i+1}</span>{label}<b>↗</b></Link>)}<a className="drawer-whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp Eve · {phone}</a><a className="drawer-call" href="tel:+254706672784">Call Eve</a></motion.div>}</AnimatePresence>
</header>}
