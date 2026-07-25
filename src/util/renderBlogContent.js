import DOMPurify from "dompurify";

const HTML_TAG_PATTERN = /<[a-z][\s\S]*>/i;

// Older posts store plain text (line breaks only); posts written with the
// rich text editor store HTML directly. Detect which one we've got so both
// render correctly, then sanitize either way before it hits the DOM.
export function renderBlogContent(content) {
  if (!content) return "";
  const html = HTML_TAG_PATTERN.test(content)
    ? content
    : content.replace(/\n/g, "<br />");
  return DOMPurify.sanitize(html);
}

// Quill's "empty" value is markup like "<p><br></p>" — strip tags to check
// whether there's any actual text content.
export function isBlogContentEmpty(html) {
  if (!html) return true;
  return html.replace(/<(.|\n)*?>/g, "").trim().length === 0;
}
