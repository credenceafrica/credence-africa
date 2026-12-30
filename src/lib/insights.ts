import { cache } from "react";
import { collection, getDocs, getDocsFromServer, limit, orderBy, query, where, type QueryDocumentSnapshot } from "firebase/firestore";
import { firestore } from "@/firebase";

export interface Insight {
    id: string;
    slug: string;
    title: string;
    date: string;
    /** ISO times for search engines; `date` is the one people read. */
    createdAt?: string;
    updatedAt?: string;
    /** Set by the editor for search engines; blank falls back to the title and the opening paragraph. */
    seoTitle?: string;
    seoDescription?: string;
    author: string;
    image: string | null;
    content: string;
    category: string;
    views: number;
    likes: number;
    wordCount: number;
}

function slugify(text: string) {
    if (!text) return '';
    return text
      .toLowerCase()
      .replace(/ /g, '-')
      .replace(/[^\w-]+/g, '');
}

// Pages format dates on the server, which runs on UTC.
const dateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'Africa/Nairobi' });

function toInsight(doc: QueryDocumentSnapshot): Insight {
    const data = doc.data();
    const slug = data.slug || slugify(data.title);
    return {
        id: doc.id,
        slug,
        title: data.title,
        content: data.content || '',
        author: data.author,
        date: dateFormat.format(data.createdAt?.toDate() ?? new Date()),
        createdAt: data.createdAt?.toDate().toISOString(),
        updatedAt: data.updatedAt?.toDate().toISOString(),
        seoTitle: data.seoTitle,
        seoDescription: data.seoDescription,
        image: data.featuredImage || null,
        category: data.category,
        views: data.views || 0,
        likes: data.likes || 0,
        wordCount: (data.content || '').replace(/<[^>]+>/g, '').split(/\s+/).filter(Boolean).length,
    };
}

/** Newest first, all of them unless `max` is given. A failed read gives an empty list, so the sitemaps still build. */
export const getInsights = cache(async (max?: number): Promise<Insight[]> => {
    if (!firestore) {
        console.warn("Firestore is not initialized. Skipping fetching insights. This may be expected during the build process if environment variables are not set.");
        return [];
    }
    try {
        const insightsCollection = collection(firestore, 'insights');
        const snapshot = await getDocs(query(insightsCollection, orderBy("createdAt", "desc"), ...(max ? [limit(max)] : [])));
        return snapshot.docs.map(toInsight);
    } catch (error) {
        console.error("Error fetching insights from Firestore:", error);
        return [];
    }
});

/** Throws if Firestore can't be reached: `getDocs` would answer with nothing, and an outage would read as a 404. */
export const getInsight = cache(async (slug: string): Promise<Insight | undefined> => {
    if (!firestore) {
        console.warn("Firestore is not initialized. Skipping fetching insight. This may be expected during the build process if environment variables are not set.");
        return undefined;
    }
    const insightsCollection = collection(firestore, 'insights');
    const { docs: [doc] } = await getDocsFromServer(query(insightsCollection, where("slug", "==", slug), limit(1)));
    return doc && toInsight(doc);
});
