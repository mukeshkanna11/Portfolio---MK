import { motion } from "framer-motion";
import {
  Award,
  BadgeCheck,
  GraduationCap,
  ShieldCheck,
  Calendar,
} from "lucide-react";

const certifications = [
  {
    title: "Full Stack MERN Development",
    provider: "GUVI",
    year: "2024",
    icon: BadgeCheck,
    color: "from-cyan-500 to-blue-600",
    description:
      "Built production-ready MERN applications using React, Node.js, Express and MongoDB.",
  },

  {
  title: "Accenture Digital Skills",
  provider: "Accenture",
  year: "2023",
  icon: Award,
  color: "from-blue-600 to-indigo-600",
  description:
    "Completed the Accenture Digital Skills program, Agile methodologies, and modern workplace practices.",
},
  {
    title: "UI / UX Design",
    provider: "Leadpro",
    year: "2023",
    icon: GraduationCap,
    color: "from-violet-500 to-fuchsia-600",
    description:
      "Designed responsive user experiences, wireframes, prototypes and modern UI systems.",
  },
  {
    title: "JavaScript & Modern Web",
    provider: "GUVI",
    year: "2023",
    icon: ShieldCheck,
    color: "from-emerald-500 to-teal-600",
    description:
      "Advanced JavaScript, ES6+, asynchronous programming and frontend architecture.",
  },
];

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="relative px-6 overflow-hidden py-28"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950" />

      <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-indigo-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="inline-flex items-center gap-2 px-5 py-2 text-sm border rounded-full border-cyan-500/20 bg-cyan-500/10 text-cyan-300">
            <Award size={16} />
            Professional Certifications
          </span>

          <h2 className="mt-6 text-5xl font-black text-white">
            Learning Never Stops
          </h2>

         <p className="max-w-3xl mx-auto mt-6 text-lg leading-8 text-center text-slate-400">
  I continuously enhance my expertise through professional certifications,
  hands-on enterprise projects and continuous learning in Full Stack
  Development, AI integration, Cloud deployment, Software Architecture and
  scalable SaaS application development to stay aligned with modern industry
  standards.
</p>
        </motion.div>

        {/* Cards */}

        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {certifications.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.15,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -8,
                }}
                className="relative flex flex-col h-full p-8 overflow-hidden transition-all duration-500 border group rounded-3xl border-white/10 bg-white/5 backdrop-blur-xl hover:-translate-y-2 hover:border-cyan-400/40"
              >
                <div
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${item.color}`}
                />

                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg`}
                >
                  <Icon size={30} className="text-white" />
                </div>

                <h3 className="mt-8 text-2xl font-bold text-white transition group-hover:text-cyan-300">
                  {item.title}
                </h3>

                <p className="flex-1 mt-4 leading-7 text-slate-400">
  {item.description}
</p>

<div className="flex items-center justify-between pt-6 mt-8 border-t border-white/10">
                  <div>
                    <p className="text-sm text-slate-500">Provider</p>
                    <p className="font-semibold text-white">
                      {item.provider}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-cyan-400">
                    <Calendar size={18} />
                    <span>{item.year}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Card */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="p-10 mt-20 border rounded-3xl border-indigo-500/20 bg-gradient-to-r from-indigo-600/20 via-slate-900 to-cyan-600/20"
        >
          <div className="flex flex-col gap-8 md:flex-row md:justify-between md:items-center">
            <div>
              <h3 className="text-3xl font-bold text-white">
                Always Improving My Skills
              </h3>

              <p className="max-w-2xl mt-4 leading-8 text-slate-300">
                I actively learn new technologies, software architecture,
                scalable system design, cloud deployment, AI integration and
                enterprise application development to build production-ready
                software solutions.
              </p>
            </div>

            <div className="text-center">
              <h2 className="text-6xl font-black text-cyan-400">100%</h2>

              <p className="mt-2 text-slate-400">
                Continuous Learning Mindset
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}