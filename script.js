/* =========================================================
   1. PRELOADER SEQUENCE
   ========================================================= */
let pct = 0;
const pctEl = document.getElementById("loader-percent");
const barEl = document.getElementById("loader-bar");
const loaderEl = document.getElementById("preloader");

const loaderTimer = setInterval(() => {
  try {
    pct += Math.floor(Math.random() * 16) + 10;
    if (pct >= 100) {
      pct = 100;
      clearInterval(loaderTimer);
      setTimeout(() => {
        if (loaderEl) loaderEl.classList.add("hidden-loader");
      }, 250);
    }
    if (pctEl) pctEl.textContent = String(pct).padStart(2, "0");
    if (barEl) barEl.style.width = pct + "%";
  } catch (err) {
    clearInterval(loaderTimer);
    if (loaderEl) loaderEl.classList.add("hidden-loader");
  }
}, 45);

/* =========================================================
   2. DYNAMIC NAVBAR SCROLL SPY & MOBILE MENU DRAWER
   ========================================================= */
const navLinks = document.querySelectorAll(
  "#navbar-links a, #mobile-navbar-links a",
);
const sections = document.querySelectorAll("section[id]");
let isManualScrolling = false;
let scrollTimeout = null;

function toggleMobileMenu(forceClose = false) {
  const btn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  if (!btn || !drawer) return;
  const shouldOpen = forceClose ? false : !drawer.classList.contains("open");
  drawer.classList.toggle("open", shouldOpen);
  btn.classList.toggle("open", shouldOpen);
  btn.setAttribute("aria-expanded", String(shouldOpen));
}

window.addEventListener("resize", () => {
  if (window.innerWidth > 768) {
    toggleMobileMenu(true);
  }
});

document.addEventListener("click", (e) => {
  const drawer = document.getElementById("mobile-drawer");
  const btn = document.getElementById("mobile-menu-btn");
  if (!drawer || !btn || !drawer.classList.contains("open")) return;
  if (!drawer.contains(e.target) && !btn.contains(e.target)) {
    toggleMobileMenu(true);
  }
});

function setActiveNav(id) {
  navLinks.forEach((link) => {
    if (link.getAttribute("href") === "#" + id) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    const targetId = link.getAttribute("href").replace("#", "");
    setActiveNav(targetId);
    toggleMobileMenu(true);
    isManualScrolling = true;
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
      isManualScrolling = false;
    }, 850);
  });
});

window.addEventListener(
  "scroll",
  () => {
    if (isManualScrolling) return;
    let currentId = "home";
    const scrollPos = window.scrollY + 180;
    sections.forEach((sec) => {
      if (scrollPos >= sec.offsetTop) {
        currentId = sec.getAttribute("id");
      }
    });
    if (
      window.innerHeight + window.scrollY >=
      document.body.offsetHeight - 40
    ) {
      currentId = "contact";
    }
    setActiveNav(currentId);
  },
  { passive: true },
);

/* =========================================================
   3. FLOATING CRIMSON EMBERS PARTICLE CANVAS (SINGLE LOOP)
   ========================================================= */
const canvas = document.getElementById("ember-canvas");
const ctx = canvas ? canvas.getContext("2d") : null;
let embers = [];

function resizeCanvas() {
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

if (canvas && ctx) {
  const count = window.innerWidth < 768 ? 35 : 65;
  for (let i = 0; i < count; i++) {
    embers.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2.1 + 0.6,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -(Math.random() * 0.65 + 0.2),
      alpha: Math.random() * 0.75 + 0.2,
    });
  }

  let embersStarted = false;

  function animateEmbers() {
    try {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      embers.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }
        if (p.x < -10) p.x = canvas.width + 10;
        if (p.x > canvas.width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 30, 56, ${p.alpha})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = "#ff1e38";
        ctx.fill();
      });
    } catch (err) {
      // Ignore canvas rendering errors on restricted frames
    }
    requestAnimationFrame(animateEmbers);
  }

  function startEmbersOnce() {
    if (!embersStarted) {
      embersStarted = true;
      animateEmbers();
    }
  }

  if (document.readyState === "complete") {
    startEmbersOnce();
  } else {
    window.addEventListener("load", startEmbersOnce, { once: true });
    setTimeout(startEmbersOnce, 80);
  }
}

