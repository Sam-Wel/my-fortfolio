import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { signOut } = useAuth();

  const links = [
    { name: "Add Blog Post", path: "/add-blog" },
    { name: "Add Dictionary Word", path: "/add-word" },
    { name: "Manage Dictionary", path: "/dictionaryEdit" },
    { name: "Manage Blog posts", path: "/blogEdit" },
  ];

  const handleLogout = async () => {
    await signOut();
    navigate("/login");
  };

  return (
    <div className="bg-dark-blue text-white min-h-screen flex items-center justify-center px-8">
      <div className="w-full max-w-4xl bg-white shadow-lg rounded-lg p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-4xl font-bold text-blue-600 text-center">
            Admin Dashboard
          </h1>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white rounded-lg px-4 py-2 hover:bg-red-600 transition-colors"
          >
            Logout
          </button>
        </div>
        <p className="text-gray-700 text-lg mb-8 text-center">
          Welcome, Admin! Manage your application below.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {links.map((link, index) => (
            <div
              key={index}
              className="border border-gray-300 rounded-lg shadow-sm hover:shadow-md transition-shadow p-4 text-center"
            >
              <button
                onClick={() => navigate(link.path)}
                className="text-blue-600 font-semibold hover:underline"
              >
                {link.name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
