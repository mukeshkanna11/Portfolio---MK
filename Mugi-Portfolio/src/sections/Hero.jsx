import { motion } from "framer-motion";
import {
  Download,
  ArrowRight,
  Sparkles,
  MapPin,
  Mail,
  Phone,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden text-white bg-slate-950"
    >
      {/* Background Glow */}

      <div className="absolute inset-0 -z-10">

        <div className="absolute top-0 left-1/2 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[180px]" />

        <div className="absolute -left-32 top-52 h-96 w-96 rounded-full bg-indigo-500/10 blur-[140px]" />

        <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-purple-500/10 blur-[180px]" />

      </div>

      <div className="flex items-center justify-center min-h-screen px-6 py-24 mx-auto max-w-7xl lg:px-12">


<div className="max-w-4xl text-center ">
          {/* Availability */}

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-3 px-5 py-2 text-sm font-medium border rounded-full border-emerald-500/20 bg-emerald-500/10 text-emerald-400 backdrop-blur-xl"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />

            Available for Full-Time Opportunities

            <Sparkles size={16} />
          </motion.div>

          {/* Name */}

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .7 }}
            className="mt-10 text-5xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl"

          >
            Hi, I'm

            <span className="block mt-3 text-transparent bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-500 bg-clip-text">
              Mukeshkanna Murugan
            </span>
          </motion.h1>

          {/* Role */}

          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: .3 }}
            className="mt-8 text-2xl font-semibold leading-tight tracking-tight text-white lg:text-4xl"
          >
            Senior MERN Stack Developer
          </motion.h2>

          <p className="
mt-4
text-lg
tracking-[0.18em]
uppercase
text-cyan-400/90
font-medium
">
             • SaaS Developer • AI Integration Engineer • Agricultural Engineer
          </p>
                    {/* Summary */}

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="max-w-3xl mx-auto mt-8 text-lg leading-9 text-slate-400"
          >
            Senior MERN Stack Developer with
            <span className="font-semibold text-white"> 2.5+ years </span>
            of professional experience developing scalable
            <span className="text-cyan-400"> Enterprise Web Applications</span>,
            <span className="text-indigo-400"> CRM</span>,
            <span className="text-purple-400"> ERP</span> and
            <span className="text-pink-400"> AI-powered SaaS Platforms</span>.

            Experienced in React.js, Node.js, Express.js, MongoDB,
            REST APIs, Authentication, Performance Optimization and
            Modern UI/UX Design with a strong focus on scalable,
            business-driven software solutions.
          </motion.p>

          {/* Professional Information */}

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: .6 }}
  className="grid w-full max-w-5xl grid-cols-1 gap-5 mx-auto sm:grid-cols-2 lg:grid-cols-3 mt-14"
>


{/* Company */}

<div
className="flex items-center gap-4 p-5 transition border rounded-3xl border-white/10 bg-white/5 backdrop-blur-xl hover:border-cyan-400/40"
>

<div className="p-3 rounded-2xl bg-cyan-500/10 shrink-0">

<Sparkles 
size={20}
className="text-cyan-400"
/>

</div>


<div className="text-left">

<p className="
text-xs
tracking-[0.2em]
uppercase
text-slate-500
">

Expertise

</p>


<h4 className="mt-1 font-semibold text-white ">

MERN Stack • AI • Cloud

</h4>


</div>


</div>





{/* Location */}

<div
className="flex items-center gap-4 p-5 transition border rounded-3xl border-white/10 bg-white/5 backdrop-blur-xl hover:border-indigo-400/40"
>


<div className="p-3 rounded-2xl bg-indigo-500/10 shrink-0">

<MapPin
size={20}
className="text-indigo-400"
/>

</div>



<div className="text-left">


<p className="
text-xs
tracking-[0.2em]
uppercase
text-slate-500
">

Location

</p>


<h4 className="mt-1 font-semibold text-white ">

Coimbatore

</h4>


</div>


</div>





{/* Email */}

<div
className="flex items-center gap-4 p-5 transition border rounded-3xl border-white/10 bg-white/5 backdrop-blur-xl hover:border-purple-400/40"
>


<div className="p-3 rounded-2xl bg-purple-500/10 shrink-0">

<Mail
size={20}
className="text-purple-400"
/>

</div>



<div className="min-w-0 text-left">


<p className="
text-xs
tracking-[0.2em]
uppercase
text-slate-500
">

Email

</p>


<h4 className="mt-1 font-semibold text-white ">

@mk.freelanceweb

</h4>


</div>


</div>


</motion.div>

          {/* CTA Buttons */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: .8 }}
            className="flex flex-wrap items-center justify-center gap-5 mt-12 "
          >

           <a
  href="/images/Mukesh_MERN_Stack_Resume.pdf"
  download
  className="inline-flex items-center gap-3 px-8 py-4 font-semibold transition-all duration-300 rounded-2xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 hover:scale-105 hover:shadow-xl hover:shadow-cyan-500/30"
>
  <Download size={18} />
  <span>Download Resume</span>
</a>
            <a
              href="#projects"
              className="flex items-center gap-3 px-8 py-4 transition duration-300 border group rounded-2xl border-white/10 bg-white/5 backdrop-blur-xl hover:border-cyan-400 hover:bg-white/10"
            >
              View Projects

              <ArrowRight
                size={18}
                className="transition group-hover:translate-x-1"
              />
            </a>

            <a
              href="#contact"
              className="px-8 py-4 transition border rounded-2xl border-white/10 bg-white/5 backdrop-blur-xl hover:border-purple-400 hover:bg-white/10"
            >
              Contact Me
            </a>

          </motion.div>

          {/* Social */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="flex items-center justify-center gap-5 mt-10 "
          >

            <a
              href="https://github.com/mukeshkanna11"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center transition border h-14 w-14 rounded-2xl border-white/10 bg-white/5 hover:-translate-y-1 hover:border-cyan-400 hover:bg-cyan-500/10"
            >
              <FaGithub size={22} />
            </a>

            <a
              href="https://www.linkedin.com/in/mukeshkanna112/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center transition border h-14 w-14 rounded-2xl border-white/10 bg-white/5 hover:-translate-y-1 hover:border-indigo-400 hover:bg-indigo-500/10"
            >
              <FaLinkedin size={22} />
            </a>

            <a
              href="mailto:mukeshkanna1066@gmail.com"
              className="flex items-center justify-center transition border h-14 w-14 rounded-2xl border-white/10 bg-white/5 hover:-translate-y-1 hover:border-purple-400 hover:bg-purple-500/10"
            >
              <Mail size={20} />
            </a>

          </motion.div>
                  

        </div>

      </div>

    </section>

  );
}