/* =========================================================
   4. 3D MOUSE TILT FOR HERO HUD & LANYARD ID BADGE (DESKTOP)
   ========================================================= */
const supportsFinePointer =
  window.matchMedia &&
  window.matchMedia("(hover: hover) and (pointer: fine)").matches;

const hudCard = document.getElementById("hero-hud-card");
if (hudCard && supportsFinePointer) {
  hudCard.addEventListener("mousemove", (e) => {
    const rect = hudCard.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    hudCard.style.transform = `rotateY(${x * 18}deg) rotateX(${-y * 18}deg) scale(1.02)`;
  });
  hudCard.addEventListener("mouseleave", () => {
    hudCard.style.transform = "rotateY(0deg) rotateX(0deg) scale(1)";
  });
}

const lanyardCard = document.getElementById("lanyard-card");
if (lanyardCard && supportsFinePointer) {
  lanyardCard.addEventListener("mousemove", (e) => {
    const rect = lanyardCard.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    lanyardCard.style.animation = "none";
    lanyardCard.style.transform = `rotateY(${x * 22}deg) rotateX(${-y * 22}deg)`;
  });
  lanyardCard.addEventListener("mouseleave", () => {
    lanyardCard.style.animation = "lanyardSway 5s ease-in-out infinite";
    lanyardCard.style.transform = "";
  });
}

/* =========================================================
   5. CUSTOM PHOTO UPLOAD HANDLER
   ========================================================= */
try {
  const savedPhoto = localStorage.getItem("sumit_portfolio_photo");
  if (savedPhoto) {
    const heroImg = document.getElementById("hero-profile-img");
    const badgeImg = document.getElementById("badge-profile-img");
    if (heroImg) heroImg.src = savedPhoto;
    if (badgeImg) badgeImg.src = savedPhoto;
  }
} catch (err) {
  // Storage unavailable in sandboxed preview
}

function handlePhotoUpload(event) {
  try {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (e) {
      const dataUrl = e.target.result;
      const heroImg = document.getElementById("hero-profile-img");
      const badgeImg = document.getElementById("badge-profile-img");
      if (heroImg) heroImg.src = dataUrl;
      if (badgeImg) badgeImg.src = dataUrl;
      try {
        localStorage.setItem("sumit_portfolio_photo", dataUrl);
      } catch (storageErr) {
        // Ignore quota errors
      }
    };
    reader.readAsDataURL(file);
  } catch (err) {
    // Ignore file reader errors
  }
}

/* =========================================================
   6. 3D SCROLL REVEAL FOR PROJECT CARDS
   ========================================================= */
const revealCards = document.querySelectorAll(".reveal-3d");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, idx) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add("visible"), idx * 70);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 },
  );
  revealCards.forEach((card) => observer.observe(card));
} else {
  revealCards.forEach((card) => card.classList.add("visible"));
}

/* =========================================================
   7. PROJECT DETAILS MODAL DATA & CONTROLS
   ========================================================= */
