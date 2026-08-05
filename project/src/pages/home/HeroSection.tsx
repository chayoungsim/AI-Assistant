import { useRef, useState } from "react";
import type { Swiper as SwiperClass } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade, A11y } from "swiper/modules";

// Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

import styles from "./HeroSection.module.scss";

const slides = [
  {
    id: 1,
    video: "/videos/hero-1.mp4",
    title: "고객사의 IT 인프라 및 아웃소싱 환경에 대한 통합 서비스를 제공합니다",
    subtitle: "하드웨어 구축 / 24*365 데이터센터 운영 / 연간 유지보수 / 컨설팅",
  },
  {
    id: 2,
    video: "/videos/hero-2.mp4",
    title: "최고의 기술력으로 안정적인 IT 시스템을 구축합니다",
    subtitle: "NetApp, Oracle, Microsoft 등 글로벌 파트너사의 기술력과 함께합니다",
  },
  {
    id: 3,
    video: "/videos/hero-3.mp4",
    title: "IT 아웃소싱, 전문가에게 맡기고 비즈니스에 집중하세요",
    subtitle: "SK C&C, SK Hynix 등 대규모 데이터센터 운영 노하우를 보유하고 있습니다",
  },
];

// CNT-PG-100 · 메인 히어로
export default function HeroSection() {
  const swiperRef = useRef<SwiperClass | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);

  const handlePrev = () => swiperRef.current?.slidePrev();
  const handleNext = () => swiperRef.current?.slideNext();

  // 슬라이드 전환(Autoplay)과는 별개로, 현재 보이는 슬라이드의 배경 영상만 재생/정지합니다.
  const handleToggleVideo = () => {
    const video = videoRefs.current[activeIndex];
    if (!video) return;

    if (video.paused) {
      video.play();
      setIsVideoPlaying(true);
    } else {
      video.pause();
      setIsVideoPlaying(false);
    }
  };

  return (
    <section className={styles.heroSection}>
      <Swiper
        modules={[Autoplay, Pagination, EffectFade, A11y]}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        onSlideChange={(swiper) => {
          setActiveIndex(swiper.realIndex);
          setIsVideoPlaying(!videoRefs.current[swiper.realIndex]?.paused);
        }}
        spaceBetween={0}
        slidesPerView={1}
        loop={true}
        autoplay={{
          delay: 7000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          el: `.${styles.pagination}`,
        }}
        a11y={{
          paginationBulletMessage: "{{index}}번째 슬라이드로 이동",
        }}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        className={styles.swiperContainer}
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={slide.id} className={styles.slide}>
            <video
              ref={(el) => {
                videoRefs.current[index] = el;
              }}
              className={styles.videoBackground}
              autoPlay
              loop
              muted
              playsInline
              aria-hidden="true"
              src={slide.video}
            />
            <div className={styles.overlay}></div>
            <div className={styles.content}>
              <h1 className={styles.title}>{slide.title}</h1>
              <p className={styles.subtitle}>{slide.subtitle}</p>
              <div className={styles.buttonGroup}>
                <button type="button" className={styles.primaryButton}>
                  견적 및 문의하기
                </button>
                <button type="button" className={styles.secondaryButton}>
                  회사소개 보기
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className={styles.controls}>
        <button type="button" className={styles.navButton} onClick={handlePrev} aria-label="이전 슬라이드">
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div className={styles.pagination}></div>

        <button type="button" className={styles.navButton} onClick={handleNext} aria-label="다음 슬라이드">
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <button
          type="button"
          className={styles.playToggle}
          onClick={handleToggleVideo}
          aria-pressed={!isVideoPlaying}
        >
          {isVideoPlaying ? (
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" />
              <rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M7 5l12 7-12 7V5z" fill="currentColor" />
            </svg>
          )}
          <span className="sr-only">{isVideoPlaying ? "배경 영상 정지" : "배경 영상 재생"}</span>
        </button>
      </div>
    </section>
  );
}
