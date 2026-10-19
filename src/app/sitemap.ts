import type {MetadataRoute} from 'next';
import {navigation} from '@/data/content';
export default function sitemap():MetadataRoute.Sitemap{const domain=process.env.NEXT_PUBLIC_SITE_URL;return domain?navigation.map(item=>({url:new URL(item.href,domain).toString()})):[]}
