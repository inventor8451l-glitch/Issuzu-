import Link from "next/link";
import { VehicleCard } from "@/components/vehicle-card";
import { createClient } from "@/lib/supabase/server";
import type { Vehicle } from "@/lib/vehicles";
import { ScrollReveal } from "@/components/scroll-reveal";
const categories=[["01","SUVs"],["02","Pickups"],["03","Sedans"],["04","Lorries & trucks"],["05","Vans"],["06","Commercial vehicles"]];
export default async function Home(){
 const supabase=await createClient();let vehicles:Vehicle[]=[];
 if(supabase){const{data}=await supabase.from("vehicles").select("id,slug,make,model,trim,year,price_amount,price_currency,country,city,mileage_km,fuel_type,transmission,featured,vehicle_media(public_url,is_cover,sort_order)").eq("listing_status","published").eq("availability_status","available").order("featured",{ascending:false}).limit(6);vehicles=(data??[]) as Vehicle[]}
 return <>
 <section className="hero hero-premium"><div className="hero-image"/><div className="hero-grain"/><div className="page-shell hero-content">
 <div className="hero-kicker"><span/> WELCOME TO ISUZU MOTORS · EAST AFRICA</div><h1>Your next vehicle<br/><em>starts here.</em></h1>
 <p>Meet Eve and the Isuzu Motors team. Explore available vehicles or let us help source the right one for you across East Africa.</p>
 <div className="actions"><Link href="/cars" className="button button-primary">Explore inventory <span>↗</span></Link><Link href="/find-car" className="button button-glass">Find me a vehicle <span>↗</span></Link></div>
 <div className="hero-caption"><span className="live-dot"/> MEET EVE <i/> YOUR VEHICLE SALES CONTACT</div></div><div className="hero-index"><span>01</span><i/> ISUZU MOTORS</div></section>
 <section className="proof-bar"><div><b>01</b><span>Browse real listings</span></div><div><b>02</b><span>Request a vehicle</span></div><div><b>03</b><span>Talk to a real person</span></div><div className="proof-note">A better way to find your next vehicle.</div></section>
 
 <ScrollReveal><section className="inventory-section section"><div className="page-shell"><div className="section-heading"><div><div className="eyebrow dark">HAND-PICKED. READY TO EXPLORE.</div><h2>Featured <em>vehicles.</em></h2></div><Link className="text-link" href="/cars">Explore inventory <span>↗</span></Link></div>
 {vehicles.length?<div className="vehicle-grid">{vehicles.map(vehicle=><VehicleCard key={vehicle.id} vehicle={vehicle}/>)}</div>:<div className="empty empty-premium"><div className="empty-mark">IM</div><div><h3>New arrivals are being prepared.</h3><p>Have a particular make or model in mind? Tell us what you need and we'll help with the search.</p></div><Link href="/find-car" className="button button-dark">Request a vehicle ↗</Link></div>}</div></section></ScrollReveal>

 <ScrollReveal><section className="section page-shell"><div className="section-heading"><div><div className="eyebrow dark">EXPLORE THE MARKETPLACE</div><h2>Choose your <em>category.</em></h2></div><Link className="text-link" href="/cars">View all vehicles <span>↗</span></Link></div>
 <div className="category-grid category-grid-premium">{categories.map(([number,name])=><Link className="category-tile" key={name} href={"/cars?category="+encodeURIComponent(name)}><small>{number}</small><strong>{name}</strong><span>↗</span></Link>)}</div></section></ScrollReveal>

 <ScrollReveal><section className="sourcing sourcing-premium"><div className="page-shell sourcing-content"><div className="eyebrow">YOUR SEARCH. OUR NETWORK.</div><h2>The right vehicle<br/>is worth <em>finding.</em></h2><p>Tell us your preferred make, model, budget and location. We'll review your brief and follow up about suitable sourcing options.</p><Link href="/find-car" className="button button-primary">Start your vehicle request <span>↗</span></Link><div className="sourcing-stamp">SOURCE<br/>SMARTER<span> / EA</span></div></div></section></ScrollReveal>
 <ScrollReveal><section className="section page-shell"><div className="section-heading"><div><div className="eyebrow dark">CLEAR FROM THE FIRST STEP</div><h2>How it <em>works.</em></h2></div></div><div className="process process-premium">{[["01","Discover","Explore available vehicles or send us your requirements."],["02","Enquire","Ask questions and share what matters to you."],["03","Discuss","Our team follows up to discuss price and next steps."],["04","Arrange","Agree on collection or delivery arrangements."]].map(([n,t,d])=><article key={n}><small>{n}</small><h3>{t}</h3><p>{d}</p><span className="process-arrow">↗</span></article>)}</div></section></ScrollReveal>
 <ScrollReveal><section className="eve-section"><div className="page-shell eve-inner"><div className="eve-avatar"><img src="https://d2ol7oe51mr4n9.cloudfront.net/user_3M9HO5HBearXZ2Kq9Ugs1v2iJqh/d38f37d0-fa83-4bd9-a75c-59ec30282c78.png" alt="Eve, Isuzu Motors vehicle sales contact" /></div><div className="eve-copy"><div className="eyebrow">PERSONAL VEHICLE ASSISTANCE</div><h2>Need a hand? <em>Speak with Eve.</em></h2><p>Have a question about a listing or need help finding a particular vehicle? Eve is your point of contact for the next step.</p></div><Link href="/contact" className="button button-light">Talk to the team <span>↗</span></Link></div></section></ScrollReveal>
 </>}
