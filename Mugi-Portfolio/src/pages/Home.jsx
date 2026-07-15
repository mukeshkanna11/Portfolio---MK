import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import Hero from "../sections/Hero";
import About from "../sections/About";
import Skills from "../sections/Skills";
import Experience from "../sections/Experience";
import Projects from "../sections/Projects";
import Architecture from "../sections/Architecture";
import Certifications from "../sections/Certifications";
import Github from "../sections/Github";
import Contact from "../sections/Contact";


export default function Home(){

return(

<div className="
min-h-screen
bg-[#020617]
text-white
overflow-hidden
">


<Navbar/>


<main>

<Hero/>

<About/>

<Skills/>

<Experience/>

<Projects/>

<section id="architecture">
<Architecture/>
</section>

<Certifications/>

<Github/>

<Contact/>


</main>


<Footer/>


</div>

)

}