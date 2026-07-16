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
  className="relative px-6 overflow-hidden bg-slate-950 py-28"
>
  {/* Background */}

  <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950" />

  <div className="absolute -top-32 left-1/2 h-[750px] w-[750px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[180px]" />

  <div className="absolute bottom-0 right-0 h-[450px] w-[450px] rounded-full bg-indigo-600/10 blur-[150px]" />

  <div className="relative mx-auto max-w-7xl">

    {/* Heading */}

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: .7 }}
      className="text-center"
    >

      <span className="inline-flex items-center gap-2 px-5 py-2 text-sm font-medium border rounded-full border-cyan-400/20 bg-cyan-500/10 text-cyan-300">

        <Mail size={16} />

        Available for Full-Time Opportunities

      </span>

      <h2 className="text-5xl font-black text-white mt-7 lg:text-6xl">

        Let's Build Something

        <span className="block text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text">

          Amazing Together

        </span>

      </h2>

      <p className="max-w-3xl mx-auto text-lg leading-8 mt-7 text-slate-400">

        I'm always interested in collaborating on enterprise software,
        scalable SaaS platforms, AI-powered products and modern web
        applications. Whether you're hiring a Full Stack MERN Developer
        or looking for a technology partner, I'd love to hear from you.

      </p>

    </motion.div>

    {/* Quick Stats */}

    <motion.div
      initial={{ opacity:0,y:30 }}
      whileInView={{ opacity:1,y:0 }}
      viewport={{ once:true }}
      transition={{ delay:.2 }}
      className="grid gap-5 mt-14 sm:grid-cols-2 lg:grid-cols-4"
    >

      <QuickStat
        number="3+"
        title="Years Experience"
      />

      <QuickStat
        number="20+"
        title="Projects Delivered"
      />

      <QuickStat
        number="15+"
        title="Enterprise Modules"
      />

      <QuickStat
        number="<24h"
        title="Response Time"
      />

    </motion.div>

    {/* Main Layout */}

    <div className="grid items-start gap-12 mt-20 lg:grid-cols-5">

      {/* LEFT PANEL */}

      <motion.div
        initial={{ opacity:0,x:-40 }}
        whileInView={{ opacity:1,x:0 }}
        viewport={{ once:true }}
        className="space-y-6 lg:col-span-2"
      >

        {/* Availability */}

        <div className="border rounded-3xl border-cyan-400/20 bg-gradient-to-br from-cyan-500/10 via-slate-900 to-indigo-500/10 p-7">

          <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-green-400">

            ● Open To Work

          </span>

          <h3 className="mt-5 text-3xl font-black text-white">

            Available for New Opportunities

          </h3>

          <p className="mt-5 leading-8 text-slate-400">

            Currently seeking Full Stack MERN Developer,
            Software Engineer and Enterprise Application
            Development opportunities focused on CRM,
            ERP, SaaS platforms, AI Integration and
            scalable cloud-based solutions.

          </p>

        </div>

        {/* Contact Cards */}

        <InfoCard
          icon={<Mail size={22}/>}
          title="Email Address"
          value="mukeshkanna1066@gmail.com"
        />

        <InfoCard
          icon={<Phone size={22}/>}
          title="Phone Number"
          value="+91 8220757046"
        />

        <InfoCard
          icon={<MapPin size={22}/>}
          title="Current Location"
          value="Coimbatore, Tamil Nadu, India"
        />

        {/* Social */}

        <div className="p-6 border rounded-3xl border-white/10 bg-white/5 backdrop-blur-xl">

          <h4 className="text-xl font-bold text-white">

            Connect With Me

          </h4>

          <p className="mt-2 text-slate-400">

            Follow my work, projects and professional journey.

          </p>

          <div className="flex gap-4 mt-6">

            <a
              href="https://github.com/mukeshkanna11"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center transition-all duration-300 border h-14 w-14 rounded-2xl border-white/10 bg-white/5 hover:-translate-y-1 hover:border-cyan-400 hover:bg-slate-800"
            >
              <FaGithub size={22}/>
            </a>

            <a
              href="https://www.linkedin.com/in/mukeshkanna112/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center transition-all duration-300 border h-14 w-14 rounded-2xl border-white/10 bg-white/5 hover:-translate-y-1 hover:bg-blue-600"
            >
              <FaLinkedin size={22}/>
            </a>

            <a
              href="https://www.instagram.com/sde.diaries_"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center transition-all duration-300 border h-14 w-14 rounded-2xl border-white/10 bg-white/5 hover:-translate-y-1 hover:bg-gradient-to-r hover:from-pink-500 hover:via-red-500 hover:to-yellow-500"
            >
              <FaInstagram size={22}/>
            </a>

          </div>

        </div>

      </motion.div>

      {/* RIGHT PANEL */}

     <motion.div
  initial={{ opacity: 0, x: 40 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.7 }}
  className="lg:col-span-3"
