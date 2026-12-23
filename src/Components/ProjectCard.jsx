export default function ProjectCard({ id, title, when, image, alt, summary, points, stack, demo, code }) {
  return (
    <article className={`project project-${id} solid`}>
      <img className="project-shot" src={image} alt={alt} loading="lazy" />
      <div className="project-text">
        <h3>{title}</h3>
        <p className="project-when">{when}</p>
        <p className="project-summary">{summary}</p>
        <ul className="points">{points.map((p) => <li key={p}>{p}</li>)}</ul>
        <p className="project-stack"><strong>Built with</strong> {stack}</p>
        <div className="actions">
          <a className="button" href={demo} target="_blank" rel="noopener noreferrer">Open {title}</a>
          <a className="button button-quiet" href={code} target="_blank" rel="noopener noreferrer">View code</a>
        </div>
      </div>
    </article>
  )
}
