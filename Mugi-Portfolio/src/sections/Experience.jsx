import { motion } from "framer-motion";
import {
  Briefcase,
  Calendar,
  Building2,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

const experiences = [
  {
    company: "Ready Tech Solutions",
    role: "MERN Stack Developer",
    duration: "Sep 2025 – Present",
    type: "Full Time",
    color: "from-indigo-600 to-cyan-500",
    achievements: [
      "Developed enterprise CRM and ERP SaaS modules using React, Node.js, Express and MongoDB.",
      "Built responsive dashboards, client management, invoicing and inventory systems.",
      "Designed reusable React components for scalable development.",
      "Integrated secure REST APIs and authentication workflows.",
      "Improved UI performance and user experience across business applications.",
    ],
  },
  {
    company: "Delta ITech Solutions",
    role: "Full Stack Developer",
    duration: "2023 – 2025",
    type: "Full Time",
    color: "from-purple-600 to-pink-500",
    achievements: [
      "Developed full-stack web applications using the MERN stack.",
      "Created REST APIs and integrated MongoDB databases.",
      "Implemented responsive UI with React and Tailwind CSS.",
      "Collaborated with cross-functional teams in Agile development.",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative px-6 overflow-hidden py-28 bg-slate-950"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950" />

      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[650px] h-[650px] rounded-full bg-indigo-600/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <span className="inline-flex items-center gap-2 px-5 py-2 text-sm border rounded-full border-cyan-500/20 bg-cyan-500/10 text-cyan-300">
            <Briefcase size={16} />
            Professional Journey
          </span>

          <h2 className="mt-6 text-5xl font-black text-white">
            Work Experience
          </h2>

          <p className="max-w-3xl mx-auto mt-5 leading-8 text-slate-400">
            Building enterprise-grade business applications using modern MERN
            technologies with a strong focus on scalable architecture,
            performance and user experience.
          </p>
        </motion.div>

        {/* Timeline */}

        <div className="relative">

          <div className="absolute left-6 top-0 h-full w-[2px] bg-gradient-to-b from-indigo-500 via-cyan-500 to-purple-500 lg:left-1/2 lg:-translate-x-1/2" />

          <div className="space-y-16">
            {experiences.map((job, index) => (
              <motion.div
                key={job.company}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className={`relative flex ${
                  index % 2 === 0
                    ? "lg:justify-start"
                    : "lg:justify-end"
                }`}
              >
                {/* Timeline Dot */}

                <div className="absolute z-20 w-5 h-5 border-4 rounded-full left-6 top-10 border-slate-950 bg-cyan-400 lg:left-1/2 lg:-translate-x-1/2" />

                <div className="ml-16 lg:ml-0 lg:w-[47%]">
                  <div className="p-8 transition border rounded-3xl border-white/10 bg-white/5 backdrop-blur-xl hover:border-cyan-400">
                    <div
                      className={`mb-6 inline-flex rounded-2xl bg-gradient-to-r ${job.color} p-4`}
                    >
                      <Building2 className="text-white" size={28} />
                    </div>

                    <h3 className="text-3xl font-bold text-white">
                      {job.role}
                    </h3>

                    <h4 className="mt-2 text-xl font-semibold text-cyan-300">
                      {job.company}
                    </h4>

                    <div className="flex flex-wrap gap-4 mt-5 text-sm text-slate-400">
                      <span className="flex items-center gap-2">
                        <Calendar size={16} />
                        {job.duration}
                      </span>

                      <span className="px-4 py-1 text-indigo-300 rounded-full bg-indigo-500/20">
                        {job.type}
                      </span>
                    </div>

                    <div className="mt-8 space-y-4">
                      {job.achievements.map((item) => (
                        <div
                          key={item}
                          className="flex items-start gap-3"
                        >
                          <CheckCircle2
                            size={18}
                            className="mt-1 text-green-400"
                          />

                          <p className="leading-7 text-slate-300">
                            {item}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 mt-8 font-semibold text-cyan-400">
                      Enterprise Development
                      <ArrowUpRight size={18} />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Summary */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-10 mt-24 border rounded-3xl border-indigo-500/20 bg-gradient-to-r from-indigo-600/20 via-slate-900 to-cyan-600/20"
        >
          <div className="grid gap-8 text-center md:grid-cols-4">
            <Stat number="3+" label="Years Experience" />
            <Stat number="15+" label="Enterprise Modules" />
            <Stat number="20+" label="REST APIs" />
            <Stat number="100%" label="Responsive UI" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Stat({ number, label }) {
  return (
    <div>
      <h3 className="text-5xl font-black text-cyan-400">{number}</h3>
      <p className="mt-3 text-slate-400">{label}</p>
    </div>
  );
}