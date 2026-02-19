import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  const menu = ["About", "Experience", "Skills", "Projects", "Contact"];

  return (
    <>
      {/* Hamburger Button — Right, Small, Light Color */}
      <button
        onClick={() => setOpen(true)}
        className="fixed top-5 right-5 z-50 p-1 rounded-md 
        bg-gray-100 dark:bg-white shadow-sm
        hover:shadow-md hover:scale-105 transition transform"
      >
        <Menu size={20} className="text-gray-800 dark:text-gray-900" />
      </button>

      {/* Overlay — Light Shadow */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/10 z-40" // Light overlay
        />
      )}

      {/* Sidebar — Slides from RIGHT */}
     <div
        className={`fixed top-0 right-0 h-full w-64 
          bg-gradient-to-b from-gray-50 to-gray-100
          text-gray-800 z-50
          transform transition-transform duration-300
          ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Close Button */}
        <div className="flex justify-end p-4">
          <button onClick={() => setOpen(false)}>
            <X size={20} />
          </button>
        </div>

        {/* Logo */}
        <h1 className="text-2xl font-bold px-6 mb-6 mt-2">Roshni's</h1>

        {/* Menu */}
        <nav className="flex flex-col gap-4 px-6">
          {menu.map((item) => (
            <a
              key={item}
              href={`#${item}`}
              onClick={() => setOpen(false)}
              className="hover:text-yellow-300 transition"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Footer */}
        <div className="absolute bottom-6 left-6 text-xs opacity-80">
          © 2025 All Rights Reserved
        </div>
      </div>
    </>
  );
}
