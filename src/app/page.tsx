import React from "react";

const Home = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-6">Welcome to My Website</h1>
      <img
        src="/sample.jpg" // public folder me pic rakho
        alt="Sample"
        className="mx-auto w-64 h-64 object-cover rounded-lg shadow-md"
      />
      <p className="mt-4 text-lg text-gray-700">
        This is a simple Next.js 15 + Tailwind CSS + TypeScript project.
      </p>
    </div>
  );
};

export default Home;
