import './App.css'
import { Routes, Route } from 'react-router-dom'
import RoadmapBuilder from "./Components/home";
import RoadmapDetail from "./Components/RoadmapDetail";
import StartLearning from "./Components/StartLearning";
import Signup from "./Components/Signup";
import ScrollToTop from "./Components/ScrollToTop";

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<RoadmapBuilder />} />
        <Route path="/roadmap/:id" element={<RoadmapDetail />} />
        <Route path="/roadmap/:id/learn" element={<StartLearning />} />
        <Route path="/signup" element={<Signup/>} />
      </Routes>
    </>
  );
}

export default App;