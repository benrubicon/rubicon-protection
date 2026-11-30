export const HERO_INTRO_STORAGE_KEY = "rubicon-home-intro-seen";

/** Blocking inline script for <head>. Hides the SSR splash only when it should be skipped. */
export const heroIntroGateScript = `(function(){try{var p=location.pathname;if(p!=="/")return;var r=window.matchMedia("(prefers-reduced-motion: reduce)").matches;var s=false;try{s=sessionStorage.getItem("${HERO_INTRO_STORAGE_KEY}")==="1"}catch(e){s=true}if(r||s){document.documentElement.classList.add("hero-intro-skip")}else{document.documentElement.classList.add("hero-opt-lock")}}catch(e){document.documentElement.classList.add("hero-intro-skip")}})();`;
