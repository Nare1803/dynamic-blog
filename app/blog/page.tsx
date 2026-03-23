import { prisma } from "@/lib/prisma";
import Link from "next/link";
import BlogCard from "@/components/BlogCard";

export default async function BlogPage() {
  const posts = await prisma.post.findMany({
    where: { published: true },
    orderBy: { id: "desc" },
  });

  return (
    <div className="min-h-screen bg-white dark:bg-[#050505] text-slate-900 dark:text-slate-100">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div>
            <h1 className="text-6xl font-black tracking-tighter mb-4 italic">
              The Journal.
            </h1>
            <p className="text-slate-500 font-medium">
              Insights and stories from the laboratory.
            </p>
          </div>
          <div className="flex gap-4">
            <Link
              href="/blog/admin"
              className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-zinc-800 text-sm font-bold hover:bg-slate-500 transition"
            >
              My Drafts
            </Link>
            <Link
              href="/blog/new"
              className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-indigo-700 transition shadow-lg shadow-indigo-500/20"
            >
              + New Post
            </Link>
          </div>
        </header>

        {posts.length === 0 ? (
          <div className="py-20 text-center border-t border-slate-100 dark:border-zinc-900">
            <p className="text-slate-400 font-serif italic text-xl">
              The desk is currently empty...
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {posts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
