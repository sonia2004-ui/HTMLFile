/**
 * THE FUTURE OF IT, LIFE AFTER IT & MY ALTERNATIVE CAREER
 * Master JavaScript Controller (script.js)
 * Beginner-friendly, modular, clean & fully interactive
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initReadingProgressBar();
  initScrollReveal();
  initBackToTop();
  initNavbarActiveState();
  initPageSpecificWidgets();
});

/* ==========================================================================
   1. Theme Toggle (Dark & Light Mode with localStorage)
   ========================================================================== */
function initThemeToggle() {
  const themeToggleBtns = document.querySelectorAll('.theme-toggle-btn');
  const storedTheme = localStorage.getItem('site_theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  // Set initial theme
  const currentTheme = storedTheme || (prefersDark ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', currentTheme);
  updateThemeIcons(currentTheme);

  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const activeTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('site_theme', newTheme);
      updateThemeIcons(newTheme);
    });
  });
}

function updateThemeIcons(theme) {
  const icons = document.querySelectorAll('.theme-toggle-btn i');
  icons.forEach(icon => {
    if (theme === 'dark') {
      icon.className = 'fa-solid fa-sun text-warning';
    } else {
      icon.className = 'fa-solid fa-moon text-indigo-500';
    }
  });
}

/* ==========================================================================
   2. Reading Progress Bar
   ========================================================================== */
function initReadingProgressBar() {
  const progressBar = document.getElementById('reading-progress-bar');
  if (!progressBar) return;

  window.addEventListener('scroll', () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight <= 0) return;
    const progress = (window.scrollY / totalHeight) * 100;
    progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
  }, { passive: true });
}

/* ==========================================================================
   3. Scroll Reveal Animations (Intersection Observer)
   ========================================================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  if (!revealElements.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        obs.unobserve(entry.target); // Animate once
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach((el, index) => {
    // Add subtle staggered delay if grouped
    if (el.dataset.delay) {
      el.style.transitionDelay = `${el.dataset.delay}ms`;
    }
    observer.observe(el);
  });
}

/* ==========================================================================
   4. Back to Top Button
   ========================================================================== */
function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 350) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  }, { passive: true });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* ==========================================================================
   5. Active Navbar Link Detection
   ========================================================================== */
function initNavbarActiveState() {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link, .nav-custom-link');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active', 'text-indigo-600', 'font-bold');
    } else {
      link.classList.remove('active');
    }
  });
}

/* ==========================================================================
   6. Interactive Page-Specific Widgets
   ========================================================================== */
function initPageSpecificWidgets() {
  // Page 1: AI Prompt Simulator & 2030 Skill Radar
  initAiPromptSimulator();

  // Page 2: Offline Career Matcher
  initOfflineCareerMatcher();

  // Page 3: Organic Crop Calculator & Veggie Cards
  initOrganicCropCalculator();
  initVeggieCardDetailModal();
}

/**
 * PAGE 1: AI Prompt Simulator Widget
 */
