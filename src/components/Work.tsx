import { allMeteo, dockerCourse, moreWork } from '../data'
import Emph from './Emph'
import Facts from './Facts'

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

function Consensus() {
  const rows = allMeteo.consensus
  const pad = Math.max(...rows.map((r) => r.model.length))
  const mid = Math.floor(rows.length / 2)
  return (
    <pre className="consensus" role="img" aria-label="Consensus example: five models merged with a weighted median into 12.8 degrees, ±1.0">
      {rows.map((r, i) => {
        const joint = i === 0 ? '─┐' : i === rows.length - 1 ? '─┘' : i === mid ? '─┼─▶' : '─┤'
        return (
          <span key={r.model}>
            <span className="m">{` ${r.model.padEnd(pad, ' ')} ${r.value}`}</span>
            {`  ${joint}`}
            {i === mid && (
              <>
                {' weighted median ─▶ '}
                <span className="o">{allMeteo.result.value}</span> <span className="r">{allMeteo.result.spread}</span>
              </>
            )}
            {i === mid + 1 && (
              <>
                {'    '}
                <span className="r">(regional ×2)</span>
              </>
            )}
            {'\n'}
          </span>
        )
      })}
    </pre>
  )
}

export default function Work() {
  return (
    <section className="block" id="work">
      <div className="wrap">
        <div className="head">
          <h2>Selected work</h2>
          <span className="label">
            <b>01</b> / work
          </span>
        </div>

        {/* ── allMeteo ── */}
        <article className="feature">
          <figure className="shot">
            <img src={allMeteo.image} alt={allMeteo.imageAlt} width={1100} height={962} loading="lazy" decoding="async" />
            <figcaption>
              <span>{allMeteo.caption[0]}</span>
              <span>{allMeteo.caption[1]}</span>
            </figcaption>
          </figure>

          <div>
            <div className="f-title">
              <h3>{allMeteo.title}</h3>
              <span>{allMeteo.meta}</span>
            </div>
            <p className="f-lede">{allMeteo.lede}</p>
            <div className="f-body">
              <p>
                <strong>The problem.</strong> {allMeteo.problem}
              </p>
              <p>
                <strong>The approach.</strong> <Emph text={allMeteo.approach} />
              </p>
            </div>
            <Consensus />
            <Facts items={allMeteo.facts} />
            <ul className="chips">
              {allMeteo.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <div className="links">
              {allMeteo.links.map((l) => (
                <a key={l.href} className={l.primary ? 'btn primary' : 'btn'} href={l.href} {...ext}>
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </article>

        {/* ── Docker course ── */}
        <article className="feature2">
          <div>
            <div className="f-title">
              <h3>{dockerCourse.title}</h3>
            </div>
            <p className="f-lede">{dockerCourse.lede}</p>
            <div className="f-body">
              <p>
                <strong>The idea.</strong> {dockerCourse.idea}
              </p>
              <p>
                <strong>The hook.</strong> {dockerCourse.hook}
              </p>
            </div>
            <Facts items={dockerCourse.facts} />
            <ul className="chips">
              {dockerCourse.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <div className="links">
              <span className="lang">● {dockerCourse.language}</span>
              <a className="btn" href={dockerCourse.href} {...ext}>
                course repo ↗
              </a>
            </div>
          </div>

          <ol className="ladder" aria-label="Course levels">
            {dockerCourse.levels.map((lvl, i) => (
              <li key={lvl}>
                <span>{String(i).padStart(2, '0')}</span>
                <b>{lvl}</b>
                <span className="bar" style={{ width: 8 + i * 8 }} aria-hidden="true" />
              </li>
            ))}
            <li className="bonus">
              <span aria-hidden="true">★</span>
              <b>{dockerCourse.bonus.title}</b>
              <em>{dockerCourse.bonus.note}</em>
            </li>
          </ol>
        </article>

        {/* ── Other projects ── */}
        <div className="rows">
          <p className="label">More things I've built</p>
          {moreWork.map((w, i) => {
            const inner = (
              <>
                <span className="n">{String(i + 3).padStart(2, '0')}</span>
                <h3>{w.title}</h3>
                <p>{w.description}</p>
                <span className={w.href ? 'meta pub' : 'meta'}>{w.meta}</span>
              </>
            )
            return w.href ? (
              <a key={w.title} className="row" href={w.href} {...ext}>
                {inner}
              </a>
            ) : (
              <div key={w.title} className="row">
                {inner}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
