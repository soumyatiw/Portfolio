import Terrain from './Components/Terrain.jsx'
import Header from './Components/Header.jsx'
import Hero from './Components/Hero.jsx'
import Experience from './Components/Experience.jsx'
import Project from './Components/Project.jsx'
import Skill from './Components/Skill.jsx'
import Contact from './Components/Contact.jsx'

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Terrain />
      <Header />
      <main id="main">
        <Hero />
        <Experience />
        <Project />
        <Skill />
      </main>
      <Contact />
    </>
  )
}
