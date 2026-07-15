import { motion } from "framer-motion";
import {
  Code2,
  Rocket,
  Database,
  Trophy,
  Sparkles,
  Target
} from "lucide-react";

import SectionTitle from "../components/SectionTitle";


export default function About(){

const stats=[
{
number:"3+",
label:"Years Experience"
},
{
number:"MERN",
label:"Full Stack"
},
{
number:"15+",
label:"Projects"
},
{
number:"24/7",
label:"Learning"
}
];


const expertise=[
{
icon:Code2,
title:"Full Stack Development",
desc:"Building scalable React, Node.js applications with modern architecture."
},
{
icon:Rocket,
title:"Enterprise SaaS",
desc:"Developing CRM, ERP and AI powered business solutions."
},
{
icon:Database,
title:"Backend Engineering",
desc:"REST APIs, authentication, database design and optimization."
},
{
icon:Trophy,
title:"Team Player",
desc:"Cricket passion taught me leadership, strategy and teamwork."
}
];


return(

<section
id="about"
className="relative px-6 mx-auto overflow-hidden max-w-7xl py-28"
>


{/* Background Glow */}

<div className="
absolute
top-20
left-1/2
-translate-x-1/2
h-[600px]
w-[600px]
rounded-full
bg-cyan-500/10
blur-[180px]
"
/>



<motion.div
  initial={{ opacity: 0, y: 35 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
  className="max-w-4xl mx-auto text-center"
>

  {/* Badge */}

  <div
    className="inline-flex items-center gap-2 px-5 py-2 border rounded-full bg-cyan-500/10 border-cyan-400/20 text-cyan-400"
  >

    <Sparkles size={16}/>

    MERN Developer • SaaS Builder

  </div>



  {/* Heading */}

  <h2
    className="mt-6 text-5xl font-black tracking-tight text-white lg:text-6xl"
  >

    About Me

  </h2>



  {/* Description */}

  <p
    className="max-w-3xl mx-auto mt-6 text-lg leading-8 text-slate-400"
  >

    I also work with AI technologies to enhance software solutions,
integrating AI-powered assistants, automation workflows and
intelligent business features into modern SaaS platforms.

  </p>


</motion.div>




<motion.div

initial={{opacity:0,y:40}}

whileInView={{opacity:1,y:0}}

transition={{duration:.8}}

className="
relative
mt-16
rounded-[3rem]
border
border-white/10
bg-white/5
backdrop-blur-2xl
p-8
md:p-14
overflow-hidden
"


>


{/* Image Background */}

<div className="
absolute
right-0
top-0
h-full
w-full
md:w-[45%]
opacity-20
"
>

<img
  src="/images/mukesh.png"
  alt="Mukeshkanna"
  className="object-cover w-full h-full"
/>

</div>



<div className="relative z-10 max-w-4xl "
>


<div className="inline-flex items-center gap-2 px-5 py-2 border rounded-full bg-cyan-500/10 border-cyan-400/20 text-cyan-400">

<Sparkles size={16}/>

Senior MERN Stack Developer

</div>




<h2 className="mt-8 text-4xl font-black leading-tight text-white md:text-6xl">

Creating Scalable

<span className="block text-transparent bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-500 bg-clip-text">

Enterprise Digital Solutions

</span>

</h2>




<p className="max-w-3xl mt-8 text-lg leading-9 text-slate-300">


I'm 
<span className="font-bold text-cyan-400">
Mukeshkanna M
</span>,
a MERN Stack Developer with

<span className="font-bold text-white">
 3+ years
</span>

of experience building modern web applications,
CRM platforms, ERP systems and SaaS products.


I specialize in React.js, Node.js, Express.js,
MongoDB, REST APIs and premium UI development.


</p>




{/* Experience Badge */}

<div className="inline-flex items-center gap-4 p-5 mt-10 border rounded-3xl bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border-white/10">


<div>

<h3 className="text-4xl font-black text-white ">

3+

</h3>

<p className="text-sm tracking-widest uppercase text-slate-400">

Years Experience

</p>

</div>


<div className="w-px h-12 bg-white/20"/>


<p className="max-w-xs text-slate-300">

Building business focused applications with clean code and modern design.

</p>


</div>




{/* Stats */}

<div className="grid grid-cols-2 gap-5 mt-12 md:grid-cols-4">


{
stats.map((item,index)=>(

<div

key={index}

className="p-5 text-center transition border rounded-3xl bg-black/20 border-white/10 hover:-translate-y-2"

>

<h3 className="text-3xl font-black text-cyan-400">

{item.number}

</h3>

<p className="mt-2 text-xs tracking-widest uppercase text-slate-500">

{item.label}

</p>


</div>

))

}

</div>




{/* Expertise */}

<div className="grid gap-5 mt-12 md:grid-cols-2">


{
expertise.map((item,index)=>{

const Icon=item.icon;


return(

<div

key={index}

className="p-6 transition border rounded-3xl border-white/10 bg-white/5 hover:border-cyan-400/40"


>

<div className="flex items-center gap-4 ">


<div className="p-3 rounded-2xl bg-cyan-500/10">

<Icon
className="text-cyan-400"
/>

</div>


<h3 className="text-lg font-bold text-white ">

{item.title}

</h3>


</div>


<p className="mt-4 leading-7 text-slate-400">

{item.desc}

</p>


</div>


)

})

}


</div>




{/* Personality */}

<div className="p-6 mt-10 text-center border rounded-3xl bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border-white/10">


<Target
className="mx-auto text-purple-400 "
/>


<p className="mt-4 text-lg italic text-slate-300">

"Developer by profession 💻,
cricketer by passion 🏏.
Every project is a team game —
strategy, patience and execution."

</p>


</div>



</div>


</motion.div>


</section>

)

}