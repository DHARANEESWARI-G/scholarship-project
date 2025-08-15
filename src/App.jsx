import React, { useState } from "react";
import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/NavBar/Navbar";
import Homepage from "./components/Home/Homepage";
import Vision from "./components/Vision/Vision";
import Services from "./components/Services/Services";
import Testimonials from "./components/Testimonials/Testimonials";
import FAQ from "./components/FAQ/FAQ";
import ContactUs from "./components/ContactUs/ContactUs";
import Footer from "./components/Footer/Footer";
import AuthOverlay from "./components/AuthOverlay/AuthOverlay";
import Login from "./components/Auth/Login";
import StudentHome from "./components/Student/StudentHome/StudentHome";
import Registration from "./components/Student/Registration/Registration";  // Import Registration
import Document from "./components/Student/Document/Document";  // Import Document
import ApplicationReview from "./components/Admin/ApplicationReview";
import Admin from "./components/Admin/Admin";

const App = () => {
  const [overlayMode, setOverlayMode] = useState(null);

  const toggleOverlay = (mode) => {
    setOverlayMode(mode);
  };

  const closeOverlay = () => {
    setOverlayMode(null);
  };

  return (
    <Router>
      <div>
        {/* Navbar always visible */}
        <Navbar toggleOverlay={toggleOverlay} />

        <Routes>
          {/* Home Page with all sections */}
          <Route
            path="/"
            element={
              <>
                <section id="homepage">
                  <Homepage />
                </section>
                <section id="vision">
                  <Vision />
                </section>
                <section id="services">
                  <Services />
                </section>
                <section id="testimonials">
                  <Testimonials />
                </section>
                <section id="faq">
                  <FAQ />
                </section>
                <section id="contact-us">
                  <ContactUs />
                </section>
                <Footer />
                {overlayMode && (
                  <AuthOverlay mode={overlayMode} closeOverlay={closeOverlay} />
                )}
              </>
            }
          />

          {/* Login Page */}
          <Route path="/login" element={<Login />} />

          {/* Student Dashboard */}
          <Route path="/student-home" element={<StudentHome />} />

          {/* Add routes for Registration and Document Upload */}
          <Route path="/registration" element={<Registration />} />
          <Route path="/document" element={<Document />} />

          {/* Admin Dashboard */}
          <Route path="/admin-home" element={<Admin />} />
          <Route path="/application-review" element={<ApplicationReview />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
