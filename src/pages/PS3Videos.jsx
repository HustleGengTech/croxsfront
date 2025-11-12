import { useEffect, useState } from "react";
import axios from "axios";

const PS3Videos = () => {
  const [videos, setVideos] = useState([]);
  const [gameModes, setGameModes] = useState([]);
  const [selectedMode, setSelectedMode] = useState("");

  // 🔹 Fetch Game Modes
  useEffect(() => {
    axios.get(`${import.meta.env.VITE_BASE_URL}gamemodes/`).then((res) => {
      setGameModes(res.data);
    });
  }, []);

  // 🔹 Fetch Videos
  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const baseUrl = `${import.meta.env.VITE_BASE_URL}videos/ps3/`;
        const url = selectedMode ? `${baseUrl}?gamemode=${selectedMode}` : baseUrl;
        const res = await axios.get(url);
        setVideos(res.data);
      } catch (error) {
        console.error("Error fetching PS3 videos:", error);
      }
    };

    fetchVideos();
  }, [selectedMode]);

  return (
    <section className="bg-linear-to-b from-black via-gray-900 to-black text-white py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 🎮 Header */}
        <h1 className="text-2xl sm:text-3xl font-extrabold mb-8 text-center text-yellow-400 drop-shadow-lg">
          🎮 PS3 Game Videos
        </h1>

        {/* 🕹️ Filter Dropdown */}
        <div className="flex justify-center mb-10">
          <select
            value={selectedMode}
            onChange={(e) => setSelectedMode(e.target.value)}
            className="bg-gray-800 text-white border border-gray-700 rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition-all"
          >
            <option value="">All Game Modes</option>
            {gameModes.map((mode) => (
              <option key={mode.id} value={mode.slug} className="text-black">
                {mode.name}
              </option>
            ))}
          </select>
        </div>

        {/* 🎥 Videos Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {videos.map((vid) => (
            <div
              key={vid.id}
              className="bg-gray-900 rounded-xl shadow-md hover:shadow-2xl hover:scale-[1.03] transition-transform duration-300 overflow-hidden border border-gray-800"
            >
              {/* Embedded Video */}
              <div className="aspect-w-16 aspect-h-9">
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${getYouTubeId(vid.youtube_url)}`}
                  title={vid.title}
                  allowFullScreen
                ></iframe>
              </div>

              {/* Video Info */}
              <div className="p-3 sm:p-4">
                <h2 className="font-semibold text-base sm:text-lg text-yellow-400 truncate">
                  {vid.title}
                </h2>
                <p className="text-xs sm:text-sm text-gray-300 mt-1">
                  {vid.gamemode_name}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* 🚫 Empty State */}
        {!videos.length && (
          <p className="text-center text-gray-400 mt-10">
            No PS3 videos available yet.
          </p>
        )}
      </div>
    </section>
  );
};

/* 🔍 Extract YouTube video ID */
function getYouTubeId(url) {
  const regExp =
    /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11 ? match[2] : null;
}

export default PS3Videos;
