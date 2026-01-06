import { motion } from "framer-motion";
import {
  Code2,
  Braces,
  Server,
  GitBranch,
  Palette,
  FileCode,
  Rocket,
  Boxes,
} from "lucide-react";

const Skills = () => {
  const categories = [
    {
      title: "Frontend",
      color: "text-cyan-400",
      tools: [
        { name: "React JS", desc: "Framework", icon: <Code2 className="text-cyan-400" size={24} /> },
        { name: "Vue JS", desc: "Framework", icon: <Code2 className="text-green-400" size={24} /> },
        { name: "Bootstrap", desc: "Framework", icon: <Braces className="text-purple-400" size={24} /> },
        { name: "Vite", desc: "Build Tool", icon: <Rocket className="text-yellow-400" size={24} /> },
        { name: "Tailwind CSS", desc: "Framework", icon: <Boxes className="text-teal-400" size={24} /> },
        { name: "Responsive Design", desc: "Web Layout", icon: <Code2 className="text-blue-400" size={24} /> },
      ],
    },
    {
      title: "Backend",
      color: "text-purple-400",
      tools: [
        { name: "Laravel", desc: "Framework", icon: <Server className="text-red-400" size={24} /> },
        { name: "CodeIgniter", desc: "Framework", icon: <Server className="text-orange-400" size={24} /> },
        { name: "MySQL", desc: "Database", icon: <Server className="text-blue-400" size={24} /> },
        { name: "PHP", desc: "Language", icon: <Braces className="text-indigo-400" size={24} /> },
      ],
    },
    {
      title: "Design",
      color: "text-pink-400",
      tools: [
        { name: "Figma", desc: "Design App", icon: <Palette className="text-pink-400" size={24} /> },
        { name: "Canva", desc: "Design App", icon: <Palette className="text-cyan-300" size={24} /> },
        { name: "UI/UX Principles", desc: "Design System", icon: <Palette className="text-purple-300" size={24} /> },
      ],
    },
    {
      title: "Tools",
      color: "text-indigo-400",
      tools: [
        { name: "Git", desc: "Version Control", icon: <GitBranch className="text-red-400" size={24} /> },
        { name: "GitHub", desc: "Repository", icon: <GitBranch className="text-white" size={24} /> },
        { name: "VS Code", desc: "Code Editor", icon: <FileCode className="text-sky-400" size={24} /> },
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-white px-8 md:px-16 lg:px-24 py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto text-center space-y-12"
      >
        {/* === Header === */}
        <h2 className="text-3xl md:text-4xl font-bold text-indigo-400">
          Skills & Tools
        </h2>

        <p className="text-gray-300 text-base md:text-lg max-w-2xl mx-auto">
          Berikut kemampuan dan teknologi yang saya gunakan dalam membangun aplikasi web modern,
          interaktif, dan berorientasi pada pengalaman pengguna yang optimal.
        </p>

        {/* === Category Loop === */}
        <div className="space-y-16">
          {categories.map((cat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="text-left"
            >
              <h3 className={`text-2xl font-semibold mb-6 ${cat.color}`}>
                {cat.title}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {cat.tools.map((tool, i) => (
                  <div
                    key={i}
                    className="bg-slate-800/50 border border-slate-700 rounded-xl p-5 flex items-center gap-4 shadow-md hover:bg-slate-700/60 transition-all"
                  >
                    <div className="flex-shrink-0">{tool.icon}</div>
                    <div>
                      <h4 className="text-gray-100 font-semibold text-lg">{tool.name}</h4>
                      <p className="text-gray-400 text-sm">{tool.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;
