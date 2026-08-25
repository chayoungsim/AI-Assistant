import './GradientBg.scss'

const GradientBg = () => {
  return (
    <div className="gradient-bg">
        <svg xmlns="http://www.w3.org/2000/svg">
            <defs>
            <filter id="goo">
                <feGaussianBlur in="SourceGraphic" stdDeviation="20" result="blur"></feGaussianBlur>
                <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8" result="goo"></feColorMatrix>
                <feBlend in="SourceGraphic" in2="goo"></feBlend>
            </filter>
            </defs>
        </svg>
        <div className="gradients-wrapper">
            <div className="gradients-container">
                <div className="g g1" data-pos="3"></div>
                <div className="g g2" data-pos="1"></div>
                <div className="g g3" data-pos="4"></div>
                <div className="g g4" data-pos="2"></div>
                <div className="g g5" data-pos="5"></div>
                <div className="g interactive" data-pos="undefined"></div>
            </div>
        </div>
    </div>  
  )
}

export default GradientBg