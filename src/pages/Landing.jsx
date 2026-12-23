import About from "../components/About/About"
import Formulario from "../components/Form/Form"
import Hero from "../components/Hero/Hero"
import Navbar from "../components/Navbar/Navbar"
import Projects from "../components/Projects/Projects"
import Skills from "../components/Skills/Skills";

const Landing = () => {
  return(
    <>
        <Navbar/>
        <Hero/>
        <Projects/>
        <Skills />
        <About/>
        <Formulario/>
    </>
  )
}
export default Landing
