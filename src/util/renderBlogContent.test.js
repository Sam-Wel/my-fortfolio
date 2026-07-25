import { renderBlogContent, isBlogContentEmpty } from "./renderBlogContent";

describe("renderBlogContent", () => {
  it("returns an empty string for null/undefined/empty content", () => {
    expect(renderBlogContent(null)).toBe("");
    expect(renderBlogContent(undefined)).toBe("");
    expect(renderBlogContent("")).toBe("");
  });

  it("converts plain-text line breaks to <br> for legacy posts", () => {
    // DOMPurify normalizes the self-closing "<br />" to HTML5's "<br>"
    // during sanitization -- that's expected, not a bug.
    expect(renderBlogContent("line one\nline two")).toBe("line one<br>line two");
  });

  it("passes through content that already contains HTML tags untouched (aside from sanitization)", () => {
    expect(renderBlogContent("<p>hello <strong>world</strong></p>")).toBe(
      "<p>hello <strong>world</strong></p>"
    );
  });

  it("strips script tags and event-handler attributes (stored XSS protection)", () => {
    const malicious = '<img src="x" onerror="alert(1)"><script>alert(2)</script>';
    const sanitized = renderBlogContent(malicious);
    expect(sanitized).not.toContain("<script>");
    expect(sanitized).not.toContain("onerror");
  });
});

describe("isBlogContentEmpty", () => {
  it("treats null/undefined/empty string as empty", () => {
    expect(isBlogContentEmpty(null)).toBe(true);
    expect(isBlogContentEmpty(undefined)).toBe(true);
    expect(isBlogContentEmpty("")).toBe(true);
  });

  it("treats Quill's empty-editor markup as empty", () => {
    expect(isBlogContentEmpty("<p><br></p>")).toBe(true);
  });

  it("treats real text content as non-empty", () => {
    expect(isBlogContentEmpty("<p>hello</p>")).toBe(false);
    expect(isBlogContentEmpty("plain text")).toBe(false);
  });
});
