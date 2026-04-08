import { Link } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../ThemeContext";

export default function Navbar() {
  const { toggleTheme, theme } = useContext(ThemeContext);

  return (
    <nav>
      <div>
        <Link to="/">Blog</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <button onClick={toggleTheme}>
        {theme === "light" ? "Dark Mode" : "Light Mode"}
      </button>
    </nav>
  );
}