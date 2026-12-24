import { useSyncExternalStore } from "react";

const motionPreference = typeof window === "undefined"
  ? null
  : window.matchMedia("(prefers-reduced-motion: reduce)");

function subscribe(callback) {
  motionPreference?.addEventListener("change", callback);
  return () => motionPreference?.removeEventListener("change", callback);
}

function getSnapshot() {
  return motionPreference?.matches ?? true;
}

export function useReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, () => true);
}
