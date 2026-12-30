
import { NavLink } from "react-router";
import './navigation.css';
import { HomeIcon } from "./homeIcon.jsx";

export default function Navigation() {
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

        <NavLink to="/obsidian" className="nav-link">
          Obsidian
        </NavLink>


      </nav>

      <hr />
    </>
  );
}