const track = document.getElementById("categoriesTrack");

const nextBtn = document.getElementById("nextCategory");
const prevBtn = document.getElementById("prevCategory");

nextBtn.addEventListener("click", () => {
  track.scrollBy({
    left: 350,
    behavior: "smooth"
  });
});

prevBtn.addEventListener("click", () => {
  track.scrollBy({
    left: -350,
    behavior: "smooth"
  });
});

/* =========================================================
   LUXIEV — INTERACTIONS
   Header · Navigation · Stage · Work slider
   ========================================================= */

(() => {
  "use strict";

  const SELECTORS = {
    header: ".header",
    menuToggle: "#nav-toggle",
    menu: "#nav-menu",
    stage: "#stage",
    stageCta: "#stage-cta",
    stageDots: "#stage-dots",
    stageVideos: ".stage__video",
    work: "#work",
    workTrack: "#work-track",
    workCards: ".work-card",
    workProgress: "#work-progress",
    workCurrent: "#work-current",
    workTotal: "#work-total",
    workArrows: "[data-work-dir]"
  };

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const pad = (value) => String(value).padStart(2, "0");

  /* ---------------------------------------------------------
     1. HEADER
     --------------------------------------------------------- */

  function initHeader() {
    const header = document.querySelector(SELECTORS.header);
    if (!header) return;

    const threshold = 50;
    let frame = 0;

    const update = () => {
      header.classList.toggle("header--scrolled", window.scrollY > threshold);

      frame = 0;
    };

    const onScroll = () => {
      if (frame) return;

      frame = window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, {
      passive: true
    });

    update();
  }

  /* ---------------------------------------------------------
     2. NAVIGATION
     --------------------------------------------------------- */

  function initNavigation() {
    const toggle = document.querySelector(SELECTORS.menuToggle);

    const menu = document.querySelector(SELECTORS.menu);

    if (!toggle || !menu) return;

    let isOpen = false;

    const setOpen = (open) => {
      isOpen = open;

      menu.classList.toggle("is-open", open);
      toggle.classList.toggle("is-active", open);

      toggle.setAttribute("aria-expanded", String(open));

      menu.setAttribute("aria-hidden", String(!open));

      document.body.classList.toggle("menu-is-open", open);

      if (open) {
        const firstLink = menu.querySelector("a[href]");

        firstLink?.focus({
          preventScroll: true
        });
      } else {
        toggle.focus({
          preventScroll: true
        });
      }
    };

    toggle.addEventListener("click", () => {
      setOpen(!isOpen);
    });

    menu.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        setOpen(false);
      }
    });

    document.addEventListener("pointerdown", (event) => {
      if (isOpen && !toggle.contains(event.target) && !menu.contains(event.target)) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && isOpen) {
        setOpen(false);
      }
    });

    // Close the menu when switching to desktop layout.
    window.addEventListener(
      "resize",
      () => {
        if (window.innerWidth >= 1024 && isOpen) {
          setOpen(false);
        }
      },
      { passive: true }
    );

    menu.setAttribute("aria-hidden", "true");
  }

  /* ---------------------------------------------------------
     3. STAGE — VIDEO SWITCHER
     --------------------------------------------------------- */

  function initStage() {
    const section = document.querySelector(SELECTORS.stage);

    const videos = [...document.querySelectorAll(SELECTORS.stageVideos)];

    const dotsWrap = document.querySelector(SELECTORS.stageDots);

    const cta = document.querySelector(SELECTORS.stageCta);

    const workSection = document.querySelector(SELECTORS.work);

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

      const promise = video.play();

      if (promise?.catch) {
        promise.catch(() => {});
      }
    };

    const pauseVideo = (video) => {
      video.pause();
    };

    // Create navigation dots.
    if (dotsWrap && !dotsWrap.children.length) {
      videos.forEach((_, index) => {
        const dot = document.createElement("button");

        dot.type = "button";
        dot.className = "stage__dot";

        dot.setAttribute("aria-label", `Go to video ${index + 1}`);

        dot.setAttribute("aria-pressed", String(index === currentIndex));

        dot.addEventListener("click", () => {
          goTo(index);
        });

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

      // Prepare the following video in the background.
      const followingVideo = videos[(nextIndex + 1) % videos.length];

      if (followingVideo !== nextVideo) {
        loadVideo(followingVideo);
      }

      const finishSwitch = () => {
        if (token !== switchToken) return;

        nextVideo.removeEventListener("canplay", finishSwitch);

        nextVideo.removeEventListener("error", handleError);

        nextVideo.currentTime = 0;

        nextVideo.classList.add("is-active");
        previousVideo.classList.remove("is-active");

        currentIndex = nextIndex;
        isSwitching = false;

        updateDots();

        if (isVisible) {
          playVideo(nextVideo);
        }

        // Stop the previous video after the fade transition.
        window.setTimeout(
          () => {
            if (previousVideo !== videos[currentIndex]) {
              pauseVideo(previousVideo);
              previousVideo.currentTime = 0;
            }
          },
          reducedMotion ? 0 : 850
        );
      };

      const handleError = () => {
        if (token !== switchToken) return;

        nextVideo.removeEventListener("canplay", finishSwitch);

        isSwitching = false;
      };

      if (nextVideo.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) {
        finishSwitch();
      } else {
        nextVideo.addEventListener("canplay", finishSwitch, { once: true });

        nextVideo.addEventListener("error", handleError, { once: true });
      }
    }

    // Automatically switch when a video ends.
    videos.forEach((video, index) => {
      video.addEventListener("ended", () => {
        if (index === currentIndex) {
          goTo((currentIndex + 1) % videos.length);
        }
      });
    });

    // Scroll to the Work section.
    cta?.addEventListener("click", () => {
      if (!workSection) return;

      workSection.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start"
      });
    });

    // Play videos only when the stage is visible.
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          isVisible = entry.isIntersecting;

          if (isVisible) {
            playVideo(videos[currentIndex]);
          } else {
            videos.forEach(pauseVideo);
          }
        },
        {
          threshold: 0.15
        }
      );

      observer.observe(section);
    } else {
      isVisible = true;
      playVideo(videos[currentIndex]);
    }

    // Pause videos when the browser tab is inactive.
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        videos.forEach(pauseVideo);
      } else if (isVisible) {
        playVideo(videos[currentIndex]);
      }
    });

    // Load the second video after the first is ready.
    if (videos[1]) {
      const preloadNext = () => {
        loadVideo(videos[1]);
      };

      videos[0].addEventListener("canplay", preloadNext, { once: true });
    }

    updateDots();
  }

  /* ---------------------------------------------------------
     4. WORK — HORIZONTAL SLIDER
     --------------------------------------------------------- */

  function initWorkSlider() {
    const track = document.querySelector(SELECTORS.workTrack);

    if (!track) return;

    const cards = [...track.querySelectorAll(SELECTORS.workCards)];

    if (!cards.length) return;

    const progress = document.querySelector(SELECTORS.workProgress);

    const currentOutput = document.querySelector(SELECTORS.workCurrent);

    const totalOutput = document.querySelector(SELECTORS.workTotal);

    const arrows = [...document.querySelectorAll(SELECTORS.workArrows)];

    const initialIndex = Math.min(3, cards.length - 1);

    let activeIndex = initialIndex;
    let scrollFrame = 0;
    let resizeFrame = 0;

    if (totalOutput) {
      totalOutput.textContent = pad(cards.length);
    }

    // Find the card closest to the center of the track.
    const getCenteredIndex = () => {
      const trackCenter = track.getBoundingClientRect().left + track.clientWidth / 2;

      let closestIndex = 0;
      let closestDistance = Infinity;

      cards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();

        const cardCenter = rect.left + rect.width / 2;

        const distance = Math.abs(trackCenter - cardCenter);

        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      return closestIndex;
    };

    const updateUI = () => {
      const maxScroll = track.scrollWidth - track.clientWidth;

      const ratio = maxScroll > 0 ? track.scrollLeft / maxScroll : 0;

      if (progress) {
        progress.style.transform = `scaleX(${Math.max(0, Math.min(1, ratio))})`;
      }

      const nextIndex = getCenteredIndex();

      if (nextIndex !== activeIndex) {
        activeIndex = nextIndex;

        if (currentOutput) {
          currentOutput.textContent = pad(activeIndex + 1);
        }
      }
    };

    const scheduleUpdate = () => {
      if (scrollFrame) return;

      scrollFrame = window.requestAnimationFrame(() => {
        updateUI();
        scrollFrame = 0;
      });
    };

    // Center a specific card inside the slider.
    const scrollToCard = (index) => {
      const card = cards[index];

      if (!card) return;

      const trackRect = track.getBoundingClientRect();
      const cardRect = card.getBoundingClientRect();

      const delta = cardRect.left + cardRect.width / 2 - (trackRect.left + track.clientWidth / 2);

      track.scrollTo({
        left: track.scrollLeft + delta,
        behavior: reducedMotion ? "auto" : "smooth"
      });
    };

    track.addEventListener("scroll", scheduleUpdate, { passive: true });

    // Previous / Next buttons.
    arrows.forEach((button) => {
      button.addEventListener("click", () => {
        const direction = Number(button.dataset.workDir);

        if (!Number.isFinite(direction) || direction === 0) {
          return;
        }

        const current = getCenteredIndex();

        const target = Math.max(0, Math.min(cards.length - 1, current + Math.sign(direction)));

        scrollToCard(target);
      });
    });

    const initializePosition = () => {
      scrollToCard(initialIndex);
      updateUI();
    };

    // Wait for layout and images before positioning.
    if (document.readyState === "complete") {
      window.requestAnimationFrame(initializePosition);
    } else {
      window.addEventListener("load", initializePosition, { once: true });
    }

    // Recalculate after responsive layout changes.
    if ("ResizeObserver" in window) {
      const resizeObserver = new ResizeObserver(() => {
        if (resizeFrame) {
          cancelAnimationFrame(resizeFrame);
        }

        resizeFrame = requestAnimationFrame(() => {
          scrollToCard(activeIndex);
          updateUI();

          resizeFrame = 0;
        });
      });

      resizeObserver.observe(track);
    } else {
      window.addEventListener(
        "resize",
        () => {
          if (resizeFrame) {
            cancelAnimationFrame(resizeFrame);
          }

          resizeFrame = requestAnimationFrame(() => {
            scrollToCard(activeIndex);
            updateUI();

            resizeFrame = 0;
          });
        },
        { passive: true }
      );
    }

    updateUI();
  }

  /* ---------------------------------------------------------
     INIT
     --------------------------------------------------------- */

  function init() {
    initHeader();
    initNavigation();
    initStage();
    initWorkSlider();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
