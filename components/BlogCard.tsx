import Link from "next/link";

type Post = {
  id: string;
  title: string;
  content: string;
  published: boolean; 
};

export default function BlogCard({ post }: { post: Post }) {
  const excerpt = post.content.substring(0, 120) + "...";

  return (
    <Link href={`/blog/${post.id}`}>
      <article
        className={`h-full p-6 rounded-2xl border transition-all hover:shadow-md ${
          post.published
            ? "bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800"
            : "bg-gray-50/50 dark:bg-gray-950 border-dashed border-gray-300 dark:border-gray-700"
        }`}
      >
        <h2 className="text-xl font-bold mb-3 line-clamp-2">{post.title}</h2>
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3">
          {excerpt}
        </p>
        <div className="text-blue-600 text-sm font-semibold">
          Read Details →
        </div>
      </article>
    </Link>
  );
}
