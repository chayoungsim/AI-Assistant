import { useState, useRef, useEffect } from 'react'
import type { KeyboardEvent, CSSProperties } from 'react'
import { Link, useMatches } from 'react-router-dom'
import styles from './Header.module.scss'
import { NAVIGATION } from '@/constants/navigation'
import { useBodyScrollLock, useEscapeKey, useMediaQuery } from '@/hooks'
import MenuToggle from '@/components/Hamburger/MenuToggle'

const FOCUSABLE_SELECTOR = 'a[href], button:not([disabled])'
const CLOSE_DELAY = 200
// docs/05-design-system.md 4.1 레이아웃 브레이크포인트 기준 (Desktop: 1200px~)
const DESKTOP_QUERY = '(min-width: 1200px)'
// docs/01-requirements.md 9장 · 견적 및 문의는 GNB 드롭다운이 아닌 우상단 고정 버튼으로 분리 노출
const CONTACT_PATH = '/contact/inquiry'
// container(#container) 영역이 헤더와 겹치지 않는 지점을 지난 뒤부터만 아래로 스크롤 시 헤더를 숨깁니다.
const HIDE_SCROLL_THRESHOLD = 200
const GNB_ITEMS = NAVIGATION.filter((item) => item.path !== CONTACT_PATH)
const CONTACT_ITEM = NAVIGATION.find((item) => item.path === CONTACT_PATH)

// 라우트의 handle.hasVisual — 헤더 아래에 히어로 비주얼(어두운 배경 영상/이미지)이 있는
// 페이지인 경우 true로 선언하면 헤더가 흰색 텍스트 모드로 표시됩니다. (예: router/index.tsx의 HomePage)
interface RouteHandle {
  hasVisual?: boolean
}

