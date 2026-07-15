import { motion } from "framer-motion";
import {
  Code2,
  Database,
  Server,
  Globe,
  Cloud,
  Cpu,
  Layers3,
  GitBranch,
} from "lucide-react";

const skillGroups = [
  {
    title: "Frontend Development",
    icon: Code2,
    color: "from-cyan-500 to-blue-600",
    skills: [
      { name: "React.js", level: 95 },
      { name: "JavaScript (ES6+)", level: 92 },
      { name: "Tailwind CSS", level: 95 },
      { name: "HTML5 / CSS3", level: 98 },
    ],
  },
  {
    title: "Backend Development",
    icon: Server,
    color: "from-indigo-500 to-violet-600",
    skills: [
      { name: "Node.js", level: 92 },
      { name: "Express.js", level: 90 },
      { name: "REST API", level: 94 },
      { name: "JWT Authentication", level: 88 },
    ],
  },
  {
    title: "Database",
    icon: Database,
    color: "from-emerald-500 to-teal-600",
    skills: [
      { name: "MongoDB", level: 94 },
      { name: "MySQL", level: 82 },
      { name: "Mongoose", level: 90 },
      { name: "Database Design", level: 86 },
    ],
  },
  {
    title: "Tools & DevOps",
    icon: Cloud,
    color: "from-orange-500 to-red-500",
    skills: [
      { name: "Git & GitHub", level: 90 },
      { name: "Postman", level: 90 },
      { name: "Vercel", level: 85 },
      { name: "Netlify", level: 86 },
    ],
  },
];

const technologies = [
  "React",
  "Node.js",
  "Express",
  "MongoDB",
  "JavaScript",
  "Tailwind CSS",
  "REST API",
  "Git",
  "GitHub",
  "Vite",
  "JWT",
  "Framer Motion",
  "VS Code",
  "Postman",
  "Responsive Design",
  "Figma",
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative px-6 overflow-hidden py-28 bg-slate-950"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950" />

      <div className="absolute left-1/2 top-20 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-indigo-600/10 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 px-5 py-2 text-sm border rounded-full border-cyan-500/20 bg-cyan-500/10 text-cyan-300">
            <Cpu size={16} />
            Technical Expertise
          </span>

          <h2 className="mt-6 text-5xl font-black text-white">
            Skills & Technologies
          </h2>

          <p className="max-w-3xl mx-auto mt-5 leading-8 text-slate-400">
            I build modern, scalable and maintainable full-stack applications
            using the MERN stack and contemporary frontend technologies.
          </p>
        </motion.div>

        <div className="grid gap-8 mt-20 lg:grid-cols-2">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}
                viewport={{ once: true }}
                className="p-8 border rounded-3xl border-white/10 bg-white/5 backdrop-blur-xl"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${group.color}`}
                  >
                    <Icon className="text-white" size={30} />
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-white">
                      {group.title}
                    </h3>

                    <p className="text-slate-400">
                      Professional Experience
                    </p>
                  </div>
                </div>

                <div className="mt-8 space-y-6">
                  {group.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-2">
                        <span className="font-medium text-white">
                          {skill.name}
                        </span>

                        <span className="text-cyan-400">
                          {skill.level}%
                        </span>
                      </div>

                      <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{
                            width: `${skill.level}%`,
                          }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 1,
                          }}
                          className={`h-full rounded-full bg-gradient-to-r ${group.color}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="p-10 mt-20 border rounded-3xl border-white/10 bg-white/5 backdrop-blur-xl">
          <div className="flex items-center gap-3 mb-8">
            <Layers3 className="text-cyan-400" />
            <h3 className="text-3xl font-bold text-white">
              Technology Stack
            </h3>
          </div>

          <div className="flex flex-wrap gap-4">
            {technologies.map((tech) => (
              <motion.span
                key={tech}
                whileHover={{ scale: 1.08 }}
                className="px-5 py-3 text-sm font-medium border rounded-full border-cyan-500/20 bg-cyan-500/10 text-cyan-300"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </div>

        <div className="grid gap-6 mt-20 md:grid-cols-4">
          <Stat icon={<Code2 />} value="15+" label="Projects" />
          <Stat icon={<Server />} value="20+" label="REST APIs" />
          <Stat icon={<Database />} value="5+" label="Enterprise Modules" />
          <Stat icon={<GitBranch />} value="100%" label="Responsive UI" />
        </div>
      </div>
    </section>
  );
}

function Stat({ icon, value, label }) {
  return (
    <div className="p-8 text-center border rounded-2xl border-white/10 bg-white/5 backdrop-blur-xl">
      <div className="flex items-center justify-center mx-auto h-14 w-14 rounded-xl bg-indigo-600/20 text-cyan-400">
        {icon}
      </div>

      <h3 className="mt-5 text-4xl font-black text-white">
        {value}
      </h3>

      <p className="mt-2 text-slate-400">
        {label}
      </p>
    </div>
  );
}