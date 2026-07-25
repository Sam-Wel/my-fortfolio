import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import { supabase } from "../../util/supabaseClient";
import { renderBlogContent } from "../../util/renderBlogContent";
import { useAuth } from "../../context/AuthContext";

const stripHtml = (html) => (html || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();

const BlogPostDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchPost = async () => {
      setLoading(true);
      setNotFound(false);

      const { data, error } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("id", id)
        .single();

      // Drafts are only visible to the logged-in admin (mirrors the
      // is_published RLS policy) -- anonymous visitors see "not found".
      if (error || !data || (data.is_published === false && !user)) {
        setNotFound(true);
        setPost(null);
      } else {
        setPost(data);
      }
      setLoading(false);
    };

    fetchPost();
  }, [id, user]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-lg text-gray-500">Loading...</p>
      </div>
    );
  }

  if (notFound || !post) {
    return (
      <div className="flex flex-col justify-center items-center h-screen gap-4">
        <p className="text-lg text-gray-500">Post not found.</p>
        <Link to="/" className="text-blue-600 hover:underline">
          Go home
        </Link>
      </div>
    );
  }

  const description = stripHtml(post.content).slice(0, 160);

  const handleDelete = async () => {
    setDeleting(true);
    const { error } = await supabase.from("blog_posts").delete().eq("id", id);
    setDeleting(false);
    if (error) {
      console.error("Error deleting blog post:", error);
      return;
    }
    navigate("/blogEdit");
  };

  return (
    <div className="max-w-3xl mx-auto p-6 pt-24">
      <Helmet>
        <title>{post.title} | ቤተ ቅኔ</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={`https://yourwebsite.com/blog/${post.id}`} />
      </Helmet>
      {post.is_published === false && (
        <span className="inline-block mb-3 text-xs font-semibold px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full">
          Draft (only visible to you)
        </span>
      )}
      <h1 className="text-4xl font-bold mb-2 text-gray-800">{post.title}</h1>
      <p className="text-sm text-gray-500 mb-6">
        By {post.written_by} | {new Date(post.created_date).toLocaleDateString()}
      </p>
      <div
        className="text-gray-700 whitespace-pre-line"
        dangerouslySetInnerHTML={{
          __html: renderBlogContent(post.content),
        }}
      ></div>

      {user && (
        <div className="mt-8 pt-4 border-t flex gap-2">
          {confirmingDelete ? (
            <>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="text-sm px-3 py-1 bg-red-600 text-white rounded-full hover:bg-red-700 transition disabled:opacity-50"
              >
                {deleting ? "Deleting..." : "Confirm delete"}
              </button>
              <button
                onClick={() => setConfirmingDelete(false)}
                className="text-sm px-3 py-1 bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 transition"
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => navigate(`/update-blog/${post.id}`)}
                className="text-sm px-3 py-1 bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 transition"
              >
                Edit
              </button>
              <button
                onClick={() => setConfirmingDelete(true)}
                className="text-sm px-3 py-1 bg-red-100 text-red-600 rounded-full hover:bg-red-200 transition"
              >
                Delete
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default BlogPostDetail;
