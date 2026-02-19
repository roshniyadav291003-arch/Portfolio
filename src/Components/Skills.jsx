import {
  Code,
  Layers,
  Wrench,
  Database,
  Braces,
  Cpu,
  GitBranch,
  Server,
} from "lucide-react";

export default function MySkills() {
  return (
    <section
      id="Skills"
      className="px-6 py-24 bg-gray-50 dark:bg-gray-900 text-black dark:text-white"
    >
      {/* Heading */}
      <h2 className="text-center text-3xl text-blue-600 font-semibold mb-10">
        My Skills
      </h2>

      {/* Grid */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        <SkillCard
          icon={<Code />}
          title="Core Languages & Markup"
          skills={[
            { name: "C/C++", icon: <Cpu size={16} /> },
            { name: "HTML", icon: <Braces size={16} /> },
            { name: "CSS", icon: <Braces size={16} /> },
            { name: "JavaScript", icon: <Braces size={16} /> },
            { name: "SQL", icon: <Database size={16} /> },
            { name: "Python", icon: <Cpu size={16} /> },
          ]}
        />

        <SkillCard
          icon={<Layers />}
          title="Frameworks, Libraries & CSS Tools"
          skills={[
            { name: "React", icon: <Layers size={16} /> },
            { name: "Bootstrap", icon: <Layers size={16} /> },
            { name: "FlexBox", icon: <Layers size={16} /> },
            { name: "Tailwind CSS", icon: <Layers size={16} /> },
            { name: "Shadcn/UI", icon: <Layers size={16} /> },
            { name: "Next.js", icon: <Layers size={16} /> },
          ]}
        />

        <SkillCard
          icon={<Wrench />}
          title="Development Tools & Platforms"
          skills={[
            { name: "Git", icon: <GitBranch size={16} /> },
            { name: "GitHub", icon: <GitBranch size={16} /> },
            { name: "VS Code", icon: <Wrench size={16} /> },
            { name: "Netlify", icon: <Server size={16} /> },
            { name: "Firebase Studio", icon: <Server size={16} /> },
            { name: "Render", icon: <Server size={16} /> },
            { name: "Docker", icon: <Server size={16} /> },
          ]}
        />

        <SkillCard
          icon={<Database />}
          title="Backend, BaaS & PWA"
          skills={[
            { name: "Firebase", icon: <Database size={16} /> },
            { name: "Supabase", icon: <Database size={16} /> },
            { name: "Node.js", icon: <Server size={16} /> },
            { name: "PWA", icon: <Server size={16} /> },
            { name: "Cloudinary", icon: <Server size={16} /> },
            { name: "MongoDB", icon: <Database size={16} /> },
            { name: "Express.js", icon: <Server size={16} /> },
          ]}
        />
      </div>
    </section>
  );
}

/* Reusable Skill Card */
function SkillCard({ icon, title, skills }) {
  return (
    <div
      className="relative bg-white/70 dark:bg-gray-800/70
      backdrop-blur-xl
      rounded-2xl
      p-8
      w-full
      shadow-md hover:shadow-2xl
      transition-all duration-300
      text-base leading-relaxed
      hover:scale-[1.03]"
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <span className="text-blue-500">{icon}</span>
        <h3 className="font-semibold text-lg">{title}</h3>
      </div>

      {/* Skills */}
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="flex items-center gap-1.5
            px-3 py-1
            rounded-full
            border border-blue-200
            text-blue-600 bg-blue-50
            dark:border-blue-500/30 dark:text-blue-400
            dark:bg-blue-500/10
            transition hover:scale-105"
          >
            {skill.icon}
            {skill.name}
          </span>
        ))}
      </div>
    </div>
  );
}
