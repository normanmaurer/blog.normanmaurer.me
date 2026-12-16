import { atomFeed } from '../lib/feed';

export const GET = () => atomFeed('/blog.atom');
