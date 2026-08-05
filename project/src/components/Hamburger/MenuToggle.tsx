import './MenuToggle.scss'

export type MenuToggleVariant = 'spin' | 'squeeze' | 'arrow' | 'slider' | 'dots'

interface MenuToggleProps {
  /** 열림(X 등으로 전환된) 상태 여부입니다. */
  isOpen: boolean
  /** 버튼 클릭 시 호출되는 토글 핸들러입니다. */
  onToggle: () => void
  /**
   * 모션의 종류를 결정합니다. 마크업은 동일하고 transition 타이밍만 달라집니다.
   * @default 'spin'
   */
  variant?: MenuToggleVariant
}

export default function MenuToggle({ isOpen, onToggle, variant = 'spin' }: MenuToggleProps) {
  const toggleClasses = ['ui-hamburger', `ui-hamburger--${variant}`, isOpen ? 'is-open' : ''].join(' ').trim()

  return (
    <button type="button" className={toggleClasses} aria-expanded={isOpen} aria-controls="mobile-nav" onClick={onToggle}>
      <span className="ui-hamburger__box" aria-hidden="true">
        <span className="ui-hamburger__bar"></span>
        <span className="ui-hamburger__bar"></span>
        <span className="ui-hamburger__bar"></span>
      </span>
      <span className="sr-only">{isOpen ? '메뉴 닫기' : '메뉴 열기'}</span>
    </button>
  )
}
