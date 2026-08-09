import React from "react";

const About = () => {
  return (
    <div
      id="about"
      className="w-full min-h-screen bg-dark-blue text-gray-300 flex flex-col justify-center items-center py-12"
    >
      <div className="max-w-screen-lg text-center px-8">
        <h2
          className="text-5xl font-bold text-blue-500 border-b-4 border-blue-900 pb-4"
          style={{ fontFamily: "Raleway, sans-serif" }}
        >
          About
        </h2>
        <p
          className="text-lg mt-8 leading-relaxed"
          style={{ fontFamily: "Poppins, sans-serif" }}
        >
        Software Engineer II at JPMorgan Chase, where I build fraud
        prevention and payment safeguard systems in React, TypeScript,
        Java, and Kafka that protect $1B+ in daily payment volume. AWS
        Certified Developer with a B.S. in Computer Science (Minor in
        Mathematics) from Purdue University. Outside of work, I build
        tools like the dictionary and blog on this site to help preserve
        Ge'ez, Tigrinya, and Amharic language and culture.
        </p>
      </div>
    </div>
  );
};

export default About;
