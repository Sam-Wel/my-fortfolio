import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useBlogPosts } from "../../hooks/useBlogPosts";
import { BLOG_CONTENT_TYPES } from "../../util/blogContentTypes";
import { renderBlogContent } from "../../util/renderBlogContent";
import BlogPagination from "./BlogPagination";
import PostHistoryPanel from "./PostHistoryPanel";

const BlogListEdit = () => {
  const {
    paginatedPosts,
    filteredPosts,
    page,
    totalPages,
    nextPage,
    prevPage,
    loading,
    fetchError,
    searchQuery,
    filterContentType,
    handleSearch,
    handleFilterContentType,
    deletePost,
  } = useBlogPosts({ includeDrafts: true });
  const navigate = useNavigate();

  const [confirmingId, setConfirmingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [historyOpenId, setHistoryOpenId] = useState(null);

  const handleDelete = async (id) => {
    setDeletingId(id);
    await deletePost(id);
    setDeletingId(null);
    setConfirmingId(null);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-lg text-gray-500">Loading blog posts...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6 pt-24">
      <h1 className="text-4xl font-bold mb-6 text-center text-gray-800">ቤተ ቅኔ - Edit Blogs</h1>

      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <input
          type="text"
          placeholder="Search posts..."
          value={searchQuery}
          onChange={handleSearch}
          className="w-full md:w-1/2 border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 shadow-sm"
        />
        <select
          value={filterContentType}
          onChange={handleFilterContentType}
          className="w-full md:w-1/3 border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 shadow-sm"
        >
          <option value="">All Content Types</option>
          {BLOG_CONTENT_TYPES.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
      </div>

      {fetchError && (
        <p className="text-red-500 text-center mb-6">{fetchError}</p>
      )}

      {filteredPosts.length === 0 ? (
        <p className="text-gray-500 text-center">No blog posts match your search or filter criteria.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {paginatedPosts.map((post) => (
            <div
              key={post.id}
              className="relative border rounded-lg p-6 shadow-md bg-white hover:shadow-lg transition-shadow"
            >
              {post.is_published === false && (
                <span className="inline-block mb-2 text-xs font-semibold px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full">
                  Draft
                </span>
              )}
              <Link to={`/blog/${post.id}`}>
                <h2 className="text-xl font-semibold text-gray-800 hover:underline">
                  {post.title}
                </h2>
              </Link>
              <p className="text-sm text-gray-500">
                By {post.written_by} | {new Date(post.created_date).toLocaleDateString()}
              </p>
              <div
                className="mt-4 text-gray-700 whitespace-pre-line"
                dangerouslySetInnerHTML={{
                  __html: renderBlogContent(post.content),
                }}
              ></div>
              <div className="absolute top-2 right-2 flex gap-2">
                {confirmingId === post.id ? (
                  <>
                    <button
                      onClick={() => handleDelete(post.id)}
                      disabled={deletingId === post.id}
                      className="text-sm px-3 py-1 bg-red-600 text-white rounded-full hover:bg-red-700 transition disabled:opacity-50"
                    >
                      {deletingId === post.id ? "Deleting..." : "Confirm delete"}
                    </button>
                    <button
                      onClick={() => setConfirmingId(null)}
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
                      onClick={() =>
                        setHistoryOpenId(historyOpenId === post.id ? null : post.id)
                      }
                      className="text-sm px-3 py-1 bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 transition"
                    >
                      History
                    </button>
                    <button
                      onClick={() => setConfirmingId(post.id)}
                      className="text-sm px-3 py-1 bg-red-100 text-red-600 rounded-full hover:bg-red-200 transition"
                    >
                      Delete
                    </button>
                  </>
                )}
              </div>
              {historyOpenId === post.id && <PostHistoryPanel postId={post.id} />}
            </div>
          ))}
        </div>
      )}

      <BlogPagination
        page={page}
        totalPages={totalPages}
        onPrev={prevPage}
        onNext={nextPage}
      />
    </div>
  );
};

export default BlogListEdit;
