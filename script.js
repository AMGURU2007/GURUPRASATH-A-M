'use strict';

const portfolioConfig = {
  name: "GURUPRASATH A M",
  studyTitles: [
    "Computer Science Student | Exploring AI & Data Science to Build Intelligent Solutions.",
    "Aspiring Software Developer & Machine Learning Enthusiast.",
    "IoT & Embedded Systems Designer | Building Smart Solutions."
  ],
  heroPhotos: [
    "images/profile-cutout.png",
    "images/profile-cutout-1.png",
    "images/profile-cutout-2.png",
    "images/profile-cutout-3.png"
  ],
  quotes: [
    { originalText: "தூக்கத்தில் வருவது கனவு அல்ல; உங்களைத் தூங்க விடாமல் வருவதே கனவு.", originalLanguage: "Tamil", englishTranslation: "A dream is not what you see in sleep; a dream is what keeps you awake.", author: "டாக்டர் A. P. J. அப்துல் கலாம் / Dr. A. P. J. Abdul Kalam" },
    { originalText: "Past is a waste paper, present is a newspaper, future is a question paper, so read and write carefully; otherwise, your life will be tissue paper.", originalLanguage: "English", englishTranslation: "Past is a waste paper, present is a newspaper, future is a question paper, so read and write carefully; otherwise, your life will be tissue paper.", author: "A. P. J. Abdul Kalam" },
    { context: "I asked an old lady why only good people seem to die earlier. She replied…", originalText: "When you go to pick a flower, which one do you take?", originalLanguage: "English", englishTranslation: "When you go to pick a flower, which one do you take?", author: "Velvettt Poetry" },
    { originalText: "Everything is beautiful depending on the situation. A school bell sounds irritating at 9 AM, but the same bell sounds melodious at 4 PM.", originalLanguage: "English", englishTranslation: "Everything is beautiful depending on the situation. A school bell sounds irritating at 9 AM, but the same bell sounds melodious at 4 PM.", author: "A. P. J. Abdul Kalam" },
    { originalText: "Everything is easy when you are busy, but nothing is easy when you are lazy.", originalLanguage: "English", englishTranslation: "Everything is easy when you are busy, but nothing is easy when you are lazy.", author: "Swami Vivekananda" },
    { originalText: "Life is an EEE: Yesterday is an Experience, Today is an Experiment, Tomorrow is an Expectation. So use your Experience, work on your Experiment, to achieve your Expectation.", originalLanguage: "English", englishTranslation: "Life is an EEE: Yesterday is an Experience, Today is an Experiment, Tomorrow is an Expectation. So use your Experience, work on your Experiment, to achieve your Expectation.", author: "" }
  ],
  about: {
    intro: "I'm a B.Sc Computer Science student with a deep interest in Artificial Intelligence and Data Science. I focus on studying neural network architectures, data modeling techniques, and backend script automation to turn ideas into intelligent systems.",
    education: "Pursuing B.Sc Computer Science at KG College of Arts and Science. Completed primary and secondary schooling at SSVM Vidhan Matriculation Hr. Sec. School.",
    interests: "My technical interests focus on machine learning algorithms, database optimization, responsive client web design, and smart home automation using IoT microcontrollers (ESP32).",
    credentials: ["B.Sc Computer Science Student", "KG College of Arts and Science", "SSVM Vidhan Matriculation Hr. Sec. School"]
  },
  socials: {
    linkedin: "https://www.linkedin.com/in/a-m-guruprasath-907776337?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    instagram: "https://www.instagram.com/am.guruprasath2007/",
    github: "https://github.com/AMGURU2007",
    whatsapp: "https://wa.me/9952391071",
    email: "amguruprasath2007@gmail.com"
  },
  skills: [
    { category: "Languages", accent: "blue", items: ["Python", "Java", "JavaScript", "HTML5", "CSS3", "SQL"] },
    { category: "AI & Data Science", accent: "red", items: ["Artificial Intelligence", "Machine Learning", "Data Science", "Data Modeling", "Algorithm Design"] },
    { category: "Development & Tools", accent: "yellow", items: ["Web Development", "App Development", "Git", "GitHub", "API Integration", "VS Code"] },
    { category: "IoT & Automation", accent: "green", items: ["ESP32 Development", "Embedded C", "IoT Integration", "Automation Systems"] }
  ],
  projects: [
    {
      title: "AMG Terra Workspace",
      badge: "Ongoing Project 2026",
      description: "AMG Terra Workspace (Ongoing) — Built by A M. Guruprasath (AMG Tech), a 100% offline, local-first desktop and mobile productivity suite powered by voice automation and a local AI agent. It unites PDF/PPT editing, image processing, batch file compression, a voice-transcribing smart notebook, and instant LAN device pairing in one private workspace with zero cloud dependency.",
      fullDescription: `<strong>Founder &amp; Lead Developer:</strong> A M. Guruprasath (AMG Group of Companies / AMG Tech)<br><br><strong>How It Started:</strong> The project began out of a practical everyday frustration: switching between multiple ad-filled websites just to convert a PDF, compress a document under a portal's 200 KB limit, remove an image background, or send a quick file from phone to PC. What started as a lightweight, voice-assisted desktop companion evolved into AMG Terra—a unified, offline-first command center designed so students and professionals can handle their daily workflow privately, instantly, and without relying on paid cloud APIs or external subscriptions.<br><br><strong>Key Features &amp; Modules:</strong><br>• <strong>Offline Document &amp; Media Studios:</strong> Dedicated PDF Studio (merge, split, convert, annotate), PPT Presentation Studio (with a mobile QR/PIN presenter remote), Image Studio (crop, Passport/ID presets, ONNX background removal, offline OCR), and a Universal Size Reducer with portal/email target caps (&lt; 200 KB, &lt; 10 MB).<br>• <strong>Local AI &amp; Voice Automation:</strong> Hands-free voice control powered by offline STT (Vosk / Faster-Whisper), Piper TTS, and quantized local SLMs (Gemma 4 / Qwen3) orchestrated through a local Model Context Protocol (MCP) tool bus—enabling Smart Voice Notebook transcription, auto-task extraction, and content-based file renaming.<br>• <strong>Zero-Internet LAN Device Bridge:</strong> Encrypted local WebSocket pairing between Windows and Android for drag-and-drop transfers, universal clipboard sync, compress-on-transfer, and remote screen-time controls.<br>• <strong>Minimalist Command Hub UI:</strong> Built with a high-contrast, dark/light adaptive interface featuring a Ctrl+K command bar, digital watch (12h/24h), and modular 2-pane studio views.`,
      image: "new project/terra-2.jpg",
      video: "new project/tearra.mp4",
      gallery: [
        "new project/terra-1.jpg",
        "new project/terra-2.jpg",
        "new project/terra-3.jpg",
        "new project/terra-4.jpg",
        "new project/terra-5.jpg",
        "new project/terra-6.jpg"
      ],
      technologies: ["Python", "PySide6", "SQLite (WAL)", "ONNX Runtime", "Gemma 4 / Qwen3", "Vosk", "Faster-Whisper", "Piper TTS", "PyMuPDF", "OpenCV", "WebSockets", "Android Companion"],
      github: "https://github.com/AMGURU2007",
      demo: ""
    },
    { title: "Intelligent Systems Integration", description: "An automated workflow pipeline analyzing system metrics locally to optimize software load distributions.", image: "images/projects/project-1.jpg", technologies: ["Python", "Machine Learning", "Automation"], github: "https://github.com/AMGURU2007", demo: "" },
    { title: "Interactive Client Portal", description: "A fast, modular web application dashboard written in vanilla JS focusing on minimal loading speeds and high accessibility.", image: "images/projects/project-2.jpg", technologies: ["JavaScript", "HTML5", "CSS3", "Git"], github: "https://github.com/AMGURU2007", demo: "" },
    { title: "india_navigator_lite", description: "Lightweight navigation and utility web application built with JavaScript.", image: "images/projects/project-1.jpg", technologies: ["JavaScript", "HTML5", "CSS3"], github: "https://github.com/AMGURU2007/india_navigator_lite", demo: "" },
    { title: "digitomize", description: "Open-source developer platform & coding contest tracker built with JavaScript.", image: "images/projects/project-2.jpg", technologies: ["JavaScript", "Web Development"], github: "https://github.com/AMGURU2007/digitomize", demo: "" },
    { title: "budibase", description: "Low-code platform for building internal tools and workflows with TypeScript.", image: "images/projects/project-1.jpg", technologies: ["TypeScript", "Low-Code"], github: "https://github.com/AMGURU2007/budibase", demo: "" },
    { title: "giskard-oss", description: "Open-source testing and quality assurance framework for AI and ML models in Python.", image: "images/projects/project-2.jpg", technologies: ["Python", "AI / ML", "Testing"], github: "https://github.com/AMGURU2007/giskard-oss", demo: "" },
    { title: "CyberScan", description: "Python-based cybersecurity and network scanning utility.", image: "images/projects/project-1.jpg", technologies: ["Python", "Cybersecurity"], github: "https://github.com/AMGURU2007/CyberScan", demo: "" },
    { title: "mongoose", description: "Embedded networking library and web server implementation in C.", image: "images/projects/project-2.jpg", technologies: ["C", "Embedded Systems", "Networking"], github: "https://github.com/AMGURU2007/mongoose", demo: "" }
  ],
  galleryPhotos: [
    "20260130_23305PMByGPSMapCamera.jpg",
    "IMG-20241228-WA0012.jpg",
    "WhatsApp Image 2026-07-01 at 12.57.10 PM.jpeg",
    "WhatsApp Image 2026-07-01 at 2.49.50 PM.jpeg",
    "WhatsApp Image 2026-07-01 at 4.36.03 PM.jpeg",
    "WhatsApp Image 2026-07-07 at 2.41.10 PM.jpeg",
    "group-class.jpg",
    "event-lab-1.jpg",
    "event-lab-3.jpg",
    "event-lab-4.jpg",
    "event-lab-5.jpg",
    "event-lab-7.jpg",
    "tedx-solo.jpg",
    "tedx-group.jpg",
    "joint-secretary-badge.jpg",
    "team-discussion.jpg",
    "honeybee-learning-field.jpg",
    "honeybee-learning-group.jpg",
    "peer-leader-class.jpg"
  ]
};