const projectsData = [
  {
    category: "PERSONAL PROJECT",
    title: "Personal Portfolio Website",
    role: "Role: Frontend Developer • Deployed on Vercel",
    desc: "Designed and developed a responsive personal portfolio website to showcase skills, internship experience, and academic achievements.",
    highlights: [
      "Built Home, About, Skills, Projects, Experience, and Contact sections with smooth navigation.",
      "Added interactive features including a light/dark theme toggle, one-click copy-email button, and contact form.",
      "Deployed on Vercel for fast, publicly accessible, mobile-friendly performance.",
    ],
    tags: ["HTML", "CSS", "JavaScript", "Responsive Web Design", "Vercel"],
  },
  {
    category: "ONLINE LEARNING PLATFORM",
    title: "SANTU — Online Learning Platform",
    role: "Role: Frontend Developer",
    desc: "Developed a fully responsive online education platform user dashboard using HTML, CSS, JavaScript, and Bootstrap.",
    highlights: [
      "Implemented modern UI/UX design principles for a clean, student-friendly interface.",
      "Integrated user profile, course listings, sidebar navigation, and course progress tracking.",
      "Utilized Bootstrap grid and utilities for consistent cross-device responsiveness.",
    ],
    tags: ["HTML", "CSS", "JavaScript", "Bootstrap", "Responsive Design"],
  },
  {
    category: "CLIENT LIVE SITE • INTERNSHIP",
    title: "Athlestack.com",
    role: "Role: Web Developer Intern @ Softication Technology Pvt. Ltd.",
    desc: "Contributed to front-end development of a live sports and athletic web platform during a 3-month internship.",
    highlights: [
      "Engineered responsive page layouts using clean HTML5, CSS3, and JavaScript.",
      "Enhanced visual hierarchy and mobile usability across athletic program pages.",
      "Collaborated with the engineering team to deliver production-ready UI updates.",
    ],
    tags: ["HTML", "CSS", "JavaScript", "UI/UX", "Live Production"],
  },
  {
    category: "HEALTHCARE WEB • INTERNSHIP",
    title: "Blueclaws-health.com",
    role: "Role: Web Developer Intern @ Softication Technology Pvt. Ltd.",
    desc: "Front-end implementation for a healthcare solutions website focused on clarity, trust, and accessibility.",
    highlights: [
      "Built responsive service cards and structured healthcare information sections.",
      "Improved cross-browser rendering and mobile navigation responsiveness.",
    ],
    tags: ["HTML", "CSS", "JavaScript", "Responsive UI"],
  },
  {
    category: "CORPORATE RESEARCH • INTERNSHIP",
    title: "Alzainresearchgroup.com",
    role: "Role: Web Developer Intern @ Softication Technology Pvt. Ltd.",
    desc: "Developed clean front-end layouts for a corporate research and advisory organization.",
    highlights: [
      "Structured corporate sections, research highlights, and responsive navigation.",
      "Optimized CSS styling for consistent typography and spacing.",
    ],
    tags: ["HTML", "CSS", "JavaScript", "Frontend"],
  },
  {
    category: "INTERIOR DESIGN • INTERNSHIP",
    title: "Tneinterior.in",
    role: "Role: Web Developer Intern @ Softication Technology Pvt. Ltd.",
    desc: "Built responsive showcase layouts for an interior design and architecture studio.",
    highlights: [
      "Created responsive portfolio galleries for residential and commercial interior projects.",
      "Refined UI interactions and mobile layout alignment.",
    ],
    tags: ["HTML", "CSS", "JavaScript", "UI Design"],
  },
];

function openProjectModal(index) {
  const p = projectsData[index];
  if (!p) return;
  document.getElementById("modal-category").textContent = p.category;
  document.getElementById("modal-title").textContent = p.title;
  document.getElementById("modal-role").textContent = p.role;
  document.getElementById("modal-desc").textContent = p.desc;
  document.getElementById("modal-highlights").innerHTML = p.highlights
    .map((h) => `<li>${h}</li>`)
    .join("");
  document.getElementById("modal-tags").innerHTML = p.tags
    .map((t) => `<span class="project-tag">${t}</span>`)
    .join("");
  document.getElementById("project-modal").classList.add("open");
}

function closeProjectModal() {
  const modal = document.getElementById("project-modal");
  if (modal) modal.classList.remove("open");
}

/* =========================================================
   8. EMBEDDED RESUME GENERATOR, VIEWER & DOWNLOAD
   ========================================================= */
