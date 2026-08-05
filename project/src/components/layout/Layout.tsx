import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Container from './Container'

export default function Layout() {
  return (
    <>
      <p id="accessibility"><a href="#container">본문 바로가기</a></p>
      <Header />
      <Container />
      <Footer />
    </>
  )
}
