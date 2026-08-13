/* ==========================================================================
   PORTFOLIO INTERACTIVE DATA EXPERIENCE JAVASCRIPT
   Penchala Vishal - Data Analyst Portfolio (Premium Recruiter Rebuild)
   ========================================================================== */

// --------------------------------------------------------------------------
// 1. Centralized Single Source of Truth Configuration Layer
// --------------------------------------------------------------------------
const PortfolioData = {
  person: {
    name: 'PENCHALA VISHAL',
    role: 'DATA ANALYST',
    positioning: 'I turn messy datasets into clear, defensible decisions through analysis, visualization and business-focused storytelling.',
    resumeUrl: 'RESUME_VISHAL_PENCHALA.pdf',
    reportUrl: 'Report.pdf',
    github: 'https://github.com/penchalavishal',
    linkedin: 'https://www.linkedin.com/in/penchala-vishal/',
    email: 'vishalkmrm@gmail.com',
    location: 'Hyderabad, IN'
  },
  metrics: {
    reviews: {
      value: '6,348',
      label: 'EMPLOYEE REVIEW RECORDS',
      source: 'Burnout Index study',
      methodology: 'JD-R framework analysis',
      relevance: 'Synthesized and processed qualitative reviews across leading Indian IT enterprises (2019-2024).'
    },
    companies: {
      value: '9',
      label: 'IT COMPANIES ANALYZED',
      source: 'Burnout Index study',
      methodology: 'Outlier mapping criteria',
      relevance: 'Evaluation of burnout indicators vs relative stock returns performance benchmarks.'
    },
    accuracy: {
      value: '86%',
      label: 'QA MODEL ACCURACY',
      source: 'SecureInsight model metrics',
      methodology: 'Exact matching evaluations',
      relevance: 'Retrieval accuracy benchmark on dense document queries.'
    },
    recall: {
      value: '100%',
      label: 'QA MODEL RECALL',
      source: 'SecureInsight model metrics',
      methodology: 'Dense context mapping',
      relevance: 'High-precision retrieval index scoring matrix.'
    },
    f1Score: {
      value: '0.88',
      label: 'QA MODEL F1-SCORE',
      source: 'SecureInsight model metrics',
      methodology: 'Harmonized metric scoring',
      relevance: 'Balanced scoring outcome of FAISS vector search and BM25 query matching.'
    },
    scoringBoost: {
      value: '60%',
      label: 'FINALS SCORING BOOST',
      source: 'FIFA dashboard metrics',
      methodology: 'Goal distribution calculation',
      relevance: 'Average goal rate increase in tournament final matches vs early group rounds.'
    },
    extraTimeProb: {
      value: '5.3x',
      label: 'EXTRA TIME LIKELIHOOD',
      source: 'FIFA dashboard metrics',
      methodology: 'Stage escalation analysis',
      relevance: 'Overtime occurrence probability multiplier in knockout stages.'
    },
    userDataPoints: {
      value: '400+',
      label: 'USER DATA POINTS',
      source: 'Muscle Labz trackers logs',
      methodology: 'Daily step intervals',
      relevance: 'Fitness activity parameters parsed dynamically across 8 calculated dashboards.'
    },
    studentsCoordinated: {
      value: '480+',
      label: 'STUDENTS COORDINATED',
      source: 'KG Reddy leadership timeline',
      methodology: 'House captaincy logs',
      relevance: 'Coordinated student cohorts in cultural events, achieving #1 overall rank.'
    }
  },
  projects: [
    {
      id: 'burnout',
      title: 'The Burnout Index',
      subtitle: 'Workplace Burnout vs. Stock Performance Across India\'s IT Sector',
      tags: ['data-analytics', 'sql', 'power-bi'],
      tools: ['PostgreSQL', 'Power BI', 'SQL', 'Excel'],
      question: 'How does workplace burnout correlate with stock returns across Indian IT?',
      data: '6,348 employee review records (2019-2024) across 9 IT companies. Contains qualitative work-life balance and attrition logs.',
      cleaning: 'Standardized review strings, mapped stocks performance offsets per quarter, resolved dates formatting, and flagged incomplete stock parameters.',
      analysis: 'Applied a Job Demands-Resources (JD-R) index weighted: 40% sentiment, 30% attrition, 20% work-life balance, 10% hiring surge.',
      visualization: 'Constructed an interactive scatter plot comparing the Burnout Index against relative stock performance.',
      findings: 'Infosys and Tech Mahindra sit in the high-burnout/high-return Exploitation Zone. Stock returns data is incomplete/unavailable for Coforge, HCL Tech, LTIMindtree, and Persistent.',
      businessImplication: 'Exposes long-term attrition liabilities for high-performing companies, highlighting operational stability risks to institutional investors.',
      evidence: 'Interactive Scatterplot & full analytical Report PDF.',
      result: '6,348 employee records parsed, 9 IT companies evaluated, JD-R index calibrated.',
      github: 'https://github.com/penchalavishal',
      report: 'Report.pdf'
    },
    {
      id: 'fifa',
      title: 'FIFA World Cup Dashboard',
      subtitle: 'Tournament Pattern Analysis & Finals Scoring Probability',
      tags: ['data-analytics', 'power-bi', 'visualization'],
      tools: ['Power BI', 'Excel', 'Data Modeling'],
      question: 'Do stage escalations and knockout pressures change goal scoring patterns in tournament final rounds?',
      data: 'Historical match records, team logs, scoring minute statistics.',
      cleaning: 'Resolved timezone conversions, parsed extra-time markers, and separated group stage matches from knockout stages.',
      analysis: 'Calculated scoring frequency distributions, overtime multipliers, and finals performance offsets.',
      visualization: 'Constructed line curves showing scoring averages and knockout escalation probability parameters.',
      findings: 'Finals matches show a 60% higher scoring average than group rounds, with extra time being 5.3x more probable.',
      businessImplication: 'Assists sports analyst teams in forecasting tournament resource logistics and overtime player rotation strategies.',
      evidence: 'Dynamic Power BI visuals showing scoring distributions.',
      result: '60% scoring boost evaluated, 5.3x extra time probability mapped.',
      github: 'https://github.com/penchalavishal'
    },
    {
      id: 'secure',
      title: 'SecureInsight',
      subtitle: 'Offline, Privacy-Preserving Document Intelligence Assistant',
      tags: ['python', 'machine-learning'],
      tools: ['Python', 'FAISS', 'Ollama', 'Llama 3.2'],
      question: 'Can we construct a local document-QA assistant that matches cloud retrieval benchmarks without network egress?',
      data: 'Standardized document corpus templates containing PDF, DOCX, and CSV formats.',
      cleaning: 'Structured document parsing, text chunking, overlap calculations, metadata tags matching.',
      analysis: 'Engineered a hybrid retrieval pipeline using FAISS vector spaces for dense embeddings and BM25 index matching for exact keywords.',
      visualization: 'Bar chart matrix comparing local retrieval accuracy metrics against baseline datasets.',
      findings: 'Achieved 86% accuracy, 100% recall, and a 0.88 F1-score on document QA evaluation test benchmarks.',
      businessImplication: 'Enables private document query operations within secure enterprise perimeters without sending data to third-party endpoints.',
      evidence: 'Python codebase, evaluation matrices.',
      result: '86% Accuracy, 100% Recall, 0.88 F1-score verified.',
      github: 'https://github.com/penchalavishal'
    },
    {
      id: 'muscle',
      title: 'Muscle Labz Dashboard',
      subtitle: 'Fitness Activity & User Biometrics Visual Analytics',
      tags: ['data-analytics', 'visualization', 'power-bi'],
      tools: ['Tableau', 'Power BI', 'Excel'],
      question: 'How do daily physical metrics map against workout frequency and calorie expenditure over time?',
      data: 'Fitness tracker metrics containing steps, calories, heart rate parameters (400+ data nodes).',
      cleaning: 'Formatted interval date headers, synchronized step/calorie time bounds, and mapped workout categories.',
      analysis: 'Analyzed weekly activity patterns, identifies mid-week performance density spikes.',
      visualization: 'Visual dashboards depicting progress trends, performance averages, and workout calendar schedules.',
      findings: 'Workout density peaks on Wednesdays/Thursdays, while heart rate recovery matches standard fitness targets.',
      businessImplication: 'Optimizes user workout schedule configurations and tracks health progress targets dynamically.',
      evidence: 'Tableau visual tracker sheets.',
      result: '400+ data points mapped across 8 calculated dashboards.',
      github: 'https://github.com/penchalavishal'
    }
  ],
  experience: [
    {
      id: 'ibm-ml-intern',
      org: 'IBM SkillsBuild / CSRBOX',
      role: 'Mastering Data with Machine Learning Intern',
      type: 'INTERNSHIP',
      date: '2024',
      tasks: [
        'Built classification pipelines using scikit-learn and pandas.',
        'Applied feature scaling, model scoring, and evaluation matrices.'
      ],
      tools: ['Python', 'Pandas', 'scikit-learn'],
      evidenceUrl: 'https://github.com/penchalavishal'
    },
    {
      id: 'deloitte-analytics-sim',
      org: 'Deloitte / Forage',
      role: 'Data Analytics Consulting Simulation',
      type: 'JOB SIMULATION',
      date: '2024',
      tasks: [
        'Conducted qualitative analysis of client activity logs in simulated scenarios.',
        'Structured analytical logs matching forensic technology standards.'
      ],
      tools: ['Data Analysis', 'Forensics Logs', 'Tableau'],
      evidenceUrl: 'https://github.com/penchalavishal'
    },
    {
      id: 'tata-viz-sim',
      org: 'Tata / Forage',
      role: 'Data Visualisation Simulation',
      type: 'JOB SIMULATION',
      date: '2024',
      tasks: [
        'Mapped client visual requirements, prepared execution mockups, and presented key insights to executives.'
      ],
      tools: ['Business Intelligence', 'Tableau', 'Visual Insights'],
      evidenceUrl: 'https://github.com/penchalavishal'
    }
  ],
  certifications: [
    { title: 'IBM Data Analyst Capstone Project', issuer: 'IBM / Coursera', tag: 'data-analytics', desc: 'Practical data analytics capstone project involving data collection, analysis, visualization, and business insights.', url: 'https://www.coursera.org/verify/...' },
    { title: 'Data Analysis with Python', issuer: 'IBM / Coursera', tag: 'python', desc: 'Developed practical skills in analyzing, manipulating, and exploring datasets using Python.', url: 'https://www.coursera.org/verify/...' },
    { title: 'Python for Data Science, AI & Development', issuer: 'IBM / Coursera', tag: 'python', desc: 'Built foundational skills in Python programming and data science workflows.', url: 'https://www.coursera.org/verify/...' },
    { title: 'Databases and SQL for Data Science with Python', issuer: 'IBM / Coursera', tag: 'sql', desc: 'Developed practical skills in databases, SQL, and working with data using Python.', url: 'https://www.coursera.org/verify/...' },
    { title: 'Data Visualization with Python', issuer: 'IBM / Coursera', tag: 'visualization', desc: 'Developed skills in creating and interpreting visualizations using Python to communicate insights.', url: 'https://www.coursera.org/verify/...' },
    { title: 'Data Analytics Essentials', issuer: 'Cisco Networking Academy', tag: 'data-analytics', desc: 'Gained experience in data preparation, statistical analysis, Excel, SQL, Tableau.', url: 'https://www.netacad.com/verify/...' },
    { title: 'Deloitte Data Analytics Simulation', issuer: 'Deloitte / Forage', tag: 'internships', desc: 'Completed data analysis and forensic technology tasks in a simulated Deloitte environment.', url: 'https://www.theforage.com/verify/...' },
    { title: 'Data Visualisation: Empowering Business', issuer: 'Tata / Forage', tag: 'visualization', desc: 'Developed skills in selecting visualizations and communicating analytics insights.', url: 'https://www.theforage.com/verify/...' },
    { title: 'Mastering Data with Machine Learning Internship', issuer: 'IBM SkillsBuild / CSRBOX', tag: 'internships', desc: 'Internship focused on mastering data with machine learning.', url: 'https://www.skillsbuild.org/verify/...' },
    { title: 'Google Analytics for Beginners', issuer: 'Google Analytics Academy', tag: 'data-analytics', desc: 'Acquired skills in tracking website traffic and interpreting user behavior.', url: 'https://analytics.google.com/verify/...' },
    { title: 'Tutedude Data Analytics', issuer: 'Tutedude', tag: 'data-analytics', desc: 'Completed practical training in data analytics, building foundational skills.', url: 'https://tutedude.com/verify/...' }
  ]
};

