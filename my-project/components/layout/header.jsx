import React from "react";
import { NavLink, Link } from "react-router-dom";
import Mobilenav from "./Mobilenav";
import { links, authlinks } from "./navlist";
import { useContext } from "react";
import { useTheme } from "../../context/ThemeProvider";
import { Moon, Sun } from "lucide-react";

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  return (
    <header
      className="flex items-center shadow-lg py-4
    justify-between px-6 sticky top-0 dark:bg-[#206e30] bg-white z-50"
    >
      <img src="CKLogo.png" alt="Logo" width={200} height={80} />

      <nav className="lg:flex hidden gap-20 text-lg text-gray-700">
        {links.map((n) => (
          <NavLink
            key={n.title}
            to={n.path}
            className={({ isActive }) =>
              `${isActive ? "text-[#206E30] font-medium dark:text-gray-800" : "text-gray-600 dark:text-white"}`
            }
          >
            {n.title}
          </NavLink>
        ))}
      </nav>

      <nav className="lg:flex hidden justify-between gap-8">
        {authlinks.map((n) => (
          <NavLink
            key={n.title}
            to={n.path}
            className={`border-[#206E30] border px-3 py-1 rounded-md ${n.path === "/signup" ? "text-white bg-[#206E30]" : "bg-white text-[#206E30]"}`}
          >
            {n.title}
          </NavLink>
        ))}
      </nav>

      <button
        onClick={toggleTheme}
        className="px-3 py-1.5 rounded dark:bg-white/70"
      >
        {theme === "dark" ? <Sun /> : <Moon className="text-[#206e30]" />}
      </button>

      <div className="lg:hidden">
        <Mobilenav />
      </div>
    </header>
  );
}