function generateResumeBlobUrl() {
  const resumeLines = [
    { text: "SUMIT KUMAR RANA", bold: true, size: 15, spaceBefore: 0 },
    {
      text: "Greater Noida West, Uttar Pradesh 201301",
      bold: false,
      size: 9.5,
      spaceBefore: 14,
    },
    {
      text: "sumitkrana.cs@gmail.com | 8434753772 | LinkedIn: linkedin.com/in/sumit-kumar-rana-03b932279 | GitHub: github.com/sumitkrana",
      bold: false,
      size: 8.8,
      spaceBefore: 12,
    },

    { text: "SUMMARY", bold: true, size: 10.5, spaceBefore: 17, divider: true },
    {
      text: "Motivated Frontend Web Developer fresher with a solid grasp of HTML, CSS, JavaScript, and React basics, along with",
      bold: false,
      size: 9.2,
      spaceBefore: 13,
    },
    {
      text: "Python fundamentals. Seeking a Frontend Web Developer role to build responsive, user-friendly websites and learn industry",
      bold: false,
      size: 9.2,
      spaceBefore: 11.5,
    },
    {
      text: "best practices. Committed to writing clean code, solving problems efficiently, and continuously improving through hands-on",
      bold: false,
      size: 9.2,
      spaceBefore: 11.5,
    },
    { text: "experience.", bold: false, size: 9.2, spaceBefore: 11.5 },

    { text: "SKILLS", bold: true, size: 10.5, spaceBefore: 16, divider: true },
    {
      text: "Web Technology: HTML, CSS, Responsive Web Design",
      bold: false,
      size: 9.2,
      spaceBefore: 13,
    },
    {
      text: "Programming Languages: JavaScript, Python Basic, React Basic",
      bold: false,
      size: 9.2,
      spaceBefore: 11.5,
    },
    {
      text: "Developer Tools: GitHub, VS Code, Vercel",
      bold: false,
      size: 9.2,
      spaceBefore: 11.5,
    },
    {
      text: "Soft Skills: Creative, Problem-Solving  |  Operating Systems: Windows, Linux",
      bold: false,
      size: 9.2,
      spaceBefore: 11.5,
    },

    {
      text: "EDUCATION",
      bold: true,
      size: 10.5,
      spaceBefore: 16,
      divider: true,
    },
    {
      text: "Pursuing | AMITY ONLINE UNIVERSITY",
      bold: true,
      size: 9.2,
      spaceBefore: 13,
    },
    {
      text: "Master of Computer Applications (MCA)",
      bold: false,
      size: 9.2,
      spaceBefore: 11.5,
    },
    {
      text: "2022 - 2025 (Completed) | SUNDERDEEP COLLEGE OF MANAGEMENT & TECHNOLOGY (Aff. CCS University)",
      bold: true,
      size: 9.2,
      spaceBefore: 13,
    },
    {
      text: "Bachelor of Computer Applications (BCA)",
      bold: false,
      size: 9.2,
      spaceBefore: 11.5,
    },
    {
      text: "Secured the top rank at SDCMT Tech Fest, demonstrating exceptional technical skills and innovative problem-solving abilities.",
      bold: false,
      size: 9.2,
      spaceBefore: 11.5,
    },

    {
      text: "PROFESSIONAL EXPERIENCE: INTERNSHIP",
      bold: true,
      size: 10.5,
      spaceBefore: 16,
      divider: true,
    },
    {
      text: "SOFTICATION TECHNOLOGY PVT. LTD.  |  Web Developer (16th Jan 2025 - 16th April 2025)",
      bold: true,
      size: 9.2,
      spaceBefore: 13,
    },
    {
      text: "Worked on multiple websites including Athlestack.com, Blueclaws-health.com, Alzainresearchgroup.com, and",
      bold: false,
      size: 9.2,
      spaceBefore: 11.5,
    },
    {
      text: "Tneinterior.in, focusing on front-end development using HTML, CSS, and JavaScript. Assisted in creating responsive",
      bold: false,
      size: 9.2,
      spaceBefore: 11.5,
    },
    {
      text: "designs, improving UI/UX, and collaborating with the team to deliver functional, user-friendly web solutions.",
      bold: false,
      size: 9.2,
      spaceBefore: 11.5,
    },

    {
      text: "PROJECTS",
      bold: true,
      size: 10.5,
      spaceBefore: 16,
      divider: true,
    },
    {
      text: "Personal Portfolio Website (Live Link) - Role: Frontend Developer",
      bold: true,
      size: 9.2,
      spaceBefore: 13,
    },
    {
      text: "Tech: HTML, CSS, JavaScript, Responsive Web Design, Vercel",
      bold: false,
      size: 9.0,
      spaceBefore: 11,
    },
    {
      text: "- Designed and developed a responsive personal portfolio website to showcase skills, internship experience, and achievements.",
      bold: false,
      size: 9.0,
      spaceBefore: 11,
    },
    {
      text: "- Built Home, About, Skills, Projects, Experience, and Contact sections with smooth navigation and a clean, modern UI.",
      bold: false,
      size: 9.0,
      spaceBefore: 11,
    },
    {
      text: "- Added interactive features such as light/dark theme toggle, copy-email button, and contact form; deployed on Vercel.",
      bold: false,
      size: 9.0,
      spaceBefore: 11,
    },

    {
      text: "SANTU - Online Learning Platform (Live Link) - Role: Frontend Developer",
      bold: true,
      size: 9.2,
      spaceBefore: 14,
    },
    {
      text: "Tech: HTML, CSS, JavaScript, Bootstrap, Responsive Web Design",
      bold: false,
      size: 9.0,
      spaceBefore: 11,
    },
    {
      text: "- Developed a fully responsive online education platform user dashboard using HTML, CSS, and JavaScript.",
      bold: false,
      size: 9.0,
      spaceBefore: 11,
    },
    {
      text: "- Implemented modern UI/UX design principles with user profile, course listings, sidebar navigation, and progress tracking.",
      bold: false,
      size: 9.0,
      spaceBefore: 11,
    },
    {
      text: "- Utilized Bootstrap to ensure cross-device responsiveness and visual consistency.",
      bold: false,
      size: 9.0,
      spaceBefore: 11,
    },

    {
      text: "ACHIEVEMENT",
      bold: true,
      size: 10.5,
      spaceBefore: 16,
      divider: true,
    },
    {
      text: "SANSKAR PUBLIC SCHOOL: An accomplished Kabaddi and Cricket player at the inter-school level.",
      bold: false,
      size: 9.2,
      spaceBefore: 13,
    },
    {
      text: "SDCMT TECH FEST: Achieved the top rank among competitors.",
      bold: false,
      size: 9.2,
      spaceBefore: 11.5,
    },

    {
      text: "DECLARATION",
      bold: true,
      size: 10.5,
      spaceBefore: 16,
      divider: true,
    },
    {
      text: "I hereby certify that the information provided above is true and accurate to the best of my knowledge.",
      bold: false,
      size: 9.2,
      spaceBefore: 13,
    },
  ];

  let currentY = 758;
  let streamOps = [];

  resumeLines.forEach((item) => {
    currentY -= item.spaceBefore;
    const safeText = item.text
      .replace(/\\/g, "\\\\")
      .replace(/\(/g, "\\(")
      .replace(/\)/g, "\\)");
    const fontTag = item.bold ? "/F2" : "/F1";

    streamOps.push("BT");
    streamOps.push(`${fontTag} ${item.size} Tf`);
    streamOps.push(`45 ${currentY.toFixed(1)} Td`);
    streamOps.push(`(${safeText}) Tj`);
    streamOps.push("ET");

    if (item.divider) {
      const lineY = currentY - 3.5;
      streamOps.push(
        `0.4 w 45 ${lineY.toFixed(1)} m 567 ${lineY.toFixed(1)} l S`,
      );
    }
  });

  const contentStream = streamOps.join("\n");

  const objects = [
    "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj",
    "2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj",
    "3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >> endobj",
    "4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj",
    "5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> endobj",
    `6 0 obj << /Length ${contentStream.length} >> stream\n${contentStream}\nendstream endobj`,
  ];

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((obj) => {
    offsets.push(pdf.length);
    pdf += obj + "\n";
  });
  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    pdf += String(offsets[i]).padStart(10, "0") + " 00000 n \n";
  }
  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  const blob = new Blob([pdf], { type: "application/pdf" });
  return URL.createObjectURL(blob);
}

