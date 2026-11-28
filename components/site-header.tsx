import Link from "next/link";
const links=[["/cars","Inventory"],["/find-car","Find a car"],["/contact","Contact"]];
const phone="+254 706 672784";const whatsapp="https://wa.me/254706672784";
export function SiteHeader(){return <header className="site-header"><div className="nav-shell">
<Link href="/" className="brand" aria-label="Isuzu Motors home"><span className="brand-mark"><img src="https://d2ekrm2045sfs2.cloudfront.net/cms/2024/08/15071202/Isuzu-Logo-hIGH-rES.webp" alt="ISUZU" /></span><span className="brand-copy"><strong>MOTORS</strong><small>EAST AFRICA</small></span></Link>
<nav className="desktop-nav" aria-label="Main navigation">{links.map(([href,label])=><Link key={href} href={href}>{label}</Link>)}</nav>
<a className="nav-cta" href={whatsapp} target="_blank" rel="noopener noreferrer">Speak to our team <span>↗</span></a>
<details className="mobile-menu"><summary aria-label="Open menu">☰</summary><nav>{links.map(([href,label])=><Link key={href} href={href}>{label}</Link>)}<a href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp {phone}</a><a href="tel:+254706672784">Call {phone}</a></nav></details>
</div></header>}