
import { Routes, Route } from "react-router";
import "./App.css";

// Page imports
import Home from "./pages/Home";
import About from "./pages/AboutUs";
import ProblemSolver from "./pages/ProblemSolver";
import Practice from "./pages/Practice";
import Auth from "./pages/Auth";
import MyProgress from "./pages/MyProgress";

function App() {
  return (
    <Routes>
      {/* Homepage */}
      <Route path="/" element={<Home />} />

      {/* About Us */}
      <Route path="/about" element={<About />} />

      {/* Problems and Practice */}
      <Route path="/practice" element={<Practice />} />
      <Route
        path="/problems/:problemId"
        element={<ProblemSolver />}
      />

      {/* User Progress */}
      <Route path="/progress" element={<MyProgress />} />

      {/* Account and Registration */}
      <Route path="/auth" element={<Auth />} />

      {/* Activities */}
      <Route
        path="/activities"
        element={<h1>Activities</h1>}
      />

      {/* Frequently Asked Questions */}
      <Route
        path="/faq"
        element={<h1>Frequently Asked Questions</h1>}
      />
    </Routes>
  );
}

export default App;
