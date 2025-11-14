import { useEffect, useState } from "react";
import api from "../utils/api";

const NewsSection = () => {
  const [news, setNews] = useState([]);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await api.get("news/");
        setNews(res.data);
      } catch (err) {
        console.error("Error fetching news:", err);
      }
    };
    fetchNews();
  }, []);

  if (!news.length) return null;

  return (
    <section className="py-10 bg-black-500">
      <div className="container mx-auto px-6">
        <h2 className="text-2xl font-bold mb-6 text-center">🗞️ Latest Info & Updates</h2>
        <div className="space-y-4">
          {news.map((item) => (
            <div key={item.id} className="border-b pb-3">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="text-yellow-700 mt-1">{item.content}
                {/* {item.content.length > 50
                  ? item.content.slice(0, 200) + "..."
                  : item.content} */}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
