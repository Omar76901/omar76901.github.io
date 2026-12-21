import { profile } from '../data'
import Emph from './Emph'

export default function Hero() {
  const label = profile.whoami.map((l) => `${l.k}: ${l.v}`).join('. ')

  return (
    <section className="hero" id="top">
      <div className="sky" aria-hidden="true" />
      <div className="orbit" aria-hidden="true">
        <svg viewBox="0 0 760 760" fill="none">
          <circle cx="380" cy="380" r="370" stroke="#ffffff0d" />
          <circle cx="380" cy="380" r="285" stroke="#ffffff0a" strokeDasharray="2 6" />
          <circle cx="380" cy="380" r="200" className="orbit__ring" />
          <circle cx="380" cy="10" r="4" className="orbit__dot" />
          <circle cx="580" cy="380" r="3" fill="#ffffff55" />
          <circle cx="380" cy="380" r="5" className="orbit__dot" fillOpacity=".8" />
          <circle cx="380" cy="380" r="18" className="orbit__ring" />
        </svg>
      </div>

      <div className="wrap hero__grid">
        <div>
          <p className="status">
            <span className="pulse" aria-hidden="true" />
            {profile.statusLine}
          </p>
          <h1 className="name">
            Omar
            <br />
            Nespoli
          </h1>
          <p className="tagline">
            <Emph text={profile.tagline} />
          </p>
          <div className="actions">
            <a className="btn primary" href="#work">
              see the work →
            </a>
            <a className="btn" href="#off-duty">
              about me
            </a>
          </div>
        </div>

        <div className="term" role="img" aria-label={`whoami. ${label}`}>
          <div className="term__bar" aria-hidden="true">
            <i />
            <i />
            <i />
            <span>~/omar — zsh</span>
          </div>
          <pre aria-hidden="true">
            <span className="p">❯</span> <span className="v">whoami</span>
            {'\n'}
            {profile.whoami.map((l) => (
              <span key={l.k}>
                <span className="k">{l.k.padEnd(8, ' ')}</span> <span className="v">{l.v}</span>
                {l.c && (
                  <>
                    {' '}
                    <span className="c">{l.c}</span>
                  </>
                )}
                {'\n'}
              </span>
            ))}
            <span className="p">❯</span> <span className="caret" />
          </pre>
        </div>
      </div>
    </section>
  )
}
