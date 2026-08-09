import React from "react";
import Reveal from "./Reveal";

const Contact = () => {
  return (
    <div
      id="contact"
      className="bg-dark-blue bg-glow text-gray-300 w-full h-screen flex items-center justify-center"
    >
      <Reveal className="max-w-lg w-full px-6 text-center">
        {/* Title */}
        <h2
          className="text-5xl font-bold text-gradient animate-gradient-shift pb-4 border-b-4 border-blue-900"
          style={{ fontFamily: "Raleway, sans-serif" }}
        >
          Get in Touch
        </h2>
        <p className="text-gray-400 text-lg mt-4">
          Feel free to reach out for collaborations or just a friendly chat!
        </p>

        {/* Form */}
        <form
          action="https://getform.io/f/5dfcabdf-425e-43cc-b9ea-b1dab1e28778"
          method="POST"
          className="mt-8 space-y-6"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            className="w-full p-4 bg-gray-800 text-white rounded-lg shadow transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent-400 focus:scale-[1.01]"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            className="w-full p-4 bg-gray-800 text-white rounded-lg shadow transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent-400 focus:scale-[1.01]"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            className="w-full p-4 bg-gray-800 text-white rounded-lg shadow transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent-400 focus:scale-[1.01]"
          ></textarea>
          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg shadow-lg hover:shadow-cyan-400/30 hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 font-medium text-lg"
          >
            Send Message
          </button>
        </form>
      </Reveal>
    </div>
  );
};

export default Contact;
