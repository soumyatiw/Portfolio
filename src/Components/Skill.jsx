import { skills } from '../content.js'
import Profiles from './Profiles.jsx'
import TitleCard from './TitleCard.jsx'

const icons = import.meta.glob('../images/skills/*.svg', { eager: true, import: 'default' })

export default function Skill() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <TitleCard title="Skills" />
        <div className="skills solid">
          {skills.map((s) => (
            <div className="skill-row" key={s.group}>
              <h3>{s.group}</h3>
              <ul>
                {s.items.map((item) => (
                  <li key={item.name}>
                    <img src={icons[`../images/skills/${item.icon}.svg`]} alt="" />
                    {item.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Profiles />
      </div>
    </section>
  )
}
