import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <ul>
        <li>
          <Link to="/terms">서비스 이용약관</Link>
        </li>
        <li>
          <Link to="/privacy">개인정보 처리방침</Link>
        </li>
      </ul>
    </footer>
  )
}
