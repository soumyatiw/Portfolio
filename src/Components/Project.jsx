import { featured, earlier } from '../content.js'
import ProjectCard from './ProjectCard.jsx'
import TitleCard from './TitleCard.jsx'

export default function Project() {
  return (
    <section id="projects" className="section">
      <div className="wrap">
        <TitleCard title="Projects" />
        <div className="featured">
          {featured.map((p) => <ProjectCard key={p.id} {...p} />)}
        </div>

        <div className="panel earlier-panel solid">
        <h3>Earlier web projects</h3>
        <ul className="earlier">
          {earlier.map((p) => (
            <li key={p.title}>
              <a href={p.link} target="_blank" rel="noopener noreferrer">
                <img src={p.image} alt="" loading="lazy" />
                <strong>{p.title}</strong>
              </a>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>
        </div>
      </div>
    </section>
  )
}
