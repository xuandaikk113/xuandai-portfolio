import { useEffect, useLayoutEffect } from "react";
import { useReducedMotion } from "./motion";

const wheelThreshold = 24;
const gesturePause = 170;
const settleTimeout = 850;
const alignmentTolerance = 8;

function layoutTop(element) {
  let top = 0;
  for (let node = element; node; node = node.offsetParent) top += node.offsetTop;
  return top;
}

function scrollViewport() {
  const root = document.documentElement;
  const inset = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
  return { inset, viewport: root.clientHeight - inset };
}

function getScrollStops(main) {
  const root = document.documentElement;
  const { inset, viewport } = scrollViewport();
  const maxScroll = Math.max(0, root.scrollHeight - root.clientHeight);
  const stops = [0];

  function addStop(top) {
    const target = Math.min(maxScroll, Math.max(0, top - inset));
    let previous = stops.at(-1);
    // Keep tall content reachable even when text is enlarged or the window is short.
    while (target - previous > viewport + alignmentTolerance && viewport > 100) {
      previous += viewport - 24;
      stops.push(previous);
    }
    if (target - previous > alignmentTolerance) stops.push(target);
  }

  for (const section of main.children) {
    const sectionTop = layoutTop(section);
    addStop(sectionTop);
    if (section.offsetHeight <= viewport + alignmentTolerance) continue;

    // Align the last project row with the bottom of the second screen when both fit.
    if (section.id === "projects" && section.offsetHeight <= 2 * viewport) {
      addStop(sectionTop + section.offsetHeight - viewport);
      continue;
    }

    let lastRowTop = -Infinity;
    for (const item of section.querySelectorAll("[data-scroll-step], #education, .vertical-timeline-element--work")) {
      const top = layoutTop(item);
      if (top - lastRowTop <= alignmentTolerance) continue;
      const firstRow = lastRowTop === -Infinity;
      lastRowTop = top;
      const bottom = top + item.offsetHeight;
      if (firstRow && bottom - sectionTop <= viewport) continue;
      addStop(top);
    }
  }

  addStop(maxScroll + inset);
  return stops;
}

export function useSectionScroll(mainRef) {
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    const profile = mainRef.current.querySelector(".profile-screen");
    const sections = Array.from(profile.children);

    // Preserve both native hash links while sharing a single wheel stop when they fit.
    function alignProfileLinks() {
      const fits = profile.offsetHeight <= scrollViewport().viewport + alignmentTolerance;
      const top = layoutTop(profile);
      for (const section of sections) {
        section.style.scrollMarginTop = fits ? `${layoutTop(section) - top}px` : "";
      }
    }

    alignProfileLinks();
    const observer = new ResizeObserver(alignProfileLinks);
    observer.observe(profile);
    sections.forEach((section) => observer.observe(section));
    window.addEventListener("resize", alignProfileLinks);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", alignProfileLinks);
    };
  }, [mainRef]);

  useEffect(() => {
    let pendingDelta = 0;
    let lastWheelTime = -Infinity;
    let destination = null;
    let startedAt = 0;

    function onWheel(event) {
      if (
        event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey ||
        !event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY) ||
        document.querySelector("dialog[open]") ||
        event.target.closest?.(".site-navigation-links")
      ) return;

      const main = mainRef.current;
      if (!main || !event.cancelable) return;
      event.preventDefault();

      const now = performance.now();
      const newGesture = now - lastWheelTime >= gesturePause;
      lastWheelTime = now;

      if (destination !== null) {
        const arrived = Math.abs(window.scrollY - destination) <= 2;
        if (!newGesture || (!arrived && now - startedAt < settleTimeout)) return;
        destination = null;
      }

      const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1);
      if (newGesture || Math.sign(delta) !== Math.sign(pendingDelta)) pendingDelta = 0;
      pendingDelta += delta;
      if (Math.abs(pendingDelta) < wheelThreshold) return;

      const forward = pendingDelta > 0;
      pendingDelta = 0;
      const current = window.scrollY;
      const stops = getScrollStops(main);
      const target = forward
        ? stops.find((stop) => stop > current + alignmentTolerance)
        : stops.findLast((stop) => stop < current - alignmentTolerance);
      if (target === undefined) return;

      destination = target;
      startedAt = now;
      window.scrollTo({ top: target, behavior: reducedMotion ? "instant" : "smooth" });
    }

    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, [mainRef, reducedMotion]);
}
