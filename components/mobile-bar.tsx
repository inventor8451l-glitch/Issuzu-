"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
const items=[["/","Home","⌂"],["/cars","Cars","▦"],["/find-car","Find","＋"],["/contact","Contact","✆"]];
export function MobileBar(){const path=usePathname();return <nav className="mobile-bottom-nav" aria-label="Quick navigation">{items.map(([href,label,icon])=><Link key={href} href={href} className={path===href?"active":""}><span>{icon}</span><small>{label}</small></Link>)}</nav>}
