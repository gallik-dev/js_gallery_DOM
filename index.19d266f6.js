var e=document.querySelector("#largeImg"),t=document.querySelector("#thumbs");e&&t&&t.addEventListener("click",function(r){var c=r.target.closest("a");c&&t.contains(c)&&(r.preventDefault(),e.src=c.href,e.alt=c.title||"")});
//# sourceMappingURL=index.19d266f6.js.map
