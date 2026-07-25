import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import NavBar from "./components/personal/NavBar";
import Home from "./components/Home";
import Hobby from "./components/personal/Hobby";
import AddWordPage from "./components/dictionary/AddWord";
import UpdateWordPage from "./components/dictionary/UpdateWord";
import Dictionary from "./components/dictionary/Dictionary";
import DictionaryGame from "./components/dictionary/DictionaryGame";
import AddBlogPost from "./components/BeteQnie/AddBlogPost";
// import BlogList from "./components/BeteQnie/BlogList";
import BlogListEdit from "./components/BeteQnie/BlogListEdit";
import UpdateBlogPost from "./components/BeteQnie/UpdateBlogPost";
import BlogPostDetail from "./components/BeteQnie/BlogPostDetail";
import DictionaryEdit from "./components/dictionary/DictionaryEdit";
import AdminDashboard from "./components/AdminDashboard";
import Login from "./components/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="App">
          <NavBar />
          <div className="content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/hobby" element={<Hobby />} />
              <Route path="/dictionary" element={<Dictionary />} />
              <Route path="/game" element={<DictionaryGame />} />
              {/* <Route path="/blog" element={<BlogList />} /> */}
              <Route path="/blog/:id" element={<BlogPostDetail />} />
              <Route path="/login" element={<Login />} />
              <Route
                path="/add-word"
                element={
                  <ProtectedRoute>
                    <AddWordPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/update-word/:id"
                element={
                  <ProtectedRoute>
                    <UpdateWordPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/blogEdit"
                element={
                  <ProtectedRoute>
                    <BlogListEdit />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/add-blog"
                element={
                  <ProtectedRoute>
                    <AddBlogPost />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/update-blog/:id"
                element={
                  <ProtectedRoute>
                    <UpdateBlogPost />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin"
                element={
                  <ProtectedRoute>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dictionaryEdit"
                element={
                  <ProtectedRoute>
                    <DictionaryEdit />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </div>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