const certificateDescriptions = {
  "Executive Post Graduate Certification in Data Science & Artificial Intelligence": "Executive Post Graduate Certification in Data Science & Artificial Intelligence conducted by iHUB DivyaSampark at IIT Roorkee (DST, Govt. of India) in association with Intellipaat (ID: IPTIH2610379).",
  "AI Healthcare Hackathon Certificate": "Participated in building AI-driven healthcare diagnostic and patient support solutions during an intensive hackathon.",
  "Achievement Certificate": "Recognized for outstanding academic and technical excellence across departmental initiatives.",
  "Advanced Java": "Mastered object-oriented programming, multithreading, collections, and enterprise application concepts in Java.",
  "Certificate of Excellence Annual Day 2025": "Awarded at Annual Day 2025 for consistent high performance, leadership, and technical contributions.",
  "Datathon 2K26 Participation Certificate": "Collaborated on real-world dataset modeling, feature engineering, and predictive analytics at Datathon 2K26.",
  "Iconic Scholar Award Certificate": "Honored with the Iconic Scholar Award for dedication to computer science research and academic distinction.",
  "Introduction to GitHub": "Completed hands-on training in version control, repository management, branching workflows, and collaborative development.",
  "Introduction to Microsoft Learn for Educators": "Explored Microsoft's technical curriculum and cloud-ready learning frameworks for modern software education.",
  "KreativeGenesis Certificate of Appreciation": "Recognized for creative problem-solving and technical innovation at KreativeGenesis.",
  "Mastering JavaScript - Advanced": "Deepened expertise in asynchronous JavaScript, closures, DOM architecture, and modern ES6+ patterns.",
  "Mastering JavaScript – Advanced": "Deepened expertise in asynchronous JavaScript, closures, DOM architecture, and modern ES6+ patterns.",
  "Microsoft Learn for Educators student certification": "Certified in foundational cloud, AI, and developer workflows through Microsoft Learn.",
  "Modern Gradient Participation Certificate": "Participated in Modern Gradient workshops focusing on UI/UX systems and modern web engineering.",
  "Preparation for Job Interviews": "Completed structured training in technical communication, algorithmic problem-solving, and interview readiness.",
  "React JS Advanced Concepts & Application": "Built component-driven single-page applications using React hooks, state management, and performance optimization.",
  "SQL": "Demonstrated proficiency in relational database design, complex joins, indexing, and analytical SQL queries.",
  "entrepreneurship": "Learned startup ideation, product-market validation, and technology business models.",
  "explore ai for all": "Studied foundational artificial intelligence concepts, neural networks, and ethical AI deployment.",
  "first prize": "Secured First Prize for delivering a high-impact technical project presentation and live prototype demonstration.",
  "fundametal in generative ai": "Explored large language models, prompt engineering, and generative AI architectures.",
  "intellipaat-python": "Completed comprehensive Python programming training for data science, scripting, and backend automation.",
  "intro generative aiconcepts": "Learned core generative AI workflows, transformer fundamentals, and practical AI integration.",
  "isro": "Participated in ISRO's space technology and remote sensing educational awareness program.",
  "microsoftSQL": "Certified in Microsoft SQL Server database administration, querying, and data warehousing fundamentals.",
  "winers achievement in delhi": "National-level recognition and winner's achievement for technical excellence in New Delhi."
};

const svgIcons = {
  instagram: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="svg-icon"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="svg-icon"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>`,
  github: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="svg-icon"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>`,
  whatsapp: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="svg-icon"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>`,
  email: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="svg-icon"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>`
};

const $ = (id) => document.getElementById(id);

