import { ExternalLink, Github } from "lucide-react";
import MyantraProject from  "../assets/MyantraProject.png";
import CALCULATORFILE from "../assets/CALCULATORFILE.png";
import TodoApp from "../assets/TodoApp.png";
export default function Projects() {
  const projects = [
    {
      title: "MyantraClone",
      description:
        "	Designed frontend structure using React.js & Tailwind Implemented navigation, product sections, and category layout Focused on reusable components & responsive UI",

      image: MyantraProject, // replace with your image
      tags: ["JavaScript", "HTML", "CSS", "React.js"],
      live: "https://your-live-demo.com",
      code: "https://github.com/roshniyadav291003-arch/Myantra_project",
    },
    {
      title: "Calculator App",
      description:
        "Progressive Web App with theme toggle and calculation history. Features offline functionality, splash screen, keyboard support, dark/light themes, and a lightweight design.",
      image: CALCULATORFILE, // replace with your image
      tags: ["Html ,Css,Javascript ,PWA,Offline Support"],
      live: "https://your-live-demo.com",
      code: "https://github.com/your-username/dds-project",
    },
    {
      title: "To-Do-List App",
      description:
        "The To-Do List App is a simple and modern task management application built with React. It allows users to keep track of their daily tasks in an organized and visually appealing way. The app is designed with a clean user interface, card-style task display, and responsive design.",
      image: TodoApp, // replace with your image
      tags: ["Html ,Css,Javascript "],
      live: "https://your-live-demo.com",
      code: "https://github.com/your-username/dds-project",
    },
  ];

  return (
    <section
      id="Projects"
      className="px-6 md:px-20 py-20 bg-gray-50 dark:bg-gray-900"
    >
      {/* Heading */}
      <h2 className="text-2xl md:text-3xl font-semibold text-center text-blue-600 mb-12">
        Featured Projects
      </h2>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
          >
            {/* Image */}
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 object-cover"
            />

            {/* Content */}
            <div className="p-6">
              <h3 className="text-lg font-semibold mb-2">
                {project.title}
              </h3>

              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-5">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="text-xs px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div className="flex gap-4">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 text-sm
                  border rounded-lg hover:bg-green-600 transition"
                >
                  <ExternalLink size={16} />
                  Live Demo
                </a>

                <a
                  href={project.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 text-sm
                  border rounded-lg hover:bg-green-600 dark:hover:bg-gray-700 transition"
                >
                  <Github size={16} />
                  Source Code
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