>
  <div className="overflow-hidden border rounded-[2rem] border-white/10 bg-white/5 backdrop-blur-2xl">

    {/* Header */}

    <div className="p-8 border-b border-white/10 bg-gradient-to-r from-cyan-500/10 via-slate-900 to-indigo-500/10">

      <div className="flex items-center justify-between">

        <div>

          <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">
            Contact Form
          </p>

          <h3 className="mt-3 text-3xl font-black text-white">
            Start a Conversation
          </h3>

          <p className="max-w-xl mt-3 leading-7 text-slate-400">
            Have a project idea, job opportunity or collaboration?
            Fill out the form below and I'll get back to you shortly.
          </p>

        </div>

        <div className="items-center justify-center hidden w-20 h-20 shadow-xl md:flex rounded-3xl bg-gradient-to-br from-cyan-500 to-indigo-600">

          <Send size={30} className="text-white"/>

        </div>

      </div>

    </div>

    {/* Form */}

    <div className="p-8">

      <form className="space-y-6">

        {/* Row */}

        <div className="grid gap-6 md:grid-cols-2">

          <div>

            <label className="block mb-3 text-sm font-medium text-slate-300">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Mugi.MK"
              className="w-full px-5 py-4 text-white transition-all border outline-none rounded-2xl border-white/10 bg-white/5 backdrop-blur-xl focus:border-cyan-400 focus:ring-4 focus:ring-cyan-500/20"
            />

          </div>

          <div>

            <label className="block mb-3 text-sm font-medium text-slate-300">
              Email Address
            </label>

            <input
              type="email"
              placeholder="@mk.freelanceweb"
              className="w-full px-5 py-4 text-white transition-all border outline-none rounded-2xl border-white/10 bg-white/5 backdrop-blur-xl focus:border-cyan-400 focus:ring-4 focus:ring-cyan-500/20"
            />

          </div>

        </div>

        {/* Subject */}

        <div>

          <label className="block mb-3 text-sm font-medium text-slate-300">
            Subject
          </label>

          <input
            type="text"
            placeholder="Project Discussion"
            className="w-full px-5 py-4 text-white transition-all border outline-none rounded-2xl border-white/10 bg-white/5 backdrop-blur-xl focus:border-cyan-400 focus:ring-4 focus:ring-cyan-500/20"
          />

        </div>

        {/* Message */}

        <div>

          <label className="block mb-3 text-sm font-medium text-slate-300">
            Message
          </label>

          <textarea
            rows={7}
            placeholder="Tell me about your project..."
            className="w-full px-5 py-4 text-white transition-all border outline-none resize-none rounded-2xl border-white/10 bg-white/5 backdrop-blur-xl focus:border-cyan-400 focus:ring-4 focus:ring-cyan-500/20"
          />

        </div>

        {/* Response Card */}

        <div className="flex flex-col gap-4 p-5 border rounded-2xl border-cyan-500/20 bg-cyan-500/5 md:flex-row md:items-center md:justify-between">

          <div>

            <h4 className="font-semibold text-white">
              Average Response Time
            </h4>

            <p className="mt-1 text-sm text-slate-400">
              Usually within 24 hours on business days.
            </p>

          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-green-400 rounded-full bg-green-500/10">

            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>

            Available

          </div>

        </div>

        {/* Button */}

        <button
          type="submit"
          className="flex items-center justify-center w-full gap-3 py-4 overflow-hidden text-lg font-semibold text-white transition-all duration-300 shadow-xl group rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:-translate-y-1 hover:shadow-cyan-500/40"
        >

          <Send size={18}/>

          Send Inquiry

          <ArrowRight
            size={18}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />

        </button>

      </form>

    </div>

  </div>
  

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

function QuickStat({ number, title }) {
  return (
    <div className="p-6 text-center transition-all duration-300 border rounded-3xl border-white/10 bg-white/5 backdrop-blur-xl hover:-translate-y-1 hover:border-cyan-400/40">
      <h3 className="text-3xl font-black text-cyan-400">
        {number}
      </h3>

      <p className="mt-2 text-sm text-slate-400">
        {title}
      </p>
    </div>
  );
}