export default function Header() {
  const matches = useMatches()
  const hasVisual = matches.some((match) => (match.handle as RouteHandle | undefined)?.hasVisual)

  const [isShow, setIsShow] = useState(false)
  const [isFixed, setIsFixed] = useState(false)
  const [isHide, setIsHide] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [openSubPath, setOpenSubPath] = useState<string | null>(null)
  const isDesktop = useMediaQuery(DESKTOP_QUERY)

  const asideRef = useRef<HTMLDivElement>(null)
  const toggleWrapRef = useRef<HTMLDivElement>(null)
  const closeTimerRef = useRef<number | undefined>(undefined)
  const rafRef = useRef<number | undefined>(undefined)
  const lastScrollYRef = useRef(0)
  const wasMenuOpenRef = useRef(false)
  const suppressGnbFocusOpenRef = useRef(false)

  useBodyScrollLock(isMenuOpen)
  useEscapeKey(() => setIsMenuOpen(false), isMenuOpen)
  useEscapeKey(() => {
    const topLevelItem = document.activeElement?.closest(`.${styles.gnb} > li`)
    const parentLink = topLevelItem?.querySelector<HTMLAnchorElement>(':scope > a')
    setIsShow(false)
    suppressGnbFocusOpenRef.current = true
    parentLink?.focus()
    suppressGnbFocusOpenRef.current = false
  }, isShow && isDesktop)

  useEffect(() => {
    if (isMenuOpen || wasMenuOpenRef.current) {
      toggleWrapRef.current?.querySelector<HTMLElement>('button')?.focus()
    }
    wasMenuOpenRef.current = isMenuOpen
  }, [isMenuOpen])

  const handleMenuKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (!isMenuOpen || event.key !== 'Tab') return
    const toggleButton = toggleWrapRef.current?.querySelector<HTMLElement>('button')
    // 접힌 아코디언 서브메뉴(display:none, 모바일)는 실제 Tab 순서에 없으므로 제외합니다.
    const asideFocusable = asideRef.current
      ? Array.from(asideRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
          (el) => el.offsetParent !== null,
        )
      : []
    const trapElements = toggleButton ? [toggleButton, ...asideFocusable] : asideFocusable
    if (trapElements.length === 0) return
    const first = trapElements[0]
    const last = trapElements[trapElements.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  const handleMouseEnter = () => {
    window.clearTimeout(closeTimerRef.current)
    setIsShow(true)
  }
  const handleMouseLeave = () => {
    closeTimerRef.current = window.setTimeout(() => setIsShow(false), CLOSE_DELAY)
  }
  const handleGnbFocus = () => {
    if (suppressGnbFocusOpenRef.current) return
    handleMouseEnter()
  }
  const toggleSubMenu = (path: string) => {
    setOpenSubPath((prev) => (prev === path ? null : path))
  }

  useEffect(() => () => window.clearTimeout(closeTimerRef.current), [])

  useEffect(() => {
    const handleScroll = () => {
      if (rafRef.current !== undefined) return

      rafRef.current = window.requestAnimationFrame(() => {
        const currentY = window.scrollY
        setIsFixed(currentY > 0)
        setIsHide(currentY > lastScrollYRef.current && currentY > HIDE_SCROLL_THRESHOLD)
        lastScrollYRef.current = currentY
        rafRef.current = undefined
      })
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (rafRef.current !== undefined) {
        window.cancelAnimationFrame(rafRef.current)
      }
    }
  }, [])

  return (
    <header
      className={`${styles.header}
      ${isShow ? styles['is-show'] : ''}
      ${isFixed ? styles['is-fixed'] : ''}
      ${isHide && !isShow && !isMenuOpen ? styles['is-hide'] : ''}
      ${hasVisual && !isShow && !isFixed ? styles['is-white'] : ''}`.trim()}
    >
      <div className={styles.headerNav} onKeyDown={handleMenuKeyDown}>
        <Link to="/" className={styles.logo}>
          <span className="blind">CN T HOTH</span>
        </Link>

        {isDesktop && (
          <nav className={styles.pcNav} aria-label="주요">
            <ul
              className={styles.gnb}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              onFocus={handleGnbFocus}
              onBlur={handleMouseLeave}
            >
              {GNB_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link to={item.path}>{item.label}</Link>
                  {item.children && (
                    <ul className={styles.gnbPanel}>
                      {item.children.map((sub) => (
                        <li key={sub.path}>
                          <Link to={sub.path}>{sub.label}</Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div className={styles.headerSide} ref={toggleWrapRef}>
          {isDesktop && CONTACT_ITEM && (
            <Link to={CONTACT_ITEM.path} className={styles.contactButton}>
              {CONTACT_ITEM.label}
            </Link>
          )}
          <MenuToggle variant="spin" isOpen={isMenuOpen} onToggle={() => setIsMenuOpen((prev) => !prev)} />
        </div>

        <aside
          ref={asideRef}
          className={`${styles.globalMenu} ${isMenuOpen ? styles['is-open'] : ''}`.trim()}
          aria-hidden={!isMenuOpen}
        >
          {isDesktop ? (
            <nav className={styles.globalMenuPc} aria-label="사이트맵">
              <ul>
                {NAVIGATION.map((item, index) => (
                  <li key={item.path} style={{ '--delay': `${index * 0.08}s` } as CSSProperties}>
                    <Link to={item.path}>{item.label}</Link>
                    {item.children && (
                      <ul>
                        {item.children.map((sub) => (
                          <li key={sub.path}>
                            <Link to={sub.path}>{sub.label}</Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ) : (
            <nav className={styles.globalMenuMo} aria-label="모바일 메뉴">
              <ul>
                {NAVIGATION.map((item, index) => {
                  const isSubOpen = openSubPath === item.path
                  return (
                    <li key={item.path} style={{ '--delay': `${index * 0.06}s` } as CSSProperties}>
                      {item.children ? (
                        <>
                          <button type="button" aria-expanded={isSubOpen} onClick={() => toggleSubMenu(item.path)}>
                            {item.label}
                          </button>
                          <ul className={isSubOpen ? styles['is-open'] : ''}>
                            {item.children.map((sub) => (
                              <li key={sub.path}>
                                <Link to={sub.path}>{sub.label}</Link>
                              </li>
                            ))}
                          </ul>
                        </>
                      ) : (
                        <Link to={item.path}>{item.label}</Link>
                      )}
                    </li>
                  )
                })}
              </ul>
            </nav>
          )}
        </aside>
      </div>
    </header>
  )
}
