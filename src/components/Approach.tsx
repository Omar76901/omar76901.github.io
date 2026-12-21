import { approach } from '../data'
import Emph from './Emph'

export default function Approach() {
  return (
    <section className="block" id="approach">
      <div className="wrap">
        <div className="head">
          <h2>How I work</h2>
          <span className="label">
            <b>02</b> / approach
          </span>
        </div>
        <div className="approach">
          <p className="intro">
            <Emph text={approach.intro} />
          </p>
          <ol>
            {approach.principles.map((p) => (
              <li key={p.title}>
                <div>
                  <h4>{p.title}</h4>
                  <p>{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
