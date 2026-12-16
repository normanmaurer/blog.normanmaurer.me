import { atomFeed } from '../lib/feed';

// Legacy feed URL from the old site.
export const GET = () => atomFeed('/feed.atom');
