import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { useBlogPosts } from "../../hooks/useBlogPosts";
import { BLOG_CONTENT_TYPES } from "../../util/blogContentTypes";
import { renderBlogContent } from "../../util/renderBlogContent";
import BlogPagination from "./BlogPagination";

const BlogList = () => {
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
  } = useBlogPosts();

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-lg text-gray-500">Loading blog posts...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6 pt-24">
      <Helmet>
        <title>ቤተ ቅኔ | Samuel Fessehaye</title>
        <meta
          name="description"
          content="ቤተ ቅኔ - a collection of Ge'ez Qene and liturgical writings."
        />
        <link rel="canonical" href="https://yourwebsite.com/blog" />
      </Helmet>
      <h1 className="text-4xl font-bold mb-6 text-center text-gray-800">
        ቤተ ቅኔ
      </h1>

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
        <p className="text-gray-500 text-center">
          No blog posts match your search or filter criteria.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {paginatedPosts.map((post) => (
            <div
              key={post.id}
              className="border rounded-lg p-6 shadow-md bg-blue-100 hover:shadow-lg transition-shadow"
            >
              <Link to={`/blog/${post.id}`}>
                <h2 className="text-xl font-semibold text-gray-800 hover:underline">
                  {post.title}
                </h2>
              </Link>
              <p className="text-sm text-gray-500">
                By {post.written_by} |{" "}
                {new Date(post.created_date).toLocaleDateString()}
              </p>
              <div
                className="mt-4 text-gray-700 whitespace-pre-line"
                dangerouslySetInnerHTML={{
                  __html: renderBlogContent(post.content),
                }}
              ></div>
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

export default BlogList;