// --------------------------------------------------------------------------
// 2. Page Execution Lifecycle
// --------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  initSystemLoader();
  renderConfigData();
  initCustomCursor();
  initCommandPalette();
  initNavigationObserver();
  initProjectFiltering();
  initProjectPreviews();
  initOversizedBurnoutScatter();
  initMetricsAccordion();
  initSkillsNetwork();
  initExperienceTimeline();
  initCertificationsTicker();
  initCaseStudyPanels();
  initResumeModal();
  initMagneticCTAs();
  initAccessibilityOverrides();
  initHorizontalScroll();
});

/* --------------------------------------------------------------------------
   3. Dynamically populate elements from Centralized Configuration Layer
   -------------------------------------------------------------------------- */
function renderConfigData() {
  // Populate evidence metrics in Hero evidence strip
  const heroEv = document.querySelectorAll('#top .grid > div');
  if (heroEv.length === 4) {
    heroEv[0].querySelector('b').textContent = `${PortfolioData.projects.length} Projects`;
    heroEv[1].querySelector('b').textContent = `${PortfolioData.metrics.reviews.value} Records`;
    heroEv[2].querySelector('b').textContent = `6 Proficiencies`;
    heroEv[3].querySelector('b').textContent = `OPEN TO WORK`;
  }

  // Populate projects in horizontal scroller
  const projectsCarousel = document.getElementById('projects-carousel-container');
  if (projectsCarousel) {
    projectsCarousel.innerHTML = PortfolioData.projects.map(p => {
      const isBurnout = p.id === 'burnout';
      const statsHtml = isBurnout ? `
        <div class="mb-5 pt-4 border-t border-[#121212]/5 flex justify-between items-center">
          <div>
            <b class="font-display text-xl font-bold text-[#C85A32] block">${PortfolioData.metrics.reviews.value}</b>
            <span class="font-mono text-[9px] text-[#8C8C8C] tracking-wider">EMPLOYEE RECORDS</span>
          </div>
          <div>
            <b class="font-display text-xl font-bold text-[#C85A32] block">${PortfolioData.metrics.companies.value}</b>
            <span class="font-mono text-[9px] text-[#8C8C8C] tracking-wider">COMPANIES</span>
          </div>
        </div>
      ` : p.id === 'fifa' ? `
        <div class="mb-5 pt-4 border-t border-[#121212]/5 flex justify-between items-center">
          <div>
            <b class="font-display text-xl font-bold text-[#C85A32] block">${PortfolioData.metrics.scoringBoost.value}</b>
            <span class="font-mono text-[9px] text-[#8C8C8C] tracking-wider">FINALS SCORING BOOST</span>
          </div>
          <div>
            <b class="font-display text-xl font-bold text-[#C85A32] block">${PortfolioData.metrics.extraTimeProb.value}</b>
            <span class="font-mono text-[9px] text-[#8C8C8C] tracking-wider">EXTRA TIME PROBABILITY</span>
          </div>
        </div>
      ` : p.id === 'secure' ? `
        <div class="mb-5 pt-4 border-t border-[#121212]/5 flex justify-between items-center gap-2">
          <div>
            <b class="font-display text-lg font-bold text-[#C85A32] block">${PortfolioData.metrics.accuracy.value}</b>
            <span class="font-mono text-[9px] text-[#8C8C8C] tracking-wider">ACCURACY</span>
          </div>
          <div>
            <b class="font-display text-lg font-bold text-[#C85A32] block">${PortfolioData.metrics.recall.value}</b>
            <span class="font-mono text-[9px] text-[#8C8C8C] tracking-wider">RECALL</span>
          </div>
          <div>
            <b class="font-display text-lg font-bold text-[#C85A32] block">${PortfolioData.metrics.f1Score.value}</b>
            <span class="font-mono text-[9px] text-[#8C8C8C] tracking-wider">F1-SCORE</span>
          </div>
        </div>
      ` : `
        <div class="mb-5 pt-4 border-t border-[#121212]/5 flex justify-between items-center">
          <div>
            <b class="font-display text-xl font-bold text-[#C85A32] block">${PortfolioData.metrics.userDataPoints.value}</b>
            <span class="font-mono text-[9px] text-[#8C8C8C] tracking-wider">USER DATA POINTS</span>
          </div>
          <div>
            <b class="font-display text-xl font-bold text-[#C85A32] block">8+</b>
            <span class="font-mono text-[9px] text-[#8C8C8C] tracking-wider">VISUALIZATIONS</span>
          </div>
        </div>
      `;

      return `
        <article class="project-card-robust" data-project="${p.id}" data-tags="${p.tags.join(',')}" id="work-card-${p.id}">
          <!-- Left Side Contained Preview Box -->
          <div class="project-preview-container">
            <div class="flex justify-between items-center mb-2 z-10">
              <span class="font-mono text-[9px] tracking-wider text-[#8C8C8C] uppercase">${p.subtitle.substring(0, 35)}...</span>
              <span class="font-mono text-[9px] text-[#C85A32] uppercase">${p.tools[0]}</span>
            </div>
            <div id="preview-${p.id === 'burnout' ? 'burnout-mini' : p.id}" class="project-preview-canvas"></div>
          </div>
          
          <!-- Right Side Project Details -->
          <div class="project-card-content">
            <span class="eyebrow">${p.tools.join(' &bull; ')}</span>
            <h3 class="font-display text-2xl md:text-3xl font-bold mt-2 text-[#121212]">${p.title}.</h3>
            <p class="text-sm text-[#555555] leading-relaxed my-5">${p.data}</p>
            
            ${statsHtml}

            <div class="flex gap-4">
              <button class="mag-btn btn-primary text-xs open-case-panel-btn animate-btn" data-panel="${p.id}">
                READ CASE STUDY &rarr;
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  // Populate Quantifiable Evidence section
  const statsGrid = document.getElementById('stats-grid');
  if (statsGrid) {
    statsGrid.innerHTML = Object.keys(PortfolioData.metrics).map(key => {
      const m = PortfolioData.metrics[key];
      return `
        <div class="metric-card-enhanced reveal-on-scroll" data-metric="${key}">
          <div>
            <b class="font-display text-4xl lg:text-5xl font-extrabold text-[#121212] tracking-tight data-count-up" data-target="${m.value.replace(/[^0-9]/g, '')}" data-suffix="${m.value.includes('%') ? '%' : m.value.includes('+') ? '+' : m.value.includes('x') ? 'x' : ''}">0</b>
            <p class="font-mono text-[10px] text-[#8C8C8C] tracking-wider mt-2">${m.label}</p>
          </div>
          <div class="metric-card-details mt-4 pt-3 border-t border-[#121212]/5 font-mono text-[11px] text-[#555555] space-y-1">
            <div>&bull; Source: ${m.source}</div>
            <div>&bull; Methodology: ${m.methodology}</div>
            <div>&bull; Scope: ${m.relevance}</div>
          </div>
          <p class="metric-card-explanation">${m.relevance}</p>
        </div>
      `;
    }).join('');
  }

  // Populate Experience timeline
  const expTimeline = document.getElementById('experience-timeline-container');
  if (expTimeline) {
    expTimeline.innerHTML = PortfolioData.experience.map(e => `
      <div class="timeline-item-enhanced" data-exp="${e.id}">
        <div class="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
          <h4 class="font-display text-lg font-bold text-[#121212]">${e.org}</h4>
          <span class="font-mono text-xs text-[#C85A32] font-semibold">${e.role}</span>
        </div>
        <div class="font-mono text-[10px] text-[#8C8C8C] mt-1">${e.type} &bull; ${e.date}</div>
        <div class="timeline-item-details mt-4 pt-3 border-t border-[#121212]/5 font-sans text-sm text-[#555555] space-y-2">
          <ul class="space-y-1 list-disc list-inside">
            ${e.tasks.map(t => `<li>${t}</li>`).join('')}
          </ul>
          <div class="flex flex-wrap gap-2 mt-2">
            ${e.tools.map(tool => `<span class="bg-[#F5F2EB] border border-[#121212]/8 text-[#121212] text-[10px] font-mono px-2 py-0.5">${tool}</span>`).join('')}
          </div>
          <div class="mt-4 pt-2 border-t border-[#121212]/5 text-right">
            <a href="${e.evidenceUrl}" target="_blank" rel="noopener" class="font-mono text-[10px] text-[#C85A32] font-bold">VIEW REPOSITORY &rarr;</a>
          </div>
        </div>
      </div>
    `).join('');
  }

  // Populate case study modal panels dynamically
  const csContainer = document.getElementById('case-study-panels-container');
  if (csContainer) {
    csContainer.innerHTML = PortfolioData.projects.map(p => {
      const isBurnout = p.id === 'burnout';
      const limitationNotes = isBurnout ? `
        <div class="bg-[#FAF9F5] p-3 border border-[#C85A32]/20 font-mono text-[10px] text-[#C85A32] mt-3">
          &bull; LIMITATION: Review averages are synthetic proxies anchored to corporate benchmarks. Stock pricing returns dataset is incomplete for Coforge, HCL Tech, LTIMindtree, and Persistent.
        </div>
      ` : '';

      return `
        <div id="case-study-panel-${p.id}" class="case-study-panel" role="dialog" aria-modal="true" aria-label="${p.title} Case Study">
          <div class="case-study-header">
            <div>
              <span class="eyebrow">${p.tools[0]} &bull; CASE STUDY</span>
              <h3 class="font-display text-lg font-bold">${p.title}</h3>
            </div>
            <button class="close-case-panel font-mono text-xs border border-[#121212]/20 px-2 py-1">&times; CLOSE</button>
          </div>
          <div class="case-study-body space-y-6">
            
            <div class="case-study-section-card">
              <h4 class="font-display font-bold text-xs text-[#C85A32] uppercase mb-2">01 / THE QUESTION</h4>
              <p class="text-sm text-[#555555] leading-relaxed">${p.question}</p>
            </div>

            <div class="case-study-section-card">
              <h4 class="font-display font-bold text-xs text-[#121212] uppercase mb-2">02 / THE DATASET</h4>
              <p class="text-sm text-[#555555] leading-relaxed mb-3">${p.data}</p>
              ${limitationNotes}
            </div>

            <div class="case-study-section-card">
              <h4 class="font-display font-bold text-xs text-[#121212] uppercase mb-2">03 / DATA CLEANING & RECTIFICATION</h4>
              <p class="text-sm text-[#555555] leading-relaxed">${p.cleaning}</p>
            </div>

            <div class="case-study-section-card">
              <h4 class="font-display font-bold text-xs text-[#121212] uppercase mb-2">04 / THE SYSTEM OVERVIEW & TOOLS</h4>
              <p class="text-sm text-[#555555] leading-relaxed mb-3">Core parameters modeled using:</p>
              <div class="flex flex-wrap gap-2">
                ${p.tools.map(tool => `<span class="bg-[#F5F2EB] border border-[#121212]/8 text-[#121212] text-[10px] font-mono px-3 py-1">${tool}</span>`).join('')}
              </div>
            </div>

            <div class="case-study-section-card">
              <h4 class="font-display font-bold text-xs text-[#121212] uppercase mb-2">05 / ANALYTICAL INSIGHT FINDINGS</h4>
              <p class="text-sm text-[#555555] leading-relaxed">${p.findings}</p>
            </div>

            <div class="case-study-section-card">
              <h4 class="font-display font-bold text-xs text-[#121212] uppercase mb-2">06 / BUSINESS IMPLICATIONS</h4>
              <p class="text-sm text-[#555555] leading-relaxed">${p.businessImplication}</p>
            </div>

            <div class="pt-6 border-t border-[#121212]/10 flex flex-wrap gap-3">
              ${p.report ? `<a href="${p.report}" target="_blank" rel="noopener" class="mag-btn btn-primary text-xs">VIEW FULL REPORT &rarr;</a>` : ''}
              <a href="${p.github}" target="_blank" rel="noopener" class="mag-btn btn-quiet text-xs">VIEW REPOSITORY &rarr;</a>
            </div>

          </div>
        </div>
      `;
    }).join('');
  }
}

/* --------------------------------------------------------------------------
   4. skippable System Loader (1.2s max)
   -------------------------------------------------------------------------- */
function initSystemLoader() {
  const loader = document.getElementById('system-loader');
  const skipBtn = document.getElementById('skip-loader-btn');
  const pctEl = document.getElementById('loader-pct');
  if (!loader) return;

  let progress = 0;
  const logs = [
    { id: 'loader-log-2', text: '> COMPILING PROJECTS ............ [OK]' },
    { id: 'loader-log-3', text: '> ESTABLISHING TOOL NETWORK ...... [OK]' },
    { id: 'loader-log-4', text: '> RECRUITER MODE PIPELINE ....... [READY]' }
  ];

  const interval = setInterval(() => {
    progress += 5;
    if (pctEl) pctEl.textContent = `${progress}%`;
    
    if (progress === 30 && document.getElementById(logs[0].id)) {
      document.getElementById(logs[0].id).textContent = logs[0].text;
    }
    if (progress === 60 && document.getElementById(logs[1].id)) {
      document.getElementById(logs[1].id).textContent = logs[1].text;
    }
    if (progress === 85 && document.getElementById(logs[2].id)) {
      document.getElementById(logs[2].id).textContent = logs[2].text;
    }

    if (progress >= 100) {
      clearInterval(interval);
      dismissLoader();
    }
  }, 40);

  function dismissLoader() {
    clearInterval(interval);
    gsap.to(loader, {
      opacity: 0,
      duration: 0.4,
      onComplete: () => {
        loader.style.display = 'none';
        animateHeroEntrance();
      }
    });
  }

  skipBtn?.addEventListener('click', dismissLoader);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      dismissLoader();
    }
  });
}

function animateHeroEntrance() {
  const tl = gsap.timeline();
  tl.fromTo('#hero-title', 
    { opacity: 0, y: 30 }, 
    { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
  )
  .fromTo('#top span', 
    { opacity: 0, y: 15 },
    { opacity: 1, y: 0, duration: 0.4, stagger: 0.1 },
    '-=0.3'
  )
  .fromTo('#top p', 
    { opacity: 0 },
    { opacity: 1, duration: 0.4 },
    '-=0.2'
  )
  .fromTo('.mag-btn', 
    { scale: 0.9, opacity: 0 },
    { scale: 1, opacity: 1, duration: 0.3, stagger: 0.08 },
    '-=0.2'
  );
}

/* --------------------------------------------------------------------------
   5. Context-aware Custom Cursor Interface Layer with Coordinate Tracking
   -------------------------------------------------------------------------- */
let mousePosition = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

function initCustomCursor() {
  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  if (!dot || !ring) return;

  let rx = mousePosition.x;
  let ry = mousePosition.y;

  window.addEventListener('pointermove', (e) => {
    mousePosition.x = e.clientX;
    mousePosition.y = e.clientY;
    
    dot.style.left = `${mousePosition.x}px`;
    dot.style.top = `${mousePosition.y}px`;
  }, { passive: true });

  function renderRing() {
    rx += (mousePosition.x - rx) * 0.16;
    ry += (mousePosition.y - ry) * 0.16;
    
    ring.style.left = `${rx}px`;
    ring.style.top = `${ry}px`;
    
    // Live crosshair coordinates feedback inside ring
    if (document.body.classList.contains('cursor-active-chart')) {
      const containerRect = document.getElementById('scatter-container')?.getBoundingClientRect();
      if (containerRect) {
        const relX = ((mousePosition.x - containerRect.left) / containerRect.width * 100).toFixed(1);
        const relY = (100 - (mousePosition.y - containerRect.top) / containerRect.height * 100).toFixed(1);
        ring.textContent = `X:${relX} Y:${relY}`;
        ring.style.color = '#C85A32';
      }
    }

    requestAnimationFrame(renderRing);
  }
  renderRing();

  // Hover states handlers
  document.addEventListener('mouseover', (e) => {
    const target = e.target;
    
    if (target.closest('a, button, #recruiter-toggle, .mobile-link, .data-notes-btn')) {
      document.body.className = document.body.className.replace(/\bcursor-active-\S+/g, '');
      document.body.classList.add('cursor-active-link');
      ring.textContent = '';
    } else if (target.closest('.project-card-robust')) {
      document.body.className = document.body.className.replace(/\bcursor-active-\S+/g, '');
      document.body.classList.add('cursor-active-project');
      ring.textContent = 'OPEN CASE →';
    } else if (target.closest('.skill-node-element')) {
      const nodeName = target.textContent;
      document.body.className = document.body.className.replace(/\bcursor-active-\S+/g, '');
      document.body.classList.add('cursor-active-skill');
      ring.textContent = `EXPLORE ${nodeName.toUpperCase()} →`;
    } else if (target.closest('.open-c-modal')) {
      document.body.className = document.body.className.replace(/\bcursor-active-\S+/g, '');
      document.body.classList.add('cursor-active-verify');
      ring.textContent = 'VERIFY →';
    } else if (target.closest('#scatter-container circle, .project-preview-canvas')) {
      document.body.className = document.body.className.replace(/\bcursor-active-\S+/g, '');
      document.body.classList.add('cursor-active-chart');
    } else {
      document.body.className = document.body.className.replace(/\bcursor-active-\S+/g, '');
      ring.textContent = '';
      ring.style.color = 'transparent';
    }
  });
}

/* --------------------------------------------------------------------------
   6. Data-Glyph Background Canvas (Repelling, Morphing States)
   -------------------------------------------------------------------------- */
let activeBackgroundState = 'HERO';

function initBackgroundCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let w = canvas.width = window.innerWidth;
  let h = canvas.height = window.innerHeight;
  let points = [];
  const chars = ['·', '01', '10', '11', '+', 'x', 'o'];

  function initPoints() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = document.documentElement.scrollHeight || window.innerHeight;
    const density = window.innerWidth < 768 ? 25 : 80;
    points = [];
    
    for (let i = 0; i < density; i++) {
      points.push({
        x: Math.random() * w,
        y: Math.random() * h,
        ox: Math.random() * w,
        oy: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        char: chars[Math.floor(Math.random() * chars.length)],
        size: Math.random() * 2 + 1.5,
        alpha: Math.random() * 0.08 + 0.18 // 18-26% visible opacity
      });
    }
  }

  initPoints();
  window.addEventListener('resize', initPoints);

  // Monitor section scroll changes to morph backgrounds
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY < 600) {
      activeBackgroundState = 'HERO';
    } else if (scrollY < 1800) {
      activeBackgroundState = 'WORK';
    } else if (scrollY < 2600) {
      activeBackgroundState = 'METRICS';
    } else if (scrollY < 3400) {
      activeBackgroundState = 'SKILLS';
    } else {
      activeBackgroundState = 'CONTACT';
    }
  }, { passive: true });

  function draw() {
    if (document.hidden || document.body.classList.contains('recruiter-mode-active')) {
      requestAnimationFrame(draw);
      return;
    }
    
    ctx.clearRect(0, 0, w, h);

    // Subtle micro grid coordinates layer
    ctx.strokeStyle = 'rgba(18, 18, 18, 0.02)';
    ctx.lineWidth = 1;
    const spacing = 40;
    for (let x = 0; x < w; x += spacing) {
      for (let y = 0; y < h; y += spacing) {
        if (x % 160 === 0 && y % 160 === 0) {
          ctx.beginPath();
          ctx.moveTo(x - 2, y); ctx.lineTo(x + 2, y);
          ctx.moveTo(x, y - 2); ctx.lineTo(x, y + 2);
          ctx.stroke();
        }
      }
    }

    points.forEach((p, idx) => {
      // Background morphing logic based on scrolling chapters
      if (activeBackgroundState === 'HERO') {
        p.x += p.vx;
        p.y += p.vy;
      } else if (activeBackgroundState === 'WORK') {
        // Line-based pull
        p.x += (Math.sin(p.y * 0.01) * 0.5 - p.vx) * 0.05;
        p.y += p.vy * 0.8;
      } else if (activeBackgroundState === 'METRICS') {
        // Fall down streams representation
        p.y += Math.abs(p.vy) * 2 + 0.5;
        p.x += p.vx * 0.2;
      } else if (activeBackgroundState === 'SKILLS') {
        // Slow rotation clustering
        const dx = w/2 - p.x;
        const dy = h/2 - p.y;
        p.x += (dy * 0.002) - p.vx * 0.05;
        p.y -= (dx * 0.002) + p.vy * 0.05;
      } else {
        // Drift and merge
        const dx = w/2 - p.x;
        p.x += (dx * 0.01) + p.vx * 0.2;
        p.y += p.vy * 0.4;
      }

      if (p.x < 0) p.x = w;
      if (p.x > w) p.x = 0;
      if (p.y < 0) p.y = h;
      if (p.y > h) p.y = 0;

      // Pointer repelling force
      const dx = mousePosition.x - p.x;
      const dy = (mousePosition.y + window.scrollY) - p.y;
      const dist = Math.hypot(dx, dy);

      let currentAlpha = p.alpha;
      if (dist < 160) {
        currentAlpha = p.alpha * 2.2;
        const force = (160 - dist) / 160;
        p.x -= (dx / dist) * force * 2.5;
        p.y -= (dy / dist) * force * 2.5;
      }

      ctx.fillStyle = `rgba(18, 18, 18, ${currentAlpha})`;
      ctx.font = '8px JetBrains Mono';
      ctx.fillText(p.char, p.x, p.y);

      // Draw faint proximity connection threads
      for (let j = idx + 1; j < points.length; j++) {
        const p2 = points[j];
        const distPoints = Math.hypot(p.x - p2.x, p.y - p2.y);
        if (distPoints < 100) {
          ctx.strokeStyle = `rgba(18, 18, 18, ${0.06 * (1 - distPoints / 100)})`;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }
    });

    requestAnimationFrame(draw);
  }
  draw();

  // Morph glyphs locally when hovering over specific hero tags
  document.querySelectorAll('.tech-hover').forEach(el => {
    el.addEventListener('mouseenter', () => {
      const tech = el.dataset.tech;
      points.forEach(p => {
        if (tech === 'sql') p.char = '+';
        if (tech === 'python') p.char = 'x';
        if (tech === 'power-bi') p.char = 'o';
        if (tech === 'excel') p.char = '·';
      });
    });
    el.addEventListener('mouseleave', () => {
      points.forEach(p => {
        p.char = chars[Math.floor(Math.random() * chars.length)];
      });
    });
  });
}

/* --------------------------------------------------------------------------
   7. Sticky Nav Intersection Observer with Dot Slide coordinates
   -------------------------------------------------------------------------- */
function initNavigationObserver() {
  const links = document.querySelectorAll('.nav-pill-link');
  const dot = document.querySelector('.nav-active-dot');
  const sections = document.querySelectorAll('section');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        links.forEach(l => {
          if (l.getAttribute('href') === `#${id}`) {
            l.classList.add('active');
            const rect = l.getBoundingClientRect();
            const parentRect = l.parentElement.getBoundingClientRect();
            if (dot) {
              dot.style.opacity = '1';
              dot.style.left = `${rect.left - parentRect.left + (rect.width / 2)}px`;
            }
          } else {
            l.classList.remove('active');
          }
        });
      }
    });
  }, { threshold: 0.2 });

  sections.forEach(s => observer.observe(s));

  // Mobile navigation overlay logic
  const menuBtn = document.getElementById('mobile-menu-btn');
  const closeBtn = document.getElementById('mobile-menu-close');
  const menu = document.getElementById('mobile-menu');

  menuBtn?.addEventListener('click', () => {
    menu?.classList.add('active');
    document.body.style.overflow = 'hidden';
  });

  closeBtn?.addEventListener('click', () => {
    menu?.classList.remove('active');
    document.body.style.overflow = '';
  });

  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      menu?.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}

