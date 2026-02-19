import AboutProfile from "../assets/AboutProfile.jpg";

export default function About() {
  return (
    <div className="pt-10 pb-12 flex justify-center">
      
      <div className="max-w-6xl w-full flex flex-col md:flex-row items-center justify-center mx-auto px-4">
        
        {/* Left Image */}
        <div className="w-72 md:w-1/2 flex justify-center mb-6 md:mb-0">
          <img
            src={AboutProfile}
            alt="About"
            className="shadow-lg object-cover w-72 max-w-md rounded-lg
                       transition-transform duration-500 ease-out
                       hover:scale-110"
          />
        </div>

        {/* Right Text */}
        <div className="w-full md:w-1/2 flex flex-col gap-4 text-2xl text-center md:text-left">
          
          <h2 className="text-2xl text-blue-600 font-medium mb-3 mr-58">
            About Me
          </h2>

          <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm">
            Hello! I'm a dedicated and results-oriented web developer with a
            knack for crafting elegant solutions to complex problems. With
            years of experience building projects, I've worked on a variety of
            applications—from small business websites to large-scale systems.
          </p>

          <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm">
            My passion lies at the intersection of design and technology. I
            believe a great user experience is essential, and I strive to
            create interfaces that are visually appealing, intuitive, and
            accessible to all users.
          </p>

          <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm">
            When I'm not coding, you can find me exploring new technologies,
            contributing to open-source projects, or enjoying a good cup of
            coffee while planning my next adventure.
          </p>

        </div>
      </div>
    </div>
  );
}
