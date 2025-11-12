import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../utils/api";
import logo from "../assets/pp.jpg";

const CategoryMenu = () => {
  const [categories, setCategories] = useState([]);
  const [hoveredCategory, setHoveredCategory] = useState(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get("categories/");
        setCategories(res.data);
      } catch (err) {
        console.error("Error fetching categories:", err);
      }
    };
    fetchCategories();
  }, []);

  return (
    <div className="relative space-y-4 p-32 rounded-lg ">
      {/* 🔹 Logo fixed to top-left corner */}
      <img
        src={logo}
        alt="logo"
        className="absolute top-4 left-4 w-[120px] h-auto object-cover rounded-lg"
      />

      {categories.map((category) => (
  <div
    key={category.id}
    className="relative group cursor-pointer"
    onMouseEnter={() => setHoveredCategory(category.id)}
    onMouseLeave={() => setHoveredCategory(null)}
  >
    {/* Category Button */}
    <div
      className="
        flex items-center justify-between
        bg-black sm:bg-black 
        px-3 py-1 right-[50%]
        w-full max-w-[100px] sm:max-w-[200px]
        rounded-2xl
        hover:border border-yellow-500
        transition
      "
    >
      <span className="font-semibold text-sm sm:text-base">{category.name}</span>
      <span className="ml-2"></span>
    </div>

    {/* Subcategories */}
    {hoveredCategory === category.id && category.subcategories?.length > 0 && (
      <div
        className="
          absolute 
          top-0 
          left-[70%] sm:left-[100%]   /* ✅ closer to main category on mobile */
          bg-black/90 text-white 
          min-w-[150px] sm:min-w-[200px] 
          rounded-lg shadow-lg
          p-2 sm:p-3
          z-10
        "
      >
        {category.subcategories.map((sub) => (
          <Link
            key={sub.id}
            to={`/videos/${sub.slug.toLowerCase()}`}
            className="block px-3 py-1 hover:bg-white/10 rounded text-sm sm:text-base whitespace-nowrap"
          >
            {sub.name}
          </Link>
        ))}
      </div>
    )}
  </div>
))}

    </div>
  );
};

export default CategoryMenu;