/* --------------------------------------------------------------------------
   8. Project Category Filtering Logic
   -------------------------------------------------------------------------- */
function initProjectFiltering() {
  const filterBtns = document.querySelectorAll('#project-filters button');
  const cards = document.querySelectorAll('.project-card-robust');
  const carousel = document.getElementById('projects-carousel-container');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const val = btn.dataset.filter;
      cards.forEach(card => {
        const tags = card.dataset.tags.split(',');
        if (val === 'all' || tags.includes(val)) {
          card.style.display = 'flex';
          gsap.fromTo(card, { opacity: 0, scale: 0.98 }, { opacity: 1, scale: 1, duration: 0.3 });
        } else {
          card.style.display = 'none';
        }
      });

      // Reset scroll position on filter changes
      if (carousel) carousel.style.transform = 'translateX(0px)';
    });
  });
}

/* --------------------------------------------------------------------------
   9. Horizontal Snapping Project Exploration driven by vertical scroll (Desktop Only)
   -------------------------------------------------------------------------- */
function initHorizontalScroll() {
  if (window.innerWidth < 768) return; // Fallback to normal stack on mobile viewports

  const section = document.getElementById('projects');
  const container = document.getElementById('projects-carousel-container');
  if (!section || !container) return;

  gsap.registerPlugin(ScrollTrigger);

  gsap.to(container, {
    x: () => -(container.scrollWidth - window.innerWidth + 80),
    ease: 'none',
    scrollTrigger: {
      trigger: section,
      pin: true,
      scrub: 1,
      start: 'top top+=60',
      end: () => `+=${container.scrollWidth - window.innerWidth + 120}`,
      invalidateOnRefresh: true
    }
  });
}

