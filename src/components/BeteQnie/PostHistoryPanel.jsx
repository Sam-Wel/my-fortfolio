import React, { useEffect, useState } from "react";
import { supabase } from "../../util/supabaseClient";

const stripHtml = (html) => (html || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();

const PostHistoryPanel = ({ postId }) => {
  const [revisions, setRevisions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRevisions = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("blog_post_revisions")
        .select("*")
        .eq("post_id", postId)
        .order("edited_at", { ascending: false });

      if (error) {
        console.error("Error fetching post history:", error);
        setError(
          "Couldn't load history (the revisions table may not be set up yet)."
        );
      } else {
        setRevisions(data);
      }
      setLoading(false);
    };

    fetchRevisions();
  }, [postId]);

  if (loading) return <p className="text-sm text-gray-500 mt-4">Loading history...</p>;
  if (error) return <p className="text-sm text-red-500 mt-4">{error}</p>;
  if (revisions.length === 0) {
    return <p className="text-sm text-gray-500 mt-4">No earlier versions saved yet.</p>;
  }

  return (
    <div className="mt-4 border-t pt-4 space-y-3">
      <p className="text-sm font-semibold text-gray-600">Previous versions:</p>
      {revisions.map((rev) => (
        <div key={rev.id} className="text-sm bg-gray-50 rounded-lg p-3">
          <p className="text-gray-500 mb-1">
            {new Date(rev.edited_at).toLocaleString()} — {rev.title}
          </p>
          <p className="text-gray-600">{stripHtml(rev.content).slice(0, 200)}</p>
        </div>
      ))}
    </div>
  );
};

export default PostHistoryPanel;
