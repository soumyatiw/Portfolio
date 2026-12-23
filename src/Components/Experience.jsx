import { experience, education } from '../content.js'
import TitleCard from './TitleCard.jsx'

export default function Experience() {
  const [main, ...others] = experience
  return (
    <section id="experience">
      <div className="lead-job solid">
        <div className="wrap">
          <TitleCard title="Experience" light />
          <h3>{main.role}</h3>
          <div className="lead-job-detail">
            <p><strong>{main.place}</strong><br />{main.when}</p>
            <ul>{main.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        </div>
      </div>

      <div className="wrap split">
        {others.map((job) => (
          <article className="panel solid" key={job.role}>
            <h3>{job.role}</h3>
            <p className="job-meta"><strong>{job.place}</strong><br />{job.when}</p>
            <ul className="points">{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </article>
        ))}
        <div className="panel panel-tint solid">
          <h3>Education</h3>
          <ul className="edu">
            {education.map((e) => (
              <li key={e.what}>
                <span><strong>{e.what}</strong><br />{e.where}<br />{e.when}</span>
                <span className="edu-score">{e.score}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