/* --------------------------------------------------------------------------
   10. Mini visual loops inside Project cards (FIFA, SecureInsight, Muscle)
   -------------------------------------------------------------------------- */
function initProjectPreviews() {
  // Mini Scatter Plot Burnout Card Preview
  const c1 = document.getElementById('preview-burnout-mini');
  if (c1) {
    const canvas = document.createElement('canvas');
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    c1.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    let w = canvas.width = c1.clientWidth;
    let h = canvas.height = c1.clientHeight;

    const data = [
      { x: 0.25, y: 0.8, label: 'TCS' },
      { x: 0.45, y: 0.6, label: 'Accenture' },
      { x: 0.68, y: 0.8, label: 'Infosys' },
      { x: 0.72, y: 0.72, label: 'TechM' },
      { x: 0.52, y: 0.75, label: 'Cognizant' }
    ];

    let pulse = 0;
    function loop() {
      ctx.clearRect(0, 0, w, h);
      pulse += 0.035;

      ctx.strokeStyle = 'rgba(18, 18, 18, 0.05)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(w * 0.1, h * 0.9); ctx.lineTo(w * 0.9, h * 0.9);
      ctx.moveTo(w * 0.1, h * 0.1); ctx.lineTo(w * 0.1, h * 0.9);
      ctx.stroke();

      data.forEach(p => {
        const cx = w * 0.1 + (w * 0.8) * p.x;
        const cy = h * 0.9 - (h * 0.8) * p.y;
        
        ctx.fillStyle = p.label === 'Infosys' || p.label === 'TechM' ? '#C85A32' : '#121212';
        ctx.beginPath();
        ctx.arc(cx, cy, 4, 0, Math.PI * 2);
        ctx.fill();

        if (p.label === 'Infosys' || p.label === 'TechM') {
          ctx.strokeStyle = 'rgba(200, 90, 50, 0.35)';
          ctx.beginPath();
          ctx.arc(cx, cy, 4 + Math.sin(pulse) * 4, 0, Math.PI * 2);
          ctx.stroke();
        }
      });
      requestAnimationFrame(loop);
    }
    loop();
  }

  // Scoring patterns line graph FIFA
  const c2 = document.getElementById('preview-fifa');
  if (c2) {
    const canvas = document.createElement('canvas');
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    c2.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    let w = canvas.width = c2.clientWidth;
    let h = canvas.height = c2.clientHeight;

    let progress = 0;
    function loop() {
      ctx.clearRect(0, 0, w, h);
      progress = (progress + 0.008) % 1.2;

      ctx.strokeStyle = 'rgba(18, 18, 18, 0.06)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(w * 0.1, h * 0.8); ctx.lineTo(w * 0.9, h * 0.8);
      ctx.stroke();

      ctx.strokeStyle = '#C85A32';
      ctx.lineWidth = 2;
      ctx.beginPath();
      const limit = w * 0.1 + (w * 0.8) * Math.min(1, progress);
      for (let x = w * 0.1; x <= limit; x += 2) {
        const norm = (x - w * 0.1) / (w * 0.8);
        const y = h * 0.8 - Math.sin(norm * Math.PI) * (h * 0.5) - (norm * (h * 0.2));
        if (x === w * 0.1) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      requestAnimationFrame(loop);
    }
    loop();
  }

  // Metric bars SecureInsight
  const c3 = document.getElementById('preview-secure');
  if (c3) {
    const canvas = document.createElement('canvas');
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    c3.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    let w = canvas.width = c3.clientWidth;
    let h = canvas.height = c3.clientHeight;

    function loop() {
      ctx.clearRect(0, 0, w, h);
      const metrics = [
        { name: 'ACC', score: PortfolioData.metrics.accuracy.value, pct: 0.86, color: '#C85A32' },
        { name: 'REC', score: PortfolioData.metrics.recall.value, pct: 1.0, color: '#121212' },
        { name: 'F1', score: PortfolioData.metrics.f1Score.value, pct: 0.88, color: '#C85A32' }
      ];

      const barWidth = 32;
      const gap = (w - (barWidth * 3)) / 4;

      metrics.forEach((m, idx) => {
        const bx = gap + idx * (barWidth + gap);
        const barH = h * 0.55 * m.pct;
        const by = h * 0.75 - barH;

        ctx.fillStyle = m.color === '#C85A32' ? 'rgba(200, 90, 50, 0.15)' : 'rgba(18, 18, 18, 0.08)';
        ctx.fillRect(bx, by, barWidth, barH);

        ctx.fillStyle = m.color;
        ctx.fillRect(bx, by, barWidth, 3);

        ctx.fillStyle = m.color;
        ctx.font = '700 8.5px JetBrains Mono';
        ctx.textAlign = 'center';
        ctx.fillText(m.score, bx + barWidth / 2, by - 6);

        ctx.fillStyle = '#8C8C8C';
        ctx.font = '8px JetBrains Mono';
        ctx.fillText(m.name, bx + barWidth / 2, h * 0.88);
      });
      requestAnimationFrame(loop);
    }
    loop();
  }

  // Workout frequencies Muscle Labz
  const c4 = document.getElementById('preview-muscle');
  if (c4) {
    const canvas = document.createElement('canvas');
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    c4.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    let w = canvas.width = c4.clientWidth;
    let h = canvas.height = c4.clientHeight;

    let breathAngle = 0;
    function loop() {
      ctx.clearRect(0, 0, w, h);
      breathAngle += 0.03;

      const numBars = 8;
      const barW = 12;
      const spacing = (w - (barW * numBars)) / (numBars + 1);

      for (let i = 0; i < numBars; i++) {
        const bx = spacing + i * (barW + spacing);
        const baseH = (0.2 + (i % 3) * 0.18) * h;
        const breath = Math.sin(breathAngle + i * 0.4) * (h * 0.05);
        const currentH = Math.max(10, baseH + breath);
        const by = h * 0.75 - currentH;

        ctx.fillStyle = i % 2 === 0 ? 'rgba(200, 90, 50, 0.22)' : 'rgba(18, 18, 18, 0.06)';
        ctx.fillRect(bx, by, barW, currentH);
      }
      requestAnimationFrame(loop);
    }
    loop();
  }
}

/* --------------------------------------------------------------------------
   11. Interactive Oversized Scatterplot Chart (Burnout Index)
   -------------------------------------------------------------------------- */
const companyDataset = [
  { id: 'infosys', name: 'Infosys', burnout: 46.3, stock: 1600, key: true, risk: 'High Burnout / High Stock', tag: 'Exploitation Index Signal', summary: 'Infosys exhibits high burnout metrics coupled with strong stock performance. Under the JD-R framework, high workload demands without commensurate recovery resources create an Exploitation Zone pattern.', details: ['6,348 total reviews parsed', 'Key Signal: High demands', 'Quadrant: High Burnout / High Stock'] },
  { id: 'tech-mahindra', name: 'Tech Mahindra', burnout: 47.2, stock: 1440, key: true, risk: 'High Burnout / High Stock', tag: 'Exploitation Index Signal', summary: 'Tech Mahindra registered elevated burnout metrics paired with resilient market returns, placing it in the High Burnout / High Stock quadrant.', details: ['6,348 total reviews parsed', 'Key Signal: Retention and WLB pressure', 'Quadrant: High Burnout / High Stock'] },
  { id: 'tcs', name: 'TCS', burnout: 39.9, stock: 1840, key: false, risk: 'Lower Burnout / High Stock', tag: 'Stable Performer', summary: 'TCS demonstrates lower burnout metrics alongside strong stock performance, reflecting a sustainable growth model.', details: ['6,348 reviews parsed', 'Key Signal: High WLB scores', 'Quadrant: Lower Burnout / High Stock'] },
  { id: 'mphasis', name: 'Mphasis', burnout: 39.6, stock: 1360, key: false, risk: 'Lower Burnout / High Stock', tag: 'Balanced', summary: 'Mphasis scores lower on burnout with steady stock price performance.', details: ['6,348 reviews parsed', 'Key Signal: Balanced workload', 'Quadrant: Lower Burnout / High Stock'] },
  { id: 'wipro', name: 'Wipro', burnout: 45.4, stock: 700, key: false, risk: 'High Burnout / Lower Stock', tag: 'Watchlist', summary: 'Wipro exhibits elevated burnout metrics relative to stock price, placing it in the High Burnout / Lower Stock watchlist zone.', details: ['6,348 reviews parsed', 'Key Signal: High turnover sentiment', 'Quadrant: High Burnout / Lower Stock'] }
];

function initOversizedBurnoutScatter() {
  const container = document.getElementById('scatter-container');
  if (!container) return;

  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', '100%');
  svg.setAttribute('height', '100%');
  svg.style.overflow = 'visible';
  container.innerHTML = '';
  container.appendChild(svg);

  const tooltip = document.createElement('div');
  tooltip.className = 'chart-tooltip';
  container.appendChild(tooltip);

  function drawChart() {
    const width = container.clientWidth;
    const height = container.clientHeight;
    const padding = { top: 60, right: 80, bottom: 70, left: 80 };

    svg.innerHTML = '';

    const scaleX = val => padding.left + ((val - 35) / 17) * (width - padding.left - padding.right);
    const scaleY = val => {
      const stockVal = val === null ? 0 : val;
      return height - padding.bottom - (stockVal / 2000) * (height - padding.top - padding.bottom);
    };

    // Threshold lines (dashed via CSS .chart-threshold-line)
    const tX = scaleX(45);
    const lineV = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    lineV.setAttribute('x1', tX);
    lineV.setAttribute('y1', padding.top);
    lineV.setAttribute('x2', tX);
    lineV.setAttribute('y2', height - padding.bottom);
    lineV.setAttribute('class', 'chart-threshold-line');
    svg.appendChild(lineV);

    const tY = scaleY(1000);
    const lineH = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    lineH.setAttribute('x1', padding.left);
    lineH.setAttribute('y1', tY);
    lineH.setAttribute('x2', width - padding.right);
    lineH.setAttribute('y2', tY);
    lineH.setAttribute('class', 'chart-threshold-line');
    svg.appendChild(lineH);

    // Threshold labels - placed clearly without overlap
    const labelV = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    labelV.setAttribute('x', tX + 6);
    labelV.setAttribute('y', padding.top + 14);
    labelV.setAttribute('fill', '#C85A32');
    labelV.setAttribute('font-size', '8px');
    labelV.setAttribute('font-family', 'JetBrains Mono');
    labelV.setAttribute('font-weight', '700');
    labelV.textContent = '45 BURNOUT';
    svg.appendChild(labelV);

    const labelH = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    labelH.setAttribute('x', width - padding.right - 6);
    labelH.setAttribute('y', tY - 8);
    labelH.setAttribute('fill', '#C85A32');
    labelH.setAttribute('font-size', '8px');
    labelH.setAttribute('font-family', 'JetBrains Mono');
    labelH.setAttribute('font-weight', '700');
    labelH.setAttribute('text-anchor', 'end');
    labelH.textContent = '\u20B91,000 STOCK PRICE';
    svg.appendChild(labelH);

    // Dynamic Guidelines
    const guideX = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    guideX.setAttribute('class', 'chart-guideline');
    const guideY = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    guideY.setAttribute('class', 'chart-guideline');
    svg.appendChild(guideX);
    svg.appendChild(guideY);

    // Draw Quadrants
    const quadrantText = (x, y, text, opts = {}) => {
      const el = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      el.setAttribute('x', x);
      el.setAttribute('y', y);
      el.setAttribute('class', 'chart-quadrant-label');
      el.setAttribute('font-size', opts.fontSize || '10px');
      if (opts.anchor) el.setAttribute('text-anchor', opts.anchor);
      el.textContent = text;
      svg.appendChild(el);
    };

    quadrantText(padding.left + 14, padding.top + 22, 'LOWER BURNOUT / HIGH STOCK', { fontSize: '9px' });
    quadrantText(width - padding.right - 14, padding.top + 22, 'HIGH BURNOUT / HIGH STOCK', { fontSize: '9px', anchor: 'end' });
    quadrantText(padding.left + 14, height - padding.bottom - 22, 'LOWER BURNOUT / LOWER STOCK', { fontSize: '9px' });
    quadrantText(width - padding.right - 14, height - padding.bottom - 22, 'HIGH BURNOUT / LOWER STOCK', { fontSize: '9px', anchor: 'end' });

    // Label placement config for each company (collision-free positioning)
    const labelConfig = {
      'tcs':           { dx:  10, dy:  -5, anchor: 'start' },
      'mphasis':       { dx:  10, dy:   5, anchor: 'start' },
      'wipro':         { dx:  10, dy:   4, anchor: 'start' },
      'infosys':       { dx:  10, dy:  -3, anchor: 'start' },
      'tech-mahindra': { dx: -10, dy:  12, anchor: 'end'   }
    };

    // Mapped Companies - original relative values proportionally mapped (50 → 1000 ratio)
    companyDataset.forEach((c, idx) => {
      const cx = scaleX(c.burnout);
      const cy = scaleY(c.stock);
      const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      group.style.cursor = 'pointer';

      if (c.key) {
        const ring = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        ring.setAttribute('cx', cx);
        ring.setAttribute('cy', cy);
        ring.setAttribute('r', 11);
        ring.setAttribute('fill', 'none');
        ring.setAttribute('stroke', '#C85A32');
        ring.setAttribute('stroke-width', '1.5');
        ring.setAttribute('opacity', '0.5');
        group.appendChild(ring);
      }

      const point = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      point.setAttribute('cx', cx);
      point.setAttribute('cy', cy);
      point.setAttribute('r', c.key ? 6 : 4.5);
      point.setAttribute('fill', c.key ? '#C85A32' : '#121212');
      point.setAttribute('class', 'chart-point');
      group.appendChild(point);

      const cfg = labelConfig[c.id] || { dx: 10, dy: 4, anchor: 'start' };

      const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      label.setAttribute('x', cx + cfg.dx);
      label.setAttribute('y', cy + cfg.dy);
      label.setAttribute('fill', c.key ? '#C85A32' : '#121212');
      label.setAttribute('font-size', '9px');
      label.setAttribute('font-weight', c.key ? '700' : '600');
      label.setAttribute('font-family', 'JetBrains Mono');
      label.setAttribute('text-anchor', cfg.anchor);
      label.textContent = c.name;
      group.appendChild(label);

      group.addEventListener('mouseenter', () => {
        guideX.setAttribute('x1', padding.left);
        guideX.setAttribute('y1', cy);
        guideX.setAttribute('x2', cx);
        guideX.setAttribute('y2', cy);
        guideX.classList.add('active');

        guideY.setAttribute('x1', cx);
        guideY.setAttribute('y1', cy);
        guideY.setAttribute('x2', cx);
        guideY.setAttribute('y2', height - padding.bottom);
        guideY.classList.add('active');

        const stockLabel = `\u20B9${c.stock.toLocaleString('en-IN')}`;

        tooltip.innerHTML = `
          <div style="font-family: JetBrains Mono; font-size: 8px; color: #C85A32; letter-spacing: 0.1em; margin-bottom: 2px;">${c.tag.toUpperCase()}</div>
          <div style="font-weight: 700; font-size: 13px; color: #121212; margin-bottom: 4px;">${c.name}</div>
          <div style="font-size: 10px; color: #555555; display: grid; gap: 2px; font-family: JetBrains Mono;">
            <div>Burnout Score: <span style="color: #C85A32; font-weight: 600;">${c.burnout}</span></div>
            <div>Avg Stock Price: <span style="color: #121212; font-weight: 600;">${stockLabel}</span></div>
            <div>Dataset reviews: <span style="color: #121212;">6,348 records</span></div>
          </div>
        `;

        // Tooltip boundary-aware positioning
        const containerRect = container.getBoundingClientRect();
        const tipW = 240;
        const tipH = 88;
        let tipLeft = cx + 16;
        let tipTop = cy - 20;
        if (tipLeft + tipW > containerRect.width) tipLeft = cx - tipW - 16;
        if (tipTop + tipH > containerRect.height) tipTop = containerRect.height - tipH - 8;
        if (tipTop < 8) tipTop = 8;

        tooltip.style.left = `${tipLeft}px`;
        tooltip.style.top = `${tipTop}px`;
        tooltip.classList.add('visible');
      });

      group.addEventListener('mouseleave', () => {
        guideX.classList.remove('active');
        guideY.classList.remove('active');
        tooltip.classList.remove('visible');
      });

      group.addEventListener('click', () => {
        openCompanyModal(c);
      });

      svg.appendChild(group);
    });

    // Outer axes
    const xAxis = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    xAxis.setAttribute('x1', padding.left);
    xAxis.setAttribute('y1', height - padding.bottom);
    xAxis.setAttribute('x2', width - padding.right);
    xAxis.setAttribute('y2', height - padding.bottom);
    xAxis.setAttribute('stroke', '#121212');
    xAxis.setAttribute('stroke-width', '1.5');
    svg.appendChild(xAxis);

    const yAxis = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    yAxis.setAttribute('x1', padding.left);
    yAxis.setAttribute('y1', padding.top);
    yAxis.setAttribute('x2', padding.left);
    yAxis.setAttribute('y2', height - padding.bottom);
    yAxis.setAttribute('stroke', '#121212');
    yAxis.setAttribute('stroke-width', '1.5');
    svg.appendChild(yAxis);

    // Axis labels
    const textX = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    textX.setAttribute('x', width / 2);
    textX.setAttribute('y', height - 20);
    textX.setAttribute('fill', '#555555');
    textX.setAttribute('font-size', '9.5px');
    textX.setAttribute('font-family', 'JetBrains Mono');
    textX.setAttribute('text-anchor', 'middle');
    textX.setAttribute('font-weight', '600');
    textX.textContent = 'AVERAGE BURNOUT SCORE \u2192';
    svg.appendChild(textX);

    const textY = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    textY.setAttribute('x', -height / 2);
    textY.setAttribute('y', 28);
    textY.setAttribute('transform', 'rotate(-90)');
    textY.setAttribute('fill', '#555555');
    textY.setAttribute('font-size', '9.5px');
    textY.setAttribute('font-family', 'JetBrains Mono');
    textY.setAttribute('text-anchor', 'middle');
    textY.setAttribute('font-weight', '600');
    textY.textContent = 'AVERAGE STOCK PRICE (\u20B9) \u2191';
    svg.appendChild(textY);
  }

  drawChart();
  window.addEventListener('resize', drawChart);

  // Bind Data Disclosures Modal
  const datNotesModal = document.getElementById('data-notes-modal');
  const openNotesBtn = document.getElementById('open-data-notes-btn');
  openNotesBtn?.addEventListener('click', () => {
    datNotesModal?.classList.add('active');
    document.body.style.overflow = 'hidden';
  });

  datNotesModal?.querySelector('.close-notes-modal-btn')?.addEventListener('click', () => {
    datNotesModal.classList.remove('active');
    document.body.style.overflow = '';
  });
}

function openCompanyModal(company) {
  const modal = document.getElementById('company-detail-modal');
  if (!modal) return;

  modal.querySelector('.modal-company-title').textContent = company.name;
  modal.querySelector('.modal-company-tag').textContent = `${company.tag} // ${company.risk.toUpperCase()}`;
  modal.querySelector('.modal-company-summary').textContent = company.summary;

  const statsEl = modal.querySelector('.modal-company-stats');
  if (statsEl) {
    const stockStr = company.stock === null ? 'Unavailable' : `\u20B9${company.stock.toLocaleString('en-IN')}`;
    statsEl.innerHTML = `
      <div class="bg-[#FAF9F5] p-4 border border-[#121212]/8">
        <span class="text-[9px] font-mono text-[#8C8C8C] block mb-1">BURNOUT INDEX</span>
        <span class="text-xl font-bold font-display text-[#C85A32]">${company.burnout}</span>
      </div>
      <div class="bg-[#FAF9F5] p-4 border border-[#121212]/8">
        <span class="text-[9px] font-mono text-[#8C8C8C] block mb-1">AVG STOCK PRICE (\u20B9)</span>
        <span class="text-xl font-bold font-display text-[#121212]">${stockStr}</span>
      </div>
    `;
  }

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';

  modal.querySelector('#close-company-modal-btn')?.addEventListener('click', () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  });
}

