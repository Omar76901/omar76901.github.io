import type { Fact } from '../data'

export default function Facts({ items }: { items: Fact[] }) {
  return (
    <dl className="facts">
      {items.map((f) => (
        <div key={f.small}>
          <dt>{f.b}</dt>
          <dd>{f.small}</dd>
        </div>
      ))}
    </dl>
  )
}
