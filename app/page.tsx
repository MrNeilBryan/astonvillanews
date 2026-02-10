import { getVillaNews, NewsItem } from '@/lib/getNews';
import { NewsCard } from '@/components/NewsCard';
import { RefreshCw } from 'lucide-react';

export const revalidate = 300; // Revalidate every 5 minutes

export default async function Home() {
  const news = await getVillaNews();

  return (
    <main className="min-h-screen bg-white text-black">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur-xl">
        <div className="container mx-auto flex items-center justify-between px-4 py-4 md:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#670E36] shadow-md shadow-[#670E36]/20">
              <span className="font-serif text-xl font-black text-[#95BFE5]">AV</span>
            </div>
            <h1 className="hidden text-2xl font-bold tracking-tight md:block">
              <span className="text-[#670E36]">Villa</span> <span className="text-black">News</span>
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden text-sm text-gray-500 md:inline-block">Last Updated: Just now</span>
            <a href="/api/news" target="_blank" className="rounded-full bg-gray-100 px-4 py-2 text-xs font-semibold hover:bg-gray-200 transition-colors text-black">
              API JSON
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-12 md:py-20 lg:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-6 text-4xl font-black leading-tight tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl">
            <span className="text-black">UP THE VILLA</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-gray-600 md:text-xl">
            The latest headlines, match reports, and transfer rumors from across the web.
          </p>
        </div>
      </section>

      {/* News Grid */}
      <section className="container mx-auto px-4 pb-20">
        <div className="mb-8 flex items-center gap-2">
          <div className="h-1 w-1 rounded-full bg-[#670E36]" />
          <span className="text-xs font-bold uppercase tracking-widest text-[#670E36]">Latest Headlines (24h)</span>
        </div>

        {news.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {news.map((item, index) => (
              <div key={index} className="animate-in fade-in slide-in-from-bottom-4 duration-500" style={{ animationDelay: `${index * 50}ms` }}>
                <NewsCard item={item} />
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="mb-4 rounded-full bg-gray-100 p-4">
              <RefreshCw className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-black">No news found</h3>
            <p className="mt-2 text-gray-500">Could not fetch the latest inputs. Please try again later.</p>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-gray-50 py-8 text-center text-sm text-gray-500">
        <p>Built for the Holte End. Not officially affiliated with Aston Villa FC.</p>
      </footer>
    </main>
  );
}