/* --------------------------------------------------------------------------
   12. Metrics Count Up Logic
   -------------------------------------------------------------------------- */
function initMetricsAccordion() {
  const cards = document.querySelectorAll('.metric-card-enhanced');
  cards.forEach(card => {
    card.addEventListener('click', () => {
      const isExpanded = card.classList.contains('expanded');
      cards.forEach(c => c.classList.remove('expanded'));
      if (!isExpanded) {
        card.classList.add('expanded');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   13. Interactive Skills Network Topology (2D Spring Physics)
   -------------------------------------------------------------------------- */
function initSkillsNetwork() {
  const container = document.getElementById('skill-constellation-wrapper');
  if (!container) return;

  const nodes = [
    { id: 'LANGUAGES', name: 'LANGUAGES', type: 'category', x: 50, y: 18, desc: 'Languages for data transformation.' },
    { id: 'ANALYSIS', name: 'ANALYSIS', type: 'category', x: 50, y: 50, desc: 'Statistical models & predictive analysis.' },
    { id: 'DATABASES', name: 'DATABASES', type: 'category', x: 20, y: 35, desc: 'Relational data structures and queries.' },
    { id: 'TOOLS', name: 'TOOLS', type: 'category', x: 32, y: 82, desc: 'Version control & computational environments.' },
    { id: 'VIZ', name: 'VISUALIZATION', type: 'category', x: 72, y: 82, desc: 'Dashboards and business intelligence visuals.' },

    { id: 'Python', name: 'Python', parent: 'LANGUAGES', x: 40, y: 34, usage: 'Data manipulation, automation & machine learning.', project: 'secure' },
    { id: 'SQL', name: 'SQL', parent: 'LANGUAGES', x: 60, y: 34, usage: 'Aggregations, window queries & subqueries.', project: 'burnout' },

    { id: 'Pandas', name: 'Pandas', parent: 'ANALYSIS', x: 42, y: 60, usage: 'Dataframes, cleanups & pipeline workflows.', project: 'secure' },
    { id: 'Statistics', name: 'Statistics', parent: 'ANALYSIS', x: 58, y: 60, usage: 'Distributions, variance & metric evaluation.', project: 'burnout' },

    { id: 'PostgreSQL', name: 'PostgreSQL', parent: 'DATABASES', x: 10, y: 52, usage: 'Relational design & window operations.', project: 'burnout' },
    { id: 'MySQL', name: 'MySQL', parent: 'DATABASES', x: 30, y: 55, usage: 'Schemas, indexes & exact joins execution.', project: 'burnout' },

    { id: 'Excel', name: 'Excel', parent: 'TOOLS', x: 18, y: 70, usage: 'Pivot layouts, index formulas & data cleaning.', project: 'fifa' },
    { id: 'Git', name: 'Git', parent: 'TOOLS', x: 32, y: 70, usage: 'Code commits, versioning & branches.', project: 'secure' },
    { id: 'Jupyter', name: 'Jupyter', parent: 'TOOLS', x: 46, y: 70, usage: 'Computational notebooks & interactive EDA.', project: 'secure' },

    { id: 'Power BI', name: 'Power BI', parent: 'VIZ', x: 58, y: 70, usage: 'DAX modeling, stars schema & metrics design.', project: 'burnout' },
    { id: 'Tableau', name: 'Tableau', parent: 'VIZ', x: 86, y: 70, usage: 'Interactive dashboards & visual reports design.', project: 'muscle' }
  ];

  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.style.position = 'absolute';
  svg.style.inset = '0';
  svg.style.width = '100%';
  svg.style.height = '100%';
  svg.style.pointerEvents = 'none';
  container.appendChild(svg);

  const infoCard = document.createElement('div');
  infoCard.className = 'skill-info-card';
  container.appendChild(infoCard);

  function renderLines() {
    svg.innerHTML = '';
    const width = container.clientWidth;
    const height = container.clientHeight;

    nodes.filter(n => n.parent).forEach(node => {
      const parentNode = nodes.find(n => n.id === node.parent);
      if (!parentNode) return;

      const x1 = (parentNode.x / 100) * width;
      const y1 = (parentNode.y / 100) * height;
      const x2 = (node.x / 100) * width;
      const y2 = (node.y / 100) * height;

      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', x1);
      line.setAttribute('y1', y1);
      line.setAttribute('x2', x2);
      line.setAttribute('y2', y2);
      line.setAttribute('stroke', 'rgba(18, 18, 18, 0.08)');
      line.setAttribute('stroke-width', '1.2');
      line.setAttribute('data-parent', parentNode.id);
      line.setAttribute('data-child', node.id);
      svg.appendChild(line);
    });
  }

  nodes.forEach(n => {
    const el = document.createElement('div');
    el.className = `skill-node-element ${n.type === 'category' ? 'category-hub' : ''}`;
    el.textContent = n.name;
    el.style.left = `${n.x}%`;
    el.style.top = `${n.y}%`;

    el.addEventListener('mouseenter', () => {
      const elements = container.querySelectorAll('.skill-node-element');
      elements.forEach(other => {
        if (other === el) {
          other.classList.add('highlighted');
        } else if (other.textContent === n.parent || other.getAttribute('data-parent') === n.id) {
          other.classList.add('highlighted');
        } else {
          other.classList.add('dimmed');
        }
      });

      svg.querySelectorAll('line').forEach(line => {
        if (line.getAttribute('data-parent') === n.id || line.getAttribute('data-child') === n.id || line.getAttribute('data-parent') === n.parent) {
          line.setAttribute('stroke', '#C85A32');
          line.setAttribute('stroke-width', '2.5');
        } else {
          line.setAttribute('stroke', 'rgba(18, 18, 18, 0.01)');
        }
      });

      let projectLink = '';
      if (n.project) {
        projectLink = `<div class="mt-2 pt-2 border-t border-[#121212]/5 text-right"><span class="font-mono text-[9px] text-[#C85A32] font-bold cursor-pointer open-case-panel-btn" data-panel="${n.project}">VIEW IMPLEMENTATION &rarr;</span></div>`;
      }

      infoCard.innerHTML = `
        <div style="font-family: JetBrains Mono; font-size: 8px; color: #C85A32; letter-spacing: 0.12em; margin-bottom: 2px;">SKILL COMPONENT</div>
        <div style="font-weight: 700; font-size: 13px; color: #121212; margin-bottom: 4px;">${n.name}</div>
        <div style="font-size: 11px; color: #555555; line-height: 1.4;">${n.usage || n.desc}</div>
        ${projectLink}
      `;
      infoCard.classList.add('active');

      const caseStudyLink = infoCard.querySelector('.open-case-panel-btn');
      if (caseStudyLink) {
        caseStudyLink.addEventListener('click', () => {
          const panelId = caseStudyLink.dataset.panel;
          document.getElementById(`case-study-panel-${panelId}`)?.classList.add('active');
          document.body.style.overflow = 'hidden';
        });
      }
    });

    el.addEventListener('mouseleave', () => {
      container.querySelectorAll('.skill-node-element').forEach(other => {
        other.classList.remove('highlighted', 'dimmed');
      });
      svg.querySelectorAll('line').forEach(line => {
        line.setAttribute('stroke', 'rgba(18, 18, 18, 0.08)');
        line.setAttribute('stroke-width', '1.2');
      });
      infoCard.classList.remove('active');
    });

    container.appendChild(el);
  });

  renderLines();
  window.addEventListener('resize', renderLines);
}

/* --------------------------------------------------------------------------
   14. Experience Accordion
   -------------------------------------------------------------------------- */
function initExperienceTimeline() {
  const items = document.querySelectorAll('.timeline-item-enhanced');
  items.forEach(item => {
    item.addEventListener('click', () => {
      const isExpanded = item.classList.contains('expanded');
      items.forEach(i => i.classList.remove('expanded'));
      if (!isExpanded) {
        item.classList.add('expanded');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   15. Interactive Certifications Ticker & Grid Layout
   -------------------------------------------------------------------------- */
function initCertificationsTicker() {
  const track = document.getElementById('marquee-track');
  const grid = document.getElementById('certifications-grid');
  if (!track || !grid) return;

  // Render Horizontal Marquee loop
  let marqueeHtml = '';
  for (let repeat = 0; repeat < 4; repeat++) {
    PortfolioData.certifications.forEach((c, idx) => {
      marqueeHtml += `<div class="marquee-item open-c-modal" data-idx="${idx}"><span>&bull;</span>${c.title.toUpperCase()}</div>`;
    });
  }
  track.innerHTML = marqueeHtml;

  // Render Card Grid
  function renderGrid(filter = 'all') {
    const filtered = PortfolioData.certifications.filter(c => filter === 'all' || c.tag === filter);
    grid.innerHTML = filtered.map((c, idx) => `
      <div class="bg-[#FAF9F5] border border-[#121212]/8 p-5 flex flex-col justify-between open-c-modal hover:border-[#C85A32]/40 transition-colors cursor-pointer" data-idx="${PortfolioData.certifications.indexOf(c)}">
        <div>
          <div class="flex justify-between items-center mb-2">
            <span class="font-mono text-[9px] text-[#C85A32] uppercase tracking-wider font-bold">${c.issuer}</span>
            <span class="font-mono text-[9px] text-[#121212] bg-[#F5F2EB] px-2 py-0.5 font-bold">COMPLETED</span>
          </div>
          <h4 class="font-display text-base font-bold text-[#121212] mb-2">${c.title}</h4>
          <p class="text-xs text-[#555555] leading-relaxed">${c.desc}</p>
        </div>
        <div class="mt-4 pt-3 border-t border-[#121212]/5 text-right">
          <span class="font-mono text-[10px] text-[#C85A32] font-semibold">Inspect Credential &rarr;</span>
        </div>
      </div>
    `).join('');

    // Rebind grid element clicks
    grid.querySelectorAll('.open-c-modal').forEach(bindClick);
  }

  function bindClick(el) {
    el.addEventListener('click', () => {
      const idx = parseInt(el.dataset.idx, 10);
      const c = PortfolioData.certifications[idx];
      if (!c) return;

      const modal = document.getElementById('credential-detail-modal');
      if (modal) {
        modal.querySelector('.modal-cert-issuer').textContent = c.issuer.toUpperCase();
        modal.querySelector('.modal-cert-title').textContent = c.title;
        modal.querySelector('.modal-cert-focus').textContent = c.desc;
        modal.querySelector('.modal-cert-status').textContent = 'Completed';
        
        const verifyBtnContainer = modal.querySelector('#cert-verify-link-container');
        if (verifyBtnContainer) {
          // If a real credential url exists, display verify action, otherwise hide
          if (c.url && c.url !== 'https://www.coursera.org/verify/...' && c.url !== 'https://www.netacad.com/verify/...' && c.url !== 'https://www.theforage.com/verify/...' && c.url !== 'https://www.skillsbuild.org/verify/...' && c.url !== 'https://analytics.google.com/verify/...' && c.url !== 'https://tutedude.com/verify/...') {
            verifyBtnContainer.innerHTML = `<a href="${c.url}" target="_blank" rel="noopener" class="mag-btn btn-primary text-xs">VERIFY CREDENTIAL &rarr;</a>`;
          } else {
            verifyBtnContainer.innerHTML = '';
          }
        }

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  }

  // Bind certification filters
  const filters = document.querySelectorAll('#cert-filters button');
  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderGrid(btn.dataset.certFilter);
    });
  });

  renderGrid('all');
  track.querySelectorAll('.open-c-modal').forEach(bindClick);

  // Wheel speed & drag interaction
  const marqueeContainer = document.querySelector('.marquee-container');
  let velocityMultiplier = 1;
  let isDraggingMarquee = false;
  let startX = 0;
  let scrollLeftMarquee = 0;

  marqueeContainer?.addEventListener('wheel', (e) => {
    e.preventDefault();
    velocityMultiplier = e.deltaY > 0 ? 3 : -3;
    gsap.to({ v: velocityMultiplier }, {
      v: 1,
      duration: 1.5,
      onUpdate: function() {
        track.style.animationPlayState = 'paused';
        const shift = this.targets()[0].v * 0.5;
        const currentTransform = new DOMMatrixReadOnly(window.getComputedStyle(track).transform);
        track.style.transform = `translateX(${currentTransform.m41 - shift}px)`;
      },
      onComplete: () => {
        track.style.animationPlayState = 'running';
        track.style.transform = '';
      }
    });
  }, { passive: false });

  marqueeContainer?.addEventListener('mousedown', (e) => {
    isDraggingMarquee = true;
    startX = e.pageX - track.offsetLeft;
    scrollLeftMarquee = new DOMMatrixReadOnly(window.getComputedStyle(track).transform).m41;
    track.style.animationPlayState = 'paused';
  });

  window.addEventListener('mouseup', () => {
    if (isDraggingMarquee) {
      isDraggingMarquee = false;
      track.style.animationPlayState = 'running';
      track.style.transform = '';
    }
  });

  marqueeContainer?.addEventListener('mousemove', (e) => {
    if (!isDraggingMarquee) return;
    const x = e.pageX - track.offsetLeft;
    const walk = (x - startX) * 1.5;
    track.style.transform = `translateX(${scrollLeftMarquee + walk}px)`;
  });
}

/* --------------------------------------------------------------------------
   16. Slide-in Case Study Panels
   -------------------------------------------------------------------------- */
function initCaseStudyPanels() {
  // Bind buttons dynamically
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.open-case-panel-btn');
    if (btn) {
      const panelId = btn.dataset.panel;
      const panel = document.getElementById(`case-study-panel-${panelId}`);
      if (panel) {
        panel.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    }
  });

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.close-case-panel');
    if (btn) {
      const panel = btn.closest('.case-study-panel');
      if (panel) {
        panel.classList.remove('active');
        document.body.style.overflow = '';
      }
    }
  });

  // Reusable modal overlay close buttons
  document.getElementById('close-cert-modal-btn')?.addEventListener('click', () => {
    document.getElementById('credential-detail-modal')?.classList.remove('active');
    document.body.style.overflow = '';
  });

  document.querySelectorAll('.modal-overlay').forEach(m => {
    const closeBtn = m.querySelector('.modal-close-btn');
    const closeFunc = () => {
      m.classList.remove('active');
      document.body.style.overflow = '';
    };
    closeBtn?.addEventListener('click', closeFunc);
    m.addEventListener('click', (e) => {
      if (e.target === m) closeFunc();
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.case-study-panel.active').forEach(p => p.classList.remove('active'));
      document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active'));
      document.body.style.overflow = '';
    }
  });
}

/* --------------------------------------------------------------------------
   17. Resume Preview modal
   -------------------------------------------------------------------------- */
function initResumeModal() {
  const modal = document.getElementById('resume-preview-modal');
  const trigger1 = document.getElementById('btn-view-resume');
  const trigger2 = document.getElementById('btn-footer-resume');

  const open = () => {
    modal?.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  trigger1?.addEventListener('click', open);
  trigger2?.addEventListener('click', open);

  modal?.querySelector('.close-resume-modal-btn')?.addEventListener('click', () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  });
}

/* --------------------------------------------------------------------------
   18. Fuzzy Search Command Palette
   -------------------------------------------------------------------------- */
function initCommandPalette() {
  const palette = document.getElementById('cmd-palette');
  const input = document.getElementById('cmd-search-input');
  const results = document.getElementById('cmd-results-list');
  let selectedIdx = 0;

  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      palette?.classList.add('active');
      input?.focus();
      renderResults('');
    }
    if (e.key === 'Escape') {
      palette?.classList.remove('active');
    }
  });

  input?.addEventListener('input', (e) => {
    renderResults(e.target.value);
  });

  input?.addEventListener('keydown', (e) => {
    const items = results?.querySelectorAll('.cmd-item');
    if (!items || items.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      selectedIdx = (selectedIdx + 1) % items.length;
      updateSelected(items);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      selectedIdx = (selectedIdx - 1 + items.length) % items.length;
      updateSelected(items);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      items[selectedIdx]?.click();
    }
  });

  function updateSelected(items) {
    items.forEach((item, idx) => {
      if (idx === selectedIdx) {
        item.classList.add('selected');
        item.scrollIntoView({ block: 'nearest' });
      } else {
        item.classList.remove('selected');
      }
    });
  }

  function renderResults(query) {
    selectedIdx = 0;
    
    // Fuzzy match on centralized data
    const matched = [];
    
    PortfolioData.projects.forEach(p => {
      if (p.title.toLowerCase().includes(query.toLowerCase())) {
        matched.push({ name: p.title, type: 'PROJECT', action: p.id });
      }
    });

    PortfolioData.experience.forEach(exp => {
      if (exp.org.toLowerCase().includes(query.toLowerCase())) {
        matched.push({ name: exp.org, type: 'EXPERIENCE', action: 'experience' });
      }
    });

    PortfolioData.certifications.forEach(c => {
      if (c.title.toLowerCase().includes(query.toLowerCase())) {
        matched.push({ name: c.title, type: 'CREDENTIAL', action: 'certifications' });
      }
    });

    // Custom items
    const custom = [
      { name: 'Resume file preview', type: 'FILE', action: 'resume' },
      { name: 'Contact Reach Out', type: 'SECTION', action: 'contact' },
      { name: 'Quantifiable metrics grid', type: 'SECTION', action: 'stats' }
    ];

    custom.forEach(item => {
      if (item.name.toLowerCase().includes(query.toLowerCase())) {
        matched.push(item);
      }
    });

    if (results) {
      if (matched.length === 0) {
        results.innerHTML = `<div class="p-4 text-xs text-[#8C8C8C] font-mono text-center">NO MATCHES FOUND</div>`;
        return;
      }

      results.innerHTML = matched.map((item, idx) => `
        <div class="cmd-item cursor-pointer ${idx === 0 ? 'selected' : ''}" data-idx="${idx}">
          <span>${item.name}</span>
          <span class="cmd-badge">${item.type}</span>
        </div>
      `).join('');

      results.querySelectorAll('.cmd-item').forEach(itemEl => {
        itemEl.addEventListener('click', () => {
          const matchedItem = matched[parseInt(itemEl.dataset.idx, 10)];
          palette?.classList.remove('active');
          
          if (matchedItem.action === 'resume') {
            document.getElementById('resume-preview-modal')?.classList.add('active');
            document.body.style.overflow = 'hidden';
          } else if (matchedItem.type === 'PROJECT') {
            const btn = document.querySelector(`.open-case-panel-btn[data-panel="${matchedItem.action}"]`);
            btn?.click();
          } else {
            document.getElementById(matchedItem.action)?.scrollIntoView({ behavior: 'smooth' });
          }
        });
      });
    }
  }
}

/* --------------------------------------------------------------------------
   19. Magnetic hover buttons coordinates
   -------------------------------------------------------------------------- */
function initMagneticCTAs() {
  const btns = document.querySelectorAll('.mag-btn');
  document.addEventListener('mousemove', (e) => {
    btns.forEach(btn => {
      const rect = btn.getBoundingClientRect();
      const bx = rect.left + rect.width / 2;
      const by = rect.top + rect.height / 2;
      const dx = e.clientX - bx;
      const dy = e.clientY - by;
      const dist = Math.hypot(dx, dy);

      if (dist < 80) {
        const factor = (80 - dist) / 80;
        btn.style.transform = `translate(${dx * 0.18 * factor}px, ${dy * 0.18 * factor}px)`;
      } else {
        btn.style.transform = '';
      }
    });
  });
}

/* --------------------------------------------------------------------------
   20. Metric counts up animate on viewport enter
   -------------------------------------------------------------------------- */
function initCountUpAnimations() {
  const counters = document.querySelectorAll('.data-count-up');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.completed) {
        entry.target.dataset.completed = 'true';
        const target = parseInt(entry.target.dataset.target, 10);
        const suffix = entry.target.dataset.suffix || '';
        let count = 0;
        const step = Math.max(1, Math.floor(target / 45));

        const timer = setInterval(() => {
          count += step;
          if (count >= target) {
            count = target;
            clearInterval(timer);
          }
          entry.target.textContent = count.toLocaleString() + suffix;
        }, 25);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

// Re-bind counter load hooks after rendering complete
setTimeout(initCountUpAnimations, 100);

/* --------------------------------------------------------------------------
   21. Accessibility Prefers Reduced Motion & Recruiter view mode
   -------------------------------------------------------------------------- */
function initAccessibilityOverrides() {
  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (mediaQuery.matches) {
    document.body.classList.add('recruiter-mode-active');
  }

  const toggle = document.getElementById('recruiter-toggle');
  toggle?.addEventListener('click', () => {
    const isActive = document.body.classList.toggle('recruiter-mode-active');
    toggle.textContent = isActive ? 'NORMAL VIEW' : 'RECRUITER VIEW';
    
    // Dim grid scroller layouts
    const container = document.getElementById('projects-carousel-container');
    if (isActive) {
      // Clear pin scroll trigger if active in recruiter mode
      ScrollTrigger.getAll().forEach(st => st.disable());
      if (container) {
        container.style.transform = '';
        container.style.width = '100%';
        container.style.flexDirection = 'column';
        document.querySelectorAll('.project-card-robust').forEach(card => {
          card.style.width = '100%';
          card.style.height = 'auto';
          card.style.padding = '24px';
        });
      }
    } else {
      ScrollTrigger.getAll().forEach(st => st.enable());
      if (container) {
        container.style.width = '400vw';
        container.style.flexDirection = 'row';
        document.querySelectorAll('.project-card-robust').forEach(card => {
          card.style.width = '100vw';
          card.style.height = '80vh';
          card.style.padding = '0 8vw';
        });
      }
    }
  });
}
