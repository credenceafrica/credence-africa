"use client";

import { addDoc, collection, doc, increment, onSnapshot, query, serverTimestamp, updateDoc, where, type Timestamp } from "firebase/firestore";
import { Heart } from "lucide-react";
import { use, useEffect, useState } from "react";
import { Arrow } from "@/components/site/primitives";
import { firestore } from "@/firebase";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

/* The parts of an insight that need the reader's browser. The page itself renders on the server. */

interface Comment {
  id: string;
  author: string;
  text: string;
  createdAt?: Timestamp;
}

const fieldCls =
  "w-full rounded-none border-0 border-b border-chip bg-transparent py-3 text-[14.5px] text-ink placeholder:text-mute focus:border-primary focus:outline-none";

const pageArrived =
  typeof document === "undefined" || document.readyState !== "loading"
    ? null
    : new Promise<void>((resolve) => document.addEventListener("DOMContentLoaded", () => resolve(), { once: true }));

/**
 * The page's outer div, which React takes over only once the whole page has arrived.
 * shortcut: Next 16.1's React can lose its place in a page this long and redraw it (error #418), make this a plain div on Next 16.2, which fixes that.
 */
export function WaitForPage({ className, children }: { className: string; children: React.ReactNode }) {
  if (pageArrived) use(pageArrived);
  return <div className={className}>{children}</div>;
}

/** Counts a view from the browser, so crawlers and link previews that only fetch the page don't add to it. */
export function ViewCounter({ id }: { id: string }) {
  useEffect(() => {
    if (!firestore) return;
    updateDoc(doc(firestore, "insights", id), { views: increment(1) }).catch((e) => console.error("Failed to increment view count", e));
  }, [id]);
  return null;
}

export function CopyLinkButton({ className, children }: { className: string; children: React.ReactNode }) {
  const { toast } = useToast();
  const copy = () => {
    navigator.clipboard.writeText(window.location.href);
    toast({ title: "Link Copied!", description: "The insight URL has been copied to your clipboard." });
  };
  return (
    <button type="button" onClick={copy} aria-label="Copy link" className={className}>
      {children}
    </button>
  );
}

const likedSlugs = (): string[] => JSON.parse(localStorage.getItem("likedInsights") || "[]");

export function LikeButton({ id, slug, count }: { id: string; slug: string; count: number }) {
  const [likes, setLikes] = useState(count);
  const [hasLiked, setHasLiked] = useState(false);
  const { toast } = useToast();

  useEffect(() => setHasLiked(likedSlugs().includes(slug)), [slug]);

  const remember = (liked: boolean) => {
    const others = likedSlugs().filter((s) => s !== slug);
    localStorage.setItem("likedInsights", JSON.stringify(liked ? [...others, slug] : others));
    setHasLiked(liked);
  };

  const handleLike = async () => {
    if (!firestore) return;
    const liked = !likedSlugs().includes(slug);
    const change = liked ? 1 : -1;
    setLikes((n) => n + change);
    remember(liked);
    try {
      await updateDoc(doc(firestore, "insights", id), { likes: increment(change) });
    } catch (e) {
      console.error("Failed to update likes", e);
      setLikes((n) => n - change);
      remember(!liked);
      toast({ variant: "destructive", title: "Error", description: "Could not update like count." });
    }
  };

  return (
    <button
      type="button"
      onClick={handleLike}
      className="chip ml-auto inline-flex items-center gap-2 rounded-full border border-chip px-3.5 py-[7px] text-[12px] font-medium"
    >
      <Heart aria-hidden="true" className={cn("size-4", hasLiked && "fill-current text-primary-deep")} />
      {hasLiked ? "Unlike" : "Like"} ({likes})
    </button>
  );
}

export function Comments({ id, slug, title }: { id: string; slug: string; title: string }) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState("");
  const [commentAuthor, setCommentAuthor] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    if (!firestore) return;
    const approved = query(collection(firestore, `insights/${id}/comments`), where("approved", "==", true));
    return onSnapshot(
      approved,
      (snapshot) => {
        const found = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as Comment);
        setComments(found.sort((a, b) => (b.createdAt?.toMillis() || 0) - (a.createdAt?.toMillis() || 0)));
      },
      (error) => {
        console.error("Error fetching comments: ", error);
        toast({ variant: "destructive", title: "Error", description: "Could not fetch comments." });
      },
    );
  }, [id, toast]);

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firestore || !newComment.trim()) return;
    try {
      await addDoc(collection(firestore, `insights/${id}/comments`), {
        author: commentAuthor.trim() || "Anonymous",
        text: newComment.trim(),
        createdAt: serverTimestamp(),
        approved: false,
        insightTitle: title,
        insightSlug: slug,
      });
      setNewComment("");
      setCommentAuthor("");
      toast({ title: "Comment Submitted", description: "Your comment is awaiting moderation." });
    } catch {
      toast({ variant: "destructive", title: "Error", description: "Could not submit your comment. Please try again." });
    }
  };

  return (
    <section aria-labelledby="comments-title" className="mt-16 border-t border-line pt-10">
      <h2 id="comments-title" className="mb-6 mt-0 text-[25px] font-medium leading-[1.25] tracking-[-0.02em]">
        Comments ({comments.length})
      </h2>
      {comments.length > 0 ? (
        <div className="border-t border-line">
          {comments.map((comment) => (
            <div key={comment.id} className="break-words border-b border-line py-5">
              <p className="m-0 font-medium">{comment.author}</p>
              <p className="mb-2 mt-0 text-[11.5px] text-mute">{comment.createdAt?.toDate().toLocaleString()}</p>
              <p className="m-0 text-[14.5px] text-[#2E2E33]">{comment.text}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="m-0 text-[14px] text-body-2">No comments yet. Be the first to comment!</p>
      )}

      <form onSubmit={handleCommentSubmit} className="mt-10 flex flex-col gap-4">
        <h3 className="m-0 text-[19px] font-medium leading-[1.25] tracking-[-0.01em]">Leave a Comment</h3>
        <label htmlFor="comment-author" className="sr-only">Your name (optional)</label>
        <input
          id="comment-author"
          autoComplete="name"
          placeholder="Your Name (optional)"
          value={commentAuthor}
          onChange={(e) => setCommentAuthor(e.target.value)}
          className={fieldCls}
        />
        <label htmlFor="comment-text" className="sr-only">Comment</label>
        <textarea
          id="comment-text"
          placeholder="Write your comment here..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          required
          rows={4}
          className={fieldCls}
        />
        <button
          type="submit"
          className="pill inline-flex items-center gap-2 self-start rounded-full bg-ink px-[22px] py-[13px] text-[13px] font-semibold text-white"
        >
          Submit Comment
          <Arrow />
        </button>
      </form>
    </section>
  );
}
