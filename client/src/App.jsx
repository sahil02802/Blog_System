import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import CreatePost from "./pages/CreatePost";
import PostDetail from "./pages/PostDetail";
import ProtectedRoute from "./components/ProtectedRoute";
import Footer from "./components/Footer";
import useTheme from "./theme/useTheme";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const { theme, toggleTheme } = useTheme();

  return (
    <BrowserRouter>
      <div className="relative min-h-screen overflow-x-hidden bg-transparent">
        <div className="mesh-orb mesh-orb-a" />
        <div className="mesh-orb mesh-orb-b" />
        <div className="mesh-orb mesh-orb-c" />
        <Navbar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          theme={theme}
          onThemeToggle={toggleTheme}
        />
        <div className="relative z-10 pb-14">
          <Routes>
            <Route
              path="/"
              element={
                <Home searchTerm={searchTerm} onSearchChange={setSearchTerm} />
              }
            />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route element={<ProtectedRoute />}>
              <Route path="/create-post" element={<CreatePost />} />
            </Route>
            <Route path="/posts/:id" element={<PostDetail />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
