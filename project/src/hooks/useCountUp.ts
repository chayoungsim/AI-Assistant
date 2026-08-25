import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface UseCountUpOptions {
    end: number;
    duration?: number;
}

/**
 * 요소가 뷰포트에 들어오면 0에서 end까지 숫자가 카운팅되는 애니메이션 훅.
 * prefers-reduced-motion 사용자에게는 애니메이션 없이 최종 값만 표시한다.
 */
export default function useCountUp<T extends HTMLElement>({ end, duration = 1.6 }: UseCountUpOptions) {
    const ref = useRef<T>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (prefersReducedMotion) {
            el.textContent = String(end);
            return;
        }

        const counter = { value: 0 };
        el.textContent = "0";

        const tween = gsap.to(counter, {
            value: end,
            duration,
            ease: "power1.out",
            onUpdate: () => {
                el.textContent = String(Math.round(counter.value));
            },
            scrollTrigger: {
                trigger: el,
                start: "top 85%",
                once: true,
            },
        });

        return () => {
            tween.scrollTrigger?.kill();
            tween.kill();
        };
    }, [end, duration]);

    return ref;
}
