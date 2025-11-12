import { useEffect, useState } from "react";
import axios from "axios";

const PS2Videos = () => {
  const [videos, setVideos] = useState([]);
  const [gameModes, setGameModes] = useState([]);
  const [selectedMode, setSelectedMode] = useState("");

  // 🔹 Fetch all game modes
  useEffect(() => {
    axios.get(`${import.meta.env.VITE_BASE_URL}gamemodes/`).then((res) => {
      setGameModes(res.data);
    });
  }, []);

  // 🔹 Fetch PS2 videos (filtered by game mode if selected)
  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const baseUrl = `${import.meta.env.VITE_BASE_URL}videos/ps2/`;
        const url = selectedMode ? `${baseUrl}?gamemode=${selectedMode}` : baseUrl;
        const res = await axios.get(url);
        setVideos(res.data);
      } catch (error) {
        console.error("Error fetching PS2 videos:", error);
      }
    };

    fetchVideos();
  }, [selectedMode]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* 🎮 Page Header */}
      <h1 className="text-2xl sm:text-3xl font-bold mb-8 text-center text-white">
        🎮 PS2 Game Videos
      </h1>

      {/* 🕹️ Game Mode Filter */}
      <div className="flex justify-center mb-10">
        <select
          value={selectedMode}
          onChange={(e) => setSelectedMode(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 text-black focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition"
        >
          <option value="">All Game Modes</option>
          {gameModes.map((mode) => (
            <option key={mode.id} value={mode.slug}>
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
            className="bg-white rounded-xl shadow-md hover:shadow-xl transform hover:-translate-y-1 transition duration-300 overflow-hidden"
          >
            {/* Video Player */}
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
              <h2 className="font-semibold text-gray-900 text-sm sm:text-base truncate">
                {vid.title}
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 mt-1">
                {vid.gamemode_name}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* 🚫 Empty State */}
      {!videos.length && (
        <p className="text-center text-gray-400 mt-10">
          No PS2 videos available yet.
        </p>
      )}
    </div>
  );
};

/* 🔍 Helper: Extract YouTube video ID */
function getYouTubeId(url) {
  const regExp =
    /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11 ? match[2] : null;
}

export default PS2Videos;
