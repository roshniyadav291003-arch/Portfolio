import Profile from "../assets/profile.jpg";
import { FileText } from "lucide-react";
import ResumePage from "../Components/ResumeModel.jsx";
import { Link } from "react-router-dom";
import { useState } from "react";

import { motion } from "framer-motion";
export default function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <section
      id="Hero"
      className="min-h-screen flex items-center justify-center
      bg-gray-50 dark:bg-gray-900
      text-black dark:text-white
      px-6 md:px-20 py-20
      relative overflow-hidden transition-colors duration-300"
    >
      {/* Middle radial shading (ONLY center, no card) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="w-[600px] h-[600px] rounded-full
          bg-[radial-gradient(circle,_rgba(59,130,246,0.18),_transparent_65%)]
          dark:bg-[radial-gradient(circle,_rgba(59,130,246,0.12),_transparent_65%)]"
        ></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Profile Image */}
        <motion.div
  initial={{ scale: 0 }}
  animate={{ scale: 1 }}
  transition={{ delay: 0.3, duration: 0.6, type: "spring" }}
  className="w-36 h-36 md:w-40 md:h-40 rounded-full overflow-hidden 
  border border-black shadow-lg mb-6"
>
          <img
            src={Profile}
            alt="Profile"
            className="w-full h-full object-cover object-top"
          />
        </motion.div>

        {/* Name */}
       <motion.h1
  initial={{ y: -40, opacity: 0 }}
  animate={{ y: 0, opacity: 1 }}
  transition={{ delay: 0.5, duration: 0.6 }}
  className="text-3xl md:text-4xl font-bold mb-2"
>
  Roshni Yadav
</motion.h1>

        {/* Role */}
        <h2 className="text-sm md:text-base text-gray-700 dark:text-gray-300 font-medium mb-3">
          Creative Full Stack Developer & UI/UX Enthusiast
        </h2>

        {/* Description */}
        <p className=" md:text-2xl text-gray-500 dark:text-gray-400 max-w-xl leading-relaxed mb-6">
          Passionate about building beautiful, functional, and user-friendly web
          experiences.
        </p>

        {/* Resume */}
        <Link
  to="/resume"
  className="bg-blue-500 hover:bg-blue-400 text-white px-5 py-1.5 text-xs rounded-md transition inline-flex items-center gap-2"
>
  <FileText className="w-7 h-6" />
  Resume
</Link>
      </div>
      {isModalOpen && <ResumeModal onClose={() => setIsModalOpen(false)} />}
    </section>
  );
}
