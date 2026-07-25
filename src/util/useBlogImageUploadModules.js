import { useRef, useMemo } from "react";
import { supabase } from "./supabaseClient";

const BUCKET = "blog-images";

// Wires the rich text editor's image toolbar button to upload directly to
// Supabase Storage (bucket must exist -- see
// supabase/create_blog_images_bucket.sql) and embed the resulting public
// URL, instead of Quill's default of inlining the file as base64.
export function useBlogImageUploadModules() {
  const quillRef = useRef(null);

  const imageHandler = () => {
    const input = document.createElement("input");
    input.setAttribute("type", "file");
    input.setAttribute("accept", "image/*");
    input.click();

    input.onchange = async () => {
      const file = input.files[0];
      if (!file) return;

      const editor = quillRef.current?.getEditor();
      const range = editor?.getSelection(true);
      const path = `${Date.now()}-${file.name}`;

      const { error } = await supabase.storage.from(BUCKET).upload(path, file);

      if (error) {
        console.error("Error uploading blog image:", error);
        return;
      }

      const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);

      if (editor && range && data?.publicUrl) {
        editor.insertEmbed(range.index, "image", data.publicUrl, "user");
        editor.setSelection(range.index + 1);
      }
    };
  };

  const modules = useMemo(
    () => ({
      toolbar: {
        container: [
          [{ header: [1, 2, 3, false] }],
          ["bold", "italic", "underline"],
          ["link", "image"],
          [{ list: "ordered" }, { list: "bullet" }],
          ["clean"],
        ],
        handlers: {
          image: imageHandler,
        },
      },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  return { modules, quillRef };
}
