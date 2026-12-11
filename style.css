/* =========================================================
   MEILM — INTERACTIONS
   Categories · Header · Navigation · Stage · Work slider
   ========================================================= */

(() => {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------
     1. CATEGORIES — PREV / NEXT
     --------------------------------------------------------- */

  function initCategories() {
    const track = document.getElementById("categoriesTrack");
    const nextBtn = document.getElementById("nextCategory");
    const prevBtn = document.getElementById("prevCategory");

    if (!track) return;

    let frame = 0;

    // المسافة = عرض كارت واحد + الـ gap، بدل رقم ثابت
    const getStep = () => {
      const card = track.querySelector(".category-card");
      if (!card) return track.clientWidth;

      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      return card.getBoundingClientRect().width + gap;
    };

    const scrollByCards = (direction) => {
      track.scrollBy({
        left: getStep() * direction,
        behavior: reducedMotion ? "auto" : "smooth"
      });
    };

    // تعطيل الزرار لما توصل لأول أو آخر الشريط
    const updateButtons = () => {
      const maxScroll = track.scrollWidth - track.clientWidth;

      if (prevBtn) prevBtn.disabled = track.scrollLeft <= 1;
      if (nextBtn) nextBtn.disabled = track.scrollLeft >= maxScroll - 1;

      frame = 0;
    };

    nextBtn?.addEventListener("click", () => scrollByCards(1));
    prevBtn?.addEventListener("click", () => scrollByCards(-1));

    track.addEventListener(
      "scroll",
      () => {
        if (!frame) frame = requestAnimationFrame(updateButtons);
      },
      { passive: true }
    );

    window.addEventListener("resize", updateButtons, { passive: true });

    updateButtons();
  }

  /* ---------------------------------------------------------
     2. HEADER
     --------------------------------------------------------- */

  function initHeader() {
    const header = document.querySelector(".header");
    if (!header) return;

    const threshold = 50;
    let frame = 0;

    const update = () => {
      header.classList.toggle("header--scrolled", window.scrollY > threshold);
      frame = 0;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!frame) frame = window.requestAnimationFrame(update);
      },
      { passive: true }
    );

    update();
  }

  /* ---------------------------------------------------------
     3. NAVIGATION
     --------------------------------------------------------- */

  function initNavigation() {
    const toggle = document.getElementById("nav-toggle");
    const menu = document.getElementById("nav-menu");

    if (!toggle || !menu) return;

    let isOpen = false;

    // restoreFocus: نرجّع الفوكس للزرار بس لما القفل يكون منه أو من Esc
    const setOpen = (open, restoreFocus = false) => {
      isOpen = open;

      menu.classList.toggle("is-open", open);
      toggle.classList.toggle("is-active", open);
      toggle.setAttribute("aria-expanded", String(open));
      menu.setAttribute("aria-hidden", String(!open));
      document.body.classList.toggle("menu-is-open", open);

      if (open) {
        menu.querySelector("a[href]")?.focus({ preventScroll: true });
      } else if (restoreFocus) {
        toggle.focus({ preventScroll: true });
      }
    };

    toggle.addEventListener("click", () => setOpen(!isOpen, true));

    menu.addEventListener("click", (event) => {
      if (event.target.closest("a")) setOpen(false);
    });

    document.addEventListener("pointerdown", (event) => {
      if (isOpen && !toggle.contains(event.target) && !menu.contains(event.target)) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && isOpen) setOpen(false, true);
    });

    menu.setAttribute("aria-hidden", "true");
  }

  /* ---------------------------------------------------------
     4. STAGE — VIDEO SWITCHER
     --------------------------------------------------------- */

  function initStage() {
    const section = document.getElementById("stage");
    const videos = [...document.querySelectorAll(".stage__video")];
    const dotsWrap = document.getElementById("stage-dots");
    const cta = document.getElementById("stage-cta");
    const workSection = document.getElementById("work");

    if (!section || !videos.length) return;

    let currentIndex = Math.max(
      0,
      videos.findIndex((video) => video.classList.contains("is-active"))
    );

    let isVisible = false;
    let isSwitching = false;
    let switchToken = 0;

    const loadVideo = (video) => {
      const source = video.querySelector("source[data-src]");
      if (!source) return;

      source.src = source.dataset.src;
      source.removeAttribute("data-src");
      video.load();
    };

    const playVideo = (video) => {
      if (!isVisible || document.hidden) return;
      video.play()?.catch?.(() => {});
    };

    const pauseVideo = (video) => video.pause();

    // Navigation dots
    if (dotsWrap && !dotsWrap.children.length) {
      videos.forEach((_, index) => {
        const dot = document.createElement("button");

        dot.type = "button";
        dot.className = "stage__dot";
        dot.setAttribute("aria-label", `Go to video ${index + 1}`);
        dot.addEventListener("click", () => goTo(index));

        dotsWrap.appendChild(dot);
      });
    }

    const dots = dotsWrap ? [...dotsWrap.querySelectorAll(".stage__dot")] : [];

    const updateDots = () => {
      dots.forEach((dot, index) => {
        const active = index === currentIndex;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-pressed", String(active));
      });
    };

    function goTo(nextIndex) {
      if (nextIndex < 0 || nextIndex >= videos.length || nextIndex === currentIndex || isSwitching) {
        return;
      }

      const previousVideo = videos[currentIndex];
      const nextVideo = videos[nextIndex];
      const token = ++switchToken;

      isSwitching = true;
      loadVideo(nextVideo);

      // Prepare the following video in the background
      const followingVideo = videos[(nextIndex + 1) % videos.length];
      if (followingVideo !== nextVideo) loadVideo(followingVideo);

      const handleError = () => {
        if (token !== switchToken) return;
        nextVideo.removeEventListener("canplay", finishSwitch);
        isSwitching = false;
      };

      function finishSwitch() {
        if (token !== switchToken) return;

        nextVideo.removeEventListener("canplay", finishSwitch);
        nextVideo.removeEventListener("error", handleError);

        nextVideo.currentTime = 0;
        nextVideo.classList.add("is-active");
        previousVideo.classList.remove("is-active");

        currentIndex = nextIndex;
        isSwitching = false;

        updateDots();
        playVideo(nextVideo);

        // Stop the previous video after the fade
        window.setTimeout(
          () => {
            if (previousVideo !== videos[currentIndex]) {
              pauseVideo(previousVideo);
              previousVideo.currentTime = 0;
            }
          },
          reducedMotion ? 0 : 850
        );
      }

      if (nextVideo.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) {
        finishSwitch();
      } else {
        nextVideo.addEventListener("canplay", finishSwitch, { once: true });
        nextVideo.addEventListener("error", handleError, { once: true });
      }
    }

    // Auto-advance when a video ends
    videos.forEach((video, index) => {
      video.addEventListener("ended", () => {
        if (index === currentIndex) goTo((currentIndex + 1) % videos.length);
      });
    });

    // CTA → Work section
    cta?.addEventListener("click", () => {
      workSection?.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start"
      });
    });

    // Play only while the stage is visible
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(
        ([entry]) => {
          isVisible = entry.isIntersecting;

          if (isVisible) {
            playVideo(videos[currentIndex]);
          } else {
            videos.forEach(pauseVideo);
          }
        },
        { threshold: 0.15 }
      ).observe(section);
    } else {
      isVisible = true;
      playVideo(videos[currentIndex]);
    }

    // Pause when the tab is hidden
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        videos.forEach(pauseVideo);
      } else if (isVisible) {
        playVideo(videos[currentIndex]);
      }
    });

    // Preload the second video once the first is ready
    if (videos[1]) {
      videos[0].addEventListener("canplay", () => loadVideo(videos[1]), { once: true });
    }

    updateDots();
  }

  /* ---------------------------------------------------------
     5. WORK — CENTERED HORIZONTAL SLIDER
     --------------------------------------------------------- */

  function initWorkSlider() {
    const track = document.getElementById("work-track");
    if (!track) return;

    const cards = [...track.querySelectorAll(".work-card")];
    if (!cards.length) return;

    let activeIndex = Math.min(3, cards.length - 1);
    let scrollFrame = 0;
    let resizeFrame = 0;

    // Card closest to the track's center
    const getCenteredIndex = () => {
      const trackCenter = track.getBoundingClientRect().left + track.clientWidth / 2;

      let closestIndex = 0;
      let closestDistance = Infinity;

      cards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        const distance = Math.abs(trackCenter - (rect.left + rect.width / 2));

        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      return closestIndex;
    };

    const scrollToCard = (index, smooth = true) => {
      const card = cards[index];
      if (!card) return;

      const trackRect = track.getBoundingClientRect();
      const cardRect = card.getBoundingClientRect();
      const delta = cardRect.left + cardRect.width / 2 - (trackRect.left + track.clientWidth / 2);

      track.scrollTo({
        left: track.scrollLeft + delta,
        behavior: smooth && !reducedMotion ? "smooth" : "auto"
      });
    };

    // Remember which card is centered, so resize keeps it in place
    track.addEventListener(
      "scroll",
      () => {
        if (scrollFrame) return;

        scrollFrame = requestAnimationFrame(() => {
          activeIndex = getCenteredIndex();
          scrollFrame = 0;
        });
      },
      { passive: true }
    );

    // Initial position after layout and images
    const initializePosition = () => scrollToCard(activeIndex, false);

    if (document.readyState === "complete") {
      requestAnimationFrame(initializePosition);
    } else {
      window.addEventListener("load", initializePosition, { once: true });
    }

    // Re-center after responsive layout changes
    const onResize = () => {
      if (resizeFrame) cancelAnimationFrame(resizeFrame);

      resizeFrame = requestAnimationFrame(() => {
        scrollToCard(activeIndex, false);
        resizeFrame = 0;
      });
    };

    if ("ResizeObserver" in window) {
      // نتجاهل تغيّر الارتفاع (زي تحميل الصور الـ lazy) عشان الشريط ما يتشدّش من إيد المستخدم
      let lastWidth = track.clientWidth;

      new ResizeObserver(() => {
        const width = track.clientWidth;
        if (width === lastWidth) return;

        lastWidth = width;
        onResize();
      }).observe(track);
    } else {
      window.addEventListener("resize", onResize, { passive: true });
    }
  }

  /* ---------------------------------------------------------
     6. FOOTER — LEGAL & PRIVACY TOGGLE
     --------------------------------------------------------- */

  function initLegal() {
    const toggle = document.querySelector(".footer-legal-toggle");
    const content = document.querySelector(".footer-legal-content");

    if (!toggle || !content) return;

    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      content.classList.toggle("is-open", open);
    };

    const isOpen = () => toggle.getAttribute("aria-expanded") === "true";

    // فتح وقفل لما تضغط على الخصوصية
    toggle.addEventListener("click", (event) => {
      event.stopPropagation();
      setOpen(!isOpen());
    });

    // الضغط جوه النص نفسه ما يقفلوش
    content.addEventListener("click", (event) => event.stopPropagation());

    // يقفل لما تضغط على أي حاجة تانية
    document.addEventListener("click", () => {
      if (isOpen()) setOpen(false);
    });

    // يقفل بزرار Esc
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && isOpen()) setOpen(false);
    });
  }

  /* ---------------------------------------------------------
     INIT
     --------------------------------------------------------- */

  function init() {
    initCategories();
    initHeader();
    initNavigation();
    initStage();
    initWorkSlider();
    initLegal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
