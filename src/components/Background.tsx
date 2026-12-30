// "Aurora" background: blurred nebulae drifting very slowly, plus grain and
// vignette. Fixed, behind everything, ignored by screen readers.
// With prefers-reduced-motion it stands still (see index.css).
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
