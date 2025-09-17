import React from "react";
import { Link } from "react-router-dom";
import { FaClock, FaUserCheck, FaClipboardList } from "react-icons/fa";
import { useInView } from "react-intersection-observer";
import "animate.css";

// Reusable component for animated sections
const AnimatedSection = ({ children, delay = 0 }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${
        inView ? `animate__animated animate__fadeInUp animate__delay-${delay}s` : "opacity-0"
      }`}
    >
      {children}
    </div>
  );
};

const Home = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 font-sans">
      {/* Header */}
      <header className="bg-white shadow sticky top-0 z-50">
        <div className="container mx-auto flex justify-between items-center p-4 md:px-8">
          <h1 className="text-2xl font-bold text-teal-600">Attendance Tracker</h1>
          <nav className="space-x-4">
            <Link
              to="/login"
              className="text-gray-700 hover:text-teal-600 font-medium transition-colors duration-300"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="text-gray-700 hover:text-teal-600 font-medium transition-colors duration-300"
            >
              Register
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <AnimatedSection>
          <section className="flex flex-col md:flex-row items-center justify-between bg-gradient-to-r from-cyan-50 to-teal-50 px-6 md:px-20 py-24">
            <div className="md:w-1/2 text-center md:text-left">
              <h2 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
                Streamline Your <br /> Workforce Management
              </h2>
              <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-lg">
                Track attendance, manage leaves, and simplify HR workflows for a productive team.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Link
                  to="/register"
                  className="px-8 py-4 bg-teal-600 text-white rounded-lg font-semibold hover:bg-teal-700 transition-transform transform hover:scale-105 shadow-lg"
                >
                  Get Started Now
                </Link>
                <Link
                  to="/dashboard"
                  className="px-8 py-4 border-2 border-teal-600 text-teal-600 rounded-lg font-semibold hover:bg-teal-100 transition-transform transform hover:scale-105"
                >
                  View Dashboard
                </Link>
              </div>
            </div>
            <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
              <img
                src="https://image.freepik.com/free-vector/attendance-concept-businessman-near-document-clipboard-with-checklist-illustration-web-banner-infographics-mobile-questionnaire-survey-clipboard-task-list_126608-794.jpg"
                alt="Attendance Illustration"
                className="w-4/5 md:w-full rounded-lg shadow-2xl"
              />
            </div>
          </section>
        </AnimatedSection>

        {/* Features Section */}
        <AnimatedSection delay={1}>
          <section className="bg-white py-20">
            <div className="container mx-auto text-center">
              <h3 className="text-3xl font-bold text-gray-900 mb-12">Key Features</h3>
              <div className="grid md:grid-cols-3 gap-10 px-4 md:px-0">
                {[
                  {
                    icon: <FaClock className="text-teal-600 text-5xl mx-auto mb-4" />,
                    title: "Real-Time Attendance",
                    desc: "Accurate, up-to-the-minute attendance tracking for all employees.",
                  },
                  {
                    icon: <FaClipboardList className="text-teal-600 text-5xl mx-auto mb-4" />,
                    title: "Simplified Leave Management",
                    desc: "Request, approve, and track leave with a few simple clicks.",
                  },
                  {
                    icon: <FaUserCheck className="text-teal-600 text-5xl mx-auto mb-4" />,
                    title: "Powerful Admin Dashboard",
                    desc: "Get insightful reports and manage your team efficiently.",
                  },
                ].map((feature, idx) => (
                  <div
                    key={idx}
                    className="p-8 shadow-lg rounded-lg hover:shadow-xl transition transform hover:scale-105"
                  >
                    {feature.icon}
                    <h4 className="text-xl font-semibold mb-2">{feature.title}</h4>
                    <p className="text-gray-600">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </AnimatedSection>

        {/* Stats Section */}
        <AnimatedSection delay={2}>
          <section className="bg-teal-50 py-20">
            <div className="container mx-auto text-center">
              <h3 className="text-3xl font-bold text-gray-900 mb-12">Our Impact</h3>
              <div className="grid md:grid-cols-3 gap-8 px-4 md:px-0">
                {[
                  { number: "500+", label: "Satisfied Employees" },
                  { number: "99%", label: "Uptime & Reliability" },
                  { number: "24/7", label: "Dedicated Support" },
                ].map((stat, idx) => (
                  <div
                    key={idx}
                    className="p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition"
                  >
                    <h4 className="text-4xl font-extrabold text-teal-600 mb-2">{stat.number}</h4>
                    <p className="text-gray-600">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </AnimatedSection>
      </main>

      {/* Footer */}
      <footer className="bg-gray-100 py-6 mt-auto">
        <div className="container mx-auto text-center text-gray-600">
          &copy; {new Date().getFullYear()} Attendance Tracker. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Home;
