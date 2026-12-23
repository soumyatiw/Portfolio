import { links } from '../content.js'
import photo from '../images/soumya.webp'

export default function Hero() {
  return (
    <section className="hero">
      <img className="portrait" src={photo} width="704" height="1015" alt="Soumya Tiwari" />
      <h1><span className="hello">Hi. I'm </span><span className="name">Soumya.</span></h1>
      <div className="hero-text">
        <p className="lede">
          I'm a computer science and AI student. I build products with language models,
          and I research trading signals as a Student Research Consultant at WorldQuant.
        </p>
        <div className="actions">
          <a className="button" href="#projects">See projects</a>
          <a className="button button-quiet" href={links.resume} download>Download resume</a>
        </div>
      </div>
      <p className="hint">
        The background is a loss landscape. Click it to drop a point and watch gradient descent roll it downhill.{' '}
        <button type="button" onClick={() => window.dispatchEvent(new Event('drop-points'))}>Drop ten points</button>
      </p>
    </section>
  )
}
