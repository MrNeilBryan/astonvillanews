import { formatDistanceToNow } from 'date-fns';
import { ExternalLink, Clock, Newspaper, Image as ImageIcon } from 'lucide-react';
import type { NewsItem } from '@/lib/getNews';

interface NewsCardProps {
    item: NewsItem;
}

export function NewsCard({ item }: NewsCardProps) {
    // Parse date safely
    let timeAgo = '';
    try {
        timeAgo = formatDistanceToNow(new Date(item.pubDate), { addSuffix: true });
    } catch (e) {
        timeAgo = item.pubDate;
    }

    // Source is now always a string from our getNews transformation
    const sourceName = item.source || 'News';

    // Remove the source from the title if it's duplicated (Google News often does "Title - Source")
    const cleanTitle = item.title.replace(new RegExp(` - ${sourceName}$`), '');

    return (
        <article className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:border-[#670E36]/30 hover:shadow-lg hover:shadow-[#670E36]/5">
            {/* Image Section */}
            <div className="relative h-48 w-full overflow-hidden bg-gray-100">
                {item.image ? (
                    <img
                        src={item.image}
                        alt={cleanTitle}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => {
                            // Fallback if image fails to load
                            e.currentTarget.style.display = 'none';
                            e.currentTarget.nextElementSibling?.classList.remove('hidden');
                        }}
                    />
                ) : null}

                {/* Fallback pattern when no image or image error */}
                <div className={`${item.image ? 'hidden' : 'flex'} h-full w-full flex-col items-center justify-center bg-gray-100 p-4 text-center`}>
                    <ImageIcon className="mb-2 h-8 w-8 text-gray-300" />
                    <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Villa News</span>
                </div>
            </div>

            <div className="flex flex-1 flex-col p-5">
                <div className="mb-4 flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center gap-1.5">
                        <Newspaper className="h-3 w-3 text-[#670E36]" />
                        <span className="uppercase tracking-wider font-semibold text-[#670E36] line-clamp-1 max-w-[100px]">{sourceName}</span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                        <Clock className="h-3 w-3" />
                        <span>{timeAgo}</span>
                    </div>
                </div>

                <h2 className="mb-3 font-bold text-lg leading-tight text-black group-hover:text-[#670E36] transition-colors">
                    <a href={item.link} target="_blank" rel="noopener noreferrer" className="focus:outline-none">
                        <span className="absolute inset-0" aria-hidden="true" />
                        {cleanTitle}
                    </a>
                </h2>

                <p className="line-clamp-3 text-sm text-gray-600 mb-4">
                    {item.contentSnippet?.replace(/<[^>]*>/g, '') || 'Click to read more...'}
                </p>

                <div className="mt-auto flex items-center text-xs font-medium text-[#670E36]">
                    <span className="flex items-center gap-1 rounded-full bg-[#95BFE5]/20 px-3 py-1 text-[#670E36] group-hover:bg-[#95BFE5]/30 transition-colors">
                        Read Article <ExternalLink className="h-3 w-3" />
                    </span>
                </div>
            </div>
        </article>
    );
}
