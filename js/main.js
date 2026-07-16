(function(){
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- Dark mode toggle ---------------- */
  var themeToggle = document.getElementById('theme-toggle');
  var knobIcon = document.getElementById('theme-toggle-knob-icon');
  function syncToggleState(){
    var isDark = document.documentElement.classList.contains('dark');
    if (themeToggle) themeToggle.setAttribute('aria-pressed', String(isDark));
    if (knobIcon) knobIcon.textContent = isDark ? 'dark_mode' : 'light_mode';
  }
  syncToggleState();
  if (themeToggle) {
    themeToggle.addEventListener('click', function(){
      var isDark = document.documentElement.classList.toggle('dark');
      try { localStorage.setItem('theme', isDark ? 'dark' : 'light'); } catch(e){}
      syncToggleState();
    });
  }
  // Follow system preference changes only if user hasn't picked manually
  try {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    mq.addEventListener('change', function(e){
      if (!localStorage.getItem('theme')) {
        document.documentElement.classList.toggle('dark', e.matches);
        syncToggleState();
      }
    });
  } catch(e){}

  /* ---------------- Header shadow on scroll ---------------- */
  var header = document.querySelector('header');
  window.addEventListener('scroll', function(){
    header.classList.toggle('shadow-sm', window.scrollY > 50);
  }, { passive: true });

  /* ---------------- Scroll progress bar ---------------- */
  var progressBar = document.getElementById('scroll-progress');
  function updateProgressBar(){
    var doc = document.documentElement;
    var scrollTop = window.scrollY;
    var height = doc.scrollHeight - doc.clientHeight;
    var pct = height > 0 ? (scrollTop / height) * 100 : 0;
    if (progressBar) progressBar.style.width = pct + '%';
  }
  window.addEventListener('scroll', updateProgressBar, { passive: true });
  updateProgressBar();

  /* ---------------- Hero load-in sequence ---------------- */
  window.addEventListener('load', function(){
    document.querySelectorAll('.hero-in').forEach(function(el){
      el.classList.add('is-ready');
    });
  });

  /* ---------------- Nav scrollspy ---------------- */
  var navLinksWrap = document.getElementById('nav-links');
  var navIndicator = document.getElementById('nav-indicator');
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));
  var sections = navLinks.map(function(link){
    return document.getElementById(link.getAttribute('data-nav'));
  }).filter(Boolean);

  function moveIndicatorTo(link){
    if (!link || !navIndicator || !navLinksWrap) return;
    var wrapRect = navLinksWrap.getBoundingClientRect();
    var linkRect = link.getBoundingClientRect();
    navIndicator.style.width = linkRect.width + 'px';
    navIndicator.style.transform = 'translateX(' + (linkRect.left - wrapRect.left) + 'px)';
    navIndicator.style.opacity = 1;
    navLinks.forEach(function(l){ l.classList.remove('text-on-background','font-bold'); l.classList.add('text-secondary'); });
    link.classList.remove('text-secondary');
    link.classList.add('text-on-background','font-bold');
  }

  function updateScrollspy(){
    var scrollPos = window.scrollY + window.innerHeight * 0.35;
    var current = sections[0];
    sections.forEach(function(sec){
      if (sec.offsetTop <= scrollPos) current = sec;
    });
    var activeLink = navLinks.find ? navLinks.find(function(l){ return l.getAttribute('data-nav') === current.id; })
      : navLinks.filter(function(l){ return l.getAttribute('data-nav') === current.id; })[0];
    moveIndicatorTo(activeLink);
  }
  window.addEventListener('scroll', updateScrollspy, { passive: true });
  window.addEventListener('resize', updateScrollspy);
  window.addEventListener('load', updateScrollspy);

  /* ---------------- Magnetic buttons ---------------- */
  if (!reduceMotion) {
    document.querySelectorAll('.magnetic-btn').forEach(function(btn){
      btn.addEventListener('mousemove', function(e){
        var rect = btn.getBoundingClientRect();
        var x = e.clientX - rect.left - rect.width / 2;
        var y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = 'translate(' + (x * 0.25) + 'px,' + (y * 0.35) + 'px)';
      });
      btn.addEventListener('mouseleave', function(){
        btn.style.transform = 'translate(0,0)';
      });
    });
  }

  /* ---------------- Project image wipe reveal ---------------- */
  var projectMedia = document.querySelectorAll('.project-media');
  if ('IntersectionObserver' in window && projectMedia.length) {
    var pio = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          pio.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    projectMedia.forEach(function(el){ pio.observe(el); });
  } else {
    projectMedia.forEach(function(el){ el.classList.add('is-revealed'); });
  }

  /* ---------------- Journey line + dot progress ---------------- */
  var journeyLineFill = document.getElementById('journey-line-fill');
  var journeySteps = Array.prototype.slice.call(document.querySelectorAll('.journey-step'));
  function updateJourney(){
    var container = document.getElementById('journey-container');
    if (!container) return;
    var rect = container.getBoundingClientRect();
    var vh = window.innerHeight;
    var total = rect.height;
    var scrolledInto = Math.max(0, (vh * 0.75) - rect.top);
    var progress = Math.max(0, Math.min(1, scrolledInto / total));
    if (journeyLineFill) journeyLineFill.style.transform = 'scaleY(' + progress + ')';

    journeySteps.forEach(function(step, i){
      var stepTop = step.offsetTop;
      var stepThreshold = stepTop / total;
      var isActive = progress >= stepThreshold - 0.02;
      var dot = step.querySelector('.journey-dot');
      var year = step.querySelector('.journey-year');
      if (dot) dot.classList.toggle('is-active', isActive);
      if (year) {
        year.style.opacity = isActive ? '1' : '0.2';
        year.style.color = isActive ? '#004ac6' : '';
      }
    });
  }
  window.addEventListener('scroll', updateJourney, { passive: true });
  window.addEventListener('resize', updateJourney);
  updateJourney();

  /* ---------------- Mobile menu ---------------- */
  var mobileMenuBtn = document.getElementById('mobile-menu-btn');
  var mobileMenu = document.getElementById('mobile-menu');
  var mobileMenuIcon = document.getElementById('mobile-menu-icon');
  var mobileNavLinks = Array.prototype.slice.call(document.querySelectorAll('.mobile-nav-link'));

  function setMobileMenu(open){
    if (!mobileMenu || !mobileMenuBtn) return;
    mobileMenu.classList.toggle('is-active', open);
    document.body.classList.toggle('mobile-menu-open', open);
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
    if (mobileMenuIcon) mobileMenuIcon.textContent = open ? 'close' : 'menu';
  }

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', function(e){
      e.preventDefault();
      var isOpen = mobileMenu.classList.contains('is-active');
      setMobileMenu(!isOpen);
    });

    mobileNavLinks.forEach(function(link){
      link.addEventListener('click', function(){ setMobileMenu(false); });
    });

    document.addEventListener('click', function(e){
      if (!mobileMenu.classList.contains('is-active')) return;
      var clickedInside = mobileMenu.contains(e.target) || mobileMenuBtn.contains(e.target);
      if (!clickedInside) setMobileMenu(false);
    });

    document.addEventListener('keydown', function(e){
      if (e.key === 'Escape') setMobileMenu(false);
    });
  }

  window.addEventListener('resize', function(){
    if (window.innerWidth >= 768) setMobileMenu(false);
  });

  /* ---------------- Velocity scroll (hero portrait) ---------------- */
  if (!reduceMotion) {
    var portrait = document.getElementById('hero-portrait');
    var lastY = window.scrollY;
    var lastT = performance.now();
    var velocity = 0;
    var rafPending = false;

    function onScroll(){
      var now = performance.now();
      var dy = window.scrollY - lastY;
      var dt = Math.max(now - lastT, 1);
      var instVel = dy / dt; // px per ms
      velocity = velocity * 0.7 + instVel * 0.3; // smooth
      lastY = window.scrollY;
      lastT = now;

      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(applyVelocity);
      }
    }

    function applyVelocity(){
      rafPending = false;
      var clamped = Math.max(-1.5, Math.min(1.5, velocity));
      var skew = clamped * -6;      // deg
      var scale = 1 + Math.min(Math.abs(clamped) * 0.05, 0.06);
      var translate = clamped * 10; // px
      if (portrait) {
        portrait.style.transform =
          'translate3d(0,' + translate + 'px,0) skewY(' + skew + 'deg) scale(' + scale + ')';
      }
      // decay velocity toward 0 for the resting frame
      velocity *= 0.9;
    }

    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------------- Pinned Skills section reveal ---------------- */
  var pinTrack = document.getElementById('skills-pin-track');
  var cards = Array.prototype.slice.call(document.querySelectorAll('.skill-card'));
  var progressFill = document.getElementById('skill-progress-fill');

  function updateSkillsPin(){
    if (!pinTrack) return;
    var rect = pinTrack.getBoundingClientRect();
    var trackHeight = pinTrack.offsetHeight - window.innerHeight;
    if (trackHeight <= 0) return;
    var scrolled = -rect.top;
    var progress = Math.max(0, Math.min(1, scrolled / trackHeight));

    if (progressFill) progressFill.style.transform = 'scaleX(' + progress + ')';

    cards.forEach(function(card){
      var idx = parseInt(card.getAttribute('data-index'), 10);
      var threshold = idx / cards.length + 0.05;
      card.classList.toggle('is-active', progress >= threshold);
    });
  }
  window.addEventListener('scroll', updateSkillsPin, { passive: true });
  window.addEventListener('resize', updateSkillsPin);
  updateSkillsPin();

  /* ---------------- Simple reveal-on-scroll for project rows ---------------- */
  var revealEls = document.querySelectorAll('.reveal-up');
  if ('IntersectionObserver' in window && revealEls.length) {
    revealEls.forEach(function(el){
      el.style.opacity = 0;
      el.style.transform = 'translateY(24px)';
      el.style.transition = 'opacity 700ms cubic-bezier(.19,1,.22,1), transform 700ms cubic-bezier(.19,1,.22,1)';
    });
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if (entry.isIntersecting) {
          entry.target.style.opacity = 1;
          entry.target.style.transform = 'translateY(0)';
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(function(el){ io.observe(el); });
  }

  /* ---------------- 3D Tilt Cards ---------------- */
  if (!reduceMotion) {
    var tiltEls = Array.prototype.slice.call(document.querySelectorAll('[data-tilt]'));
    tiltEls.forEach(function(el){
      var maxDeg = parseFloat(el.getAttribute('data-tilt-max')) || 10;
      var raf = null;

      function setVars(px, py){
        var rx = (py * -1) * maxDeg;
        var ry = px * maxDeg;
        el.style.setProperty('--rx', rx.toFixed(2) + 'deg');
        el.style.setProperty('--ry', ry.toFixed(2) + 'deg');
        el.style.setProperty('--tz', '14px');
        el.style.setProperty('--glare-x', ((px + 0.5) * 100).toFixed(1) + '%');
        el.style.setProperty('--glare-y', ((py + 0.5) * 100).toFixed(1) + '%');
        el.style.setProperty('--glare-o', '1');
        el.style.setProperty('--shadow-o', '1');
      }

      el.addEventListener('mouseenter', function(){
        el.classList.add('is-tracking');
      });

      el.addEventListener('mousemove', function(e){
        var rect = el.getBoundingClientRect();
        var px = (e.clientX - rect.left) / rect.width - 0.5;
        var py = (e.clientY - rect.top) / rect.height - 0.5;
        if (raf) cancelAnimationFrame(raf);
        raf = requestAnimationFrame(function(){ setVars(px, py); });
      });

      el.addEventListener('mouseleave', function(){
        el.classList.remove('is-tracking');
        el.style.setProperty('--rx', '0deg');
        el.style.setProperty('--ry', '0deg');
        el.style.setProperty('--tz', '0px');
        el.style.setProperty('--glare-o', '0');
        el.style.setProperty('--shadow-o', '0');
      });
    });
  }

  /* ---------------- Hero circuit canvas (interactive node grid) ---------------- */
  var canvas = document.getElementById('circuit-canvas');
  if (canvas && canvas.getContext && !reduceMotion) {
    var ctx = canvas.getContext('2d');
    var heroSection = document.getElementById('home');
    var nodes = [];
    var mouse = { x: -9999, y: -9999, active: false };
    var GAP = 56;
    var LINK_DIST = 130;
    var MOUSE_DIST = 170;

    function isDark(){ return document.documentElement.classList.contains('dark'); }

    function resizeCanvas(){
      var rect = heroSection.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      canvas.style.width = rect.width + 'px';
      canvas.style.height = rect.height + 'px';
      ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
      buildNodes(rect.width, rect.height);
    }

    function buildNodes(w, h){
      nodes = [];
      var cols = Math.ceil(w / GAP) + 1;
      var rows = Math.ceil(h / GAP) + 1;
      for (var r = 0; r < rows; r++) {
        for (var c = 0; c < cols; c++) {
          nodes.push({
            baseX: c * GAP,
            baseY: r * GAP,
            x: c * GAP,
            y: r * GAP,
            phase: Math.random() * Math.PI * 2
          });
        }
      }
    }

    function draw(t){
      var w = canvas.width / window.devicePixelRatio;
      var h = canvas.height / window.devicePixelRatio;
      ctx.clearRect(0, 0, w, h);

      var dark = isDark();
      var dotColor = dark ? 'rgba(91,157,255,0.55)' : 'rgba(0,74,198,0.4)';
      var lineColor = dark ? 'rgba(91,157,255,' : 'rgba(0,74,198,';

      // gentle floating drift + mouse repulsion
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        var drift = Math.sin(t * 0.0006 + n.phase) * 4;
        var targetX = n.baseX;
        var targetY = n.baseY + drift;

        var dx = mouse.x - targetX;
        var dy = mouse.y - targetY;
        var dist = Math.sqrt(dx * dx + dy * dy);
        if (mouse.active && dist < MOUSE_DIST) {
          var force = (1 - dist / MOUSE_DIST) * 18;
          targetX -= (dx / (dist || 1)) * force;
          targetY -= (dy / (dist || 1)) * force;
        }
        n.x += (targetX - n.x) * 0.12;
        n.y += (targetY - n.y) * 0.12;
      }

      // connecting lines (grid neighbors within LINK_DIST)
      for (var a = 0; a < nodes.length; a++) {
        for (var b = a + 1; b < nodes.length; b++) {
          var na = nodes[a], nb = nodes[b];
          var ddx = na.x - nb.x, ddy = na.y - nb.y;
          var d = Math.sqrt(ddx * ddx + ddy * ddy);
          if (d < LINK_DIST) {
            var alpha = (1 - d / LINK_DIST) * (dark ? 0.35 : 0.22);
            ctx.strokeStyle = lineColor + alpha + ')';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(na.x, na.y);
            ctx.lineTo(nb.x, nb.y);
            ctx.stroke();
          }
        }
      }

      // dots, brighter near cursor
      for (var j = 0; j < nodes.length; j++) {
        var nd = nodes[j];
        var mdx = mouse.x - nd.x, mdy = mouse.y - nd.y;
        var mdist = Math.sqrt(mdx * mdx + mdy * mdy);
        var near = mouse.active && mdist < MOUSE_DIST;
        ctx.fillStyle = near ? (dark ? 'rgba(91,157,255,0.9)' : 'rgba(0,74,198,0.75)') : dotColor;
        var radius = near ? 2.4 : 1.5;
        ctx.beginPath();
        ctx.arc(nd.x, nd.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(draw);
    }

    heroSection.addEventListener('mousemove', function(e){
      var rect = heroSection.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    });
    heroSection.addEventListener('mouseleave', function(){
      mouse.active = false;
    });

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    requestAnimationFrame(draw);
  }
})();
