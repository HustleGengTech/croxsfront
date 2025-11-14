import HeroSection from "../components/HeroSection";
import RandomVideos from "../components/RandomVideos";
import NewsSection from "../components/NewsSection ";


const Home = () => {
  return (
    <div className="w-full max-w-full overflow-x-hidden">
      <HeroSection />
      <NewsSection />
      <RandomVideos />
      
    </div>
  );
};

export default Home;
