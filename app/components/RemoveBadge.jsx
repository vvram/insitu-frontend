"use client";

import { useEffect } from "react";

export default function RemoveBadge() {
  useEffect(() => {
    const selectors = [
      "#nl-badge-frame",
      "#nl-badge",
      ".netlify-badge",
      "[data-netlify-badge]",
      "[id^='nl-badge']",
      "iframe[src*='netlify.com/badge']",
    ];

    function removeBadge() {
      selectors.forEach((sel) => {
        document.querySelectorAll(sel).forEach((el) => el.remove());
      });
    }

    // Run once immediately
    removeBadge();

    // Watch for the badge being injected later
    const observer = new MutationObserver(removeBadge);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, []);

  return null;
}
