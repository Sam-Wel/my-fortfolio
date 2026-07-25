import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import { supabase } from "../../util/supabaseClient";
import { BLOG_CONTENT_TYPES } from "../../util/blogContentTypes";
import { isBlogContentEmpty } from "../../util/renderBlogContent";
import { updateBlogPost } from "../../util/blogPostWrites";
import { useBlogImageUploadModules } from "../../util/useBlogImageUploadModules";
import { snapshotBlogPostRevision } from "../../util/blogPostRevisions";

const UpdateBlogPost = () => {
  const { id } = useParams(); // Get the blog post ID from the URL
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [contentType, setContentType] = useState("");
  const [writtenBy, setWrittenBy] = useState("");
  const [isPublished, setIsPublished] = useState(true);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [originalPost, setOriginalPost] = useState(null);
  const { modules, quillRef } = useBlogImageUploadModules();

  useEffect(() => {
    const fetchPost = async () => {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("id", id)
        .single(); // Fetch a single blog post by ID

      if (error) {
        console.error("Error fetching blog post:", error);
        setMessage("Failed to fetch blog post.");
      } else {
        setTitle(data.title);
        setContent(data.content);
        setContentType(data.content_type);
        setWrittenBy(data.written_by);
        // Defaults true so this behaves correctly even before the
        // is_published column migration has been run.
        setIsPublished(data.is_published ?? true);
        setOriginalPost(data);
      }
    };

    fetchPost();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isBlogContentEmpty(content)) {
      setMessage("Please write some content before submitting.");
      return;
    }

    setLoading(true);

    await snapshotBlogPostRevision(supabase, id, originalPost);

    const { error } = await updateBlogPost(supabase, id, {
      title,
      content,
      content_type: contentType,
      written_by: writtenBy,
      is_published: isPublished,
    });

    if (error) {
      console.error("Error updating blog post:", error);
      setMessage("An error occurred while updating the blog post.");
    } else {
      setMessage("Blog post updated successfully!");
      setTimeout(() => navigate("/blogEdit"), 1500); // Redirect to blog list after 1.5 seconds
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-white shadow-lg rounded-lg p-8 mt-16">
        <h1 className="text-3xl font-bold text-blue-600 mb-6 text-center">
          Update Blog Post
        </h1>
        {message && (
          <div
            className={`mb-4 p-4 text-white rounded ${
              message.includes("successfully") ? "bg-green-500" : "bg-red-500"
            }`}
          >
            {message}
          </div>
        )}
        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label htmlFor="title" className="block text-gray-700 font-medium mb-2">
              Title
            </label>
            <input
              type="text"
              id="title"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div className="mb-6">
            <label htmlFor="content" className="block text-gray-700 font-medium mb-2">
              Content
            </label>
            <ReactQuill
              ref={quillRef}
              id="content"
              theme="snow"
              modules={modules}
              value={content}
              onChange={setContent}
              className="bg-white"
            />
          </div>
          <div className="mb-6">
            <label
              htmlFor="contentType"
              className="block text-gray-700 font-medium mb-2"
            >
              Content Type
            </label>
            <select
              id="contentType"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={contentType}
              onChange={(e) => setContentType(e.target.value)}
              required
            >
              {BLOG_CONTENT_TYPES.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>
          <div className="mb-6">
            <label
              htmlFor="writtenBy"
              className="block text-gray-700 font-medium mb-2"
            >
              Written By
            </label>
            <input
              type="text"
              id="writtenBy"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={writtenBy}
              onChange={(e) => setWrittenBy(e.target.value)}
              required
            />
          </div>
          <div className="mb-6 flex items-center gap-2">
            <input
              type="checkbox"
              id="isPublished"
              checked={isPublished}
              onChange={(e) => setIsPublished(e.target.checked)}
              className="h-4 w-4"
            />
            <label htmlFor="isPublished" className="text-gray-700 font-medium">
              Published (uncheck to unpublish / save as a draft)
            </label>
          </div>
          <button
            type="submit"
            className={`w-full text-white font-medium rounded-lg px-4 py-2 ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-500 hover:bg-blue-600"
            }`}
            disabled={loading}
          >
            {loading ? "Updating..." : "Update Blog Post"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdateBlogPost;
