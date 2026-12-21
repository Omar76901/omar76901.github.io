import { profile } from '../data'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <span>
          © {new Date().getFullYear()} {profile.fullName}
        </span>
        <span>built with React + Vite · no cookies, no trackers</span>
      </div>
    </footer>
  )
}
