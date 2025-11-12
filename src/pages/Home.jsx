import HeroSection from "../components/HeroSection";
import RandomVideos from "../components/RandomVideos";
import NewsSection from "../components/NewsSection ";


const Home = () => {
  return (
    <div className="w-full">
      <HeroSection />
      <RandomVideos />
      <NewsSection />
    </div>
  );
};

export default Home;
