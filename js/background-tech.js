/**
 * Abdhul Aasif A - Live Computer & Automation Technology Background Engine
 * High-performance HTML5 Canvas rendering engine with interactive particles,
 * floating QA/automation code snippets, binary streams, and circuit pulses.
 */

(function () {
  'use strict';

  const canvas = document.getElementById('techCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let animationFrameId = null;
  let width = 0;
  let height = 0;
  let isMobile = false;
  let isTabActive = true;

  // Reduced motion user preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Mouse / Pointer State
  const mouse = {
    x: -1000,
    y: -1000,
    radius: 160,
    active: false
  };

  // Content Arrays
  const codeSnippetsList = [
    'public class TestAutomation',
    'WebDriver driver = new ChromeDriver();',
    '@Test',
    'driver.findElement(By.id("login"))',
    'driver.get("https://app.qa");',
    'assertEquals(expected, actual);',
    'SELECT * FROM test_users;',
    'if (testPassed) { reportSuccess(); }',
    'automation.runSuite();',
    'assertTrue(isElementPresent);',
    'TestNG @BeforeMethod',
    'Selenium WebDriver'
  ];

  const binaryList = [
    '010101', '101010', '110010', '001101', '101101', '011010', '111001'
  ];

  let particles = [];
  let codeSnippets = [];
  let binaryStreams = [];
  let circuitPulses = [];

  // Config parameters
  function getParams() {
    isMobile = window.innerWidth < 768;
    return {
      particleCount: isMobile ? 24 : 65,
      connectionDistance: isMobile ? 90 : 130,
      codeCount: isMobile ? 4 : 10,
      binaryCount: isMobile ? 5 : 12,
      pulseCount: isMobile ? 3 : 8
    };
  }

  // ------------------------------------------------------------------
  // 1. Resize Handler
  // ------------------------------------------------------------------
  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    initElements();
  }

  // ------------------------------------------------------------------
  // 2. Initialization of Background Objects
  // ------------------------------------------------------------------
  function initElements() {
    const params = getParams();
    particles = [];
    codeSnippets = [];
    binaryStreams = [];
    circuitPulses = [];

    // Nodes (Network / AI representation)
    for (let i = 0; i < params.particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        radius: Math.random() * 2 + 1.2,
        baseAlpha: Math.random() * 0.5 + 0.3,
        color: Math.random() > 0.4 ? 'rgba(56, 189, 248, ' : 'rgba(129, 140, 248, '
      });
    }

    // Floating Code Snippets
    for (let i = 0; i < params.codeCount; i++) {
      codeSnippets.push({
        text: codeSnippetsList[i % codeSnippetsList.length],
        x: Math.random() * (width - 200) + 50,
        y: Math.random() * height,
        speedY: -(Math.random() * 0.3 + 0.15),
        speedX: (Math.random() - 0.5) * 0.1,
        alpha: Math.random() * 0.15 + 0.08,
        size: isMobile ? 11 : 13
      });
    }

    // Binary Streams
    for (let i = 0; i < params.binaryCount; i++) {
      binaryStreams.push({
        text: binaryList[i % binaryList.length],
        x: Math.random() * width,
        y: Math.random() * height,
        speedY: (Math.random() * 0.4 + 0.2),
        alpha: Math.random() * 0.12 + 0.05,
        size: 11
      });
    }

    // Circuit Pulses along virtual grid lines
    for (let i = 0; i < params.pulseCount; i++) {
      const isHorizontal = Math.random() > 0.5;
      circuitPulses.push({
        isHorizontal,
        fixedCoord: Math.random() * (isHorizontal ? height : width),
        pos: Math.random() * (isHorizontal ? width : height),
        speed: (Math.random() * 1.5 + 0.8),
        length: Math.random() * 80 + 40,
        color: 'rgba(56, 189, 248, 0.4)'
      });
    }
  }

  // ------------------------------------------------------------------
  // 3. Update & Draw Loop
  // ------------------------------------------------------------------
  function update() {
    ctx.clearRect(0, 0, width, height);

    const params = getParams();

    // A. Draw Circuit Pulses
    circuitPulses.forEach(pulse => {
      ctx.beginPath();
      if (pulse.isHorizontal) {
        pulse.pos += pulse.speed;
        if (pulse.pos > width + pulse.length) pulse.pos = -pulse.length;

        const grad = ctx.createLinearGradient(pulse.pos - pulse.length, pulse.fixedCoord, pulse.pos, pulse.fixedCoord);
        grad.addColorStop(0, 'rgba(56, 189, 248, 0)');
        grad.addColorStop(1, 'rgba(56, 189, 248, 0.25)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1;
        ctx.moveTo(pulse.pos - pulse.length, pulse.fixedCoord);
        ctx.lineTo(pulse.pos, pulse.fixedCoord);
      } else {
        pulse.pos += pulse.speed;
        if (pulse.pos > height + pulse.length) pulse.pos = -pulse.length;

        const grad = ctx.createLinearGradient(pulse.fixedCoord, pulse.pos - pulse.length, pulse.fixedCoord, pulse.pos);
        grad.addColorStop(0, 'rgba(129, 140, 248, 0)');
        grad.addColorStop(1, 'rgba(129, 140, 248, 0.25)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1;
        ctx.moveTo(pulse.fixedCoord, pulse.pos - pulse.length);
        ctx.lineTo(pulse.fixedCoord, pulse.pos);
      }
      ctx.stroke();
    });

    // B. Draw Network Connections between Nodes
    for (let i = 0; i < particles.length; i++) {
      const p1 = particles[i];

      // Move particle
      p1.x += p1.vx;
      p1.y += p1.vy;

      // Bounce at edges
      if (p1.x < 0 || p1.x > width) p1.vx *= -1;
      if (p1.y < 0 || p1.y > height) p1.vy *= -1;

      // Interaction with Mouse
      if (mouse.active) {
        const dx = mouse.x - p1.x;
        const dy = mouse.y - p1.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          p1.x -= (dx / dist) * force * 1.5;
          p1.y -= (dy / dist) * force * 1.5;
        }
      }

      // Draw particle dot
      ctx.beginPath();
      ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
      ctx.fillStyle = p1.color + p1.baseAlpha + ')';
      ctx.fill();

      // Connect with neighboring particles
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < params.connectionDistance) {
          const alpha = (1 - dist / params.connectionDistance) * 0.22;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }

      // Connect particle to mouse if close
      if (mouse.active) {
        const dx = p1.x - mouse.x;
        const dy = p1.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const alpha = (1 - dist / mouse.radius) * 0.35;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    // C. Draw Floating Code Snippets
    ctx.font = `500 ${isMobile ? '11px' : '13px'} "JetBrains Mono", monospace`;
    codeSnippets.forEach(snippet => {
      snippet.y += snippet.speedY;
      snippet.x += snippet.speedX;

      if (snippet.y < -30) {
        snippet.y = height + 20;
        snippet.x = Math.random() * (width - 200) + 50;
      }

      ctx.fillStyle = `rgba(56, 189, 248, ${snippet.alpha})`;
      ctx.fillText(snippet.text, snippet.x, snippet.y);
    });

    // D. Draw Binary Streams
    ctx.font = '400 11px "JetBrains Mono", monospace';
    binaryStreams.forEach(stream => {
      stream.y += stream.speedY;

      if (stream.y > height + 20) {
        stream.y = -20;
        stream.x = Math.random() * width;
      }

      ctx.fillStyle = `rgba(129, 140, 248, ${stream.alpha})`;
      ctx.fillText(stream.text, stream.x, stream.y);
    });
  }

  // ------------------------------------------------------------------
  // 4. Animation Loop Controller
  // ------------------------------------------------------------------
  function render() {
    if (!isTabActive || prefersReducedMotion) return;
    update();
    animationFrameId = requestAnimationFrame(render);
  }

  function startAnimation() {
    if (!animationFrameId && isTabActive && !prefersReducedMotion) {
      animationFrameId = requestAnimationFrame(render);
    }
  }

  function stopAnimation() {
    if (animationFrameId) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    }
  }

  // ------------------------------------------------------------------
  // 5. Event Listeners (Mouse, Resize, Visibility)
  // ------------------------------------------------------------------
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.active = true;
  });

  window.addEventListener('mouseleave', () => {
    mouse.active = false;
  });

  window.addEventListener('resize', () => {
    resize();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      isTabActive = false;
      stopAnimation();
    } else {
      isTabActive = true;
      startAnimation();
    }
  });

  // ------------------------------------------------------------------
  // 6. Init
  // ------------------------------------------------------------------
  resize();
  startAnimation();
})();
