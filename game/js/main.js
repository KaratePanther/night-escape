/* Startup: runs last */
let last=performance.now();drawFoes();setDiff(DF);applyCount();mons.forEach(place);selW(0,true);requestAnimationFrame(loop);