document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => $('welcome-loader')?.classList.add('hide'), 1150);

  $('hero-name').textContent = portfolioConfig.name;
  initTypingEffect();

  $('profile-img').src = portfolioConfig.heroPhotos[0];$('footer-name-strong').textContent = portfolioConfig.name;
  $('footer-year').textContent = new Date().getFullYear();$('about-intro-text').textContent = portfolioConfig.about.intro;
  $('about-education-text').textContent = portfolioConfig.about.education;
  $('about-interests-text').textContent = portfolioConfig.about.interests;
  $('about-credentials-box').innerHTML = portfolioConfig.about.credentials.map(c => `<span class="cred-badge prox-word">${c}</span>`).join('');

  const socialCards = $('hero-social-cards'), contactBtns =$('contact-buttons-container');
  Object.entries(portfolioConfig.socials).forEach(([k, val]) => {
    const url = k === 'email' ? `mailto:${val}` : val, ext = k !== 'email' ? 'target="_blank" rel="noopener noreferrer"' : '';
    socialCards.insertAdjacentHTML('beforeend', `<a href="${url}" class="social-icon-btn ${k} magnetic-element" aria-label="${k}" ${ext}><span style="display:inline-flex">${svgIcons[k] || ''}</span></a>`);
    contactBtns.insertAdjacentHTML('beforeend', `<a href="${url}" class="btn contact-btn magnetic-element" ${ext}><span style="display:inline-flex">${svgIcons[k] || ''}</span><span class="prox-word">${k[0].toUpperCase() + k.slice(1)}</span></a>`);
  });

  $('skills-grid').innerHTML = portfolioConfig.skills.map(g => `
    <div class="skills-category-card glass-panel accent-${g.accent} scroll-item">
      <h3 class="skills-category-title">${g.category}</h3>
      <div class="skills-badges-container">${g.items.map(s => `<span class="skill-badge prox-word">${s}</span>`).join('')}</div>
    </div>`).join('');

  $('projects-grid').innerHTML = portfolioConfig.projects.map(p => `
    <article class="project-card${p.video ? ' project-card-featured' : ''} glass-panel scroll-item">
      <div class="project-image-wrapper">
        ${p.video
          ? `<video src="${p.video}" poster="${p.image}" controls muted loop playsinline class="project-card-image" style="object-fit: cover; width: 100%; height: 100%;"></video>`
          : `<img src="${p.image}" alt="${p.title}" class="project-card-image" loading="lazy">`}
      </div>
      <div class="project-info-wrapper">
        ${p.badge ? `<span class="cred-badge" style="margin-bottom: 8px; display: inline-block;">${p.badge}</span>` : ''}
        <h3 class="project-card-title">${p.title}</h3>
        <p class="project-card-desc">${p.description}</p>
        ${p.fullDescription ? `<details style="margin: 10px 0 14px; font-size: 0.88rem; line-height: 1.55;"><summary style="cursor: pointer; font-weight: 600; color: #2563eb;">Read Full Project Details</summary><div style="margin-top: 8px;">${p.fullDescription}</div></details>` : ''}
        ${p.gallery ? `<div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 12px 0;">${p.gallery.map(img => `<img src="${img}" alt="${p.title} preview" style="width: 100%; height: 72px; object-fit: cover; border-radius: 8px;" loading="lazy">`).join('')}</div>` : ''}
        <div class="project-tags-wrapper">${p.technologies.map(t => `<span class="project-tag prox-word">${t}</span>`).join('')}</div>
        <div class="project-links-wrapper">
          <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="btn project-link-btn">GitHub</a>
          ${p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener noreferrer" class="btn btn-primary project-link-btn">Live Demo</a>` : ''}
        </div>
      </div>
    </article>`).join('');

  initPortfolioAdditions();
  initSecurityLayer();
  initHeadingColorSplitting();
  initHeroPhotoSwitcher();
  initMobileNavAndBackToTop();
  initScrollAnimations();
  initAllDeviceCursorAndTextFX();
  initParticleSystem();
  initQuoteCarousel();
});

function initTypingEffect() {
  const el = $('hero-study');
  if (!el) return;
  const titles = portfolioConfig.studyTitles;
  let titleIdx = 0, charIdx = 0, isDeleting = false;

  function type() {
    const current = titles[titleIdx];
    el.textContent = current.substring(0, isDeleting ? charIdx - 1 : charIdx + 1);
    charIdx += isDeleting ? -1 : 1;

    let speed = isDeleting ? 28 : 55;
    if (!isDeleting && charIdx === current.length) {
      speed = 2200;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      titleIdx = (titleIdx + 1) % titles.length;
      speed = 350;
    }
    setTimeout(type, speed);
  }
  type();
}

function initHeadingColorSplitting() {
  const targets = document.querySelectorAll('#hero-name, .section-pretitle, .section-title, .about-intro-heading, .about-card h3, .pg-program-heading, .vision-mission-card h3, .skills-category-title, .project-card-title, .journey-card h3, .contact-title');
  let colorCounter = 0;
  targets.forEach(el => {
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map(w => `<span class="prox-word" data-c="${(colorCounter++) % 4}">${w}</span>`).join(' ');
  });
  document.querySelectorAll('.prox-word').forEach((el, i) => {
    if (!el.hasAttribute('data-c')) el.setAttribute('data-c', i % 4);
  });
}

function initHeroPhotoSwitcher() {
  const img = $('profile-img'), photos = portfolioConfig.heroPhotos;
  if (!img || !photos || photos.length <= 1) return;
  let idx = 0;
  setInterval(() => {
    img.classList.add('photo-switch-out');
    setTimeout(() => {
      idx = (idx + 1) % photos.length;
      img.src = photos[idx];
      img.onload = () => img.classList.remove('photo-switch-out');
      setTimeout(() => img.classList.remove('photo-switch-out'), 120);
    }, 420);
  }, 5500);
}

function initQuoteCarousel() {
  const stage = $('quote-stage'), lang =$('quote-language'), text = $('quote-text'), auth =$('quote-author'), ctx = $('quote-context'), inds =$('quote-indicators'), quotes = portfolioConfig.quotes;
  if (!stage || !quotes.length) return;
  let idx = 0, timer = null;

  const setContent = (i, trans = false) => {
    const q = quotes[i];
    stage.classList.add('quote-fade');
    setTimeout(() => {
      lang.textContent = trans ? 'English Translation' : q.originalLanguage;
      text.textContent = trans ? q.englishTranslation : q.originalText;
      auth.textContent = q.author ? `— ${q.author}` : '';
      if (ctx) ctx.textContent = q.context || '';
      stage.classList.remove('quote-fade');
    }, 240);
    inds?.querySelectorAll('button').forEach((b, bi) => b.classList.toggle('is-active', bi === i));
  };

  const runCycle = () => {
    clearTimeout(timer);
    const q = quotes[idx];
    if (q.originalText !== q.englishTranslation) {
      timer = setTimeout(() => {
        setContent(idx, true);
        timer = setTimeout(() => move(1), 3200);
      }, 2400);
    } else {
      timer = setTimeout(() => move(1), 3600);
    }
  };

  const move = (step) => { idx = (idx + step + quotes.length) % quotes.length; setContent(idx, false); runCycle(); };
  quotes.forEach((_, i) => {
    const b = document.createElement('button'); b.className = 'quote-indicator';
    b.onclick = () => { idx = i; setContent(idx, false); runCycle(); }; inds?.appendChild(b);
  });
  $('quote-previous')?.addEventListener('click', () => move(-1));$('quote-next')?.addEventListener('click', () => move(1));
  setContent(0, false); runCycle();
}

function initPortfolioAdditions() {
  const data = window.PORTFOLIO_CONTENT || { journey: [], certificates: [], events: [] };
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Journey Maximize Modal (Image + Side Text on desktop, stacked on mobile)
  const jmModal = $('journey-modal'), jmImg = $('jm-img'), jmYear = $('jm-year');
  const jmTitle = $('jm-title'), jmText = $('jm-text'), jmCounter = $('jm-counter');
  let jmIdx = 0;
  const openJourneyModal = (idx) => {
    if (!jmModal || !data.journey?.length) return;
    jmIdx = (idx + data.journey.length) % data.journey.length;
    const item = data.journey[jmIdx];
    if (jmImg) { jmImg.src = item.image || ''; jmImg.alt = item.title || 'Journey milestone'; }
    if (jmYear) jmYear.textContent = item.year || '';
    if (jmTitle) jmTitle.textContent = item.title || '';
    if (jmText) jmText.textContent = item.text || '';
    if (jmCounter) jmCounter.textContent = `${jmIdx + 1} / ${data.journey.length}`;
    jmModal.classList.add('open');
    jmModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };
  const closeJourneyModal = () => {
    if (!jmModal) return;
    jmModal.classList.remove('open');
    jmModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  $('jm-close')?.addEventListener('click', closeJourneyModal);
  $('jm-prev')?.addEventListener('click', () => openJourneyModal(jmIdx - 1));
  $('jm-next')?.addEventListener('click', () => openJourneyModal(jmIdx + 1));
  jmModal?.addEventListener('click', (e) => { if (e.target === jmModal) closeJourneyModal(); });
  document.addEventListener('keydown', (e) => {
    if (!jmModal?.classList.contains('open')) return;
    if (e.key === 'Escape') closeJourneyModal();
    if (e.key === 'ArrowLeft') openJourneyModal(jmIdx - 1);
    if (e.key === 'ArrowRight') openJourneyModal(jmIdx + 1);
  });

  const journey = $('journey-timeline');
  if (journey && data.journey?.length) {
    journey.innerHTML = data.journey.map((x, idx) => `
      <article class="journey-item scroll-item" data-journey-idx="${idx}">
        <div class="journey-top-bar">
          <span class="journey-year">${esc(x.year)}</span>
          <span class="journey-step-num">STEP 0${idx + 1}</span>
        </div>
        <div class="journey-card">
          ${x.image ? `<img loading="lazy" src="${esc(x.image)}" alt="${esc(x.title)}" onerror="this.style.display='none'">` : ''}
          <div><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></div>
        </div>
      </article>`).join('');
    journey.querySelectorAll('.journey-item').forEach(el => {
      el.addEventListener('click', () => openJourneyModal(Number(el.dataset.journeyIdx)));
    });
  }

  // Mobile-Only Journey Workspace (fast, thumb-friendly cards on <= 768px)
  const jmw = $('journey-mobile-workspace');
  if (jmw && data.journey?.length) {
    jmw.innerHTML = data.journey.map((x, idx) => `
      <button type="button" class="jmw-card" data-journey-idx="${idx}" aria-label="${esc(x.year)}: ${esc(x.title)}">
        <div class="jmw-thumb">
          ${x.image ? `<img loading="lazy" decoding="async" src="${esc(x.image)}" alt="${esc(x.title)}">` : ''}
        </div>
        <div class="jmw-content">
          <div class="jmw-meta">
            <span class="jmw-year">${esc(x.year)}</span>
            <span class="jmw-step">STEP 0${idx + 1}</span>
          </div>
          <h3 class="jmw-title">${esc(x.title)}</h3>
          <p class="jmw-text">${esc(x.text)}</p>
          <span class="jmw-cta">Tap to view full story &rarr;</span>
        </div>
      </button>`).join('');
    jmw.querySelectorAll('.jmw-card').forEach(btn => {
      btn.addEventListener('click', () => openJourneyModal(Number(btn.dataset.journeyIdx)));
    });
  }

  // Interactive InfiniteMenu 3D Sphere for My Journey (desktop/tablet > 768px only)
  const imStage = $('im-stage');
  const imYear = $('im-year'), imTitle = $('im-title'), imDesc = $('im-desc'), imCounter = $('im-counter');
  const imPrev = $('im-prev'), imNext = $('im-next');
  if (imStage && data.journey?.length && window.innerWidth > 768) {
    const items = data.journey;
    const totalTiles = Math.max(20, items.length * 2); // Elaborate Fibonacci sphere density
    const tiles = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < totalTiles; i++) {
      const y = 1 - (i / (totalTiles - 1)) * 2;
      const rAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const itemIdx = i % items.length;
      const item = items[itemIdx];

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'im-tile';
      btn.setAttribute('aria-label', `${item.year}: ${item.title} — click to flip`);
      btn.innerHTML = `
        <div class="im-tile-inner">
          <div class="im-face im-face-front">
            <img loading="lazy" src="${esc(item.image || '')}" alt="${esc(item.title)}">
            <span class="im-face-year-badge">${esc(item.year)}</span>
          </div>
          <div class="im-face im-face-back">
            <span class="im-back-year">${esc(item.year)}</span>
            <strong class="im-back-title">${esc(item.title)}</strong>
            <span class="im-back-text">${esc(item.text)}</span>
          </div>
        </div>`;
      imStage.appendChild(btn);

      const tile = {
        el: btn,
        itemIdx,
        bx: Math.cos(theta) * rAtY,
        by: y,
        bz: Math.sin(theta) * rAtY
      };
      btn.addEventListener('click', () => {
        if (imMoved) return;
        focusTile(tile);
        openJourneyModal(itemIdx);
      });
      tiles.push(tile);
    }

    let rotX = 0.12, rotY = 0;
    let velX = 0, velY = 0.0028;
    let targetRotX = null, targetRotY = null;
    let isDragging = false, lastX = 0, lastY = 0, imMoved = false;
    let activeItemIdx = -1;
    let pauseUntil = 0;

    function updateInfo(idx) {
      if (idx === activeItemIdx) return;
      activeItemIdx = idx;
      const it = items[idx];
      if (imYear) imYear.textContent = it.year;
      if (imTitle) imTitle.textContent = it.title;
      if (imDesc) imDesc.textContent = it.text;
      if (imCounter) imCounter.textContent = `${idx + 1} / ${items.length}`;
    }

    function focusTile(tile) {
      targetRotY = -Math.atan2(tile.bx, tile.bz);
      targetRotX = Math.asin(Math.max(-0.92, Math.min(0.92, tile.by)));
      velX = 0; velY = 0;
      pauseUntil = performance.now() + 4500;
    }

    function stepMilestone(dir) {
      const nextIdx = ((activeItemIdx < 0 ? 0 : activeItemIdx) + dir + items.length) % items.length;
      const match = tiles.find(t => t.itemIdx === nextIdx);
      if (match) focusTile(match);
    }

    imPrev?.addEventListener('click', () => stepMilestone(-1));
    imNext?.addEventListener('click', () => stepMilestone(1));

    imStage.addEventListener('pointerdown', (e) => {
      isDragging = true;
      imMoved = false;
      targetRotX = null; targetRotY = null;
      lastX = e.clientX; lastY = e.clientY;
      imStage.classList.add('dragging');
      pauseUntil = performance.now() + 4000;
    });

    window.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) imMoved = true;
      lastX = e.clientX; lastY = e.clientY;
      velY = dx * 0.0055;
      velX = dy * 0.0055;
      rotY += velY;
      rotX = Math.max(-1.05, Math.min(1.05, rotX + velX));
    });

    window.addEventListener('pointerup', () => {
      if (!isDragging) return;
      isDragging = false;
      imStage.classList.remove('dragging');
    });

    let isSphereVisible = true;
    const sphereObs = new IntersectionObserver((entries) => {
      isSphereVisible = entries[0]?.isIntersecting ?? true;
    }, { threshold: 0.01 });
    sphereObs.observe(imStage);

    function renderSphere() {
      requestAnimationFrame(renderSphere);
      if (!isSphereVisible && !isDragging) return;
      const radius = Math.min(imStage.clientWidth, imStage.clientHeight) * 0.48;
      const now = performance.now();

      if (targetRotX !== null && targetRotY !== null) {
        let diffY = targetRotY - rotY;
        while (diffY > Math.PI) diffY -= Math.PI * 2;
        while (diffY < -Math.PI) diffY += Math.PI * 2;
        rotY += diffY * 0.09;
        rotX += (targetRotX - rotX) * 0.09;
        if (Math.abs(diffY) < 0.005 && Math.abs(targetRotX - rotX) < 0.005) {
          targetRotX = null; targetRotY = null;
        }
      } else if (!isDragging) {
        velX *= 0.94;
        velY *= 0.94;
        if (now > pauseUntil && Math.abs(velY) < 0.0028) {
          velY += (0.0028 - velY) * 0.04;
        }
        rotY += velY;
        rotX = Math.max(-1.05, Math.min(1.05, rotX + velX));
      }

      const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

      let frontTile = tiles[0];
      let maxZ = -Infinity;

      for (let i = 0; i < tiles.length; i++) {
        const t = tiles[i];
        const x1 = t.bx * cosY + t.bz * sinY;
        const z1 = -t.bx * sinY + t.bz * cosY;
        const y2 = t.by * cosX - z1 * sinX;
        const z2 = t.by * sinX + z1 * cosX;

        const depth = (z2 + 1) / 2; // 0 (back) -> 1 (front)
        const scale = 0.54 + depth * 0.78;
        const tx = x1 * radius * 1.32;
        const ty = y2 * radius * 0.84;
        const opacity = 0.22 + depth * 0.78;
        const gray = depth > 0.78 ? 0 : Math.round((1 - depth) * 100);
        const bright = 0.5 + depth * 0.55;

        t.el.style.transform = `translate3d(-50%, -50%, 0) translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        t.el.style.opacity = opacity.toFixed(2);
        t.el.style.filter = `grayscale(${gray}%) brightness(${bright.toFixed(2)})`;
        t.el.style.zIndex = Math.round(depth * 100);

        if (z2 > maxZ) {
          maxZ = z2;
          frontTile = t;
        }
      }

      for (let i = 0; i < tiles.length; i++) {
        tiles[i].el.classList.toggle('active', tiles[i] === frontTile);
      }
      if (frontTile) updateInfo(frontTile.itemIdx);
    }

    updateInfo(0);
    requestAnimationFrame(renderSphere);
  }

  const certStage = $('cert-stage'), certBadge = $('cert-category-badge'), certCounter = $('cert-counter');
  const certTitle = $('cert-panel-title'), certDesc = $('cert-panel-desc');
  const certInds = $('cert-indicators'), search = $('certificate-search'), filter = $('certificate-filter');
  const certViewport = $('cert-cylinder-viewport'), certRing = $('cert-cylinder-ring');

  let filteredCerts = [...(data.certificates || [])];
  let certIdx = 0;
  let cylAngle = 0, cylTarget = null, cylSpeed = 12;
  let isHoveringCyl = false, isDraggingCyl = false, dragStartX = 0, dragStartAngle = 0, didDrag = false;
  let lastFrameTime = performance.now(), cylRaf = null;
  let cardEls = [], stepDeg = 0, cylRadius = 0;

  function formatCertTitle(raw) {
    return String(raw || '').replace(/[-_]/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  }

  function normDeg(deg) {
    let a = ((deg % 360) + 360) % 360;
    return a > 180 ? a - 360 : a;
  }

  function updateActiveMeta(idx) {
    if (!filteredCerts.length) return;
    const c = filteredCerts[idx];
    const cleanTitle = formatCertTitle(c.title);
    const desc = certificateDescriptions[c.title] || `Verified ${c.category.toLowerCase()} certification awarded for ${cleanTitle}.`;
    certBadge.textContent = c.category;
    certCounter.textContent = `${idx + 1} / ${filteredCerts.length}`;
    certTitle.textContent = cleanTitle;
    certDesc.textContent = desc;
    certInds?.querySelectorAll('button').forEach((b, bi) => b.classList.toggle('is-active', bi === idx));
  }

  function updateCylinderLayout() {
    if (!certRing || !cardEls.length) return;
    const n = cardEls.length;
    const cardW = window.innerWidth <= 600 ? 185 : 280;
    stepDeg = n > 1 ? 360 / n : 0;
    if (n <= 1) cylRadius = 0;
    else cylRadius = Math.max(220, Math.round((cardW + 24) / (2 * Math.sin(Math.PI / n))));

    cardEls.forEach((el, i) => {
      el.style.transform = n === 1
        ? 'translateZ(0px)'
        : `rotateY(${i * stepDeg}deg) translateZ(${cylRadius}px)`;
    });
  }

  function renderCylinderFrame() {
    if (!certRing || !cardEls.length) return;
    certRing.style.transform = `translateZ(${-cylRadius}px) rotateY(${cylAngle}deg)`;

    let bestIdx = 0, bestAbs = Infinity;
    const maxRel = cardEls.length > 10 ? 68 : 95;
    cardEls.forEach((el, i) => {
      const rel = Math.abs(normDeg(i * stepDeg + cylAngle));
      if (rel < bestAbs) { bestAbs = rel; bestIdx = i; }
      const visible = rel <= maxRel;
      const fade = visible ? (rel < 8 ? 1 : Math.max(0.35, 1 - (rel / (maxRel + 10)) * 0.65)) : 0;
      el.style.opacity = String(fade);
      el.style.zIndex = String(Math.round((180 - rel) * 10));
      el.style.pointerEvents = visible ? 'auto' : 'none';
      el.classList.toggle('is-front', false);
    });
    cardEls[bestIdx]?.classList.add('is-front');

    if (bestIdx !== certIdx) {
      certIdx = bestIdx;
      updateActiveMeta(certIdx);
    }
  }

  function tickCylinder(now) {
    const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
    lastFrameTime = now;

    if (cardEls.length > 1) {
      if (cylTarget !== null) {
        const diff = cylTarget - cylAngle;
        if (Math.abs(diff) < 0.15) {
          cylAngle = cylTarget;
          cylTarget = null;
        } else {
          cylAngle += diff * Math.min(1, dt * 8);
        }
      } else if (!isHoveringCyl && !isDraggingCyl) {
        cylAngle -= cylSpeed * dt;
      }
      renderCylinderFrame();
    }
    cylRaf = requestAnimationFrame(tickCylinder);
  }

  function rotateToIndex(targetIdx) {
    if (!filteredCerts.length) return;
    const n = filteredCerts.length;
    const wrapped = ((targetIdx % n) + n) % n;
    const desiredMod = -wrapped * stepDeg;
    const delta = normDeg(desiredMod - cylAngle);
    cylTarget = cylAngle + delta;
    certIdx = wrapped;
    updateActiveMeta(certIdx);
  }

  function buildCylinder() {
    if (!certRing) return;
    certRing.innerHTML = '';
    cardEls = [];
    cylAngle = 0;
    cylTarget = null;
    certIdx = 0;

    if (!filteredCerts.length) {
      certBadge.textContent = 'No Match';
      certCounter.textContent = '0 / 0';
      certTitle.textContent = 'No certificates match your filter';
      certDesc.textContent = 'Try clearing your search or selecting "All Categories".';
      if (certInds) certInds.innerHTML = '';
      certRing.style.transform = 'none';
      certRing.innerHTML = '<div class="cert-cylinder-empty">No certificates found</div>';
      return;
    }

    filteredCerts.forEach((c, i) => {
      const cleanTitle = formatCertTitle(c.title);
      const desc = certificateDescriptions[c.title] || `Verified ${c.category.toLowerCase()} certification awarded for ${cleanTitle}.`;
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'cert-cylinder-card';
      card.dataset.index = String(i);
      card.dataset.lightbox = c.image;
      card.dataset.caption = `${cleanTitle} — ${desc}`;
      card.setAttribute('aria-label', `${cleanTitle} (${c.category})`);
      card.innerHTML = `
        <div class="cert-cylinder-thumb">
          <img src="${esc(c.image)}" alt="${esc(cleanTitle)}" draggable="false">
        </div>
        <div class="cert-cylinder-caption">
          <strong>${esc(cleanTitle)}</strong>
          <span>${esc(c.category)}</span>
        </div>`;
      card.addEventListener('click', (e) => {
        if (didDrag) { e.stopPropagation(); e.preventDefault(); return; }
        if (i !== certIdx) {
          e.stopPropagation();
          rotateToIndex(i);
        }
      });
      certRing.appendChild(card);
      cardEls.push(card);
    });

    updateCylinderLayout();
    renderCylinderFrame();
    updateActiveMeta(0);

    if (certViewport) {
      certViewport.classList.remove('intro-rise');
      void certViewport.offsetWidth;
      certViewport.classList.add('intro-rise');
    }
  }

  function rebuildCertIndicators() {
    if (!certInds) return;
    certInds.innerHTML = '';
    filteredCerts.forEach((_, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `quote-indicator ${i === certIdx ? 'is-active' : ''}`;
      b.onclick = () => rotateToIndex(i);
      certInds.appendChild(b);
    });
  }

  function applyCertFilter() {
    const q = (search?.value || '').toLowerCase().trim();
    const cat = filter?.value || 'all';
    filteredCerts = (data.certificates || []).filter(c =>
      (cat === 'all' || c.category === cat) &&
      (`${c.title} ${c.category} ${certificateDescriptions[c.title] || ''}`).toLowerCase().includes(q)
    );
    rebuildCertIndicators();
    buildCylinder();
  }

  if (certViewport) {
    certViewport.addEventListener('mouseenter', () => { isHoveringCyl = true; });
    certViewport.addEventListener('mouseleave', () => { isHoveringCyl = false; });
    certViewport.addEventListener('pointerdown', (e) => {
      isDraggingCyl = true;
      didDrag = false;
      cylTarget = null;
      dragStartX = e.clientX;
      dragStartAngle = cylAngle;
      certViewport.classList.add('is-dragging');
    });
    window.addEventListener('pointermove', (e) => {
      if (!isDraggingCyl) return;
      const dx = e.clientX - dragStartX;
      if (Math.abs(dx) > 5) didDrag = true;
      cylAngle = dragStartAngle + dx * 0.35;
      renderCylinderFrame();
    });
    window.addEventListener('pointerup', () => {
      if (!isDraggingCyl) return;
      isDraggingCyl = false;
      certViewport.classList.remove('is-dragging');
      setTimeout(() => { didDrag = false; }, 50);
    });
    window.addEventListener('resize', () => { updateCylinderLayout(); renderCylinderFrame(); }, { passive: true });
  }

  $('cert-previous')?.addEventListener('click', () => rotateToIndex(certIdx - 1));
  $('cert-next')?.addEventListener('click', () => rotateToIndex(certIdx + 1));
  search?.addEventListener('input', applyCertFilter);
  filter?.addEventListener('change', applyCertFilter);
  applyCertFilter();
  if (!cylRaf) cylRaf = requestAnimationFrame(tickCylinder);

  const bounceContainer = $('bounce-gallery-container');
  if (bounceContainer) {
    const rawList = [...(data.events || []), ...(portfolioConfig.galleryPhotos || [])];
    const seen = new Set();
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    function extractDateLabel(item, fullPath) {
      if (typeof item === 'object') {
        if (item.date) return item.date;
        if (item.year) return String(item.year);
      }
      const name = fullPath.split('/').pop();
      const mDash = name.match(/(20\d{2})-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])/);
      if (mDash) return `${mDash[3]} ${months[Number(mDash[2]) - 1]} ${mDash[1]}`;
      const mCompact = name.match(/(20\d{2})(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])/);
      if (mCompact) return `${mCompact[3]} ${months[Number(mCompact[2]) - 1]} ${mCompact[1]}`;
      const mYear = name.match(/(20\d{2})/);
      return mYear ? mYear[1] : '2026';
    }

    const uniqueItems = [];
    rawList.forEach((item) => {
      const rawPath = typeof item === 'string' ? item : item.image;
      if (!rawPath) return;
      const fullPath = rawPath.includes('/') ? rawPath : `images/event photos/${rawPath}`;
      if (seen.has(fullPath)) return;
      seen.add(fullPath);
      uniqueItems.push({ src: fullPath, alt: extractDateLabel(item, fullPath) });
    });

    // Build Interactive BounceCards rows from all unique gallery photos
    {
      const PATTERN = [1, 0.5, -0.3, -1, 0.2, 0.75, -0.6, 0.35, -0.85, 0.1];
      const stepSpring = (val, vel, target, stiffness, damping, dt) => {
        const nextVel = vel + ((target - val) * stiffness - vel * damping) * dt;
        return [val + nextVel * dt, nextVel];
      };

      const perRow = window.innerWidth <= 720 ? 3 : 6;
      const rows = [];
      for (let i = 0; i < uniqueItems.length; i += perRow) {
        rows.push(uniqueItems.slice(i, i + perRow));
      }

      const mountBounceRow = (items, rowIdx) => {
        const root = document.createElement('div');
        root.className = 'bounce-cards';
        bounceContainer.appendChild(root);

        const cardSize = window.innerWidth <= 720 ? 128 : 190;
        const spread = window.innerWidth <= 720 ? 96 : 128;
        const rotation = 10;
        const arc = 18;
        const pushDistance = window.innerWidth <= 720 ? 52 : 95;
        const hoverScale = 1.09;
        const bounciness = 0.6;
        const delay = 0.12 + rowIdx * 0.12;
        const stagger = 0.06;

        root.style.setProperty('--bounce-cards-size', `${cardSize}px`);
        root.style.setProperty('--bounce-cards-border', '5px');
        root.style.setProperty('--bounce-cards-border-color', '#ffffff');
        root.style.setProperty('--bounce-cards-radius', '24px');

        const middle = (items.length - 1) / 2;
        const reach = Math.max(1, middle);
        const slots = items.map((_, i) => {
          const offset = i - middle;
          return {
            x: offset * spread,
            y: arc * (offset / reach) ** 2,
            rotate: rotation * PATTERN[i % PATTERN.length]
          };
        });

        const els = items.map((item, i) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'bounce-cards__card';
          btn.style.zIndex = String(i + 1);
          btn.setAttribute('data-lightbox', item.src);
          btn.setAttribute('data-caption', item.alt);
          btn.setAttribute('aria-label', `Maximize photo (${item.alt})`);
          btn.innerHTML = `<img loading="lazy" decoding="async" draggable="false" src="${esc(item.src)}" alt="Gallery photo (${esc(item.alt)})"><span class="bounce-cards__caption">${esc(item.alt)}</span>`;
          root.appendChild(btn);
          return btn;
        });

        const bodies = slots.map(s => ({
          x: s.x, y: s.y, rotate: s.rotate, scale: 0,
          vx: 0, vy: 0, vr: 0, vs: 0, born: 0
        }));

        let hovered = -1, elapsed = 0, lastLayer = -1, raf = 0, lastTime = performance.now();

        const pick = (e) => {
          const rect = root.getBoundingClientRect();
          const px = e.clientX - rect.left - rect.width / 2;
          const py = e.clientY - rect.top - rect.height / 2;
          let best = -1, bestDist = Infinity;
          slots.forEach((s, i) => {
            const gap = Math.abs(px - s.x);
            if (gap < bestDist) { bestDist = gap; best = i; }
          });
          if (best < 0) return -1;
          const half = cardSize / 2;
          if (Math.abs(py - slots[best].y) > half + 18 || bestDist > half + 18) return -1;
          return best;
        };

        const frame = (now) => {
          raf = 0;
          const dt = Math.min(1 / 30, Math.max(1 / 240, (now - lastTime) / 1000));
          lastTime = now;
          elapsed += dt;

          const popK = 170;
          const popD = 2 * (1 - 0.85 * bounciness) * Math.sqrt(popK);
          const moveK = 210;
          const moveD = 2 * 0.72 * Math.sqrt(moveK);
          const substeps = Math.ceil(dt / (1 / 240));
          const h = dt / substeps;
          let moving = 0;

          for (let i = 0; i < slots.length; i++) {
            const b = bodies[i];
            const s = slots[i];
            const appeared = elapsed >= delay + i * stagger;
            let tx = s.x, ty = s.y, tr = s.rotate, ts = appeared ? 1 : 0;
            if (hovered >= 0 && appeared) {
              if (i === hovered) {
                ty = s.y - cardSize * 0.06;
                tr = 0;
                ts = hoverScale;
              } else {
                tx = s.x + Math.sign(i - hovered) * pushDistance;
              }
            }
            for (let k = 0; k < substeps; k++) {
              [b.x, b.vx] = stepSpring(b.x, b.vx, tx, moveK, moveD, h);
              [b.y, b.vy] = stepSpring(b.y, b.vy, ty, moveK, moveD, h);
              [b.rotate, b.vr] = stepSpring(b.rotate, b.vr, tr, moveK, moveD, h);
              [b.scale, b.vs] = stepSpring(b.scale, b.vs, ts, popK, popD, h);
            }
            moving += Math.abs(b.vx) + Math.abs(b.vy) + Math.abs(b.vr) + Math.abs(b.vs) * 100 + Math.abs(tx - b.x) + Math.abs(ty - b.y) + Math.abs(tr - b.rotate) + Math.abs(ts - b.scale) * 100 + (appeared ? 0 : 1);
            els[i].style.transform = `translate(-50%, -50%) translate3d(${b.x.toFixed(2)}px, ${b.y.toFixed(2)}px, 0) rotate(${b.rotate.toFixed(3)}deg) scale(${Math.max(0, b.scale).toFixed(4)})`;
          }

          if (lastLayer !== hovered) {
            lastLayer = hovered;
            els.forEach((el, i) => {
              el.style.zIndex = i === hovered ? String(slots.length + 1) : String(i + 1);
              el.toggleAttribute('data-active', i === hovered);
            });
          }
          if (moving > 0.03) raf = requestAnimationFrame(frame);
        };

        const wake = () => {
          if (raf) return;
          lastTime = performance.now();
          raf = requestAnimationFrame(frame);
        };

        root.addEventListener('pointermove', (e) => {
          const next = pick(e);
          if (next !== hovered) { hovered = next; wake(); }
        });
        root.addEventListener('pointerleave', () => {
          if (hovered !== -1) { hovered = -1; wake(); }
        });
        root.addEventListener('click', (e) => {
          const idx = pick(e);
          if (idx >= 0 && bodies[idx]) { bodies[idx].vs -= 2.2; wake(); }
        });

        wake();
      };

      rows.forEach((rowItems, idx) => mountBounceRow(rowItems, idx));
    }
  }

  let modal = $('portfolio-lightbox');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'portfolio-lightbox';
    modal.className = 'portfolio-lightbox';
    modal.innerHTML = '<button class="lightbox-close" aria-label="Close">×</button><div class="lightbox-media-wrap"><img alt=""><div class="lightbox-watermark" aria-hidden="true">GURUPRASATH A M • PROTECTED</div></div><p></p>';
    document.body.appendChild(modal);
  }
  const close = () => { modal.classList.remove('open'); modal.querySelector('img').src = ''; };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-lightbox]');
    if (b && b.dataset.lightbox) {
      modal.querySelector('img').src = b.dataset.lightbox;
      modal.querySelector('p').textContent = b.dataset.caption || '';
      modal.classList.add('open');
    }
    if (e.target === modal || e.target.closest('.lightbox-close')) close();
  });
  document.addEventListener('keydown', e => e.key === 'Escape' && close());
}

