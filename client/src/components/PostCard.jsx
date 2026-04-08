import { Link } from "react-router-dom";

function PostCard({ post, index = 0 }) {
  const authorName = post.author?.name || "Unknown author";

  return (
    <article
      className="panel-glass sweep reveal overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
      style={{ animationDelay: `${Math.min(index * 80, 320)}ms` }}
    >
      <div className="group relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
        <img
          src={
            post.image ||
            "https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=1200&q=80"
          }
          alt={post.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/45 via-slate-900/0 to-transparent" />
      </div>

      <div className="space-y-3 p-5">
        <h3 className="line-clamp-2 text-xl font-extrabold text-slate-900">
          {post.title}
        </h3>
        <p className="line-clamp-3 text-sm leading-6 text-slate-600">
          {post.content}
        </p>
        <div className="flex items-center justify-between pt-1">
          <p className="text-sm font-semibold text-slate-700">
            By {authorName}
          </p>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
            {new Date(post.createdAt).toLocaleDateString()}
          </p>
        </div>

        <Link
          to={`/posts/${post._id}`}
          className="inline-flex items-center rounded-lg bg-gradient-to-r from-sky-500 to-teal-500 px-3 py-2 text-sm font-bold text-white shadow transition hover:brightness-105"
        >
          Read full story
        </Link>
      </div>
    </article>
  );
}

export default PostCard;
