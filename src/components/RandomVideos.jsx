import { useEffect, useState } from "react";
import api from "../utils/api";
import { useNavigate } from "react-router-dom";

const RandomVideos = () => {
  const [videos, setVideos] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const res = await api.get("videos/random/");
        setVideos(res.data);
      } catch (err) {
        console.error("Error fetching random videos:", err);
      }
    };
    fetchVideos();
  }, []);

  if (!videos.length)
    return (
      <div className="flex justify-center items-center h-[60vh] text-gray-300 text-lg">
        Loading videos...
      </div>
    );

  return (
    <section className="relative py-16 bg-linear-to-b from-gray-950 via-black to-gray-900 text-white overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,0,0.05),transparent_70%)] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        <h2 className="text-3xl font-extrabold mb-10 text-center drop-shadow-md">
          🎥 Random <span className="text-yellow-400">Videos</span>
        </h2>

        {/* ✅ 2 columns on mobile, 3 on medium, 5 on large */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {videos.map((video) => (
            <div
              key={video.id}
              onClick={() => navigate(`/videos/${video.id}`)}
              className="
                group bg-linear-to-br from-gray-800/70 to-gray-900/90
                backdrop-blur-lg
                rounded-2xl overflow-hidden 
                shadow-[0_4px_20px_rgba(0,0,0,0.3)]
                border border-gray-700 hover:border-yellow-400
                cursor-pointer transition-all duration-300 
                hover:shadow-[0_8px_30px_rgba(255,215,0,0.15)]
                hover:-translate-y-2 hover:scale-[1.03]
              "
            >
              <div className="relative">
                <iframe
                  className="w-full h-32 sm:h-40 md:h-44 lg:h-40 xl:h-48 rounded-t-2xl"
                  src={`https://www.youtube.com/embed/${getYouTubeId(
                    video.youtube_url
                  )}`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              <div className="p-3 sm:p-4">
                <h3 className="font-semibold text-white text-xs sm:text-sm md:text-base truncate">
                  {video.title}
                </h3>
                <p className="text-[10px] sm:text-xs text-gray-400 mt-1">
                  {video.category_name}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

function getYouTubeId(url) {
  const regExp =
    /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11 ? match[2] : null;
}

export default RandomVideos;
