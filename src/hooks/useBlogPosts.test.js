import { vi } from "vitest";

vi.mock("../util/supabaseClient", () => ({
  supabase: {
    from: vi.fn(),
  },
}));

import { renderHook, waitFor, act } from "@testing-library/react";
import { supabase } from "../util/supabaseClient";
import { useBlogPosts } from "./useBlogPosts";

const makeFromChain = ({ selectResult, deleteResult }) => ({
  select: vi.fn(() => ({
    order: vi.fn().mockResolvedValue(selectResult),
  })),
  delete: vi.fn(() => ({
    eq: vi.fn().mockResolvedValue(deleteResult),
  })),
});

const posts = [
  {
    id: 1,
    title: "Published Post",
    content: "hello",
    written_by: "A",
    content_type: "x",
    is_published: true,
    created_date: "2024-01-01",
  },
  {
    id: 2,
    title: "Draft Post",
    content: "world",
    written_by: "B",
    content_type: "y",
    is_published: false,
    created_date: "2024-01-02",
  },
];

describe("useBlogPosts", () => {
  beforeEach(() => {
    supabase.from.mockReturnValue(
      makeFromChain({
        selectResult: { data: posts, error: null },
        deleteResult: { error: null },
      })
    );
  });

  it("filters out drafts for the public view by default", async () => {
    const { result } = renderHook(() => useBlogPosts());
    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.posts).toHaveLength(1);
    expect(result.current.posts[0].id).toBe(1);
  });

  it("includes drafts when includeDrafts is true (admin view)", async () => {
    const { result } = renderHook(() => useBlogPosts({ includeDrafts: true }));
    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.posts).toHaveLength(2);
  });

  it("filters posts by search query across title/content/written_by", async () => {
    const { result } = renderHook(() => useBlogPosts({ includeDrafts: true }));
    await waitFor(() => expect(result.current.loading).toBe(false));

    act(() => {
      result.current.handleSearch({ target: { value: "Draft" } });
    });

    await waitFor(() => expect(result.current.filteredPosts).toHaveLength(1));
    expect(result.current.filteredPosts[0].id).toBe(2);
  });

  it("removes a post from state after a successful delete", async () => {
    const { result } = renderHook(() => useBlogPosts({ includeDrafts: true }));
    await waitFor(() => expect(result.current.loading).toBe(false));

    await act(async () => {
      await result.current.deletePost(1);
    });

    expect(result.current.posts.find((p) => p.id === 1)).toBeUndefined();
    expect(result.current.posts).toHaveLength(1);
  });

  it("surfaces a fetch error instead of crashing", async () => {
    supabase.from.mockReturnValue(
      makeFromChain({
        selectResult: { data: null, error: { message: "network error" } },
        deleteResult: { error: null },
      })
    );

    const { result } = renderHook(() => useBlogPosts());
    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.fetchError).toBe("Failed to load blog posts.");
    expect(result.current.posts).toEqual([]);
  });
});
