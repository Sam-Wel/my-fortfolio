import React from "react";
import {
  SiTailwindcss,
  SiSpring,
  SiPython,
  SiOracle,
  SiDotnet,
  SiApachekafka,
  SiCplusplus,
  SiTypescript,
  SiNodedotjs,
  SiPostgresql,
} from "react-icons/si";
import { FaReact, FaAws } from "react-icons/fa";
import Reveal from "./Reveal";

const roles = [
  {
    id: 1,
    title: "Software Engineer II",
    company: "JPMorgan Chase & Co.",
    location: "Columbus, OH",
    dates: "02/2025 – Current",
    bullets: [
      "Building fraud prevention and payment safeguard systems using React, TypeScript, Java, and Kafka.",
      "Working across the full stack, from event-driven backend services to customer-facing microfrontends.",
    ],
  },
  {
    id: 2,
    title: "Software Engineer I",
    company: "JPMorgan Chase & Co.",
    location: "Columbus, OH",
    dates: "03/2023 – 02/2025",
    bullets: [
      "Built full-stack analytics tooling and dashboards using Python and React.",
      "Provisioned and managed AWS infrastructure with Terraform across multiple environments.",
    ],
  },
  {
    id: 3,
    title: "Software Engineer Intern",
    company: "JPMorgan Chase & Co.",
    location: "Columbus, OH",
    dates: "06/2022 – 08/2022",
    bullets: [
      "Built internal web applications using React and Spring Boot.",
      "Participated in JPMC's Global Hackathon.",
    ],
  },
];

const skills = [
  { id: 1, icon: <FaReact className="text-blue-400" />, name: "React.js" },
  { id: 2, icon: <SiTypescript className="text-blue-500" />, name: "TypeScript" },
  { id: 3, icon: <SiSpring className="text-green-400" />, name: "Spring Boot" },
  { id: 4, icon: <SiApachekafka className="text-orange-400" />, name: "Kafka" },
  { id: 5, icon: <SiPython className="text-blue-500" />, name: "Python" },
  { id: 6, icon: <SiDotnet className="text-purple-500" />, name: ".NET" },
  { id: 7, icon: <FaAws className="text-yellow-500" />, name: "AWS" },
  { id: 8, icon: <SiNodedotjs className="text-green-500" />, name: "Node.js" },
  { id: 9, icon: <SiPostgresql className="text-sky-400" />, name: "PostgreSQL" },
  { id: 10, icon: <SiOracle className="text-red-500" />, name: "Oracle" },
  { id: 11, icon: <SiCplusplus className="text-blue-300" />, name: "C++" },
  { id: 12, icon: <SiTailwindcss className="text-cyan-500" />, name: "Tailwind CSS" },
];

const Experience = () => {
  return (
    <div
      id="experience"
      className="bg-dark-blue bg-glow text-white flex items-center justify-center px-8 py-20 md:py-28"
    >
      <Reveal className="max-w-4xl w-full">
        <h2
          className="text-5xl font-bold text-blue-500 border-b-4 border-blue-900 pb-4 text-center"
          style={{ fontFamily: "Raleway, sans-serif" }}
        >
          Experience
        </h2>

        <div className="mt-10 space-y-8">
          {roles.map(({ id, title, company, location, dates, bullets }) => (
            <div
              key={id}
              className="bg-gradient-to-b from-blue-700 to-blue-900 p-6 rounded-lg shadow-lg transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <h3 className="text-xl font-bold">
                  {title} <span className="font-normal text-blue-200">· {company}</span>
                </h3>
                <span className="text-sm text-blue-200 whitespace-nowrap">
                  {dates} · {location}
                </span>
              </div>
              <ul className="mt-4 space-y-2 list-disc list-inside text-sm text-gray-200 leading-relaxed">
                {bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <h3
          className="text-2xl font-bold text-blue-500 mt-14 mb-6 text-center"
          style={{ fontFamily: "Raleway, sans-serif" }}
        >
          Tech I Work With
        </h3>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-6">
          {skills.map(({ id, icon, name }) => (
            <div
              key={id}
              className="flex flex-col items-center bg-gradient-to-b from-blue-700 to-blue-900 p-4 rounded-lg shadow hover:scale-105 transform transition-all duration-300"
            >
              <div className="text-3xl mb-2">{icon}</div>
              <p className="text-xs font-medium text-center">{name}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  );
};

export default Experience;