function initAiPromptSimulator() {
  const promptInput = document.getElementById('prompt-sim-input');
  const generateBtn = document.getElementById('prompt-sim-btn');
  const outputContainer = document.getElementById('prompt-sim-output');

  if (!promptInput || !generateBtn || !outputContainer) return;

  const demoResponses = {
    "build me an app": {
      title: "🚀 FinTrack AI Cloud Platform",
      stack: "Next.js 16 + Rust Microservices + AI Agent Engine",
      summary: "Generated 14 full-stack components, automated database schemas, deployed to multi-region edge instances in 3.4 seconds.",
      code: "export default async function FinTrackAgent() {\n  const telemetry = await AgentMesh.orchestrate();\n  return <Dashboard insights={telemetry} />;\n}"
    },
    "create a delivery app": {
      title: "📦 SmartRoute Autonomous Logistics",
      stack: "Flutter Multi-Platform + IoT Geofencing + Quantum Dispatch",
      summary: "Generated real-time route optimization engine, automated driver-less vehicle handshakes, and smart contract invoicing.",
      code: "const route = await QuantumRouter.solveTSP({ traffic: 'realtime', droneSupport: true });"
    },
    "default": {
      title: "⚡ Autonomous Neural Web App",
      stack: "Full-Stack AI Architecture + Zero-Config Cloud",
      summary: "Engineered responsive interface, secure authentication, and real-time inference endpoints automatically from your prompt.",
      code: "// AI Coworker Auto-Generated Unit Test\ntest('Auto-heals server on fault', async () => {\n  expect(agent.healCluster()).resolves.toBe(true);\n});"
    }
  };

  generateBtn.addEventListener('click', () => {
    const rawVal = promptInput.value.trim().toLowerCase();
    const match = demoResponses[rawVal] || demoResponses["default"];

    generateBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> AI Orchestrating...';
    generateBtn.disabled = true;

    setTimeout(() => {
      outputContainer.innerHTML = `
        <div class="p-4 rounded-xl bg-slate-900 text-slate-100 font-mono text-sm border border-slate-700 shadow-xl transition-all duration-500 transform scale-100">
          <div class="flex items-center justify-between border-b border-slate-700 pb-2 mb-3">
            <span class="text-cyan-400 font-bold flex items-center gap-2">
              <i class="fa-solid fa-wand-magic-sparkles"></i> ${match.title}
            </span>
            <span class="text-xs bg-indigo-500/30 text-indigo-300 px-2 py-0.5 rounded-full border border-indigo-400/30">AI Generated in 1.8s</span>
          </div>
          <p class="text-slate-300 mb-2 text-xs leading-relaxed font-sans">${match.summary}</p>
          <div class="text-xs text-emerald-400 mb-2"><strong>Architecture:</strong> ${match.stack}</div>
          <pre class="p-2 bg-slate-950 rounded text-cyan-300 text-xs overflow-x-auto"><code>${match.code}</code></pre>
        </div>
      `;
      generateBtn.innerHTML = '<i class="fa-solid fa-bolt"></i> Generate App Architecture';
      generateBtn.disabled = false;
    }, 900);
  });
}

/**
 * PAGE 2: Offline Career Matcher Widget
 */
function initOfflineCareerMatcher() {
  const skillSelect = document.getElementById('offline-skill-select');
  const matchResult = document.getElementById('offline-match-result');

  if (!skillSelect || !matchResult) return;

  const careerMappings = {
    "frontend": {
      job: "Master Carpenter & Architectural Drafter 🪵📐",
      why: "Your keen eye for UI layouts, spatial precision, and aesthetics translates directly to building custom furniture, wooden frameworks, and blueprint drafting."
    },
    "backend": {
      job: "Electrical Grid Technician & Master Plumber ⚡🔧",
      why: "You already understand pipeline throughput, pressure bottlenecks, electrical circuits, and failover topologies. Fluid dynamics is just backend routing in real life!"
    },
    "devops": {
      job: "Logistics Master & Village Waterworks Director 🚜💧",
      why: "Monitoring continuous delivery, uptime, resource allocation, and preventive maintenance makes you the ideal coordinator for supply chains and community utility networks."
    },
    "data_science": {
      job: "Agricultural Crop Forecaster & Manual Bookkeeper 📊🌾",
      why: "Statistical modeling and pattern recognition help calculate seasonal seed yields, crop rotation cycles, rain forecasts, and physical ledger audits."
    },
    "fullstack": {
      job: "Organic Farm Founder & General Contractor 🌱🏗️",
      why: "You know how to connect the soil (backend) to the harvest market (frontend). A true versatile builder ready for any physical domain!"
    }
  };

  skillSelect.addEventListener('change', () => {
    const selected = skillSelect.value;
    if (!selected || !careerMappings[selected]) {
      matchResult.innerHTML = `<p class="text-sm text-slate-500 italic">Select your current software domain above to discover your post-IT offline superpower!</p>`;
      return;
    }

    const data = careerMappings[selected];
    matchResult.innerHTML = `
      <div class="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-900 dark:text-amber-200 transition-all duration-300">
        <h5 class="font-bold text-base mb-1 flex items-center gap-2">
          <span>🎯 Your New Offline Trade:</span>
          <span class="text-amber-600 dark:text-amber-400">${data.job}</span>
        </h5>
        <p class="text-sm leading-relaxed mb-0 text-slate-600 dark:text-slate-300">${data.why}</p>
      </div>
    `;
  });
}

/**
 * PAGE 3: Organic Crop Yield & Setup Calculator
 */
