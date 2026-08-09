import React from "react";
import { Helmet } from "react-helmet";
import profile from "../assets/profile1.png";
import About from "./personal/About";
import Experience from "./personal/Experience";
import Projects from "./personal/Projects";
import Contact from "./personal/Contact";

const Home = () => {
  return (
    <div className="pt-32 bg-dark-blue">
      <Helmet>
        <title>Samuel Fessehaye | Software Engineer</title>
        <meta
          name="description"
          content="Samuel Fessehaye's personal portfolio: Software Engineer II at JPMorgan Chase with a B.S. in Computer Science from Purdue University."
        />
        <link rel="canonical" href="https://samuelwfessehaye.com/" />
      </Helmet>
      {/* Hero Section */}
      <div
        id="home"
        className="flex items-center h-screen w-full bg-dark-blue bg-glow text-white justify-center pt-40 md:pt-0 mb-5"
      >
        <div className="flex flex-col md:flex-row items-center px-6 max-w-screen-lg space-y-8 md:space-y-0">
          {/* Text Content */}
          <div className="flex flex-col items-start w-full md:w-1/2 space-y-6 animate-fade-in-up">
            <h1
              className="text-6xl font-bold text-gradient animate-gradient-shift"
              style={{ fontFamily: "Great Vibes, cursive" }}
            >
              I'm a Software Engineer
            </h1>
            <p className="text-gray-300 text-lg leading-relaxed">
              Software Engineer II at JPMorgan Chase, building fraud
              prevention and payment safeguard systems. AWS Certified
              Developer with a B.S. in Computer Science (Minor in
              Mathematics) from Purdue University Indianapolis.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="/Samuel_Fessehaye_Resume.pdf"
                download
                className="mt-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-3 rounded-lg shadow-lg font-medium transition-all duration-300 transform hover:scale-105 hover:shadow-cyan-400/30 hover:shadow-2xl"
              >
                Download Resume
              </a>
              <a
                href="https://www.linkedin.com/in/samuel-fessehaye/"
                target="_blank"
                rel="noreferrer"
                className="mt-4 border-2 border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white px-8 py-3 rounded-lg font-medium transition-all duration-300 transform hover:scale-105"
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* Profile Image */}
          <div className="w-full md:w-1/2 flex justify-center animate-fade-in-up">
            <div className="relative animate-float">
              <div className="absolute inset-0 rounded-full bg-cyan-400/30 blur-2xl animate-glow-pulse" />
              <img
                src={profile}
                alt="Profile"
                className="relative rounded-full w-2/3 md:w-3/4 mx-auto shadow-lg ring-4 ring-blue-500/40"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Other Sections */}
      <About />
      <Experience />
      <Projects />
      <Contact />
    </div>
  );
};

export default Home;
