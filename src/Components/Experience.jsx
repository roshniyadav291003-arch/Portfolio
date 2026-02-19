import { Sparkles } from "lucide-react";

export default function Experience() {
  return (
    <section
      id="Experience"
      className="px-5 pt-10 pb-20 bg-gray-50 dark:bg-gray-800
      text-black dark:text-white"
    >
      <h2 className="text-center text-2xl text-blue-600 font-medium mb-3 py-3">
        {" "}
        My Journey
      </h2>

      <div className="max-w-3xl mx-auto bg-white dark:bg-gray-900 rounded-xl shadow-md
p-10 md:p-14 text-center transition-colors duration-300 flex flex-col gap-3">
        <div className="flex justify-center gap-1">
          <Sparkles size={40} className="text-blue-500 dark:text-blue-400" />
        </div>
        <h3 className="text-xl md:text-2xl font-medium mb-2">
          Building My Path
        </h3>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm">
          I am a passionate and self-motivated learner, focused on developing{" "}
          <br />
          skills in web development through hands-on projects and continuous
          learning. <br />
        </p>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm">
          While I am at the beginning of my professional journey and do not have
          formal
          <br />
          work experience yet, my dedication is showcased in the projects I've{" "}
          <br />
          undertaken. I am eager to apply my growing expertise to real-world
          challenges <br />
          and contribute to innovative solutions. <br />
        </p>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm">
          Please explore my{" "}
          <a
            href="#projects"
            className="text-blue-600 dark:text-blue-400 font-medium hover:underline cursor-pointer"
          >
            projects section
          </a>{" "}
          to see what I've been working on!
        </p>
      </div>
    </section>
  );
}
