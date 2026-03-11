"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function AOSInit() {
  useEffect(() => {
    window.scrollTo(0, 0);
    AOS.init({
      duration: 1000,
      easing: "ease-out-cubic",
      once: true,
      disableMutationObserver: true,
      offset: 120,
    });
  }, []);

  return null;
}