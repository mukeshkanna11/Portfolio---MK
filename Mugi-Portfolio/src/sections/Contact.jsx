import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  ArrowRight,
} from "lucide-react";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram
} from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative px-6 overflow-hidden py-28"
    >
      {/* Background */}

      <div className="absolute inset-0 bg-slate-950" />

      <div className="absolute left-1/2 top-20 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-indigo-600/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="inline-flex items-center gap-2 px-5 py-2 text-sm border rounded-full border-cyan-500/20 bg-cyan-500/10 text-cyan-300">
            Let's Work Together
          </span>

          <h2 className="mt-6 text-5xl font-black text-white">
            Contact Me
          </h2>

          <p className="max-w-3xl mx-auto mt-5 leading-8 text-slate-400">
            Interested in building scalable web applications, enterprise CRM,
            ERP platforms, or modern SaaS products? Let's connect.
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-2">

          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >

            <InfoCard
              icon={<Mail size={22} />}
              title="Email"
              value="mukeshkanna1066@gmail.com"
            />

            <InfoCard
              icon={<Phone size={22} />}
              title="Phone"
              value="+91 8220757046"
            />

            <InfoCard
              icon={<MapPin size={22} />}
              title="Location"
              value="Coimbatore, Tamil Nadu."
            />

           <div className="flex gap-5 pt-6">

  <a
    href="https://github.com/mukeshkanna11"
    target="_blank"
    rel="noreferrer"
    className="flex items-center justify-center transition-all duration-300 border w-14 h-14 rounded-xl border-white/10 bg-white/5 hover:bg-slate-800 hover:scale-110"
  >
    <FaGithub size={22} />
  </a>

  <a
    href="https://www.linkedin.com/in/mukeshkanna112/"
    target="_blank"
    rel="noreferrer"
    className="flex items-center justify-center transition-all duration-300 border w-14 h-14 rounded-xl border-white/10 bg-white/5 hover:bg-blue-600 hover:scale-110"
  >
    <FaLinkedin size={22} />
  </a>

  <a
    href="https://www.instagram.com/sde.diaries_?igsh=MW9vbnY2NGVvOXBjMw=="
    target="_blank"
    rel="noreferrer"
    className="flex items-center justify-center transition-all duration-300 border w-14 h-14 rounded-xl border-white/10 bg-white/5 hover:bg-gradient-to-r hover:from-pink-500 hover:via-red-500 hover:to-yellow-500 hover:scale-110"
  >
    <FaInstagram size={22} />
  </a>

</div>

          </motion.div>

          {/* Right */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 border rounded-3xl border-white/10 bg-white/5 backdrop-blur-xl"
          >

            <h3 className="text-2xl font-bold text-white">
              Send a Message
            </h3>

            <p className="mt-2 text-slate-400">
              I'll get back to you as soon as possible.
            </p>

            <form className="mt-8 space-y-6">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-5 py-4 text-white border outline-none rounded-xl bg-slate-900 border-white/10 focus:border-cyan-400"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full px-5 py-4 text-white border outline-none rounded-xl bg-slate-900 border-white/10 focus:border-cyan-400"
              />

              <input
                type="text"
                placeholder="Subject"
                className="w-full px-5 py-4 text-white border outline-none rounded-xl bg-slate-900 border-white/10 focus:border-cyan-400"
              />

              <textarea
                rows="6"
                placeholder="Write your message..."
                className="w-full px-5 py-4 text-white border outline-none resize-none rounded-xl bg-slate-900 border-white/10 focus:border-cyan-400"
              />

              <button
                className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 hover:scale-[1.02] transition flex justify-center items-center gap-2 font-semibold"
              >
                <Send size={18} />
                Send Message
                <ArrowRight size={18} />
              </button>

            </form>

          </motion.div>

        </div>

      </div>
    </section>
  );
}

function InfoCard({ icon, title, value }) {
  return (
    <div className="flex items-center gap-5 p-5 transition border rounded-2xl border-white/10 bg-white/5 backdrop-blur-xl hover:border-cyan-400">
      <div className="flex items-center justify-center text-white w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500">
        {icon}
      </div>

      <div>
        <p className="text-sm text-slate-400">{title}</p>
        <h4 className="font-semibold text-white">{value}</h4>
      </div>
    </div>
  );
}