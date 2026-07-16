import { useState } from "react";
import { motion } from "framer-motion";
import {
  Menu,
  X,
  Download,
  Sparkles
} from "lucide-react";


export default function Navbar(){

const [open,setOpen]=useState(false);


const links=[
  {
    name:"About",
    href:"#about"
  },
  {
    name:"Skills",
    href:"#skills"
  },
  {
    name:"Experience",
    href:"#experience"
  },
  {
    name:"Projects",
    href:"#projects"
  },
  {
    name:"Architecture",
    href:"#architecture"
  },
  {
    name:"Github",
    href:"#github"
  }
];


return(

<motion.nav

initial={{
opacity:0,
y:-20
}}

animate={{
opacity:1,
y:0
}}

transition={{
duration:.6
}}

className="fixed top-0 z-50 w-full "

>


<div className="absolute inset-0 border-b bg-slate-950/70 backdrop-blur-xl border-white/10"
/>



<div className="relative flex items-center justify-between px-6 py-5 mx-auto max-w-7xl"
>


{/* Logo */}

<a
href="#home"
className="flex items-center gap-3 group"
>


<div
className="flex items-center justify-center w-10 h-10 shadow-lg rounded-xl bg-gradient-to-br from-cyan-400 to-indigo-600 shadow-cyan-500/20"
>

<Sparkles
size={20}
className="text-white"
/>

</div>


<div>

<h1
className="text-2xl font-black tracking-tight text-transparent bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-500 bg-clip-text"
>

MUGI.DEV

</h1>


<p className="
text-[10px]
uppercase
tracking-[0.3em]
text-slate-500
"
>

MERN • AI • SaaS

</p>


</div>


</a>





{/* Desktop Menu */}

<div className="items-center hidden gap-2 lg:flex"
>


{
links.map((link)=>(

<a

key={link.name}

href={link.href}

className="relative px-4 py-2 text-sm font-medium transition text-slate-300 hover:text-white group"

>

{link.name}


<span
className="
absolute
bottom-0
left-1/2
h-[2px]
w-0
bg-gradient-to-r
from-cyan-400
to-purple-500
transition-all
duration-300
group-hover:w-full
group-hover:left-0
"
/>


</a>

))

}


</div>






{/* CTA */}

<div className="items-center hidden gap-4 md:flex"
>


<a

href="#contact"

className="
px-5
py-2.5
rounded-2xl
border
border-white/10
bg-white/5
text-sm
text-white
hover:border-cyan-400/50
transition
"

>

Contact

</a>



<a

href="/images/Mukesh_MERN_Stack_Resume.pdf"

download

className="
flex
items-center
gap-2
px-5
py-2.5
rounded-2xl
bg-gradient-to-r
from-cyan-500
to-indigo-600
text-sm
font-semibold
text-white
hover:scale-105
transition
shadow-lg
shadow-cyan-500/20
"

>

<Download size={16}/>

Resume

</a>


</div>





{/* Mobile Button */}

<button

onClick={()=>setOpen(!open)}

className="p-3 border lg:hidden rounded-xl border-white/10 bg-white/5"

>

{
open ?

<X size={22}/>

:

<Menu size={22}/>

}

</button>



</div>






{/* Mobile Menu */}


{
open &&

<motion.div

initial={{
opacity:0,
height:0
}}

animate={{
opacity:1,
height:"auto"
}}

className="p-6 mx-6 mt-2 border lg:hidden rounded-3xl border-white/10 bg-slate-900/90 backdrop-blur-xl"

>


<div className="flex flex-col gap-5 "
>


{
links.map((link)=>(

<a

key={link.name}

href={link.href}

onClick={()=>setOpen(false)}

className="transition text-slate-300 hover:text-cyan-400"

>

{link.name}

</a>

))

}


<a

href="/resume.pdf"

className="flex items-center justify-center gap-2 py-3 mt-3 font-semibold rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-600"

>

<Download size={16}/>

Download Resume

</a>


</div>


</motion.div>


}


</motion.nav>

)

}