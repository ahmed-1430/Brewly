import Image from 'next/image';

export default function Brand({ officialLogo = false, tagline = false, sizes = '200px' }: { officialLogo?: boolean; tagline?: boolean; sizes?: string }) {
  if (officialLogo) return <span className="brand-lockup"><span className="brand-art"><Image className="official-logo" src="/brand/brewly-wordmark.png" alt="Brewly" width={1920} height={819} sizes={sizes} /></span>{tagline && <span className="brand-descriptor" aria-hidden="true">COFFEE & SLOW MOMENTS</span>}</span>;
  return <>BREWLY{tagline && <span>A slower kind of coffee</span>}</>;
}


