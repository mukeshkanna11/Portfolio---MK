import { motion } from "framer-motion";
import {
  Layers,
  Monitor,
  Server,
  Database,
  Cloud,
  ShieldCheck,
  Cpu,
} from "lucide-react";


export default function Architecture() {


const layers = [

  {
    icon: Monitor,
    title: "Frontend Layer",
    tech: "React.js • Tailwind CSS • Framer Motion",
    desc: "Building responsive, modern and user-centric interfaces with scalable component architecture."
  },


  {
    icon: Server,
    title: "Backend Layer",
    tech: "Node.js • Express.js • REST APIs",
    desc: "Developing secure APIs, business logic and high-performance backend services with scalable server architecture."
  },


  {
    icon: Database,
    title: "Data Layer",
    tech: "MongoDB • MySQL • Database Design",
    desc: "Designing optimized schemas, efficient queries and reliable data management systems."
  },


  {
    icon: Cpu,
    title: "AI Intelligence Layer",
    tech: "Claude AI • AI Automation • Intelligent Workflows",
    desc: "Integrating AI-powered assistants, business insights, smart recommendations and automation features into modern SaaS platforms."
  },


  {
    icon: Cloud,
    title: "Deployment Layer",
    tech: "Vercel • Netlify • Cloud Platforms",
    desc: "Deploying production-ready applications with scalable hosting, performance optimization and modern DevOps workflows."
  },

  {
  icon: ShieldCheck,
  title: "Security Layer",
  tech: "JWT • OAuth • RBAC • API Security",
  desc: "Implementing secure authentication, authorization, role-based access control and protected enterprise application workflows."
}

];

const enterprise = [
  "Authentication & Authorization",
  "Role Based Access Control",
  "Enterprise CRM & ERP Modules",
  "AI Powered SaaS Integration",
  "API Security & Optimization",
  "Scalable System Design"
];


return (

<section
className="relative px-6 overflow-hidden py-28"
>


{/* Background */}

<div
className="
absolute
left-1/2
top-20
-translate-x-1/2
h-[500px]
w-[500px]
rounded-full
bg-indigo-500/10
blur-[160px]
"
/>



<div className="mx-auto max-w-7xl"
>


{/* Header */}


<motion.div

initial={{
opacity:0,
y:35
}}

whileInView={{
opacity:1,
y:0
}}

viewport={{
once:true
}}

transition={{
duration:.6
}}

className="max-w-4xl mx-auto text-center "
>


<div
className="inline-flex items-center gap-2 px-5 py-2 border rounded-full border-cyan-400/20 bg-cyan-500/10 text-cyan-400"
>

<Cpu size={16}/>

System Architecture

</div>



<h2
className="mt-6 text-5xl font-black tracking-tight text-white lg:text-6xl"
>

Modern Full Stack

<span
className="block text-transparent bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-500 bg-clip-text"
>

Application Architecture

</span>

</h2>



<p
className="mt-6 text-lg leading-8 text-slate-400"
>

I design scalable MERN applications with clean architecture,
secure backend systems and cloud-ready solutions focused on
performance, maintainability and business growth.

</p>


</motion.div>





{/* Architecture Flow */}


<div
className="grid gap-6 mt-16 md:grid-cols-2"
>


{
layers.map((item,index)=>{

const Icon=item.icon;


return (

<motion.div

key={index}

initial={{
opacity:0,
y:30
}}

whileInView={{
opacity:1,
y:0
}}

viewport={{
once:true
}}

transition={{
delay:index*.1
}}

className="
group
p-8
rounded-[2rem]
border
border-white/10
bg-white/5
backdrop-blur-xl
hover:border-cyan-400/40
transition
"

>


<div
className="flex items-center gap-4 "
>


<div
className="p-4 rounded-2xl bg-cyan-500/10"
>

<Icon
size={26}
className="text-cyan-400"
/>

</div>


<div>

<h3
className="text-xl font-bold text-white "
>

{item.title}

</h3>


<p
className="mt-1 text-sm text-cyan-400"
>

{item.tech}

</p>


</div>


</div>



<p
className="mt-5 leading-7 text-slate-400"
>

{item.desc}

</p>


</motion.div>


)

})

}


</div>





{/* Enterprise Architecture */}

<motion.div

initial={{
opacity:0,
scale:.95
}}

whileInView={{
opacity:1,
scale:1
}}

viewport={{
once:true
}}

className="
mt-12
p-10
rounded-[2.5rem]
border
border-white/10
bg-gradient-to-r
from-cyan-500/10
via-indigo-500/10
to-purple-500/10
"

>


<div className="flex items-center justify-center gap-3 text-center "
>

<ShieldCheck
className="text-cyan-400"
/>


<h3
className="text-2xl font-bold text-white "
>

Enterprise Engineering Practices

</h3>


</div>



<div
className="grid gap-4 mt-8 sm:grid-cols-2 lg:grid-cols-3"
>


{
enterprise.map((item,index)=>(

<div

key={index}

className="p-4 text-center transition border rounded-2xl bg-white/5 border-white/10 text-slate-300 hover:text-white"

>

{item}

</div>

))

}


</div>


</motion.div>



</div>


</section>

)

}