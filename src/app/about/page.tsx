import React from "react";

const About = () => {
  return (
    <div className="max-w-2xl mx-auto text-center">
      <h1 className="text-3xl font-bold mb-4">About Me</h1>
      <img
        src="/profile.jpg" // public folder me pic rakho
        alt="Profile"
        className="mx-auto w-40 h-40 rounded-full shadow-md"
      />
      <p className="mt-6 text-lg text-gray-700">
        Hello! I’m Maryam, learning Next.js, Tailwind CSS, and TypeScript.
        This project is my practice to build professional and responsive websites.
      </p>
    </div>
  );
};

export default About;