let resumeBlobUrl = null;

function getResumeUrl() {
  if (!resumeBlobUrl) {
    resumeBlobUrl = generateResumeBlobUrl();
  }
  return resumeBlobUrl;
}

function openResumeModal() {
  try {
    const frame = document.getElementById("resume-pdf-frame");
    if (frame) {
      frame.src = getResumeUrl() + "#toolbar=0&navpanes=0";
    }
    const modal = document.getElementById("resume-modal");
    if (modal) modal.classList.add("open");
  } catch (err) {
    openResumeInNewTab();
  }
}

function closeResumeModal() {
  const modal = document.getElementById("resume-modal");
  if (modal) modal.classList.remove("open");
}

function downloadResumePDF() {
  try {
    const link = document.createElement("a");
    link.href = getResumeUrl();
    link.download = "Sumit_Kumar_Rana_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (err) {
    window.open(getResumeUrl(), "_blank");
  }
}

function openResumeInNewTab() {
  window.open(getResumeUrl(), "_blank", "noopener,noreferrer");
}

/* =========================================================
   9. CLIPBOARD COPY & CONTACT FORM SUBMISSION
   ========================================================= */
function copyText(text, btn) {
  let copied = false;
  try {
    const tempInput = document.createElement("textarea");
    tempInput.value = text;
    tempInput.setAttribute("readonly", "");
    tempInput.style.position = "absolute";
    tempInput.style.left = "-9999px";
    document.body.appendChild(tempInput);
    tempInput.select();
    copied = document.execCommand("copy");
    document.body.removeChild(tempInput);
  } catch (err) {
    copied = false;
  }

  if (!copied && navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).catch(() => {});
  }

  if (btn) {
    const orig = btn.textContent;
    btn.textContent = "COPIED!";
    setTimeout(() => {
      btn.textContent = orig;
    }, 1600);
  }
}

