/* Runs before the page paints: shows the opening name once per visit, unless motion is reduced. */
export const introScript = `(function(){try{if(!sessionStorage.getItem('intro-seen')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('intro')}}catch(e){}})();`;
