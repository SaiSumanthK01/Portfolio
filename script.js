(() => {
  const $ = (s) => document.querySelector(s) || document.createElement('i'); // a missing element never crashes the page
  const $$ = (s) => [...document.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* Real technology logos (Devicon). A missing logo simply doesn't show. */
  const ICONS = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/';
  const LOGOS = {
    'Java 8': 'java',
    'Java 11': 'java',
    'Java 8 & 11': 'java',
    'C++17': 'cplusplus',
    'CUDA C++': 'cplusplus',
    Python: 'python',
    CMake: 'cmake',
    Pandas: 'pandas',
    Matplotlib: 'matplotlib',
    JavaScript: 'javascript',
    ReactJS: 'react',
    'Angular 8': 'angular',
    AngularJS: 'angularjs',
    HTML5: 'html5',
    CSS3: 'css3',
    Bootstrap: 'bootstrap',
    jQuery: 'jquery',
    'Spring Boot': 'spring',
    'Spring MVC': 'spring',
    'Spring Data JPA': 'spring',
    Hibernate: 'hibernate',
    NodeJS: 'nodejs',
    Oracle: 'oracle',
    PostgreSQL: 'postgresql',
    MySQL: 'mysql',
    MongoDB: 'mongodb',
    AWS: 'amazonwebservices/amazonwebservices-original-wordmark',
    'AWS EC2': 'amazonwebservices',
    'AWS S3': 'amazonwebservices',
    'AWS RDS': 'amazonwebservices',
    CloudWatch: 'amazonwebservices',
    Azure: 'azure',
    Jenkins: 'jenkins',
    JUnit: 'junit',
    Jest: 'jest/jest-plain',
    Karma: 'karma',
    Jasmine: 'jasmine',
    Cucumber: 'cucumber/cucumber-plain',
    Protractor: 'protractor',
    'Apache Kafka': 'apachekafka',
    Kafka: 'apachekafka',
    RabbitMQ: 'rabbitmq',
    Git: 'git',
    Maven: 'maven',
    Gradle: 'gradle',
    Postman: 'postman',
    'Swagger UI': 'swagger',
    JIRA: 'jira',
    'Apache Tomcat': 'tomcat',
    Mocha: 'mocha',
    Chai: 'chai',
    'Spring Cloud': 'spring',
  };
  const INLINE_LOGOS = {
    AWS: '<svg class="logo" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.2 17.5h11.3a3.5 3.5 0 0 0 .3-7 5.3 5.3 0 0 0-10.2-.8 4 4 0 0 0-1.4 7.8Z"/><path d="M7 21c3.2 1.4 6.8 1.4 10 0"/></svg>',
    Microservices:
      '<svg class="logo" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 6 6 6 6-6M12 12v6"/><circle cx="6" cy="6" r="2.5" fill="#8b5cf6"/><circle cx="18" cy="6" r="2.5" fill="#8b5cf6"/><circle cx="12" cy="12" r="2.5" fill="#8b5cf6"/><circle cx="12" cy="18" r="2.5" fill="#8b5cf6"/></svg>',
  };
  const GENERIC_LOGO =
    '<svg class="logo" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="3"/><path d="M8 10 10 12l-2 2m5 0h3"/></svg>';
  document.addEventListener(
    'error',
    (event) => {
      const image = event.target;
      if (image instanceof HTMLImageElement && image.classList.contains('logo')) {
        image.outerHTML = GENERIC_LOGO;
      }
    },
    true,
  );
  const logo = (name) => {
    if (INLINE_LOGOS[name]) return INLINE_LOGOS[name];
    const f = LOGOS[name];
    if (!f) return GENERIC_LOGO;
    const path = f.includes('/') ? f : `${f}/${f}-original`;
    return `<img class="logo" src="${ICONS}${path}.svg" alt="" loading="lazy" onerror="this.remove()">`;
  };
  const originalLogo = (name) => {
    const f = LOGOS[name];
    if (!f) return logo(name);
    const path = f.includes('/') ? f : `${f}/${f}-original`;
    return `<img class="logo" src="${ICONS}${path}.svg" alt="" loading="lazy">`;
  };
  const tags = (list) =>
    `<div class="tags">${list.map((t) => `<span>${logo(t)}${t}</span>`).join('')}</div>`;
  const projectTags = (list) => {
    const items = list.map((t) => `<span>${logo(t)}${t}</span>`).join('');
    return `<div class="project-techs" role="group" aria-label="Project technologies"><div class="project-tech-track"><div class="tags project-tech-group">${items}</div><div class="tags project-tech-group" aria-hidden="true">${items}</div></div></div>`;
  };
  const projectLink = (label, url) =>
    `<a class="project-link" href="${url}" target="_blank" rel="noopener noreferrer">${label}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg></a>`;

  /* ---------- Data (from resume) ---------- */
  const core = [
    ['code', 'Languages', ['Java 8', 'Java 11', 'JavaScript', 'SQL']],
    ['server', 'Backend', ['Spring Boot', 'Spring MVC', 'Hibernate', 'Spring Data JPA', 'NodeJS']],
    ['monitor', 'Frontend', ['ReactJS', 'Angular 8', 'HTML5', 'CSS3', 'Bootstrap']],
    ['database', 'Databases', ['Oracle', 'PostgreSQL', 'MySQL', 'MongoDB']],
    ['cloud', 'Cloud & DevOps', ['AWS', 'Azure', 'Jenkins', 'Git']],
    ['flask', 'Messaging & Testing', ['Kafka', 'RabbitMQ', 'JUnit', 'Jest']],
  ];
  // Everything else from the resume scrolls past in one row
  const more = [
    'Struts',
    'JPA',
    'jQuery',
    'AngularJS',
    'Ajax',
    'REST',
    'SOAP',
    'Spring Cloud',
    'OAuth2',
    'JWT',
    'Swagger UI',
    'Postman',
    'Maven',
    'Gradle',
    'Ant',
    'ActiveMQ',
    'Mockito',
    'Karma',
    'Jasmine',
    'Cucumber',
    'Citrus',
    'Protractor',
    'Mocha',
    'Chai',
    'CloudWatch',
    'Apache Tomcat',
    'WebLogic',
    'Log4j',
    'SLF4J',
    'SVN',
    'JIRA',
    'Rally',
    'TFS',
    'SOAP UI',
    'Spring JDBC',
  ];

  const projects = [
    [
      '',
      'CUDA Vector Benchmark',
      '',
      'Benchmarks CPU and CUDA GPU vector addition, measuring runtime, memory-transfer overhead, speedup, and GPU memory bandwidth.',
      ['C++17', 'CUDA C++', 'Python', 'CMake', 'Pandas', 'Matplotlib', 'GPU Programming', 'Parallel Computing'],
      'github-cover-animated.gif',
      'https://github.com/SaiSumanthK01/CUDA-Vector-Benchmark',
      'https://github.com/SaiSumanthK01/CUDA-Vector-Benchmark/blob/main/results/RESULTS.md',
      'Code',
    ],
    [
      '',
      'Banking Transaction System',
      '',
      'A secure banking solution supporting transaction processing, loan origination, customer onboarding, and live account updates.',
      ['Spring Boot', 'Angular 8', 'Oracle', 'RabbitMQ', 'Azure'],
      'banking-transaction-cover.png',
      'https://github.com/SaiSumanthK01',
      '',
      'GitHub profile',
    ],
    [
      '',
      'Retail Inventory Management',
      '',
      'A monolithic inventory platform with product catalog, order management, persistence, testing, and production logging.',
      ['Spring MVC', 'AngularJS', 'MySQL', 'Hibernate', 'Log4j'],
      'retail-inventory-cover.png',
      'https://github.com/SaiSumanthK01',
      '',
      'GitHub profile',
    ],
  ];

  const jobs = [
    [
      'Senior Software Engineer',
      'CVS Health',
      'Woonsocket, RI',
      'Sep 2024 – Present',
      'Architected a microservices-based healthcare claim processing platform, reducing processing time by 30%.',
      [
        'Developed REST APIs for member enrollment and prescription management with Spring Data JPA and PostgreSQL.',
        'Integrated Kafka event streaming and secured microservices with OAuth2 and JWT.',
        'Automated Jenkins CI/CD deployments to AWS EC2 and S3 and built ReactJS claim-tracking interfaces.',
      ],
      ['Spring Boot', 'ReactJS', 'Kafka', 'PostgreSQL', 'AWS', 'Jenkins'],
    ],
    [
      'Software Development Engineer',
      'Truist Financial',
      'Charlotte, NC',
      'Nov 2021 – Jul 2023',
      'Engineered a secure banking transaction system using Spring Boot, Hibernate, and Oracle.',
      [
        'Developed REST services supporting loan origination and customer onboarding.',
        'Built Angular 8 interfaces and implemented RabbitMQ for reliable inter-service communication.',
        'Optimized SQL and Hibernate mappings, improving transaction processing performance by 25%.',
      ],
      ['Spring Boot', 'Angular 8', 'RabbitMQ', 'Oracle', 'Azure', 'Gradle'],
    ],
    [
      'Junior Software Engineer',
      'Fred Meyer',
      'Portland, OR',
      'Sep 2020 – Oct 2021',
      'Developed a retail inventory management system using Spring MVC architecture.',
      [
        'Implemented REST services for product catalog and order management modules.',
        'Integrated Hibernate with MySQL and built interfaces with AngularJS, HTML5, CSS3, and Bootstrap.',
        'Automated builds with Ant and SVN and added JUnit and Mockito test coverage.',
      ],
      ['Spring MVC', 'AngularJS', 'MySQL', 'Hibernate', 'JUnit', 'Ant'],
    ],
  ];

  /* ---------- Render ---------- */
  const topSkills = [
    'Java 8',
    'Java 11',
    'Spring Boot',
    'ReactJS',
    'Microservices',
    'AWS',
    'Kafka',
    'PostgreSQL',
    'Angular 8',
    'JavaScript',
    'Hibernate',
  ];
  const projectSkills = [
    'C++17',
    'CUDA C++',
    'Python',
    'CMake',
    'Pandas',
    'Matplotlib',
    'GPU Programming',
    'Parallel Computing',
  ];
  const skillNames = [
    ...new Set([...topSkills, ...core.flatMap(([, , list]) => list), ...projectSkills, ...more]),
  ];
  $('#marquee').innerHTML =
    `<div class="marquee-track">${[...skillNames, ...skillNames].map((t) => `<span>${logo(t)}${t}</span>`).join('')}</div>`;
  const staticSkills = [
    'Java 8 & 11',
    'Spring Boot',
    'ReactJS',
    'AWS',
    'Kafka',
    'PostgreSQL',
    'Angular 8',
    'JavaScript',
    'Hibernate',
    'Azure',
    'Jenkins',
    'Oracle',
    'MySQL',
    'Python',
  ];
  $('#topSkills').innerHTML = staticSkills
    .map((skill) => `<div class="skills-grid-item" role="listitem">${originalLogo(skill)}<span>${skill}</span></div>`)
    .join('');

  $('#projectList').innerHTML = projects
    .map(
      ([metric, title, co, text, tech, image, codeUrl, demoUrl, codeLabel]) =>
        `<article class="card project${image ? ' project-featured' : ''}">${image ? `<img class="project-banner" src="${image}" alt="${title} project cover" loading="lazy">` : `<div class="metric">${metric}</div>`}<div class="body">${image && metric ? `<small class="project-category">${metric}</small>` : ''}${co ? `<small>${co}</small>` : ''}<h3>${title}</h3><p>${text}</p>${projectTags(tech)}<div class="project-links">${codeUrl ? projectLink(codeLabel, codeUrl) : ''}${demoUrl ? projectLink('Live Demo', demoUrl) : ''}</div></div></article>`,
    )
    .join('');

  $('#timeline').innerHTML = jobs
    .map(
      ([role, co, loc, dates, sum, bullets, tech]) =>
        `<article class="card job"><div class="job-top"><div><small>${co} · ${loc}</small><h3>${role}</h3></div><time>${dates}</time></div><p>${sum}</p><ul>${bullets.map((b) => `<li>${b}</li>`).join('')}</ul>${tags(tech)}</article>`,
    )
    .join('');

  /* ---------- Single-page navigation ---------- */
  const nav = $('#nav');
  const menuBtn = $('#menuBtn');
  const links = $$('[data-nav]');
  const setMenu = (open) => {
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.textContent = open ? '✕' : '☰';
  };
  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  links.forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => e.key === 'Escape' && setMenu(false));

  // Highlight the menu item of the section currently on screen
  const spy = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => {
          const on = a.hash === '#' + en.target.id;
          a.classList.toggle('active', on);
          on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
        });
      }),
    { rootMargin: '-45% 0px -50% 0px' },
  );
  $$('main .view').forEach((s) => spy.observe(s));

  // YouTube-style progress bar at the top = scroll progress
  const topbar = $('#topbar');
  const header = $('.site-header');
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    topbar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + '%';
    header.classList.toggle('scrolled', scrollY > 8);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Typing effect ---------- */
  const typed = $('#typed');
  const words = [
    'Java Full Stack Developer',
    'Java Developer',
    'Software Developer',
    'Software Engineer',
    'Full Stack Developer',
    'Backend Developer',
    'Web Developer',
  ];
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    typed.textContent = words[0];
  } else {
    let w = 0,
      c = 0,
      del = false;
    (function tick() {
      const word = words[w];
      c += del ? -1 : 1;
      typed.textContent = word.slice(0, c);
      let wait = del ? 35 : 75;
      if (!del && c === word.length) {
        del = true;
        wait = 1700;
      } else if (del && c === 0) {
        del = false;
        w = (w + 1) % words.length;
        wait = 350;
      }
      setTimeout(tick, wait);
    })();
  }

  /* ---------- Contact form (Formspree) ---------- */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    const formStatus = document.getElementById('form-status');
    const submitButton = document.getElementById('submit-btn');
    contactForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      submitButton.disabled = true;
      submitButton.textContent = 'Sending...';
      formStatus.textContent = '';
      delete formStatus.dataset.state;

      try {
        const response = await fetch('https://formspree.io/f/xeagwrqd', {
          method: 'POST',
          body: new FormData(contactForm),
          headers: { Accept: 'application/json' },
        });

        if (!response.ok) {
          formStatus.dataset.state = 'error';
          formStatus.textContent = 'Unable to send. Please try again.';
          return;
        }

        contactForm.reset();
        formStatus.dataset.state = 'success';
        formStatus.textContent =
          "Your message has been sent successfully! Thank you for reaching out. I'll get back to you soon.";
      } catch (error) {
        console.error('Formspree submission failed:', error);
        formStatus.dataset.state = 'error';
        formStatus.textContent = 'Network error. Please check your connection and try again.';
      } finally {
        submitButton.disabled = false;
        submitButton.textContent = 'Send Message';
      }
    });
    contactForm.addEventListener('input', () => {
      formStatus.textContent = '';
      delete formStatus.dataset.state;
    });
  }

  /* ---------- Theme (dark / light) ---------- */
  const root = document.documentElement;
  const themeBtn = $('#themeBtn');
  const applyTheme = (theme) => {
    root.dataset.theme = theme;
    themeBtn.setAttribute(
      'aria-label',
      theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode',
    );
    themeBtn.setAttribute('aria-pressed', String(theme === 'light'));
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {}
  };
  applyTheme(root.dataset.theme === 'light' ? 'light' : 'dark');
  themeBtn.addEventListener('click', () =>
    applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'),
  );

  /* ---------- Scroll reveal ---------- */
  const reveal = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        reveal.unobserve(en.target);
      }),
    { threshold: 0.12 },
  );
  $$('.heading, .card:not(.code), .contact-item').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.setProperty('--d', (i % 3) * 90 + 'ms');
    reveal.observe(el);
  });

  /* ---------- Count-up numbers ---------- */
  const counter = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        counter.unobserve(en.target);
        const el = en.target;
        const end = +el.dataset.count;
        const suffix = el.dataset.suffix || '';
        if (calm) return (el.textContent = end + suffix);
        const t0 = performance.now();
        (function step(t) {
          const p = Math.min((t - t0) / 1200, 1);
          el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suffix;
          if (p < 1) requestAnimationFrame(step);
        })(t0);
      }),
    { threshold: 0.6 },
  );
  $$('[data-count]').forEach((el) => counter.observe(el));

  /* ---------- Hero: code that types itself, plus mouse parallax ---------- */
  const CODE = `public class Developer {
  String name = "Sai Sumanth K";
  String role = "Senior Software Engineer";
  String[] stack = {"Java", "Spring Boot", "React", "AWS"};

  void build() {
    create("impact");
  }
}`;
  const codeOut = $('#codeOut');
  const codeStatus = $('#codeStatus');
  const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const highlight = (s) =>
    escapeHtml(s).replace(
      /("[^"\n]*"?)|\b(public|class|void)\b|\b(Developer|String)\b/g,
      (m, str, kw) =>
        str
          ? `<span class="g">${m}</span>`
          : kw
            ? `<span class="p">${m}</span>`
            : `<span class="b">${m}</span>`,
    );
  let typedChars = 0;
  const typeCode = () => {
    typedChars++;
    codeOut.innerHTML = highlight(CODE.slice(0, typedChars)) + '<i class="caret"></i>';
    if (typedChars < CODE.length) {
      return setTimeout(typeCode, CODE[typedChars - 1] === '\n' ? 280 : 35 + Math.random() * 50);
    }
    codeStatus.textContent = '✓ Ready to build';
    setTimeout(() => {
      typedChars = 0;
      codeOut.innerHTML = '<i class="caret"></i>';
      codeStatus.textContent = '● Typing…';
      setTimeout(typeCode, 700);
    }, 3200);
  };
  const startHero = () => {
    if (calm) {
      codeOut.innerHTML = highlight(CODE);
      codeStatus.textContent = '✓ Ready to build';
    } else typeCode();
  };

  /* ---------- Hero starts typing once the page has opened (see loader.js) ---------- */
  $$('.hero-copy > *').forEach((el, i) => el.style.setProperty('--i', i));
  document.addEventListener('loader:open', startHero);
})();