function handleContactSubmit(e) {
  e.preventDefault();
  const statusEl = document.getElementById("form-status");
  if (statusEl) {
    statusEl.style.display = "block";
  }
  e.target.reset();
}

/* =========================================================
   10. INTERACTIVE SKILL HOVER & MOBILE TAP HUD TOOLTIP
   ========================================================= */
(function initSkillTooltips() {
  const skillPills = document.querySelectorAll(".skill-pill[data-desc]");
  if (!skillPills.length) return;

  const tooltip = document.createElement("div");
  tooltip.className = "skill-tooltip-hud";
  tooltip.setAttribute("role", "tooltip");
  tooltip.innerHTML =
    '<div class="skill-tooltip-title"></div><div class="skill-tooltip-desc"></div>';
  document.body.appendChild(tooltip);

  const titleEl = tooltip.querySelector(".skill-tooltip-title");
  const descEl = tooltip.querySelector(".skill-tooltip-desc");
  let activePill = null;

  function positionTooltip(anchorRect, clientX, clientY) {
    const pad = 12;
    const width = tooltip.offsetWidth || 260;
    const height = tooltip.offsetHeight || 80;

    let left =
      typeof clientX === "number"
        ? clientX + 12
        : anchorRect.left + anchorRect.width / 2 - width / 2;
    let top =
      typeof clientY === "number"
        ? clientY - height - 12
        : anchorRect.top - height - 10;

    if (left + width > window.innerWidth - pad) {
      left = window.innerWidth - width - pad;
    }
    if (left < pad) left = pad;

    if (top < pad + 56) {
      top = Math.min(window.innerHeight - height - pad, anchorRect.bottom + 10);
    }
    if (top < pad) top = pad;

    tooltip.style.left = Math.round(left) + "px";
    tooltip.style.top = Math.round(top) + "px";
  }

  function showTooltip(pill, clientX, clientY) {
    if (activePill && activePill !== pill) {
      activePill.classList.remove("active-pill");
    }
    activePill = pill;
    pill.classList.add("active-pill");

    titleEl.textContent =
      "// " + (pill.dataset.skill || pill.textContent.trim());
    descEl.textContent = pill.dataset.desc || "";
    tooltip.classList.add("visible");

    const rect = pill.getBoundingClientRect();
    positionTooltip(rect, clientX, clientY);
  }

  function hideTooltip() {
    tooltip.classList.remove("visible");
    if (activePill) {
      activePill.classList.remove("active-pill");
      activePill = null;
    }
  }

  skillPills.forEach((pill) => {
    if (supportsFinePointer) {
      pill.addEventListener("mouseenter", (e) => {
        showTooltip(pill, e.clientX, e.clientY);
      });
      pill.addEventListener("mousemove", (e) => {
        positionTooltip(pill.getBoundingClientRect(), e.clientX, e.clientY);
      });
      pill.addEventListener("mouseleave", hideTooltip);
    }

    pill.addEventListener("focus", () => {
      showTooltip(pill);
    });
    pill.addEventListener("blur", hideTooltip);

    pill.addEventListener("click", (e) => {
      e.stopPropagation();
      if (activePill === pill && tooltip.classList.contains("visible")) {
        hideTooltip();
      } else {
        showTooltip(pill);
      }
    });
  });

  document.addEventListener("click", hideTooltip);
  window.addEventListener("scroll", hideTooltip, { passive: true });
  window.addEventListener("resize", hideTooltip);
})();
