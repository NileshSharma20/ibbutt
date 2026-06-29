import { useRef } from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Player from './components/Player';
import ScrollToTop from './components/ScrollToTop';
import Nsfw from './pages/NSFW/Nsfw';
import Choice from './pages/Choice/Choice';
import ClassyButt from './pages/ClassyButt/ClassyButt';
import Failed from './pages/ClassyButt/Failed';
import Mint from './pages/Mint/Mint';
import NotFound from './pages/NotFound/NotFound';


function App() {
  const music_url = "/music/web_music.mp3"

  const playerRef = useRef(null)

  return (
    <>
    <Router>
      <ScrollToTop />
      <div className="container">

      <Player ref={playerRef} url={music_url} />
        <Routes>
          <Route path="/" element={<Nsfw startMusic={() => playerRef.current?.play()} />} />
          {/* <Route path='/light-it-up' element={<LandingPage />} /> */}
          <Route path='/choice' element={<Choice />} />
          <Route path='/failed' element={<Failed />} />
          <Route path='/welcome' element={<ClassyButt />} />
          <Route path='/mint' element={<Mint />} />

          <Route path='*' element={<NotFound/>} />
        </Routes>
      </div>
    </Router>
    </>
  );
}

export default App;
