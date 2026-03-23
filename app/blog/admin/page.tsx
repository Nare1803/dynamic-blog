import { Post } from "@prisma/client";
import Link from "next/link";
import BlogCard from "@/components/BlogCard";
import { prisma } from "@/lib/prisma";

export default async function AdminDraftsPage() {
  const drafts = await prisma.post.findMany({
    where: { published: false },
    orderBy: { id: "desc" },
  });

  return (
    <div className="min-h-screen bg-[#fffcf5] dark:bg-[#0a0904]">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <header className="mb-16">
          <Link
            href="/blog"
            className="text-amber-600 text-sm font-bold uppercase tracking-widest mb-4 inline-block"
          >
            ← Public Journal
          </Link>
          <h1 className="text-6xl font-black tracking-tighter text-amber-900 dark:text-amber-200">
            Unfinished Business.
          </h1>
          <p className="text-amber-700/60 dark:text-amber-200/40 mt-2 font-medium">
            Your private collection of raw ideas and drafts.
          </p>
        </header>

        {drafts.length === 0 ? (
          <div className="text-center py-32 rounded-3xl border-2 border-dashed border-amber-200 dark:border-amber-900/30">
            <p className="text-amber-800/40 dark:text-amber-200/20 font-serif italic text-2xl">
              All ideas have been set free.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {drafts.map((post: Post) => (
              <div key={post.id} className="relative group">
                <div className="absolute -top-3 -right-3 z-10 bg-amber-500 text-[10px] text-white px-3 py-1 rounded-full font-black tracking-widest shadow-xl">
                  DRAFT
                </div>
                <BlogCard post={post} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
