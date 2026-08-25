import { Link } from "react-router-dom";
import { Button } from "@/components/Button/Button";
import styles from "./CtaBanner.module.scss";

/**
 * 페이지 하단에서 사용자의 행동(문의)을 유도하는 공통 CTA 배너 컴포넌트
 */
export default function CtaBanner() {
  return (
    <section className={styles.ctaBanner}>
      <div className={styles.content}>
        <div className={styles.textWrapper}>
          <h2 className={styles.title}>
            IT 전문가의 도움이 <em className={styles.accent}>필요</em>하신가요?
          </h2>
          <p className={styles.description}>
            20년 이상의 노하우를 가진 씨앤토트의 전문가들이 최적의 솔루션을 제안해 드립니다.
          </p>
        </div>
        <div className={styles.buttonWrapper}>
          <Link to="/contact">
            <Button>지금 바로 문의하기</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
