"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function useProductContactNavigation(frameRef) {
  const router = useRouter();

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    let frameDocument;
    let prefetched = false;

    const contactLink = (event) => {
      const anchor = event.target.closest?.("a[href]");
      if (!anchor) return null;
      const url = new URL(anchor.href, frame.contentWindow.location.href);
      return url.origin === window.location.origin &&
        url.pathname.replace(/\/$/, "") === "/contact-us"
        ? url
        : null;
    };
    const prefetch = (event) => {
      if (!prefetched && contactLink(event)) {
        prefetched = true;
        router.prefetch("/contact-us/");
      }
    };
    const navigate = (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
          event.ctrlKey || event.shiftKey || event.altKey) return;
      const url = contactLink(event);
      if (!url) return;
      event.preventDefault();
      router.push(`${url.pathname}${url.search}${url.hash}`);
    };
    const disconnect = () => {
      frameDocument?.removeEventListener("click", navigate);
      frameDocument?.removeEventListener("pointerover", prefetch);
      frameDocument?.removeEventListener("focusin", prefetch);
    };
    const connect = () => {
      disconnect();
      frameDocument = frame.contentDocument;
      frameDocument?.addEventListener("click", navigate);
      frameDocument?.addEventListener("pointerover", prefetch);
      frameDocument?.addEventListener("focusin", prefetch);
    };
    frame.addEventListener("load", connect);
    connect();
    return () => {
      frame.removeEventListener("load", connect);
      disconnect();
    };
  }, [frameRef, router]);
}
