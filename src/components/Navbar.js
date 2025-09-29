import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Gamepad2,
  BookOpen,
  Newspaper,
  LogOut,
  ChevronRight,
  Trophy,
  Layers
} from "lucide-react";
import "./Navbar.css";

export default function Sidebar() {
  const [activeMenu, setActiveMenu] = useState(null);

  const toggleMenu = (menu) => {
    setActiveMenu(activeMenu === menu ? null : menu);
  };

  return (
    <aside className="unity-sidebar">
      {/* Header with logo & plan */}
      <div className="unity-sidebar-header">
        <img src="/logo192.png" alt="Logo" className="unity-sidebar-logo-img" />
        <div>
          <h2 className="unity-sidebar-title">Hi, Kidzo</h2>
          <p className="unity-sidebar-plan">🎮 Gamer Plan</p>
        </div>
      </div>

      {/* Menu */}
      <nav className="unity-sidebar-menu">
        <Link to="/dashboard" className="unity-sidebar-link">
          <Trophy size={18} /> Dashboard
        </Link>

        <button
          className="unity-sidebar-link"
          onClick={() => toggleMenu("courses")}
        >
          <BookOpen size={18} /> Courses
          <ChevronRight
            size={16}
            className={`arrow ${activeMenu === "courses" ? "open" : ""}`}
          />
        </button>

        <button
          className="unity-sidebar-link"
          onClick={() => toggleMenu("blog")}
        >
          <Newspaper size={18} /> Blog
          <ChevronRight
            size={16}
            className={`arrow ${activeMenu === "blog" ? "open" : ""}`}
          />
        </button>

        <button
          className="unity-sidebar-link"
          onClick={() => toggleMenu("games")}
        >
          <Gamepad2 size={18} /> Games
          <ChevronRight
            size={16}
            className={`arrow ${activeMenu === "games" ? "open" : ""}`}
          />
        </button>

        <Link to="/community" className="unity-sidebar-link">
          <Layers size={18} /> Community
        </Link>
      </nav>

      {/* Footer */}
      <div className="unity-sidebar-footer">
        <button className="unity-logout">
          <LogOut size={16} /> Logout
        </button>
      </div>
    </aside>
  );
}
