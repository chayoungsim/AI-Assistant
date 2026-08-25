import { useCallback, useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade } from "swiper/modules";
import type { Swiper as SwiperInstance } from "swiper/types";
import "swiper/css";
import "swiper/css/effect-fade";
import { Pause, Play } from "lucide-react";
// import { Button } from "@/components/Button/Button";
import { useMediaQuery } from "@/hooks";
import styles from "./HeroSection.module.scss";

// 이미지 슬라이드 자동 전환 시간(ms). 동영상 슬라이드는 재생 길이만큼 자동 진행됩니다.
const IMAGE_SLIDE_DURATION = 3000;

type HeroSlide =
  | { id: string; type: "video"; src: string }
  | { id: string; type: "image"; src: string; width: number; height: number };

const heroSlides: HeroSlide[] = [
  { id: "kv", type: "video", src: "/videos/kv.mp4" },
  { id: "main-visual", type: "image", src: "/assets/images/main1.jpg", width: 1920, height: 937 },
  { id: "hero-1", type: "video", src: "/videos/hero-1.mp4" },
];

/**
 * 메인 페이지의 Hero Section.
 * 이미지·동영상이 공존하는 Swiper 슬라이더로 브랜드의 핵심 가치와 첫인상을 전달합니다.
 */
export default function HeroSection() {
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(!prefersReducedMotion);

  const swiperRef = useRef<SwiperInstance | null>(null);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);
  const fillRefs = useRef<Array<HTMLSpanElement | null>>([]);

  const activeIndexRef = useRef(activeIndex);
  const isPlayingRef = useRef(isPlaying);
  // 이미지 슬라이드 진행률 계산용: 누적 경과 시간 + 마지막 재생 재개 시각
  const elapsedRef = useRef(0);
  const resumedAtRef = useRef(0);
  const advancedRef = useRef(false);

  const goToNextSlide = useCallback(() => {
    const swiper = swiperRef.current;
    if (!swiper) return;
    if (swiper.isEnd) swiper.slideTo(0);
    else swiper.slideNext();
  }, []);

//   const handleScrollToService = () => {
//     const serviceSection = document.getElementById("core-services");
//     if (serviceSection) {
//       serviceSection.scrollIntoView({ behavior: "smooth" });
//     }
//   };

  // 슬라이드 전환 시 진행률 초기화 및 새 슬라이드 재생 준비
  useEffect(() => {
    activeIndexRef.current = activeIndex;
    advancedRef.current = false;
    elapsedRef.current = 0;
    resumedAtRef.current = performance.now();

    fillRefs.current.forEach((fill, index) => {
      if (!fill) return;
      fill.style.width = index < activeIndex ? "100%" : "0%";
    });

    videoRefs.current.forEach((video, index) => {
      if (!video) return;
      if (index === activeIndex) {
        video.currentTime = 0;
        if (isPlayingRef.current) video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [activeIndex]);

  // 재생/정지 토글: 현재 활성 슬라이드에만 적용
  useEffect(() => {
    isPlayingRef.current = isPlaying;
    const slide = heroSlides[activeIndexRef.current];

    if (slide.type === "video") {
      const video = videoRefs.current[activeIndexRef.current];
      if (!video) return;
      if (isPlaying) video.play().catch(() => {});
      else video.pause();
      return;
    }

    if (isPlaying) {
      resumedAtRef.current = performance.now();
    } else {
      elapsedRef.current += performance.now() - resumedAtRef.current;
    }
  }, [isPlaying]);

  // 진행률 바 갱신 + 이미지 슬라이드 자동 전환을 단일 rAF 루프에서 처리
  useEffect(() => {
    let rafId: number;

    const tick = () => {
      const index = activeIndexRef.current;
      const slide = heroSlides[index];
      const fill = fillRefs.current[index];

      if (fill) {
        let percent = 0;

        if (slide.type === "video") {
          const video = videoRefs.current[index];
          if (video && video.duration) {
            percent = (video.currentTime / video.duration) * 100;
          }
        } else {
          const elapsed =
            elapsedRef.current + (isPlayingRef.current ? performance.now() - resumedAtRef.current : 0);
          percent = (elapsed / IMAGE_SLIDE_DURATION) * 100;

          if (percent >= 100 && !advancedRef.current) {
            advancedRef.current = true;
            goToNextSlide();
          }
        }

        fill.style.width = `${Math.min(percent, 100)}%`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [goToNextSlide]);

  return (
    <section className={styles.hero}>
      <div className={styles.sliderFrame}>
        <Swiper
          modules={[EffectFade]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={800}
          className={styles.swiper}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
        >
          {heroSlides.map((slide, index) => (
            <SwiperSlide key={slide.id} className={styles.slide}>
              {slide.type === "video" ? (
                <video
                  ref={(el) => {
                    videoRefs.current[index] = el;
                  }}
                  className={styles.slideMedia}
                  src={slide.src}
                  muted
                  playsInline
                  preload="auto"
                  aria-hidden="true"
                  onEnded={() => {
                    if (index === activeIndexRef.current) goToNextSlide();
                  }}
                />
              ) : (
                <img
                  className={styles.slideMedia}
                  src={slide.src}
                  alt=""
                  aria-hidden="true"
                  width={slide.width}
                  height={slide.height}
                  fetchPriority={index === 0 ? "high" : undefined}
                  loading={index === 0 ? "eager" : "lazy"}
                />
              )}
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className={styles.content}>
        <h1 className={styles.headline}>
          대한민국 IT 인프라의
          <br />
          <em className={styles.accent}>심장</em>을 책임집니다
        </h1>
        <p className={styles.subtext}>
          20년 이상의 데이터센터 운영 노하우와 기술력으로 고객의 비즈니스에 안정성과 신뢰를
          더합니다.
        </p>
     

        <div className={styles.sliderControls}>
          <button
            type="button"
            className={styles.playToggle}
            onClick={() => setIsPlaying((prev) => !prev)}
            aria-label={isPlaying ? "슬라이드 정지" : "슬라이드 재생"}
          >
            {isPlaying ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
          </button>
          <div className={styles.progressTrack} role="presentation">
            {heroSlides.map((slide, index) => (
              <span key={slide.id} className={styles.progressSegment}>
                <span
                  ref={(el) => {
                    fillRefs.current[index] = el;
                  }}
                  className={styles.progressFill}
                />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
