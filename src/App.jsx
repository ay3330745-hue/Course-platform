import { Routes, Route } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";

// Pages
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";
import About from "./pages/About";
import Placement from "./pages/Placement";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import OnlineInternship from "./pages/OnlineInternship";
import OfflineInternship from "./pages/OfflineInternship";
import MyEnrollments from "./pages/MyEnrollments";
import NotFound from "./pages/NotFound";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <>
      <ScrollToTop />
      {/* Navbar will always stay visible */}
      <Navbar />
      

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:slug" element={<CourseDetails />} />

        <Route path="/about" element={<About />} />
        <Route path="/placement" element={<Placement />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route
          path="/internships/online"
          element={<OnlineInternship />}
        />

        <Route
          path="/internships/offline"
          element={<OfflineInternship />}
        />

        <Route path="/my-enrollments" element={<MyEnrollments />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;