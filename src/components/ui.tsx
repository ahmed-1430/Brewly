import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { coffeePhoto } from '@/data/content';
export function Eyebrow({children}:{children:React.ReactNode}){return <p className="eyebrow"><span/>{children}</p>}
export function TextLink({href,children}:{href:string;children:React.ReactNode}){return <Link className="text-link" href={href}>{children}<ArrowUpRight size={18} aria-hidden="true"/></Link>}
export function Photo({className='',priority=false,src=coffeePhoto,alt='Espresso in a dark ceramic cup on a wooden surface'}:{className?:string;priority?:boolean;src?:string;alt?:string}){return <div className={`photo ${className}`}><Image src={src} alt={alt} fill sizes="(max-width: 768px) 100vw, 60vw" priority={priority}/></div>}
export function Invitation(){return <section className="invitation section"><Eyebrow>A moment, made yours</Eyebrow><h2>Stay a little.<br/><em>Savour a lot.</em></h2><TextLink href="/contact">Begin your Brewly experience</TextLink><span className="invitation-mark" aria-hidden="true">B</span></section>}
export function PageIntro({label,title,italic,description}:{label:string;title:string;italic:string;description:string}){return <section className="page-intro section"><Eyebrow>{label}</Eyebrow><h1>{title}<br/><em>{italic}</em></h1><p className="intro-copy">{description}</p></section>}


