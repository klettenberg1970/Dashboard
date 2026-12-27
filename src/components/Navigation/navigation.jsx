
import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router";
import './navigation.css';
import { HomeIcon } from "./homeIcon.jsx";

export default function Navigation() {
  const [isObsidianOpen, setIsObsidianOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();
  const isObsidianActive = location.pathname.startsWith("/obsidian");

  useEffect(() => {
    setIsObsidianOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsObsidianOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <nav className="navigation">
        <NavLink to="/" end className="nav-link">
          <HomeIcon />
        </NavLink>


        <NavLink to="/news" className="nav-link">
          Nachrichten
        </NavLink>

        <NavLink to="/links" className="nav-link">
          Links
        </NavLink>

        <div className="nav-dropdown" ref={dropdownRef}>
          <button
            type="button"
            className={`nav-link nav-dropdown-toggle${isObsidianActive ? " active" : ""}`}
            aria-expanded={isObsidianOpen}
            onClick={() => setIsObsidianOpen((prev) => !prev)}
          >
            Obsidian
          </button>

          {isObsidianOpen && (
            <div className="nav-submenu">
              <NavLink
                to="/obsidian/show"
                className="nav-sublink"
                onClick={() => setIsObsidianOpen(false)}
              >
                Anzeigen
              </NavLink>
              <NavLink
                to="/obsidian/create"
                className="nav-sublink"
                onClick={() => setIsObsidianOpen(false)}
              >
                Erstellen
              </NavLink>
            </div>
          )}
        </div>


      </nav>

      <hr />
    </>
  );
}