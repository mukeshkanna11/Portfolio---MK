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
  role: "Senior MERN Stack Developer",
  duration: "Sep 2025 – Present",
  type: "Full-Time",
  color: "from-cyan-500 via-blue-600 to-indigo-600",
  achievements: [
    "Architected and developed the ReadyTech Growth Suite, an enterprise CRM & ERP SaaS platform using React.js, Node.js, Express.js and MongoDB.",
    "Designed and implemented business modules including CRM, Sales, Leads, Clients, Invoices, Inventory, Products, Purchase, HR and Financial Management.",
    "Built AI-powered business features including intelligent automation, business insights, AI assistant integration and workflow optimization.",
    "Developed Revenue Forecasting, Financial Analytics and executive dashboards for real-time business reporting and decision support.",
    "Implemented secure JWT authentication, role-based access control (RBAC), REST APIs and scalable backend architecture.",
    "Optimized application performance, reusable component architecture and responsive UI for enterprise-scale applications.",
    "Deployed production-ready applications using Vercel, Netlify and modern CI/CD workflows while collaborating in Agile development."
  ]
},
 {
  company: "Delta ITech Solutions",
  role: "Full Stack MERN Developer",
  duration: "2023 – 2025",
  type: "Full-Time",
  color: "from-purple-500 via-pink-500 to-rose-500",
  achievements: [
    "Developed responsive full-stack web applications using React.js, Node.js, Express.js and MongoDB.",
    "Designed RESTful APIs, authentication systems and database architecture for scalable applications.",
    "Collaborated with UI/UX designers and cross-functional teams to deliver production-ready business solutions.",
    "Built reusable React components, optimized frontend performance and improved overall user experience.",
    "Maintained application quality using Git, GitHub, Postman and Agile software development practices."
  ]
}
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
Experienced in designing and developing enterprise-grade CRM, ERP and AI-powered SaaS platforms using the MERN Stack. 
Passionate about scalable architecture, intelligent automation, business analytics, 
modern UI development and delivering high-performance software solutions.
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

                <div className="z-20 w-5 h-5 border-4 rounded-full border-slate-950 bg-cyan-400 lg:left-1/2 lg:-translate-x-1/2" />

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

<div className="flex flex-wrap justify-center gap-3 mt-8">
  {[
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Tailwind CSS",
    "Claude AI",
    "REST API",
    "JWT",
    "Vercel",
  ].map((tech) => (
    <span
      key={tech}
      className="px-4 py-2 text-xs font-medium transition-all duration-300 border rounded-full bg-cyan-500/10 border-cyan-400/20 text-cyan-300 hover:bg-cyan-500/20 hover:border-cyan-400 hover:-translate-y-1"
    >
      {tech}
    </span>
  ))}
</div>

        {/* Bottom Summary */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-10 mt-24 border rounded-3xl border-indigo-500/20 bg-gradient-to-r from-indigo-600/20 via-slate-900 to-cyan-600/20"
        >
          <div className="grid gap-8 text-center md:grid-cols-4">
            <Stat number="CRM" label="Business Solutions" />
<Stat number="ERP" label="Enterprise Systems" />
<Stat number="AI" label="SaaS Integration" />
<Stat number="24/7" label="Continuous Learning" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}


function Stat({ number, label }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.25 }}
      className="px-5 py-5 text-center border group rounded-2xl border-white/10 bg-white/5 backdrop-blur-xl hover:border-cyan-400/30 hover:bg-white/10"
    >
      <h3 className="text-3xl font-black text-cyan-400">
        {number}
      </h3>

      <div className="w-8 h-[2px] mx-auto mt-2 rounded-full bg-cyan-400" />

      <p className="mt-3 text-xs font-medium tracking-[0.15em] uppercase text-slate-400">
        {label}
      </p>
    </motion.div>
  );
}