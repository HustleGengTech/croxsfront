import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const SingleVideo = () => {
  const { id } = useParams();
  const [videoData, setVideoData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVideo = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_BASE_URL}videos/${id}/`);
        setVideoData(res.data);
      } catch (error) {
        console.error("Error fetching video:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchVideo();
  }, [id]);

  if (loading)
    return (
      <div className="w-full h-[60vh] flex items-center justify-center text-gray-400 text-lg">
        Loading...
      </div>
    );

  if (!videoData || !videoData.video)
    return (
      <div className="w-full h-[60vh] flex items-center justify-center text-gray-400 text-lg">
        No video available
      </div>
    );

  const video = videoData.video;
  let relatedVideos = videoData.related_videos || [];

  const getYouTubeId = (url) => {
    if (!url) return null;
    const match = url.match(
      /(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
    );
    return match ? match[1] : null;
  };

  relatedVideos = relatedVideos.sort(() => 0.5 - Math.random()).slice(0, 5);

  const youtubeId = getYouTubeId(video.youtube_url);
  const embedUrl = youtubeId
    ? `https://www.youtube.com/embed/${youtubeId}`
    : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 text-white">
      {/* 🎬 Main Video Player */}
      <div className="relative w-full aspect-video bg-black rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.5)] mb-10">
        {embedUrl ? (
          <iframe
            src={embedUrl}
            title={video.title}
            className="w-full h-full"
            allowFullScreen
          ></iframe>
        ) : (
          <div className="flex items-center justify-center h-full text-gray-500">
            No video available
          </div>
        )}
      </div>

      {/* 📝 Video Info */}
      <div className="mb-10">
        <h2 className="text-3xl font-extrabold mb-3">{video.title}</h2>
        <p className="text-gray-300 mb-4 leading-relaxed">
          {video.description || "No description available."}
        </p>
        <div className="text-sm text-gray-400">
          Category:{" "}
          <span className="text-yellow-400 font-semibold">
            {video.category_name}
          </span>{" "}
          →{" "}
          <span className="text-yellow-300 font-semibold">
            {video.subcategory_name}
          </span>
        </div>
      </div>

      {/* 🔹 Related Videos */}
      {relatedVideos.length > 0 && (
        <div>
          <h3 className="text-2xl font-bold mb-6 text-yellow-400 border-b border-yellow-500/30 pb-2">
            Related Videos
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
            {relatedVideos.map((rel) => {
              const relYoutubeId = getYouTubeId(rel.youtube_url);
              const relEmbedUrl = relYoutubeId
                ? `https://www.youtube.com/embed/${relYoutubeId}`
                : null;

              return (
                <div
                  key={rel.id}
                  className="group bg-linear-to-br from-gray-800/60 to-gray-900/80 rounded-xl overflow-hidden border border-gray-700 hover:border-yellow-400 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(255,215,0,0.15)]"
                >
                  {relEmbedUrl ? (
                    <iframe
                      src={relEmbedUrl}
                      title={rel.title}
                      className="w-full h-32 sm:h-40 md:h-44"
                      allowFullScreen
                    ></iframe>
                  ) : (
                    <div className="h-40 flex items-center justify-center text-gray-500 bg-gray-900">
                      No preview
                    </div>
                  )}

                  <div className="p-3 sm:p-4">
                    <Link
                      to={`/videos/${rel.id}`}
                      className="font-semibold text-sm sm:text-base text-white group-hover:text-yellow-400 transition"
                    >
                      {rel.title}
                    </Link>
                    <p className="text-xs text-gray-400 mt-1">
                      {rel.category_name}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default SingleVideo;
