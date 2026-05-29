import { Routes, Route } from "react-router-dom"

import Home from "./pages/Home"
import Streams from "./pages/Streams"
import Courses from "./pages/Courses" 
import FuturePathways from "./pages/FuturePathways"
import Saved from "./pages/Saved"
import CompetitiveExams from "./pages/CompetitiveExams";
import ProgrammingRoadmap from "./pages/ProgrammingRoadmap";
import InternshipExplorer from "./pages/InternshipExplorer"
import CareerPathPlanner from "./pages/CareerPathPlanner"
import AIMentor from "./pages/AIMentor"

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/streams" element={<Streams />} />
      <Route path="/courses/:streamId" element={<Courses />} />
      <Route path="/roadmap/:courseId" element={<FuturePathways />} />
      <Route path="/competitive-exams" element={<CompetitiveExams />} />
      <Route path="/programming-roadmap" element={<ProgrammingRoadmap />}/>
      <Route path="/internships" element={<InternshipExplorer />}/>
      <Route path="/career-planner" element={<CareerPathPlanner />}/>
      <Route path="/ai-mentor" element={<AIMentor />}/>
      <Route path="/saved" element={<Saved />} />
    </Routes>
  )
}

export default App