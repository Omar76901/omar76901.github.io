import { profile } from '../data'

export default function Nav() {
  return (
    <header className="nav">
      <div className="wrap nav__inner">
        <a className="brand" href="#top">
          omar<i>.</i>nespoli
        </a>
        <ul>
          <li>
            <a href="#work">work</a>
          </li>
          <li className="hide-s">
            <a href="#approach">approach</a>
          </li>
          <li className="hide-s">
            <a href="#off-duty">off duty</a>
          </li>
          <li>
            <a className="cta" href={profile.github} target="_blank" rel="noopener noreferrer">
              github ↗
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
