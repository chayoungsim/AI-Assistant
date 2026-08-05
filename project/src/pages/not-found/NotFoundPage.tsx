import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="page page--not-found">
      <h1>페이지를 찾을 수 없습니다</h1>
      <p>요청하신 페이지가 존재하지 않거나 이동되었습니다.</p>
      <Link to="/">메인으로 돌아가기</Link>
    </section>
  )
}
