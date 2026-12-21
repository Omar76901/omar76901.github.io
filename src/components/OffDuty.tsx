import { Fragment } from 'react'
import { offDuty } from '../data'
import Emph from './Emph'

export default function OffDuty() {
  return (
    <section className="block" id="off-duty">
      <div className="wrap">
        <div className="head">
          <h2>Off duty</h2>
          <span className="label">
            <b>03</b> / off duty
          </span>
        </div>
        <div className="off">
          <figure className="portrait">
            <img src={offDuty.avatar} alt="Omar Nespoli" width={220} height={220} loading="lazy" decoding="async" />
            <figcaption>
              {offDuty.caption.map((line, i) => (
                <Fragment key={line}>
                  {line}
                  {i < offDuty.caption.length - 1 && <br />}
                </Fragment>
              ))}
            </figcaption>
          </figure>
          <div>
            <p className="big">
              <Emph text={offDuty.statement} />
            </p>
            <div className="interests">
              {offDuty.interests.map((it) => (
                <div key={it.title}>
                  <h3>{it.title}</h3>
                  <p>{it.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
