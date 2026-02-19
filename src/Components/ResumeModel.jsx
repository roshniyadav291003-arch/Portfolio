import { useState } from "react";
import { Eye, Download } from "lucide-react";
import Resume from "../assets/Resume.pdf";
import { useNavigate } from "react-router";

export default function ResumeModal() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="h-screen w-screen bg-black relative">
      {/* Centered Card */}
      <div
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2
                      w-70 h-50 bg-white rounded-lg shadow-lg p-6 flex flex-col justify-between"
      >
        {/* Titles stacked vertically */}
        <div className="flex flex-col items-start gap-1">
          <h2 className="text-sm font-medium text-gray-900 dark:text-white">
            Resume Options
          </h2>
          <h2 className="text-xs text-gray-400">
            You can preview or download Karan Chavda's resume.
          </h2>
        </div>

        {/* Buttons */}
        <div className="flex flex-col gap-2 py-4">
          {/* Preview Resume */}
          <a
            href={Resume}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1 px-2 py-1 text-sm
    hover:bg-green-600 transition border-2 border-blue-500 rounded-lg"
          >
            <Eye size={14} /> Preview Resume
          </a>

          {/* Download Resume */}
          <a
            href={Resume}
            download
            className="flex items-center justify-center gap-1 px-2 py-1 text-sm
    bg-blue-600 text-white rounded hover:bg-blue-500 transition"
          >
            <Download size={14} /> Download Resume
          </a>
        </div>
        {/* Close button */}
        <button
          onClick={() => {
            // Navigate to home page ("/")
            navigate("/");

            // Optional: Scroll to Hero section after a short delay
            setTimeout(() => {
              const heroSection = document.getElementById("hero");
              if (heroSection) {
                heroSection.scrollIntoView({ behavior: "smooth" });
              }
            }, 50);
          }}
          className="absolute bottom-4 right-4 text-xs text-gray-500 hover:underline transition z-50"
        >
          Close
        </button>
      </div>
    </div>
  );
}
