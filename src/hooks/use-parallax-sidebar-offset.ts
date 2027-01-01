"use client";

import { RefObject, useEffect, useRef, useState } from "react";

export function useParallaxSidebarOffset(
  ref: RefObject<HTMLElement | null>,
  enabled: boolean,
  topOffset = 16,
  bottomOffset = 16,
) {
  const [offsetY, setOffsetY] = useState(0);
  const offsetRef = useRef(0);
  const lastScrollY = useRef<number | null>(null);

  useEffect(() => {
    if (!enabled) {
      offsetRef.current = 0;
      lastScrollY.current = null;
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setOffsetY(0);
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = ref.current;
      const parent = el?.parentElement;
      if (!el || !parent) return;

      const scrollY = window.scrollY;
      const viewportH = window.innerHeight;
      const sidebarH = el.offsetHeight;
      const parentH = parent.offsetHeight;
      const maxParentOffset = Math.max(0, parentH - sidebarH);

      if (maxParentOffset === 0) {
        offsetRef.current = 0;
        setOffsetY(0);
        lastScrollY.current = scrollY;
        return;
      }

      const parentRect = parent.getBoundingClientRect();
      const parentDocTop = parentRect.top + scrollY;

      // Batas translateY agar bagian atas sidebar tidak kepotong header
      const minAllowedTop = Math.max(0, scrollY - parentDocTop + topOffset);
      // Batas translateY agar bagian bawah sidebar tetap terlihat di layar
      const maxAllowedBottom = Math.max(
        0,
        scrollY - parentDocTop + (viewportH - bottomOffset - sidebarH),
      );

      const prevScrollY = lastScrollY.current ?? scrollY;
      const delta = scrollY - prevScrollY;
      lastScrollY.current = scrollY;

      let next = offsetRef.current;

      if (sidebarH <= viewportH - topOffset - bottomOffset) {
        next = minAllowedTop;
      } else if (delta > 0) {
        // Scroll ke bawah: ikut turun sampai batas bawah layar
        next = Math.max(next, maxAllowedBottom);
      } else if (delta < 0) {
        // Scroll ke atas: langsung ikut naik 1:1 sampai batas atas header
        next = Math.min(next, minAllowedTop);
      }

      // Clamp ketat ke [0, maxParentOffset] dan jaga agar tidak melewati minAllowedTop saat di atas
      next = Math.max(0, Math.min(maxParentOffset, next));
      if (scrollY + topOffset <= parentDocTop) {
        next = Math.min(next, 0);
      }

      if (next !== offsetRef.current) {
        offsetRef.current = next;
        setOffsetY(next);
      }
    };

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    const ro = new ResizeObserver(schedule);
    if (ref.current?.parentElement) ro.observe(ref.current.parentElement);
    if (ref.current) ro.observe(ref.current);

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [enabled, ref, topOffset, bottomOffset]);

  return offsetY;
}
