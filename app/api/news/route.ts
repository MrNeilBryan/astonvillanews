import { NextResponse } from 'next/server';
import { getVillaNews } from '@/lib/getNews';

export const dynamic = 'force-dynamic';

export async function GET() {
    const newsItems = await getVillaNews();
    return NextResponse.json({ items: newsItems });
}
