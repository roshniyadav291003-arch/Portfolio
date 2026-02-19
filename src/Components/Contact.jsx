import {
  Github,
  Twitter,
  Linkedin,
  Instagram,
  Mail,
} from "lucide-react";

export default function Contact() {
  return (
    <section
      id="Contact"
      className="max-w-2xl mx-auto bg-white dark:bg-gray-900 rounded-xl shadow-lg p-10 transition-colors duration-300"
    >
      {/* Heading */}
      <h2 className="text-3xl font-semibold text-center text-blue-600 mb-6">
        Get in Touch
      </h2>

      {/* Subtitle */}
      <p className="text-center text-sm text-gray-700 dark:text-gray-400 max-w-2xl mx-auto mb-12">
        Have a project in mind, a question, or just want to say hi? Feel free to
        reach out!
      </p>

      {/* Form Card */}
      <div className="max-w-xl mx-auto bg-white dark:bg-gray-900 rounded-xl shadow-lg p-7 transition-colors duration-300">
        <form className="space-y-5">
          {/* Full Name */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Full Name
            </label>
            <input
              type="text"
              placeholder="John Doe"
              className="w-full px-3 py-2 text-sm border rounded-md
              bg-gray-100 dark:bg-gray-800
              focus:outline-none focus:ring-1 focus:ring-blue-400
              text-black dark:text-white"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Email Address
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full px-3 py-2 text-sm border rounded-md
              bg-gray-100 dark:bg-gray-800
              focus:outline-none focus:ring-1 focus:ring-blue-400
              text-black dark:text-white"
            />
          </div>

          {/* Inquiry Type */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Inquiry Type
            </label>
            <select
              className="w-full px-3 py-2 text-sm border rounded-md
              bg-gray-100 dark:bg-gray-800
              focus:outline-none focus:ring-1 focus:ring-blue-400
              text-black dark:text-white"
            >
              <option>Select a reason for contacting</option>
              <option>Freelance Project</option>
              <option>Job Opportunity</option>
              <option>General Question</option>
            </select>
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Message
            </label>
            <textarea
              rows="4"
              placeholder="Your message here..."
              className="w-full px-3 py-2 text-sm border rounded-md
              bg-gray-100 dark:bg-gray-800
              focus:outline-none focus:ring-1 focus:ring-blue-400
              text-black dark:text-white"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 text-sm bg-blue-500 text-white rounded-md
            hover:bg-blue-600 active:scale-95 transition"
          >
            Send Message
          </button>
        </form>

        {/* Social Links */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            Or connect with me on:
          </p>

          <div className="flex justify-center gap-4">
            {[
              {
                Icon: Github,
                label: "GitHub",
                link: "https://github.com/roshniyadav291003-arch/",
              },
              {
                Icon: Twitter,
                label: "Twitter",
                link: "https://twitter.com/your-username",
              },
              {
                Icon: Linkedin,
                label: "LinkedIn",
                link: "https://linkedin.com/in/roshni-yadav-b2a44739b/",
              },
              {
                Icon: Instagram,
                label: "Instagram",
                link: "https://instagram.com/roshni__.2910",
              },
              {
                Icon: Mail,
                label: "Email",
                link: "mailto:roshniyadav291003@email.com",
              },
            ].map(({ Icon, link, label }, index) => (
              <a
                key={index}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-10 h-10 flex items-center justify-center
                border border-gray-200 dark:border-gray-700
                rounded-lg
                text-gray-600 dark:text-gray-300
                hover:bg-gray-100 dark:hover:bg-gray-800
                hover:text-blue-500
                transition"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
