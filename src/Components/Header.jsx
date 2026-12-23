import { links } from '../content.js'

export default function Header() {
  return (
    <header className="nav">
      <nav aria-label="Main">
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
        <a className="nav-resume" href={links.resume} download>Resume</a>
      </nav>
    </header>
  )
}
