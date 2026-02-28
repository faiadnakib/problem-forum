import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function PostDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios.get("http://localhost:5000/api/posts")
      .then(res => {
        const found = res.data.find(p => p._id === id);
        setPost(found);
      });

    axios.get(`http://localhost:5000/api/comments/${id}`)
      .then(res => setComments(res.data));
  }, [id]);

  const submitComment = async () => {
    if (!token) return alert("Login required");

    await axios.post(
      `http://localhost:5000/api/comments/${id}`,
      { text },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    window.location.reload();
  };

  const deletePost = async () => {
    await axios.delete(
      `http://localhost:5000/api/posts/${id}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    navigate("/");
  };

  if (!post) return null;

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow p-6">

        <h1 className="text-2xl font-bold text-indigo-600">
          {post.title}
        </h1>

        <p className="text-gray-600 mt-2">
          Posted by {post.author?.name}
        </p>

        {post.image && (
          <img
            src={post.image}
            alt="post"
            className="w-full h-80 object-cover rounded-lg mt-4"
          />
        )}

        <p className="mt-4 text-gray-700">
          {post.description}
        </p>

        {user?.role === "admin" && (
          <button
            onClick={deletePost}
            className="mt-4 bg-red-500 text-white px-4 py-2 rounded-lg"
          >
            Delete Post
          </button>
        )}

        <hr className="my-6" />

        <h2 className="text-lg font-semibold mb-4">Comments</h2>

        {comments.map(c => (
          <div key={c._id} className="bg-gray-50 p-3 rounded mb-3">
            <p>{c.text}</p>
            <p className="text-sm text-gray-400">
              - {c.author?.name}
            </p>
          </div>
        ))}

        {token && (
          <div className="mt-4">
            <textarea
              className="w-full border p-3 rounded-lg"
              placeholder="Write a comment..."
              onChange={(e) => setText(e.target.value)}
            />
            <button
              onClick={submitComment}
              className="mt-3 bg-indigo-600 text-white px-4 py-2 rounded-lg"
            >
              Comment
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default PostDetails;