import type {MetadataRoute} from 'next';
export default function robots():MetadataRoute.Robots{const domain=process.env.NEXT_PUBLIC_SITE_URL;return {rules:{userAgent:'*',allow:'/',disallow:'/api/'},...(domain?{sitemap:new URL('/sitemap.xml',domain).toString()}:{})}}
