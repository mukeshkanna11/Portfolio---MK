export default function ProjectCard({project}){


return(

<div className="
p-6 rounded-3xl
bg-white/5
border border-white/10
hover:border-indigo-500
transition
">


<h3 className="
text-xl font-bold
">

{project.title}

</h3>


<p className="
mt-3 text-slate-400
">

{project.description}

</p>


<div className="flex flex-wrap gap-2 mt-5">

{
project.tech.map((item)=>(

<span
key={item}
className="
px-3 py-1
rounded-full
text-xs
bg-indigo-500/20
text-indigo-300
">

{item}

</span>

))
}

</div>


</div>

)

}