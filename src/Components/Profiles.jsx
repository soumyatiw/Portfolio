import { profiles } from '../content.js'

export default function Profiles() {
  return (
    <>
      <h3 className="sub">Coding profiles</h3>
      <ul className="profiles">
        {profiles.map((p) => (
          <li key={p.name}>
            <a href={p.link} target="_blank" rel="noopener noreferrer">{p.name}</a>
            <span>{p.text}</span>
          </li>
        ))}
      </ul>
    </>
  )
}
