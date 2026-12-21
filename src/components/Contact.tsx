import { profile } from '../data'
import Emph from './Emph'

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <span className="label">
          <b>04</b> / say hi
        </span>
        <h2>
          <Emph text={profile.contactTitle} />
        </h2>
        <p>{profile.contactText}</p>
        <div className="actions">
          <a className="btn primary" href={profile.github} target="_blank" rel="noopener noreferrer">
            {profile.githubLabel} ↗
          </a>
        </div>
      </div>
    </section>
  )
}
