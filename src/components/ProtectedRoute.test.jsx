import React from "react";
import { vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import { useAuth } from "../context/AuthContext";

vi.mock("../context/AuthContext", () => ({
  useAuth: vi.fn(),
}));

const renderProtected = () =>
  render(
    <MemoryRouter initialEntries={["/admin"]}>
      <Routes>
        <Route path="/login" element={<div>Login Page</div>} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <div>Secret Admin Content</div>
            </ProtectedRoute>
          }
        />
      </Routes>
    </MemoryRouter>
  );

describe("ProtectedRoute", () => {
  it("shows a loading state while the auth session is still resolving", () => {
    useAuth.mockReturnValue({ user: null, loading: true });
    renderProtected();
    expect(screen.getByText(/loading/i)).toBeInTheDocument();
    expect(screen.queryByText("Secret Admin Content")).not.toBeInTheDocument();
  });

  it("redirects to /login when there is no logged-in user", () => {
    useAuth.mockReturnValue({ user: null, loading: false });
    renderProtected();
    expect(screen.getByText("Login Page")).toBeInTheDocument();
    expect(screen.queryByText("Secret Admin Content")).not.toBeInTheDocument();
  });

  it("renders the protected content when a user is logged in", () => {
    useAuth.mockReturnValue({ user: { id: "abc" }, loading: false });
    renderProtected();
    expect(screen.getByText("Secret Admin Content")).toBeInTheDocument();
  });
});
