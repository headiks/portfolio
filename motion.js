/* Lightweight atmospheric particle field: canvas 2D with projected depth, not a WebGL dependency.
   Runs only when the hero is visible, motion is allowed, and the tab is visible. */
(function () {
  'use strict';
  function init() {
    var hero = document.querySelector('.hero');
    if (!hero || !window.requestAnimationFrame || !window.IntersectionObserver) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    var layer = document.createElement('div');
    layer.className = 'hero-atmosphere';
    layer.setAttribute('aria-hidden', 'true');
    layer.appendChild(canvas);
    hero.insertBefore(layer, hero.firstChild);
    var context = canvas.getContext('2d', { alpha: true });
    if (!context) { layer.remove(); return; }
    var particles = [], width = 0, height = 0, pixelRatio = 1, active = false;
    var raf = 0, previous = 0, pointerX = 0, pointerY = 0, theme = '';
    function reset() {
      var rect = hero.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      if (!width || !height) return;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      var count = Math.min(42, Math.max(14, Math.floor(width * height / 17500)));
      particles = [];
      for (var i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          z: .35 + Math.random() * 1.2,
          speed: .12 + Math.random() * .28,
          radius: .55 + Math.random() * 1.05
        });
      }
      theme = document.documentElement.getAttribute('data-theme') || 'light';
      draw(0);
    }
    function draw(delta) {
      if (!width || !height) return;
      context.clearRect(0, 0, width, height);
      var dark = theme === 'dark';
      var color = dark ? '255,90,58' : '196,42,16';
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.y -= delta * p.speed / p.z * .012;
        p.x += delta * .002 / p.z;
        if (p.y < -10) { p.y = height + 10; p.x = Math.random() * width; }
        if (p.x > width + 10) p.x = -10;
        var x = (p.x - width * .5) / p.z + width * .5 + pointerX / p.z * 7;
        var y = (p.y - height * .5) / p.z + height * .5 + pointerY / p.z * 7;
        var alpha = Math.min(.38, (.11 + (1.3 - p.z) * .11) * (dark ? 1.1 : .8));
        context.beginPath();
        context.fillStyle = 'rgba(' + color + ',' + Math.max(.07, alpha) + ')';
        context.arc(x, y, p.radius / Math.max(.6, p.z), 0, Math.PI * 2);
        context.fill();
      }
    }
    function frame(time) {
      raf = 0;
      if (!active || document.hidden) { previous = 0; return; }
      var delta = previous ? Math.min(time - previous, 40) : 0;
      previous = time;
      theme = document.documentElement.getAttribute('data-theme') || 'light';
      draw(delta);
      raf = requestAnimationFrame(frame);
    }
    function update() {
      if (active && !document.hidden && !raf) raf = requestAnimationFrame(frame);
      if ((!active || document.hidden) && raf) {
        cancelAnimationFrame(raf);
        raf = 0; previous = 0;
      }
    }
    var observer = new IntersectionObserver(function (entries) {
      active = entries[0].isIntersecting;
      update();
    }, { threshold: 0 });
    observer.observe(hero);
    if ('ResizeObserver' in window) {
      new ResizeObserver(reset).observe(hero);
    } else {
      window.addEventListener('resize', reset, { passive: true });
    }
    hero.addEventListener('pointermove', function (event) {
      if (event.pointerType === 'touch') return;
      var rect = hero.getBoundingClientRect();
      pointerX = (event.clientX - rect.left) / Math.max(rect.width, 1) - .5;
      pointerY = (event.clientY - rect.top) / Math.max(rect.height, 1) - .5;
    }, { passive: true });
    hero.addEventListener('pointerleave', function () { pointerX = 0; pointerY = 0; });
    document.addEventListener('visibilitychange', update);
    reset();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
