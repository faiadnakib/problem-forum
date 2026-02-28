import { Link } from "react-router-dom";

function PostCard({ post }) {
  return (
    <Link to={`/post/${post._id}`}>
      <div className="bg-white p-4 rounded-lg shadow hover:shadow-md transition mb-4">

        <div className="flex gap-4">

          {post.image && (
            <img
              src={post.image}
              alt="post"
              className="w-32 h-24 object-cover rounded"
            />
          )}

          <div className="flex-1">
            <h2 className="text-lg font-semibold text-indigo-600">
              {post.title}
            </h2>

            <p className="text-gray-600 text-sm mt-1 line-clamp-2">
              {post.description}
            </p>

            <p className="text-xs text-gray-400 mt-2">
              {post.author?.name}
            </p>
          </div>

        </div>
      </div>
    </Link>
  );
}

export default PostCard;