function initOrganicCropCalculator() {
  const cropSelect = document.getElementById('calc-crop-select');
  const areaInput = document.getElementById('calc-area-input');
  const calcOutput = document.getElementById('calc-output-card');

  if (!cropSelect || !areaInput || !calcOutput) return;

  const cropData = {
    "tomato": { name: "Tomato (தக்காளி)", yieldPerSqFt: 1.4, duration: "70-85 days", manure: "Vermicompost + Neem Cake", water: "Moderate (Drip irrigation recommended)" },
    "brinjal": { name: "Brinjal (கத்தரிக்காய்)", yieldPerSqFt: 1.2, duration: "60-75 days", manure: "Cow Manure + Wood Ash", water: "Regular 2-day cycle" },
    "chilli": { name: "Chilli (பச்சை மிளகாய்)", yieldPerSqFt: 0.9, duration: "80-90 days", manure: "Compost + Panchagavya spray", water: "Light, well-drained soil" },
    "spinach": { name: "Spinach / Keerai (கீரை)", yieldPerSqFt: 2.1, duration: "25-35 days (Fast harvest!)", manure: "Rich Compost + Liquid Jeevamrutham", water: "Daily gentle misting" },
    "carrot": { name: "Carrot (கேரட்)", yieldPerSqFt: 1.1, duration: "75-90 days", manure: "Loose Sandy Loam + Compost", water: "Consistent moisture" },
    "beans": { name: "Beans (பீன்ஸ்)", yieldPerSqFt: 1.3, duration: "50-65 days", manure: "Compost (Fixes nitrogen naturally)", water: "Moderate" },
    "coriander": { name: "Coriander (கொத்தமல்லி)", yieldPerSqFt: 1.8, duration: "30-40 days", manure: "Vermicompost top dressing", water: "Shallow daily watering" }
  };

  function updateCalculation() {
    const cropKey = cropSelect.value;
    const areaSqFt = parseFloat(areaInput.value) || 100;
    const crop = cropData[cropKey] || cropData["tomato"];

    const estimatedYieldKg = (areaSqFt * crop.yieldPerSqFt).toFixed(1);

    calcOutput.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="p-3 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl border border-emerald-200 dark:border-emerald-800">
          <div class="text-xs font-semibold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">Estimated Harvest Yield</div>
          <div class="text-2xl font-black text-emerald-800 dark:text-emerald-200 mt-1">${estimatedYieldKg} kg <span class="text-xs font-normal text-slate-500">/ season</span></div>
          <div class="text-xs text-slate-500 mt-1">Based on ${areaSqFt} sq.ft bed area</div>
        </div>

        <div class="p-3 bg-amber-50 dark:bg-amber-950/40 rounded-xl border border-amber-200 dark:border-amber-800">
          <div class="text-xs font-semibold text-amber-700 dark:text-amber-400 uppercase tracking-wider">Harvest Timeline</div>
          <div class="text-lg font-bold text-amber-800 dark:text-amber-200 mt-1">${crop.duration}</div>
          <div class="text-xs text-slate-500 mt-1">Watering: ${crop.water}</div>
        </div>

        <div class="p-3 bg-lime-50 dark:bg-lime-950/40 rounded-xl border border-lime-200 dark:border-lime-800">
          <div class="text-xs font-semibold text-lime-700 dark:text-lime-400 uppercase tracking-wider">Recommended Natural Nutrition</div>
          <div class="text-sm font-bold text-lime-900 dark:text-lime-200 mt-1">${crop.manure}</div>
          <div class="text-xs text-slate-500 mt-1">100% Synthetic Chemical-Free</div>
        </div>
      </div>
    `;
  }

  cropSelect.addEventListener('change', updateCalculation);
  areaInput.addEventListener('input', updateCalculation);
  updateCalculation();
}

/**
 * Interactive Veggie Details Modal/Card toggle
 */
function initVeggieCardDetailModal() {
  const veggieCards = document.querySelectorAll('.veggie-card');
  veggieCards.forEach(card => {
    card.addEventListener('click', () => {
      veggieCards.forEach(c => c.classList.remove('ring-2', 'ring-emerald-500'));
      card.classList.add('ring-2', 'ring-emerald-500');
    });
  });
}
