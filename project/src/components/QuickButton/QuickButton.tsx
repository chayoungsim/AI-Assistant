import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Calendar } from "lucide-react";
import styles from "./QuickButton.module.scss";
import { NAVIGATION } from "@/constants/navigation";

const CONTACT_PATH = "/contact/inquiry";
const CONTACT_ITEM = NAVIGATION.find((item) => item.path === CONTACT_PATH);
// 스크롤이 이 지점을 지나면 텍스트를 접고 아이콘 원형 버튼으로 축소합니다.
const COMPACT_SCROLL_THRESHOLD = 200;

export default function QuickButton() {
  const [isCompact, setIsCompact] = useState(false);
  const rafRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const handleScroll = () => {
      if (rafRef.current !== undefined) return

      rafRef.current = window.requestAnimationFrame(() => {
        setIsCompact(window.scrollY > COMPACT_SCROLL_THRESHOLD);
        rafRef.current = undefined;
      });
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafRef.current !== undefined) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  if (!CONTACT_ITEM) return null;

  return (
    <Link
      to={CONTACT_ITEM.path}
      className={`${styles.quickButton} ${isCompact ? styles["is-compact"] : ""}`.trim()}
    >
      <Calendar size={24} className={styles.icon} aria-hidden="true" />
      <span className={styles.label}>{CONTACT_ITEM.label}</span>
    </Link>
  );
}
