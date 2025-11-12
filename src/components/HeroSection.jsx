import { useEffect, useState } from "react";
import api from "../utils/api";
import CategoryMenu from "./CategoryMenu";

const HeroSection = () => {
  const [hero, setHero] = useState(null);

  useEffect(() => {
    const fetchHero = async () => {
      try {
        const res = await api.get("hero/");
        setHero(res.data);
      } catch (err) {
        console.error("Error fetching hero:", err);
      }
    };
    fetchHero();
  }, []);

  return (
    <header className="relative w-full min-h-[90vh] flex flex-col md:flex-row items-center bg-black justify-between text-white overflow-hidden">
      {/* ✅ Background media */}
      {hero?.media_type === "video" ? (
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
        >
          <source
            src={
              hero?.media_file?.startsWith("http")
                ? hero.media_file
                : `${
                    import.meta.env.VITE_BASE_URL || "http://localhost:8000"
                  }${hero.media_file}`
            }
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
      ) : (
        hero?.media_file && (
          <img
            src={
              hero.media_file.startsWith("http")
                ? hero.media_file
                : `${
                    import.meta.env.VITE_BASE_URL || "http://localhost:8000"
                  }${hero.media_file}`
            }
            alt="Hero background"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )
      )}

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Left: Category Menu */}
      <div className="relative z-10 w-full md:w-1/3 pl-4 md:pl-12 mb-6 md:mb-0">
        <CategoryMenu />
      </div>

      {/* Right: Hero Text */}
      <div className="relative z-10 w-full md:w-1/2 px-4 md:pr-12 text-center md:text-right">
        <h3 className="text-2xl md:text-3xl font-bold mb-4">{hero?.title}</h3>
        <p className="text-base md:text-lg mb-6">{hero?.description}</p>
        {hero?.button_text && (
          <a
            href={hero.button_link}
            className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-full inline-block font-semibold transition"
          >
            {hero.button_text}
          </a>
        )}
      </div>
    </header>
  );
};

export default HeroSection;
