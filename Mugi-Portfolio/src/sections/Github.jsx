import { motion } from "framer-motion";
import {
  GitBranch,
  Star,
  Code2,
  ExternalLink,
  ArrowRight,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

const featuredRepos = [
  {
    title: "Enterprise CRM & ERP SaaS",
    description:
      "Complete business management platform built using the MERN Stack with authentication, dashboards, inventory, invoicing and reporting.",
    tech: ["React", "Node.js", "MongoDB", "Express"],
    link: "https://github.com/yourusername/crm-erp",
  },
  {
    title: "Expense Management System",
    description:
      "Modern enterprise expense tracking application with analytics dashboard and financial reports.",
    tech: ["React", "Tailwind", "REST API"],
    link: "https://github.com/yourusername/expense-manager",
  },
  {
    title: "Portfolio Website",
    description:
      "Personal portfolio showcasing enterprise projects, animations and modern UI/UX design.",
    tech: ["React", "Framer Motion", "Tailwind"],
    link: "https://github.com/yourusername/portfolio",
  },
];

export default function GithubSection() {
  return (
    <section
      id="github"
      className="relative px-6 overflow-hidden py-28 bg-slate-950"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950" />

      <div className="absolute right-0 top-20 w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 px-5 py-2 text-sm border rounded-full border-cyan-500/20 bg-cyan-500/10 text-cyan-300">
            <FaGithub  size={16} />
            Open Source
          </span>

          <h2 className="mt-6 text-5xl font-black text-white">
            GitHub Portfolio
          </h2>

          <p className="max-w-3xl mx-auto mt-5 leading-8 text-slate-400">
            I enjoy building scalable web applications, experimenting with
            modern technologies, and continuously improving software quality
            through real-world development.
          </p>
        </motion.div>

        {/* Stats */}

        <div className="grid gap-6 mt-16 md:grid-cols-4">

          <StatCard
            icon={<Code2 size={28} />}
            number="20+"
            label="Repositories"
          />

          <StatCard
            icon={<GitBranch size={28} />}
            number="100+"
            label="Commits"
          />

          <StatCard
            icon={<Star size={28} />}
            number="Growing"
            label="Projects"
          />

          <StatCard
            icon={<FaGithub  size={28} />}
            number="MERN"
            label="Primary Stack"
          />

        </div>

        {/* Featured Repositories */}

        <div className="grid gap-8 mt-20 lg:grid-cols-3">

          {featuredRepos.map((repo, index) => (
            <motion.div
              key={repo.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="p-8 border rounded-3xl border-white/10 bg-white/5 backdrop-blur-xl"
            >
              <FaGithub  className="text-cyan-400" size={34} />

              <h3 className="mt-6 text-2xl font-bold text-white">
                {repo.title}
              </h3>

              <p className="mt-4 leading-7 text-slate-400">
                {repo.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-6">
                {repo.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-sm text-indigo-300 rounded-full bg-indigo-500/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={repo.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 mt-8 font-semibold text-cyan-400 hover:text-cyan-300"
              >
                View Repository
                <ExternalLink size={18} />
              </a>
            </motion.div>
          ))}

        </div>

        {/* CTA */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-12 mt-24 text-center border rounded-3xl border-indigo-500/20 bg-gradient-to-r from-indigo-600/20 via-slate-900 to-cyan-600/20"
        >
          <FaGithub 
            size={48}
            className="mx-auto text-cyan-400"
          />

          <h3 className="mt-6 text-4xl font-bold text-white">
            Explore My GitHub
          </h3>

          <p className="max-w-2xl mx-auto mt-5 leading-8 text-slate-300">
            Discover enterprise MERN applications, reusable React components,
            backend APIs, and full-stack SaaS solutions that demonstrate my
            software engineering skills.
          </p>

          <a
            href="https://github.com/mukeshkanna11"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 mt-8 font-semibold text-white transition rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 hover:scale-105"
          >
            Visit GitHub
            <ArrowRight size={20} />
          </a>
        </motion.div>

      </div>
    </section>
  );
}

function StatCard({ icon, number, label }) {
  return (
    <div className="p-8 text-center border rounded-2xl border-white/10 bg-white/5 backdrop-blur-xl">
      <div className="flex items-center justify-center mx-auto h-14 w-14 rounded-xl bg-indigo-600/20 text-cyan-400">
        {icon}
      </div>

      <h3 className="mt-5 text-4xl font-black text-white">
        {number}
      </h3>

      <p className="mt-2 text-slate-400">
        {label}
      </p>
    </div>
  );
}