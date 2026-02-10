import Parser from 'rss-parser';

export interface NewsItem {
    title: string;
    link: string;
    pubDate: string;
    source: string;
    contentSnippet?: string;
    isoDate?: string;
    image?: string;
}

export async function getVillaNews(): Promise<NewsItem[]> {
    const parser = new Parser({
        customFields: {
            item: [
                ['media:content', 'mediaContent'],
                ['media:thumbnail', 'mediaThumbnail'],
                ['enclosure', 'enclosure'],
            ],
        },
    });

    // Search for Aston Villa news from the last 24 hours
    const feedUrl = 'https://news.google.com/rss/search?q=Aston+Villa+when:24h&hl=en-GB&gl=GB&ceid=GB:en';

    try {
        const feed = await parser.parseURL(feedUrl);

        return feed.items.map((item) => {
            // Cast item to any to access custom fields or loosely typed fields safely
            const rssItem = item as any;

            // Attempt to find an image
            let image = undefined;
            if (rssItem.mediaContent?.$?.url) {
                image = rssItem.mediaContent.$.url;
            } else if (rssItem.mediaThumbnail?.$?.url) {
                image = rssItem.mediaThumbnail.$.url;
            } else if (rssItem.enclosure?.url) {
                image = rssItem.enclosure.url;
            }

            // Google News descriptions often contain HTML with images, we could extract from there if needed
            // But usually the above are sufficient for valid RSS feeds. Google News RSS is sometimes tricky.
            // A fallback strategy would be to use a placeholder in the UI if this is undefined.

            const source = typeof rssItem.source === 'string' ? rssItem.source : rssItem.source?._ || 'Google News';

            return {
                title: rssItem.title || 'No Title',
                link: rssItem.link || '#',
                pubDate: rssItem.pubDate || new Date().toISOString(),
                source: source,
                contentSnippet: rssItem.contentSnippet,
                isoDate: rssItem.isoDate,
                image: image,
            };
        });
    } catch (error) {
        console.error('Error fetching news:', error);
        return [];
    }
}
