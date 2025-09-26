// src/components/About.jsx

import newm from "../assets/newm.jpg"
export default function About() {
  return (
    <section className="bg-gray-100 py-16 px-6 md:px-12">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* Image / Illustration */}
        <div className="flex justify-center">
          <img
            src={newm}
            alt="About illustration"
            className="rounded-2xl shadow-lg"
          />
        </div>

        {/* Text Content */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            About Us
          </h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Welcome to our task management app! We built this platform to help 
            students and professionals organize their daily work, track progress, 
            and achieve their goals more efficiently.
          </p>
          <p className="text-gray-600 leading-relaxed mb-6">
            Our mission is simple: make productivity easy and fun. Whether you're 
            managing projects, personal tasks, or deadlines, we’ve got the tools 
            you need.
          </p>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700 transition">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}
