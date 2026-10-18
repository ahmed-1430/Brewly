import type { Metadata } from 'next';
export function pageMetadata(title:string, description:string, path:string):Metadata {
 const domain=process.env.NEXT_PUBLIC_SITE_URL;
 return {title,description,alternates:domain?{canonical:new URL(path,domain).toString()}:undefined,openGraph:{title:`${title} | Brewly`,description,type:'website'},twitter:{card:'summary_large_image',title,description}};
}
