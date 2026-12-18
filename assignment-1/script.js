/* ==========================================================================
   Gayatri Basavaraj — Shared Interactive Functionality (jQuery 3.7.1 + ES6)
   ========================================================================== */

(function ($) {
  "use strict";

  const PROFILE = {
    name: "Gayatri Basavaraj",
    email: "gayatritakkalaki137@email.com",
    phone: "+91 968673210",
    github: "https://github.com/GayatriBasavaraj",
    linkedin: "https://www.linkedin.com/in/gayatri-takkalaki/"
  };

  const PROJECTS_DATA = {
    "music-streaming": {
      title: "Music Streaming Application",
      category: "Full-Stack Web Development",
      problem:
        "Provide listeners with a centralized, responsive web platform to discover, search, stream audio, and organize personal music playlists seamlessly.",
      overview:
        "Developed a full-stack music streaming application that allows users to register, log in, search and play songs, and create and manage playlists. The project includes responsive frontend development, backend API integration, database management, and cloud-based media storage.",
      technologies: ["HTML", "CSS", "React.js", "Cloudinary", "Backend API", "Database Management"],
      features: [
        "User registration and authentication (log in)",
        "Song search and interactive audio playback",
        "Playlist creation and management",
        "Responsive frontend interface",
        "Cloud-based media storage via Cloudinary"
      ],
      implementation: [
        "Built responsive UI components using HTML, CSS, and React.js",
        "Integrated backend API endpoints for user and playlist operations",
        "Managed application data in a structured database",
        "Stored and served audio media assets using Cloudinary"
      ],
      links: []
    },
    "hostel-management": {
      title: "Smart Hostel Management System",
      category: "Database-Driven Web Application",
      problem:
        "Manual hostel administration leads to fragmented student records, delayed fee tracking, and inconsistent room allocation and visitor logging.",
      overview:
        "Developed a database-driven hostel management system to automate student management, room allocation, fee payments, complaints, attendance, and visitor records. The system provides a centralized platform for efficient hostel administration and uses DBMS concepts such as primary keys, foreign keys, normalization, triggers, and stored procedures for data integrity and management.",
      technologies: ["React.js", "Python Flask", "MySQL", "HTML", "CSS", "Bootstrap/Tailwind CSS"],
      features: [
        "Student management and room allocation",
        "Fee payment tracking and complaint management",
        "Attendance and visitor record logging",
        "Centralized administration dashboard"
      ],
      implementation: [
        "Designed relational MySQL schema using primary keys, foreign keys, and normalization",
        "Implemented database triggers and stored procedures to enforce data integrity",
        "Built backend services with Python Flask connected to MySQL",
        "Created frontend views using React.js, HTML, CSS, and Bootstrap/Tailwind CSS"
      ],
      links: []
    }
  };

  const SKILLS_DATA = [
    {
      id: "python",
      name: "Python",
      category: "Programming Languages",
      description: "General-purpose programming language used for problem solving and backend web development.",
      indicator: "Core Language",
      projects: ["Smart Hostel Management System"],
      useCases: ["Backend logic with Python Flask", "Algorithmic problem solving & scripting"]
    },
    {
      id: "java",
      name: "Java",
      category: "Programming Languages",
      description: "Object-oriented programming language used for structured software design and problem solving.",
      indicator: "Core Language",
      projects: [],
      useCases: ["Object-oriented programming", "Data structures and algorithms"]
    },
    {
      id: "html",
      name: "HTML",
      category: "Frontend Development",
      description: "Semantic markup language for structuring accessible web pages and applications.",
      indicator: "Core Web",
      projects: ["Music Streaming Application", "Smart Hostel Management System"],
      useCases: ["Semantic page structure", "Forms, tables, and responsive layouts"]
    },
    {
      id: "css",
      name: "CSS",
      category: "Frontend Development",
      description: "Stylesheet language for responsive layouts, visual design, and modern web interfaces.",
      indicator: "Core Web",
      projects: ["Music Streaming Application", "Smart Hostel Management System"],
      useCases: ["Responsive styling", "Grid & Flexbox layout design"]
    },
    {
      id: "react",
      name: "React.js",
      category: "Frontend Development",
      description: "Component-based JavaScript library used to build interactive user interfaces.",
      indicator: "Project-Applied",
      projects: ["Music Streaming Application", "Smart Hostel Management System"],
      useCases: ["Interactive music player & playlist UI", "Hostel administration dashboard views"]
    },
    {
      id: "bootstrap-tailwind",
      name: "Bootstrap / Tailwind CSS",
      category: "Frontend Development",
      description: "CSS frameworks utilized for rapid, responsive UI styling in web projects.",
      indicator: "Project-Applied",
      projects: ["Smart Hostel Management System"],
      useCases: ["Responsive form and dashboard layouts"]
    },
    {
      id: "flask",
      name: "Python Flask",
      category: "Backend & Frameworks",
      description: "Lightweight Python web framework for building backend services and database-connected APIs.",
      indicator: "Project-Applied",
      projects: ["Smart Hostel Management System"],
      useCases: ["Server-side routing and business logic", "Connecting frontend views to MySQL"]
    },
    {
      id: "mysql",
      name: "MySQL",
      category: "Databases",
      description: "Relational database management system for structured data storage and integrity.",
      indicator: "Core Database",
      projects: ["Smart Hostel Management System"],
      useCases: ["Relational schema design with PK/FK", "Triggers, stored procedures, and normalization"]
    },
    {
      id: "sql",
      name: "SQL",
      category: "Databases",
      description: "Structured Query Language for querying, updating, and managing relational databases.",
      indicator: "Core Database",
      projects: ["Smart Hostel Management System"],
      useCases: ["Complex queries and joins", "Data definition and manipulation"]
    },
    {
      id: "dsa",
      name: "DSA",
      category: "Core Concepts",
      description: "Data Structures and Algorithms for efficient problem solving and computational thinking.",
      indicator: "Core Concept",
      projects: [],
      useCases: ["Algorithmic problem solving", "Time and space complexity analysis"]
    },
    {
      id: "dbms",
      name: "DBMS",
      category: "Core Concepts",
      description: "Database Management Systems principles including normalization, keys, triggers, and procedures.",
      indicator: "Core Concept",
      projects: ["Smart Hostel Management System"],
      useCases: ["Data integrity enforcement", "Normalized relational modeling"]
    },
    {
      id: "problem-solving",
      name: "Problem Solving",
      category: "Core Concepts",
      description: "Analytical approach to breaking down technical requirements and debugging software.",
      indicator: "Core Concept",
      projects: ["Music Streaming Application", "Smart Hostel Management System"],
      useCases: ["Software design and debugging", "Algorithmic challenges"]
    },
    {
      id: "vscode",
      name: "VS Code",
      category: "Tools & Cloud",
      description: "Primary source-code editor for writing, debugging, and managing projects.",
      indicator: "Workflow Tool",
      projects: ["Music Streaming Application", "Smart Hostel Management System"],
      useCases: ["Code editing and debugging", "Integrated terminal & Git workflow"]
    },
    {
      id: "git",
      name: "Git",
      category: "Tools & Cloud",
      description: "Distributed version control system for tracking code changes and collaboration.",
      indicator: "Workflow Tool",
      projects: ["Music Streaming Application", "Smart Hostel Management System"],
      useCases: ["Source code versioning", "Branching and commit history"]
    },
    {
      id: "github",
      name: "GitHub",
      category: "Tools & Cloud",
      description: "Code hosting platform for repository management and portfolio sharing.",
      indicator: "Workflow Tool",
      projects: ["Music Streaming Application", "Smart Hostel Management System"],
      useCases: ["Remote repository hosting", "Project documentation and sharing"]
    },
    {
      id: "cloudinary",
      name: "Cloudinary",
      category: "Tools & Cloud",
      description: "Cloud-based media management service used for storing and delivering media assets.",
      indicator: "Project-Applied",
      projects: ["Music Streaming Application"],
      useCases: ["Cloud-based audio/media storage and delivery"]
    }
  ];

  /* ========================================================================
     1. Toast Notifications
     ======================================================================== */
  function showToast(message) {
    const $container = $("#toast-container");
    if (!$container.length) return;

    const $toast = $('<div class="toast" role="status" aria-live="polite"></div>').text(message);
    $container.append($toast);
    $toast.hide().fadeIn(180);

    setTimeout(function () {
      $toast.fadeOut(220, function () {
        $(this).remove();
      });
    }, 2600);
  }

  /* ========================================================================
     2. Theme & Accent Management (localStorage Persistence)
     ======================================================================== */
  function applyTheme(theme, notify) {
    const validTheme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", validTheme);
    localStorage.setItem("gb_theme", validTheme);

    const $toggle = $("#theme-toggle");
    if ($toggle.length) {
      const isDark = validTheme === "dark";
      $toggle.attr("aria-pressed", String(isDark));
      $toggle.attr("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      $toggle.find(".icon-sun").toggle(isDark);
      $toggle.find(".icon-moon").toggle(!isDark);
    }

    if (notify) {
      showToast(validTheme === "dark" ? "Dark mode enabled" : "Light mode enabled");
    }
  }

  function initTheme() {
    localStorage.removeItem("gb_accent");
    document.documentElement.setAttribute("data-accent", "purple");
    const savedTheme = localStorage.getItem("gb_theme") || "light";
    applyTheme(savedTheme, false);

    $("#theme-toggle").on("click", function () {
      const current = document.documentElement.getAttribute("data-theme");
      applyTheme(current === "dark" ? "light" : "dark", true);
    });
  }

  /* ========================================================================
     3. Navigation & Mobile Menu
     ======================================================================== */
  function initNavigation() {
    const page = $("body").data("page");
    $(".nav-link[data-nav]").each(function () {
      const isCurrent = $(this).data("nav") === page;
      $(this).toggleClass("active", isCurrent);
      if (isCurrent) {
        $(this).attr("aria-current", "page");
      }
    });

    $("#mobile-menu-btn").on("click", function () {
      const $nav = $("#mobile-nav");
      const isOpen = $nav.hasClass("open");
      $nav.toggleClass("open", !isOpen);
      $(this).attr("aria-expanded", String(!isOpen));
    });

    $("#mobile-nav .nav-link").on("click", function () {
      $("#mobile-nav").removeClass("open");
      $("#mobile-menu-btn").attr("aria-expanded", "false");
    });
  }

  /* ========================================================================
     4. Scroll Utilities (Progress Bar, Back to Top, Reveal, Metrics)
     ======================================================================== */
  function initScrollUtilities() {
    const $progress = $("#scroll-progress");
    const $backToTop = $("#back-to-top");

    function updateScroll() {
      const scrollTop = $(window).scrollTop();
      const docHeight = $(document).height() - $(window).height();
      const percent = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

      if ($progress.length) {
        $progress.css("width", percent + "%");
      }

      if ($backToTop.length) {
        if (scrollTop > 280) {
          if (!$backToTop.is(":visible")) {
            $backToTop.css("display", "inline-flex").hide().fadeIn(180);
          }
        } else {
          if ($backToTop.is(":visible")) {
            $backToTop.fadeOut(180);
          }
        }
      }
    }

    $(window).on("scroll resize", updateScroll);
    updateScroll();

    $backToTop.on("click", function () {
      $("html, body").animate({ scrollTop: 0 }, 360);
    });

    // Scroll Reveal & Metric Count-Up
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const $reveals = $(".reveal");

    if (reducedMotion || !("IntersectionObserver" in window)) {
      $reveals.addClass("is-visible");
      animateMetrics();
      animateAcademicBars();
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          $(el).addClass("is-visible");

          if ($(el).hasClass("metrics-strip")) {
            animateMetrics();
          }
          if ($(el).find(".chart-fill").length || $(el).hasClass("academic-chart")) {
            animateAcademicBars();
          }
          observer.unobserve(el);
        });
      },
      { threshold: 0.15 }
    );

    $reveals.each(function () {
      observer.observe(this);
    });
  }

  let metricsAnimated = false;
  function animateMetrics() {
    if (metricsAnimated) return;
    const $metrics = $(".metric-value[data-count]");
    if (!$metrics.length) return;
    metricsAnimated = true;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    $metrics.each(function () {
      const $el = $(this);
      const target = parseInt($el.data("count"), 10);
      if (isNaN(target)) return;

      if (reducedMotion) {
        $el.text(target);
        return;
      }

      $({ val: 0 }).animate(
        { val: target },
        {
          duration: 750,
          easing: "swing",
          step: function () {
            $el.text(Math.floor(this.val));
          },
          complete: function () {
            $el.text(target);
          }
        }
      );
    });
  }

  function animateAcademicBars() {
    $(".chart-fill[data-percent]").each(function () {
      const $bar = $(this);
      const pct = $bar.data("percent");
      $bar.css("width", pct + "%");
    });
  }

  /* ========================================================================
     5. Clipboard Utilities
     ======================================================================== */
  function copyText(text, label) {
    if (!text) return;

    function onSuccess() {
      showToast((label || "Text") + " copied to clipboard");
    }

    function fallbackCopy() {
      try {
        const $temp = $("<textarea>")
          .val(text)
          .css({ position: "fixed", left: "-9999px", top: "0" })
          .appendTo("body");
        $temp[0].select();
        const ok = document.execCommand("copy");
        $temp.remove();
        if (ok) {
          onSuccess();
        } else {
          showToast("Unable to copy automatically");
        }
      } catch (e) {
        showToast("Clipboard access unavailable");
      }
    }

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(onSuccess).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
  }

  function initClipboard() {
    $(document).on("click", "[data-copy]", function () {
      const text = $(this).attr("data-copy");
      const label = $(this).attr("data-copy-label") || "Value";
      copyText(text, label);
    });
  }

  /* ========================================================================
     6. Command Palette (Ctrl+K / Cmd+K)
     ======================================================================== */
  function initCommandPalette() {
    const $overlay = $("#command-palette");
    if (!$overlay.length) return;

    const $input = $("#cmd-input");
    const $list = $("#cmd-list");
    let selectedIndex = 0;

    const commands = [
      { group: "Navigation", label: "Open Home", shortcut: "Page", action: () => (window.location.href = "index.html") },
      { group: "Navigation", label: "Open Resume", shortcut: "Page", action: () => (window.location.href = "resume.html") },
      { group: "Navigation", label: "Open Skills Explorer", shortcut: "Page", action: () => (window.location.href = "skills.html") },
      { group: "Navigation", label: "Open Bio-data", shortcut: "Page", action: () => (window.location.href = "biodata.html") },
      { group: "Appearance", label: "Switch to Light Mode", shortcut: "Theme", action: () => applyTheme("light", true) },
      { group: "Appearance", label: "Switch to Dark Mode", shortcut: "Theme", action: () => applyTheme("dark", true) },
      { group: "Utilities", label: "Copy Email (" + PROFILE.email + ")", shortcut: "Copy", action: () => copyText(PROFILE.email, "Email") },
      { group: "Utilities", label: "Print Current Page", shortcut: "Print", action: () => window.print() },
      { group: "Utilities", label: "Scroll to Top", shortcut: "Top", action: () => $("html, body").animate({ scrollTop: 0 }, 300) }
    ];

    let filtered = commands.slice();

    function renderCommands() {
      $list.empty();
      if (!filtered.length) {
        $list.append('<div class="cmd-empty">No matching commands found.</div>');
        return;
      }

      let currentGroup = "";
      filtered.forEach(function (cmd, idx) {
        if (cmd.group !== currentGroup) {
          currentGroup = cmd.group;
          $list.append($('<div class="cmd-group-label"></div>').text(currentGroup));
        }
        const $btn = $('<button type="button" class="cmd-item" role="option"></button>')
          .toggleClass("selected", idx === selectedIndex)
          .attr("data-cmd-index", idx)
          .append($("<span></span>").text(cmd.label))
          .append($('<span class="kbd"></span>').text(cmd.shortcut));
        $list.append($btn);
      });
    }

    function openPalette() {
      $input.val("");
      filtered = commands.slice();
      selectedIndex = 0;
      renderCommands();
      $overlay.fadeIn(140, function () {
        $input.trigger("focus");
      });
    }

    function closePalette() {
      $overlay.fadeOut(120);
    }

    function executeSelected() {
      const cmd = filtered[selectedIndex];
      if (!cmd) return;
      closePalette();
      cmd.action();
    }

    $("#cmd-trigger").on("click", openPalette);

    $overlay.on("click", function (e) {
      if (e.target === this) closePalette();
    });

    $input.on("input", function () {
      const q = $(this).val().trim().toLowerCase();
      filtered = commands.filter(function (c) {
        return c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q);
      });
      selectedIndex = 0;
      renderCommands();
    });

    $list.on("click", ".cmd-item", function () {
      selectedIndex = parseInt($(this).attr("data-cmd-index"), 10);
      executeSelected();
    });

    $(document).on("keydown", function (e) {
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
      const isTyping = tag === "input" || tag === "textarea" || tag === "select" || (e.target && e.target.isContentEditable);

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        if (isTyping && !$overlay.is(":visible")) return;
        e.preventDefault();
        if ($overlay.is(":visible")) {
          closePalette();
        } else {
          openPalette();
        }
        return;
      }

      if (!$overlay.is(":visible")) return;

      if (e.key === "Escape") {
        e.preventDefault();
        closePalette();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (filtered.length) {
          selectedIndex = (selectedIndex + 1) % filtered.length;
          renderCommands();
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (filtered.length) {
          selectedIndex = (selectedIndex - 1 + filtered.length) % filtered.length;
          renderCommands();
        }
      } else if (e.key === "Enter") {
        e.preventDefault();
        executeSelected();
      }
    });
  }

  /* ========================================================================
     7. Home Page: Typewriter Role Rotator
     ======================================================================== */
  function initHomePage() {
    const $target = $("#typewriter-text");
    if (!$target.length) return;

    const roles = [
      "B.E. Computer Science & Engineering Student",
      "Full-Stack Web Developer",
      "Python & Java Programmer",
      "Database & SQL Enthusiast"
    ];

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      $target.text(roles[0]);
      return;
    }

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function tick() {
      const currentRole = roles[roleIndex];
      if (isDeleting) {
        charIndex--;
        $target.text(currentRole.substring(0, charIndex));
        if (charIndex === 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 32);
      } else {
        charIndex++;
        $target.text(currentRole.substring(0, charIndex));
        if (charIndex === currentRole.length) {
          isDeleting = true;
          setTimeout(tick, 1750);
          return;
        }
        setTimeout(tick, 55);
      }
    }

    tick();
  }

  /* ========================================================================
     8. Resume Page: Accordions, Role Focus, Live Search & Project Modal
     ======================================================================== */
  function initResumePage() {
    $("#print-resume-btn").on("click", function () {
      window.print();
    });

    // Section Accordions
    $(document).on("click", ".accordion-header", function () {
      const $btn = $(this);
      const expanded = $btn.attr("aria-expanded") === "true";
      $btn.attr("aria-expanded", String(!expanded));
      $btn.closest(".resume-section").find(".accordion-body").stop(true, true).slideToggle(220);
    });

    $("#expand-all-btn").on("click", function () {
      $(".accordion-header").attr("aria-expanded", "true");
      $(".accordion-body").stop(true, true).slideDown(220);
      $(".timeline-details").stop(true, true).slideDown(200);
      $(".timeline-details-toggle").text("Hide Coursework & Details");
    });

    $("#collapse-all-btn").on("click", function () {
      $(".accordion-header").attr("aria-expanded", "false");
      $(".accordion-body").stop(true, true).slideUp(220);
      $(".timeline-details").stop(true, true).slideUp(200);
      $(".timeline-details-toggle").text("View Coursework & Details");
    });

    // Timeline Expandable Details
    $(document).on("click", ".timeline-details-toggle", function () {
      const $btn = $(this);
      const $details = $btn.siblings(".timeline-details");
      $details.stop(true, true).slideToggle(200, function () {
        const visible = $details.is(":visible");
        $btn.text(visible ? "Hide Coursework & Details" : "View Coursework & Details");
      });
    });

    // Role Focus Selector
    $(document).on("click", "[data-role-focus]", function () {
      const role = $(this).data("role-focus");
      $("[data-role-focus]").removeClass("active");
      $(this).addClass("active");

      const $items = $(".resume-item");
      const $skills = $(".skill-pill");
      const $sections = $(".resume-section");

      if (role === "all") {
        $items.removeClass("is-highlighted is-dimmed");
        $skills.removeClass("is-highlighted");
        $sections.removeClass("is-dimmed");
        return;
      }

      $sections.each(function () {
        const $sec = $(this);
        const secRoles = ($sec.data("roles") || "").toString();
        if (secRoles && !secRoles.includes(role)) {
          $sec.addClass("is-dimmed");
        } else {
          $sec.removeClass("is-dimmed");
        }
      });

      $items.each(function () {
        const $item = $(this);
        const itemRoles = ($item.data("roles") || "").toString();
        if (itemRoles.includes(role)) {
          $item.addClass("is-highlighted").removeClass("is-dimmed");
        } else {
          $item.removeClass("is-highlighted").addClass("is-dimmed");
        }
      });

      $skills.each(function () {
        const $skill = $(this);
        const skillRoles = ($skill.data("roles") || "").toString();
        $skill.toggleClass("is-highlighted", skillRoles.includes(role));
      });
    });

    // Live Search & Category Filter
    function filterResume() {
      const query = ($("#resume-search").val() || "").trim().toLowerCase();
      const cat = $("#resume-category-filter").val() || "all";
      let visibleSections = 0;

      $(".resume-section").each(function () {
        const $sec = $(this);
        const secCat = $sec.data("category");
        const secText = $sec.text().toLowerCase();

        const catMatch = cat === "all" || secCat === cat;
        const queryMatch = !query || secText.includes(query);

        if (catMatch && queryMatch) {
          $sec.show();
          visibleSections++;
        } else {
          $sec.hide();
        }
      });

      $("#resume-empty-state").toggle(visibleSections === 0);
    }

    $("#resume-search").on("input", filterResume);
    $("#resume-category-filter").on("change", filterResume);

    // Project Detail Modal
    const $modal = $("#project-modal");
    let lastFocused = null;

    function openProjectModal(projectId) {
      const data = PROJECTS_DATA[projectId];
      if (!data || !$modal.length) return;

      lastFocused = document.activeElement;
      $("#modal-project-title").text(data.title);
      $("#modal-project-category").text(data.category);
      $("#modal-project-problem").text(data.problem);
      $("#modal-project-overview").text(data.overview);

      const $tech = $("#modal-project-tech").empty();
      data.technologies.forEach(function (t) {
        $tech.append($('<span class="badge badge-accent"></span>').text(t));
      });

      const $features = $("#modal-project-features").empty();
      data.features.forEach(function (f) {
        $features.append($("<li></li>").text(f));
      });

      const $impl = $("#modal-project-impl").empty();
      data.implementation.forEach(function (item) {
        $impl.append($("<li></li>").text(item));
      });

      const $linksWrap = $("#modal-project-links-wrap");
      if (data.links && data.links.length) {
        $linksWrap.show();
      } else {
        $linksWrap.hide();
      }

      $modal.fadeIn(180).css("display", "flex");
      $("#modal-close-btn").trigger("focus");
    }

    function closeProjectModal() {
      $modal.fadeOut(150, function () {
        if (lastFocused && typeof lastFocused.focus === "function") {
          lastFocused.focus();
        }
      });
    }

    $(document).on("click", ".project-card[data-project-id]", function () {
      openProjectModal($(this).data("project-id"));
    });

    $(document).on("keydown", ".project-card[data-project-id]", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProjectModal($(this).data("project-id"));
      }
    });

    $("#modal-close-btn").on("click", closeProjectModal);
    $modal.on("click", function (e) {
      if (e.target === this) closeProjectModal();
    });

    $(document).on("keydown", function (e) {
      if (e.key === "Escape" && $modal.is(":visible")) {
        closeProjectModal();
      }
    });
  }

  /* ========================================================================
     9. Skills Page: Category Filters, Live Search & Skill Inspector
     ======================================================================== */
  function initSkillsPage() {
    const $grid = $("#skills-grid");
    if (!$grid.length) return;

    const categories = ["All"];
    SKILLS_DATA.forEach(function (skill) {
      if (!categories.includes(skill.category)) {
        categories.push(skill.category);
      }
    });

    const $filterBar = $("#skill-category-filters").empty();
    categories.forEach(function (cat, idx) {
      const $btn = $('<button type="button" class="filter-pill"></button>')
        .text(cat)
        .attr("data-skill-cat", cat)
        .toggleClass("active", idx === 0);
      $filterBar.append($btn);
    });

    let activeCat = "All";
    let searchQuery = "";
    let activeSkillId = SKILLS_DATA[0].id;

    function renderSkills(animate) {
      const filtered = SKILLS_DATA.filter(function (s) {
        const catOk = activeCat === "All" || s.category === activeCat;
        const q = searchQuery.toLowerCase();
        const searchOk =
          !q ||
          s.name.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q);
        return catOk && searchOk;
      });

      const draw = function () {
        $grid.empty();
        $("#skills-empty-state").toggle(filtered.length === 0);

        filtered.forEach(function (s) {
          const $card = $(
            '<button type="button" class="card card-interactive skill-card" data-skill-id="' +
              s.id +
              '"></button>'
          ).toggleClass("active-skill", s.id === activeSkillId);

          const $head = $('<div class="skill-card-head"></div>')
            .append($("<h3></h3>").text(s.name))
            .append($('<span class="badge"></span>').text(s.category));

          const $desc = $("<p></p>").text(s.description);

          const $ind = $('<div class="skill-indicator"></div>')
            .append($('<span class="badge badge-accent"></span>').text(s.indicator))
            .append(
              $("<span></span>").text(
                s.projects.length ? s.projects.length + " project(s)" : "Academic / Core"
              )
            );

          $card.append($head, $desc, $ind);
          $grid.append($card);
        });
      };

      if (animate) {
        $grid.fadeOut(140, function () {
          draw();
          $grid.fadeIn(180);
        });
      } else {
        draw();
      }
    }

    function inspectSkill(skillId) {
      const skill = SKILLS_DATA.find((s) => s.id === skillId);
      if (!skill) return;

      activeSkillId = skillId;
      $(".skill-card").removeClass("active-skill");
      $('.skill-card[data-skill-id="' + skillId + '"]').addClass("active-skill");

      $("#inspector-name").text(skill.name);
      $("#inspector-category").text(skill.category);
      $("#inspector-desc").text(skill.description);

      const $projWrap = $("#inspector-projects").empty();
      if (skill.projects.length) {
        skill.projects.forEach(function (pName) {
          $projWrap.append(
            $('<div class="inspector-project-item"></div>')
              .append($("<strong></strong>").text(pName))
              .append($("<span></span>").text("Verified usage in resume project"))
          );
        });
      } else {
        $projWrap.append(
          $('<p class="section-subtitle"></p>').text(
            "Listed under core academic / technical skills in resume."
          )
        );
      }

      const $useCases = $("#inspector-use-cases").empty();
      skill.useCases.forEach(function (u) {
        $useCases.append($("<li></li>").text(u));
      });
    }

    $filterBar.on("click", ".filter-pill", function () {
      activeCat = $(this).data("skill-cat");
      $filterBar.find(".filter-pill").removeClass("active");
      $(this).addClass("active");
      renderSkills(true);
    });

    $("#skill-search").on("input", function () {
      searchQuery = $(this).val().trim();
      renderSkills(false);
    });

    $grid.on("click", ".skill-card", function () {
      inspectSkill($(this).data("skill-id"));
    });

    renderSkills(false);
    inspectSkill(activeSkillId);
  }

  /* ========================================================================
     10. Bio-data Page: View Switcher, Date & Print
     ======================================================================== */
  function initBiodataPage() {
    const $container = $("#biodata-container");
    if (!$container.length) return;

    const today = new Date();
    const formatted = today.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric"
    });
    $("#declaration-date").text(formatted);

    $("[data-biodata-view]").on("click", function () {
      const mode = $(this).data("biodata-view");
      $("[data-biodata-view]").removeClass("active");
      $(this).addClass("active");
      $container.toggleClass("sheet-view", mode === "sheet");
    });

    $("#print-biodata-btn").on("click", function () {
      window.print();
    });
  }

  /* ========================================================================
     Bootstrap Application
     ======================================================================== */
  $(function () {
    initTheme();
    initNavigation();
    initScrollUtilities();
    initClipboard();
    initCommandPalette();

    const page = $("body").data("page");
    if (page === "home") initHomePage();
    if (page === "resume") initResumePage();
    if (page === "skills") initSkillsPage();
    if (page === "biodata") initBiodataPage();
  });
})(jQuery);
