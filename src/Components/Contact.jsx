import { links } from '../content.js'
import Star from './Star.jsx'

export default function Contact() {
  return (
    <footer id="contact" className="contact solid">
      <div className="wrap">
        <div className="title-row"><h2>Say hello.</h2><Star /></div>
        <p>Have a role, a research idea or a project in mind? Email is the best way to reach me.</p>
        <a className="contact-email" href={`mailto:${links.email}`}>{links.email}</a>
        <ul>
          <li><a href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          <li><a href={links.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
          <li><a href={links.resume} download>Resume</a></li>
        </ul>
        <p className="contact-aside">Away from the keyboard I sketch, play badminton and mentor juniors in programming.</p>
      </div>
    </footer>
  )
}
