import HomeExperience from '@/components/home-experience';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('Not just coffee. A ritual.', 'A celebration of craft, character and moments worth savouring. Discover Brewly’s considered coffee collection and the art of a slower everyday.', '/');

export default function Home() { return <HomeExperience />; }
