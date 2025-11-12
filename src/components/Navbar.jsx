import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../assets/pp.jpg";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-lg bg-black/70 border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-3 flex justify-between items-center text-white">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center space-x-2 hover:scale-105 transition-transform duration-300"
        >
          <img
            className="w-[130px] h-[50px] object-cover rounded-lg shadow-[0_0_10px_rgba(59,130,246,0.6)]"
            src={logo}
            alt="logo"
          />
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-10 font-semibold tracking-wide">
          {["Home", "About", "Contact Us"].map((item) => (
            <NavLink
              key={item}
              to={`/${item === "Home" ? "" : item.toLowerCase().replace(" ", "")}`}
              className={({ isActive }) =>
                `relative group ${
                  isActive ? "text-blue-400" : "text-gray-200"
                } transition-colors duration-300`
              }
            >
              {item}
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-blue-500 group-hover:w-full transition-all duration-300"></span>
            </NavLink>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-200 hover:text-blue-400 transition"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-black/90 border-t border-white/10 backdrop-blur-md shadow-lg">
          <div className="flex flex-col items-center py-4 space-y-4 text-gray-200">
            {["Home", "About", "Contact Us"].map((item) => (
              <NavLink
                key={item}
                to={`/${item === "Home" ? "" : item.toLowerCase().replace(" ", "")}`}
                className={({ isActive }) =>
                  `text-lg ${
                    isActive ? "text-blue-400 font-semibold" : "hover:text-blue-400"
                  } transition-all`
                }
                onClick={() => setIsOpen(false)}
              >
                {item}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
