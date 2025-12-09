import React from "react";
import { motion } from "framer-motion";


export default function Education() {
  const education = [
    {
      title: "Master of Computer Applications (MCA)",
      college: "Naresh i Technologies, Hyderabad",
      year: "Jan 2025 – Oct 2025",
      description:
        "Focused on Full Stack Development, React, Node.js, and scalable web applications.",
    },
    {
      title: "Bachelor of Computer Applications (BCA)",
      college: "SAGE University, Indore",
      year: "Aug 2021 – Jun 2024",
      description:
        "Developed strong foundations in programming, data structures, and database management.",
    },
  ];

  const certifications = [
    {
      name: "Full Stack Web Development Training",
      org: "Naresh i Technologies, Hyderabad",
      year: "2025",
      link: "https://drive.google.com/file/d/1bQUBQz9JBSE44UEbV22cxXV-z-tGyl_-/view",
    },
    {
      name: "Web Development Course",
      org: "Apna College",
      year: "2024",
      link: "https://drive.google.com/file/d/1X__UKBAdY1bAYfQqQ_f8n6Pk9M8BoF9h/view?usp=drivesdk",
    },
  ];

  return (
    <section
      id="education"
      className="relative py-20 px-6 md:px-16 bg-gradient-to-br from-[#fff8f3] via-[#fefcff] to-[#f8fbff] text-gray-900 overflow-hidden"
    >
      {/* Floating Gradient Background Circles */}
      <div className="absolute top-0 left-0 w-60 h-60 bg-[#ffd6d6]/50 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-[#ffeabf]/40 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-16">
          <span className="bg-gradient-to-r from-[#ff9eaa] via-[#ffce73] to-[#ffd6d6] bg-clip-text text-transparent drop-shadow-sm">
            Education & Certifications
          </span>
        </h2>

        {/* Education Section */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold mb-8 text-center text-[#ff9eaa]">
            🎓 Education
          </h3>
          <div className="grid md:grid-cols-2 gap-10">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 200, damping: 12 }}
                className="bg-white/80 backdrop-blur-md border border-[#ffe8e8] rounded-2xl shadow-lg hover:shadow-2xl hover:border-[#ffb6b9] p-8 transition-all duration-300"
              >
                <h4 className="text-xl font-semibold text-[#ff9eaa] mb-2">
                  {edu.title}
                </h4>
                <p className="text-gray-700 font-medium">{edu.college}</p>
                <p className="text-sm text-gray-500 mb-3">{edu.year}</p>
                <p className="text-gray-700 leading-relaxed">{edu.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications Section */}
        <div>
          <h3 className="text-2xl font-semibold mb-8 text-center text-[#ffce73]">
            🏅 Certifications
          </h3>
          <div className="grid md:grid-cols-2 gap-10">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 200, damping: 12 }}
                className="bg-white/80 backdrop-blur-md border border-[#fff3d6] rounded-2xl shadow-lg hover:shadow-2xl hover:border-[#ffce73] p-8 transition-all duration-300"
              >
                <h4 className="text-xl font-semibold text-[#ffce73] mb-2">
                  {cert.name}
                </h4>
                <p className="text-gray-700 font-medium">{cert.org}</p>
                <p className="text-sm text-gray-500 mb-3">{cert.year}</p>
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#ff9eaa] hover:text-[#ffce73] underline transition-colors"
                >
                  View Certificate →
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
