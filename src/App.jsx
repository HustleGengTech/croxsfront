import { useState } from 'react'
import { Router, Routes, Route } from "react-router-dom";
import Navbar from './components/Navbar';
import Home from './pages/Home';
import SingleVideo from './components/SingleVideo ';
import PS5Videos from './pages/PS5Videos';
import PS4Videos from './pages/PS4Videos';
import PS3Videos from './pages/PS3Videos';
import PS2Videos from './pages/PS2Videos';
import W11 from './pages/W11';
import XBOXVideos from './pages/XBOXVideos';
import TalkShow from './pages/TalkShow';
import CornerTalk from './pages/CornerTalk';
import CroxCup from './pages/CroxCup';
import CroxLeague from './pages/CroxLeague';

function App() {

  return (
    <>
      <div className="w-full max-w-full overflow-x-hidden">
        <main className="pt-20">
          <Navbar/>
          <Routes>
            <Route path='/' element={<Home/>}></Route>
            <Route path="/videos/:id" element={<SingleVideo />} />
            <Route path="/videos/ps5" element={<PS5Videos />} />
            <Route path="/videos/ps4" element={<PS4Videos />} />
            <Route path="/videos/ps3" element={<PS3Videos />} />
            <Route path="/videos/ps2" element={<PS2Videos />} />
            <Route path="/videos/XBOX" element={<XBOXVideos />} />
            <Route path="/videos/W11-08" element={<W11 />} />
            <Route path="/videos/Croxstatstalkshow" element={<TalkShow />} />
            <Route path="/videos/The-Cornerzone" element={<CornerTalk />} />
            <Route path="/videos/Croxstats-Cup" element={<CroxCup />} />
            <Route path="/videos/Croxstats-League" element={<CroxLeague />} />
          </Routes>

        </main>
      </div>
    </>
  )
}

export default App