function initScrollAnimations() {
  const sections = document.querySelectorAll('section'), navLinks = document.querySelectorAll('.nav-link');
  document.querySelectorAll('.about-card, .vision-mission-card, .journey-item, .event-photo-card').forEach((el, i) => {
    el.classList.add('scroll-item');
    el.style.setProperty('--delay', `${(i % 4) * 0.07}s`);
  });

  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible');
      else if (e.boundingClientRect.top > window.innerHeight) e.target.classList.remove('visible');
    });
  }, { threshold: 0.01 });
  document.querySelectorAll('.reveal-on-scroll, .scroll-item').forEach(el => revealObs.observe(el));

  const navObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${e.target.id}`));
    });
  }, { rootMargin: '-30% 0px -60% 0px' });
  sections.forEach(s => navObs.observe(s));
}

function initSecurityLayer() {
  let shield = $('security-privacy-shield');
  if (!shield) {
    shield = document.createElement('div');
    shield.id = 'security-privacy-shield';
    shield.className = 'security-privacy-shield';
    shield.setAttribute('aria-hidden', 'true');
    shield.innerHTML = '<strong>Protected Portfolio View</strong><span>Screen capture, visual search (Google Lens), AI scraping, and unauthorized copying are legally restricted.</span>';
    document.body.appendChild(shield);
  }

  let shieldTimer = null;
  const showShield = (autoHideMs = 0) => {
    shield.classList.add('active');
    clearTimeout(shieldTimer);
    if (autoHideMs > 0) {
      shieldTimer = setTimeout(() => shield.classList.remove('active'), autoHideMs);
    }
  };
  const hideShield = () => {
    clearTimeout(shieldTimer);
    shield.classList.remove('active');
  };

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) showShield();
    else hideShield();
  });
  window.addEventListener('blur', () => showShield());
  window.addEventListener('focus', () => hideShield());

  document.addEventListener('contextmenu', (e) => {
    if (!e.target.closest('input, textarea, select')) e.preventDefault();
  });
  document.addEventListener('dragstart', (e) => {
    if (e.target.closest('img')) e.preventDefault();
  });
  ['copy', 'cut'].forEach(evt => {
    document.addEventListener(evt, (e) => {
      if (!e.target.closest('input, textarea')) e.preventDefault();
    });
  });

  document.addEventListener('keydown', (e) => {
    const k = (e.key || '').toLowerCase();
    const mod = e.ctrlKey || e.metaKey;
    const isPrintScreen = e.key === 'PrintScreen' || e.code === 'PrintScreen';
    const isDevTools = e.key === 'F12' || (mod && e.shiftKey && ['i', 'j', 'c', 's'].includes(k));
    const isSavePrintSource = mod && ['s', 'p', 'u'].includes(k);

    if (isPrintScreen || isDevTools || isSavePrintSource) {
      e.preventDefault();
      e.stopPropagation();
      if (isPrintScreen && navigator.clipboard?.writeText) {
        navigator.clipboard.writeText('').catch(() => {});
      }
      showShield(1400);
    }
  }, true);
}

function initAllDeviceCursorAndTextFX() {
  const dot = $('cursor-dot'), follower = $('cursor-follower');

  if (!dot || !follower || window.innerWidth <= 768 || !window.matchMedia('(pointer: fine)').matches) return;

  let px = -999, py = -999, fx = -999, fy = -999, isHover = false, rafId = null;

  function renderFollower() {
    fx += (px - fx) * 0.42;
    fy += (py - fy) * 0.42;
    const scale = isHover ? 1.55 : 1;
    follower.style.transform = `translate3d(${fx}px,${fy}px,0) translate(-50%,-50%) scale(${scale})`;

    if (Math.abs(px - fx) > 0.25 || Math.abs(py - fy) > 0.25) {
      rafId = requestAnimationFrame(renderFollower);
    } else {
      fx = px; fy = py;
      follower.style.transform = `translate3d(${fx}px,${fy}px,0) translate(-50%,-50%) scale(${scale})`;
      rafId = null;
    }
  }

  window.addEventListener('pointermove', (e) => {
    px = e.clientX;
    py = e.clientY;
    if (fx < -500) { fx = px; fy = py; }
    dot.style.opacity = follower.style.opacity = '1';
    dot.style.transform = `translate3d(${px}px,${py}px,0) translate(-50%,-50%)`;
    if (!rafId) rafId = requestAnimationFrame(renderFollower);
  }, { passive: true });

  document.addEventListener('pointerover', (e) => {
    const hoverTarget = e.target.closest('a, button, [role="button"], .event-photo-card, .cert-cylinder-card, .pg-certificate-frame');
    const nextHover = Boolean(hoverTarget);
    if (nextHover !== isHover) {
      isHover = nextHover;
      document.body.classList.toggle('cursor-hover', isHover);
      if (!rafId && px > -500) rafId = requestAnimationFrame(renderFollower);
    }
  }, { passive: true });

  document.addEventListener('mouseleave', () => {
    dot.style.opacity = follower.style.opacity = '0';
  });
}

function initMobileNavAndBackToTop() {
  const toggleBtn = document.querySelector('.mobile-toggle'), closeBtn = $('mobile-menu-close'), menu = $('mobile-menu'), header = document.querySelector('.navbar-header'), btt = $('back-to-top');
  const setMenuOpen = (open) => {
    if (!menu || !toggleBtn) return;
    toggleBtn.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-hidden', String(!open));
    menu.classList.toggle('active', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  toggleBtn?.addEventListener('click', () => setMenuOpen(!menu?.classList.contains('active')));
  closeBtn?.addEventListener('click', () => setMenuOpen(false));
  menu?.addEventListener('click', (e) => { if (e.target === menu) setMenuOpen(false); });
  document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(l => l.addEventListener('click', () => menu?.classList.contains('active') && setMenuOpen(false)));
  const progressBar = $('scroll-progress-bar');
  window.addEventListener('scroll', () => {
    header?.classList.toggle('scrolled', window.scrollY > 40);
    btt?.classList.toggle('visible', window.scrollY > 300);
    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      progressBar.style.width = `${pct}%`;
    }
  }, { passive: true });
  btt?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Auto Device Dark/Light Mode + Manual Theme Toggle
  const themeBtn = $('theme-toggle'), themeIcon = $('theme-icon');
  const mqDark = window.matchMedia('(prefers-color-scheme: dark)');
  const applyTheme = (mode) => {
    document.documentElement.setAttribute('data-theme', mode);
    if (themeIcon) themeIcon.textContent = mode === 'dark' ? '☀️' : '🌙';
  };
  const savedTheme = localStorage.getItem('portfolio-theme');
  applyTheme(savedTheme || 'light');
  mqDark.addEventListener?.('change', (e) => {
    if (!localStorage.getItem('portfolio-theme')) {
      applyTheme(e.matches ? 'dark' : 'light');
    }
  });
  themeBtn?.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    localStorage.setItem('portfolio-theme', next);
    applyTheme(next);
  });

  // Cursor click ripple burst & press state
  document.addEventListener('mousedown', (e) => {
    document.body.classList.add('cursor-down');
    const ripple = document.createElement('span');
    ripple.className = 'cursor-ripple';
    ripple.style.left = `${e.clientX}px`;
    ripple.style.top = `${e.clientY}px`;
    document.body.appendChild(ripple);
    setTimeout(() => ripple.remove(), 650);
  });
  document.addEventListener('mouseup', () => document.body.classList.remove('cursor-down'));
}

function initParticleSystem() {
  const canvas = $('particle-canvas'), hero = canvas?.closest('.hero-section');
  if (!canvas || !hero) return;
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0, bubbles = [], isHeroVisible = true, rafId = null;
  const resize = () => { w = canvas.width = hero.offsetWidth; h = canvas.height = hero.offsetHeight; bubbles = Array.from({ length: 24 }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4, r: Math.random() * 3.5 + 1.5, hue: Math.random() > 0.5 ? 264 : 218 })); };
  window.addEventListener('resize', resize, { passive: true }); resize();

  function draw() {
    if (!isHeroVisible) { rafId = null; return; }
    ctx.clearRect(0, 0, w, h);
    bubbles.forEach(b => {
      b.x = (b.x + b.vx + w) % w; b.y = (b.y + b.vy + h) % h;
      ctx.beginPath(); ctx.fillStyle = `hsla(${b.hue},80%,70%,0.18)`; ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill();
    });
    rafId = requestAnimationFrame(draw);
  }

  const obs = new IntersectionObserver((entries) => {
    isHeroVisible = entries[0]?.isIntersecting ?? true;
    if (isHeroVisible && !rafId) rafId = requestAnimationFrame(draw);
  }, { threshold: 0.05 });
  obs.observe(hero);
  rafId = requestAnimationFrame(draw);
}