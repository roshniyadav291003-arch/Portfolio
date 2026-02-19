import { useState, useEffect } from "react";
import { Moon, Sun } from "lucide-react";

export default function Navbar() {
  // const [darkMode, setDarkMode] = useState(false);
  const [active, setActive] = useState("About");

  // useEffect(() => {
  //   if (darkMode) {
  //     document.documentElement.classList.add("dark");
  //   } else {
  //     document.documentElement.classList.remove("dark");
  //   }
  // }, [darkMode]);

  // useEffect(() => {
  //   const sections = document.querySelectorAll("section");
  //   const observer = new IntersectionObserver(
  //     (entries) => {
  //       entries.forEach((entry) => {
  //         if (entry.isIntersecting) {
  //           setActive(entry.target.id);
  //         }
  //       });
  //     },
  //     { threshold: 0.6 }
  //   );
  //   sections.forEach((section) => observer.observe(section));
  //   return () => observer.disconnect();
  // }, []);

  const menuItems = ["About", "Experience", "Skills", "Projects", "Contact"];

  return (
    <nav className="w-full fixed top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl px-6 md:px-15 py-2 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-blue-600 dark:text-blue-400">
          Roshni Yadav
        </h1>

        <ul className="hidden md:flex items-center gap-4 text-xl ml-auto">
          {menuItems.map((item) => (
            <li key={item} className="relative">
              <a
                href={`#${item}`}
                className={`block py-1 transition-colors duration-300 ${
                  active === item
                    ? "text-blue-600 dark:text-blue-400 font-semibold after:w-full"
                    : "text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-600"
                } relative after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:w-0 after:h-0.5 after:bg-blue-600 dark:after:bg-blue-700 after:transition-all after:duration-300 hover:after:w-full`}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        {/* <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-1.5 rounded-md border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
        >
          {darkMode ? (
            <Sun className="w-4 h-4 text-yellow-400" />
          ) : (
            <Moon className="w-4 h-4 text-gray-700" />
          )}
        </button> */}
      </div>
    </nav>
  );
}
