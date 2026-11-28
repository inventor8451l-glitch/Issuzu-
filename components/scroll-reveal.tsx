"use client";
import {motion,useReducedMotion} from "framer-motion";
import type {ReactNode} from "react";
export function ScrollReveal({children,className=""}:{children:ReactNode;className?:string}){const reduce=useReducedMotion();return <motion.div className={className} initial={reduce?false:{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.14}} transition={{duration:.55,ease:[.22,1,.36,1]}}>{children}</motion.div>}
