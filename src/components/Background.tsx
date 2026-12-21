// Sfondo "aurora": nebulose sfocate che si muovono lentissimamente, più grana
// e vignettatura. Fisso, dietro a tutto, ignorato dagli screen reader.
// Con prefers-reduced-motion resta fermo (vedi index.css).
export default function Background() {
  return (
    <div className="bg" aria-hidden="true">
      <div className="aurora">
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="grain" />
      <div className="vignette" />
    </div>
  )
}
