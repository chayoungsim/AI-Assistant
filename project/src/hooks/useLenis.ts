import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;
let refCount = 0;
let tickerUpdate: ((time: number) => void) | null = null;

export function getLenis() {
  return lenis;
}

export function useLenis() {
  useEffect(() => {
    refCount += 1;

    // 이미 생성되어 있다면 다시 생성하지 않고 참조만 늘림
    if (!lenis) {
      lenis = new Lenis({
        duration: 1.2,
        smoothWheel: true,
      });

      // Lenis → ScrollTrigger
      lenis.on('scroll', ScrollTrigger.update);

      // GSAP ticker → Lenis
      tickerUpdate = (time: number) => {
        lenis?.raf(time * 1000);
      };

      gsap.ticker.add(tickerUpdate);

      // GSAP ticker와 Lenis 동기화
      gsap.ticker.lagSmoothing(0);
    }

    return () => {
      refCount -= 1;

      // 마지막 사용자가 언마운트될 때만 실제로 정리
      if (refCount === 0) {
        if (tickerUpdate) {
          gsap.ticker.remove(tickerUpdate);
          tickerUpdate = null;
        }

        lenis?.destroy();
        lenis = null;
      }
    };
  }, []);

  return lenis;
}