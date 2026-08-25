import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Container from './Container'
import QuickButton from '@/components/QuickButton/QuickButton'
import { useLenis } from '@/hooks/useLenis'
import GradientBg from './GradientBg'

export default function Layout() {
  useLenis();

  return (
    <>
      <p id="accessibility"><a href="#container">본문 바로가기</a></p>   
      <GradientBg /> 
      <Header />
      <Container />
      <Footer />
      <QuickButton />
    </>
  )
}
