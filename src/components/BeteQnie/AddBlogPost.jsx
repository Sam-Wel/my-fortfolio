import React, { useState } from "react";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import { supabase } from "../../util/supabaseClient";
import { BLOG_CONTENT_TYPES } from "../../util/blogContentTypes";
import { isBlogContentEmpty } from "../../util/renderBlogContent";
import { insertBlogPost } from "../../util/blogPostWrites";
import { useBlogImageUploadModules } from "../../util/useBlogImageUploadModules";

const AddBlogPost = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [contentType, setContentType] = useState("ግዕዝ");
  const [writtenBy, setWrittenBy] = useState("");
  const [isPublished, setIsPublished] = useState(true);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const { modules, quillRef } = useBlogImageUploadModules();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isBlogContentEmpty(content)) {
      setMessage("Please write some content before submitting.");
      return;
    }

    setLoading(true);

    const { error } = await insertBlogPost(supabase, {
      title,
      content,
      content_type: contentType,
      written_by: writtenBy,
      is_published: isPublished,
    });

    if (error) {
      console.error("Error adding blog post:", error);
      setMessage("An error occurred while adding the blog post.");
    } else {
      setMessage(
        isPublished
          ? "Blog post published successfully!"
          : "Draft saved successfully!"
      );
      setTitle("");
      setContent("");
      setContentType("ግዕዝ");
      setWrittenBy("");
      setIsPublished(true);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-white shadow-lg rounded-lg p-8 mt-16">
        <h1 className="text-3xl font-bold text-blue-600 mb-6 text-center">
          Add New Blog Post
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
              placeholder="Enter the blog title"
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
            <label htmlFor="contentType" className="block text-gray-700 font-medium mb-2">
              Content Type
            </label>
            <select
              id="contentType"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={contentType}
              onChange={(e) => setContentType(e.target.value)}
            >
              {BLOG_CONTENT_TYPES.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>
          <div className="mb-6">
            <label htmlFor="writtenBy" className="block text-gray-700 font-medium mb-2">
              Written By
            </label>
            <input
              type="text"
              id="writtenBy"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={writtenBy}
              onChange={(e) => setWrittenBy(e.target.value)}
              required
              placeholder="Author's name"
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
              Publish immediately (uncheck to save as a draft)
            </label>
          </div>
          <button
            type="submit"
            className={`w-full text-white font-medium rounded-lg px-4 py-2 ${
              loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-500 hover:bg-blue-600"
            }`}
            disabled={loading}
          >
            {loading ? "Saving..." : isPublished ? "Publish Post" : "Save Draft"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddBlogPost;
