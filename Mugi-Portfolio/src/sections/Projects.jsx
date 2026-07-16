import { motion } from "framer-motion";
import {
  ExternalLink,
  Sparkles,
  Layers3
} from "lucide-react";

import {
  FaGithub
} from "react-icons/fa";
import ProjectCard from "../components/ProjectCard";
import SectionTitle from "../components/SectionTitle";


const projects=[

{
title:"ReadyTech Growth Suite",
description:
"Enterprise CRM & ERP SaaS Platform with Claude AI integration, intelligent automation, business insights and scalable architecture.",
tech:[
"React",
"Node.js",
"MongoDB",
"Tailwind",
"Claude AI",
"AI Automation"
],
featured:true,
github:"#",
demo:"#"
},


{
title:"AI Expense Management",
description:
"Smart financial management platform with AI-powered expense analysis, reporting and intelligent recommendations.",
tech:[
"React",
"Express.js",
"MongoDB",
"Claude AI",
"Analytics"
],
github:"https://github.com/mukeshkanna11/Todo-App-Expense-Calculator-",
demo:"#"
},


{
title:"AI Business Assistant",
description:
"AI-powered productivity assistant that automates workflows, generates insights and improves business decision making.",
tech:[
"React",
"Node.js",
"Express.js",
"MongoDB",
"Claude AI",
"REST API"
],
github:"#",
demo:"#"
}


];



export default function Projects(){


return(

<section
id="projects"
className="relative px-6 overflow-hidden py-28"
>


{/* Background */}

<div
className="
absolute
top-40
left-1/2
-translate-x-1/2
h-[500px]
w-[500px]
rounded-full
bg-purple-500/10
blur-[160px]
"
/>



<div className="mx-auto max-w-7xl"
>



{/* ========================= HEADER ========================= */}

<motion.div
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
  viewport={{ once: true }}
  className="max-w-5xl mx-auto mb-20 text-center"
>

  {/* Badge */}

  <div className="inline-flex items-center gap-3 px-6 py-3 border rounded-full border-cyan-400/20 bg-gradient-to-r from-cyan-500/10 via-indigo-500/10 to-purple-500/10 backdrop-blur-xl">

    <Sparkles size={18} className="text-cyan-400" />

    <span className="text-sm font-semibold tracking-wider uppercase text-cyan-300">
      Enterprise Projects • SaaS Products • AI Solutions
    </span>

  </div>

  {/* Heading */}

  <h2 className="mt-8 text-5xl font-black leading-tight text-white lg:text-7xl">

    Engineering

    <br />

    <span className="text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text">

      Enterprise Software

    </span>

  </h2>

  {/* Description */}

  <p className="max-w-4xl mx-auto mt-8 text-lg leading-9 text-slate-400">

    A collection of enterprise-grade applications, AI-powered SaaS platforms,
    CRM & ERP systems, business automation solutions and scalable full-stack
    products developed using the MERN Stack, modern cloud technologies and
    industry-standard software engineering practices.

  </p>

  {/* Highlight Pills */}

  <div className="flex flex-wrap justify-center gap-3 mt-10">

    {[
      "CRM Platform",
      "ERP System",
      "Growth Suite SaaS",
      "Revenue Forecasting",
      "AI Integration",
      "Business Automation",
      "REST APIs",
      "MongoDB",
      "React.js",
      "Node.js",
    ].map((item) => (

      <span
        key={item}
        className="px-4 py-2 text-sm font-medium border rounded-full border-cyan-400/20 bg-cyan-500/10 text-cyan-300"
      >
        {item}
      </span>

    ))}

  </div>

</motion.div>



{/* Projects */}

<div
className="grid gap-8 mt-16 md:grid-cols-2 lg:grid-cols-3"
>


{
projects.map((project,index)=>(


<motion.div

key={project.title}

initial={{
opacity:0,
y:40
}}

whileInView={{
opacity:1,
y:0
}}

viewport={{
once:true
}}

transition={{
delay:index*.15
}}

className="relative group"

>


<div
className="
relative
flex
flex-col
w-full
h-full
p-8
overflow-hidden
rounded-[30px]
border
border-white/10
bg-gradient-to-br
from-white/10
via-white/5
to-transparent
backdrop-blur-2xl
transition-all
duration-500
hover:-translate-y-3
hover:border-cyan-400/40
hover:shadow-[0_20px_80px_rgba(34,211,238,0.15)]
"
>


{
project.featured && (

<div
className="absolute px-3 py-1 text-xs border rounded-full top-5 right-5 bg-cyan-500/20 text-cyan-300 border-cyan-400/20"
>

Featured

</div>

)

}



<div
className="p-4 w-fit rounded-2xl bg-cyan-500/10"
>

<Layers3
className="text-cyan-400"
/>

</div>




<h3
className="mt-6 text-2xl font-bold text-white "
>

{project.title}

</h3>



<p
className="mt-4 leading-7 text-slate-400"
>

{project.description}

</p>




<div
className="flex flex-wrap gap-2 mt-6 "
>

{
project.tech.map((item)=>(

<span
key={item}
className="px-3 py-1 text-xs border rounded-full border-white/10 bg-white/5 text-slate-300"
>

{item}

</span>

))

}

</div>





<div className="flex gap-4 pt-8 mt-auto">


<a
href={project.github}
className="flex items-center gap-2 px-5 py-3 text-white transition border rounded-xl bg-white/5 border-white/10 hover:border-cyan-400"
>

<FaGithub size={16}/>

Code

</a>



<a
href={project.demo}
className="flex items-center gap-2 px-5 py-3 text-white transition rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 hover:scale-105"
>

<ExternalLink size={16}/>

Live Demo

</a>


</div>



</div>


</motion.div>


))

}


</div>



</div>


</section>

)

}