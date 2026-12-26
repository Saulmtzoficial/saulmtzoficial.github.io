"use strict";
(() => {
 const root=document.documentElement;
 const langBtn=document.getElementById("lang"), themeBtn=document.getElementById("theme"), menu=document.getElementById("menu"), nav=document.getElementById("nav");
 const read=(key,fallback)=>{try{return localStorage.getItem(key)||fallback}catch{return fallback}};
 const save=(key,value)=>{try{localStorage.setItem(key,value)}catch{}};
 const translations=Array.from(document.querySelectorAll("[data-es]"),el=>({el,en:el.textContent,es:el.dataset.es}));
 const alts=Array.from(document.querySelectorAll("[data-alt-es]"),el=>({el,en:el.alt,es:el.dataset.altEs}));
 const localizedImages=Array.from(document.querySelectorAll("[data-src-es]"),el=>({el,en:el.getAttribute("src"),es:el.dataset.srcEs}));
 const ariaLabels=Array.from(document.querySelectorAll("[data-aria-es]"),el=>({el,en:el.getAttribute("aria-label"),es:el.dataset.ariaEs}));
 let lang=read("sm-lang",read("lang","en"))==="es"?"es":"en";
 let theme=read("sm-theme",read("theme","dark"))==="light"?"light":"dark";
 const viewer=document.getElementById("viewer"), closeViewer=viewer.querySelector(".viewer-close");
 const themeLabel=()=>(lang==="es"?"Cambiar a tema ":"Switch to ")+(theme==="dark"?(lang==="es"?"claro":"light theme"):(lang==="es"?"oscuro":"dark theme"));
 function setTheme(next){theme=next;root.dataset.theme=theme;themeBtn.querySelector("span").textContent=theme==="dark"?"☀":"☾";themeBtn.setAttribute("aria-label",themeLabel());themeBtn.title=themeLabel();document.querySelector('meta[name="theme-color"]').content=theme==="dark"?"#0b1118":"#f4f6f9";save("sm-theme",theme)}
 function setLanguage(next){
  lang=next;root.lang=lang;
  translations.forEach(({el,en,es})=>{el.textContent=lang==="es"?es:en});
  localizedImages.forEach(({el,en,es})=>{el.setAttribute("src",lang==="es"?es:en)});
  alts.forEach(({el,en,es})=>{el.alt=lang==="es"?es:en});
  ariaLabels.forEach(({el,en,es})=>el.setAttribute("aria-label",lang==="es"?es:en));
  document.title=lang==="es"?document.body.dataset.titleEs:document.body.dataset.titleEn;
  langBtn.textContent=lang==="en"?"ES":"EN";
  langBtn.setAttribute("aria-label",lang==="en"?"Cambiar a español":"Switch to English");
  langBtn.title=langBtn.getAttribute("aria-label");
  menu.setAttribute("aria-label",menu.getAttribute("aria-expanded")==="true"?(lang==="es"?"Cerrar navegación":"Close navigation"):(lang==="es"?"Abrir navegación":"Open navigation"));
  nav.setAttribute("aria-label",lang==="es"?"Navegación principal":"Primary navigation");
  viewer.setAttribute("aria-label",lang==="es"?"Imagen del proyecto":"Project image");
  closeViewer.setAttribute("aria-label",lang==="es"?"Cerrar imagen":"Close image");
  themeBtn.setAttribute("aria-label",themeLabel());themeBtn.title=themeLabel();
  document.querySelectorAll("[data-zoom]").forEach(btn=>btn.setAttribute("aria-label",(lang==="es"?"Ampliar: ":"Enlarge: ")+btn.querySelector("img").alt));
  save("sm-lang",lang);
 }
 function closeMenu(){nav.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.setAttribute("aria-label",lang==="es"?"Abrir navegación":"Open navigation");menu.firstElementChild.textContent="☰"}
 langBtn.addEventListener("click",()=>setLanguage(lang==="en"?"es":"en"));
 themeBtn.addEventListener("click",()=>setTheme(theme==="dark"?"light":"dark"));
 menu.addEventListener("click",()=>{if(nav.classList.contains("open"))closeMenu();else{nav.classList.add("open");menu.setAttribute("aria-expanded","true");menu.setAttribute("aria-label",lang==="es"?"Cerrar navegación":"Close navigation");menu.firstElementChild.textContent="×"}});
 nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",closeMenu));
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&nav.classList.contains("open")){closeMenu();menu.focus()}});
 window.matchMedia("(min-width: 761px)").addEventListener("change",e=>{if(e.matches)closeMenu()});
 document.querySelectorAll("[data-zoom]").forEach(btn=>btn.addEventListener("click",()=>{
  const img=btn.querySelector("img"), view=viewer.querySelector("img");
  view.src=img.src;view.alt=img.alt;
  viewer.querySelector("p").textContent=btn.closest("figure").querySelector("figcaption").textContent;
  viewer.showModal();closeViewer.focus();
 }));
 closeViewer.addEventListener("click",()=>viewer.close());
 viewer.addEventListener("click",e=>{if(e.target===viewer)viewer.close()});
 setTheme(theme);setLanguage(lang);
})();
