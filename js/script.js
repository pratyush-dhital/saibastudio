// Saiba Studio interactions — accessible, dependency-free and Vercel-ready.
(() => {
  const $ = (s, r = document) => r.querySelector(s),
    $$ = (s, r = document) => [...r.querySelectorAll(s)];
  $$("#year").forEach((el) => (el.textContent = new Date().getFullYear()));
  const toggle = $(".menu-toggle"),
    nav = $(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    $$("a", nav).forEach((a) =>
      a.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }),
    );
  }
  $$("[data-carousel]").forEach((carousel) => {
    const slides = $$(".carousel-slide", carousel),
      dots = $$(".carousel-dots button", carousel),
      count = $(".carousel-count", carousel);
    let current = 0,
      startX = 0;
    const show = (i) => {
      current = (i + slides.length) % slides.length;
      slides.forEach((s, n) => s.classList.toggle("is-active", n === current));
      dots.forEach((d, n) => {
        d.classList.toggle("is-active", n === current);
        d.setAttribute("aria-pressed", String(n === current));
      });
      if (count)
        count.textContent = `${String(current + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
    };
    $(".carousel-arrow.prev", carousel)?.addEventListener("click", () =>
      show(current - 1),
    );
    $(".carousel-arrow.next", carousel)?.addEventListener("click", () =>
      show(current + 1),
    );
    dots.forEach((d, i) => d.addEventListener("click", () => show(i)));
    carousel.addEventListener(
      "touchstart",
      (e) => {
        startX = e.changedTouches[0].clientX;
      },
      { passive: true },
    );
    carousel.addEventListener(
      "touchend",
      (e) => {
        const dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 45) show(current + (dx < 0 ? 1 : -1));
      },
      { passive: true },
    );
    show(0);
  });
  const filters = $$(".filter-btn"),
    cards = $$(".project-card"),
    emptyNote = $(".filter-empty");
  filters.forEach((btn) =>
    btn.addEventListener("click", () => {
      filters.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const f = (btn.dataset.filter || "all").trim().toLowerCase();
      let visible = 0;
      cards.forEach((c) => {
        const cats = (c.dataset.filter || "")
          .toLowerCase()
          .split("|")
          .map((s) => s.trim());
        const hide = f !== "all" && !cats.includes(f);
        c.classList.toggle("hidden", hide);
        c.hidden = hide;
        if (!hide) visible++;
      });
      if (emptyNote) emptyNote.hidden = visible > 0;
    }),
  );
  const modal = $(".project-detail");
  if (modal) {
    const panel = $(".detail-panel", modal),
      detailGallery = $(".detail-gallery", modal),
      detailCopy = $(".detail-copy", modal),
      detailArticle = $(".detail-article", modal);
    const image = $(".detail-media-image", modal),
      video = $(".detail-media-video", modal),
      insta = $(".detail-media-instagram", modal);
    const prev = $(".detail-prev", modal),
      next = $(".detail-next", modal),
      count = $(".detail-count", modal);
    const lightbox = $(".media-lightbox"),
      lightboxImage = $(".lightbox-image", lightbox),
      lightboxVideo = $(".lightbox-video", lightbox),
      lightboxInsta = $(".lightbox-instagram", lightbox);
    const lightboxControls = $(".lightbox-controls", lightbox),
      lightboxPrev = $(".lightbox-prev", lightbox),
      lightboxNext = $(".lightbox-next", lightbox),
      lightboxCount = $(".lightbox-count", lightbox),
      lightboxCaption = $(".lightbox-caption", lightbox);
    let gallery = [],
      captions = [],
      active = 0;
    const stopVideo = (el) => {
      if (el) {
        el.pause();
        el.removeAttribute("src");
        el.load();
      }
    };
    const clearFrame = (el) => {
      if (el) {
        el.hidden = true;
        el.removeAttribute("src");
      }
    };
    const kind = (item) =>
      item.startsWith("video:")
        ? "video"
        : item.startsWith("instagram:")
          ? "instagram"
          : "image";
    const source = (item) => item.slice(item.indexOf(":") + 1);
    const instagramUrl = (id) =>
      `https://www.instagram.com/reel/${encodeURIComponent(id)}/embed/`;
    const render = () => {
      if (!gallery.length) return;
      const item = gallery[active],
        type = kind(item);
      stopVideo(video);
      clearFrame(insta);
      image.hidden = type !== "image";
      video.hidden = type !== "video";
      if (type === "video") {
        video.src = source(item);
        video.load();
      } else if (type === "instagram") {
        insta.hidden = false;
        insta.src = instagramUrl(source(item));
      } else {
        image.src = item;
        image.alt = `${$(".detail-copy h2", modal).textContent} — image ${active + 1}`;
      }
      count.textContent = `${String(active + 1).padStart(2, "0")} / ${String(gallery.length).padStart(2, "0")}`;
      prev.disabled = next.disabled = gallery.length < 2;
      $(".detail-enlarge", modal).textContent =
        type === "video"
          ? "⤢ ENLARGE VIDEO"
          : type === "instagram"
            ? "⤢ ENLARGE VIDEO"
            : "⤢ ENLARGE IMAGE";
    };
    const closeLightbox = () => {
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
      stopVideo(lightboxVideo);
      lightboxImage.hidden = true;
      clearFrame(lightboxInsta);
      if (lightboxCaption) {
        lightboxCaption.hidden = true;
        lightboxCaption.textContent = "";
      }
    };
    const syncLightbox = () => {
      if (!gallery.length) return;
      const item = gallery[active],
        type = kind(item),
        cap = captions[active] || "";
      stopVideo(lightboxVideo);
      lightboxImage.hidden = type !== "image";
      lightboxVideo.hidden = type !== "video";
      clearFrame(lightboxInsta);
      if (type === "video") {
        lightboxVideo.src = source(item);
        lightboxVideo.load();
      } else if (type === "instagram") {
        lightboxInsta.hidden = false;
        lightboxInsta.src = instagramUrl(source(item));
      } else {
        lightboxImage.src = item;
        lightboxImage.alt =
          cap ||
          `${$(".detail-copy h2", modal).textContent} — image ${active + 1}`;
      }
      if (lightboxCaption) {
        lightboxCaption.textContent = cap;
        lightboxCaption.hidden = !cap;
      }
      if (lightboxCount)
        lightboxCount.textContent = `${String(active + 1).padStart(2, "0")} / ${String(gallery.length).padStart(2, "0")}`;
      if (lightboxControls) lightboxControls.hidden = gallery.length < 2;
      if (lightboxPrev) lightboxPrev.disabled = gallery.length < 2;
      if (lightboxNext) lightboxNext.disabled = gallery.length < 2;
    };
    const enlarge = (idx) => {
      if (typeof idx === "number" && idx >= 0 && idx < gallery.length) {
        active = idx;
        render();
      }
      syncLightbox();
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      $(".lightbox-close", lightbox).focus();
    };
    const close = () => {
      closeLightbox();
      stopVideo(video);
      clearFrame(insta);
      if (detailArticle) {
        detailArticle.hidden = true;
        detailArticle.innerHTML = "";
      }
      modal.classList.remove("open", "is-article");
      document.body.classList.remove("modal-open");
    };
    const move = (step) => {
      active = (active + step + gallery.length) % gallery.length;
      render();
      if (lightbox?.classList.contains("open")) syncLightbox();
    };
    cards.forEach((card) => {
      const activate = () => {
        const d = card.dataset;
        gallery = d.gallery
          ? d.gallery.split("|").filter(Boolean)
          : [d.image].filter(Boolean);
        captions = [];
        active = 0;
        $(".detail-kicker", modal).textContent =
          `${d.category || "PROJECT"} / ${d.year || ""}`;
        $(".detail-copy h2", modal).textContent = d.title || "Project";
        $(".detail-description", modal).textContent = d.description || "";
        const tpl = d.article ? document.getElementById(d.article) : null;
        if (tpl && detailArticle) {
          detailArticle.innerHTML = "";
          detailArticle.appendChild(tpl.content.cloneNode(true));
          detailArticle.hidden = false;
          if (detailGallery) detailGallery.hidden = true;
          if (detailCopy) detailCopy.hidden = true;
          modal.classList.add("is-article");
          $$("[data-lightbox-index]", detailArticle).forEach((btn) => {
            const idx = Number(btn.dataset.lightboxIndex);
            if (!Number.isNaN(idx))
              captions[idx] = btn.dataset.caption || $("img", btn)?.alt || "";
            btn.addEventListener("click", () => enlarge(idx));
          });
        } else {
          if (detailArticle) {
            detailArticle.hidden = true;
            detailArticle.innerHTML = "";
          }
          if (detailGallery) detailGallery.hidden = false;
          if (detailCopy) detailCopy.hidden = false;
          modal.classList.remove("is-article");
          render();
        }
        if (panel) panel.scrollTop = 0;
        modal.classList.add("open");
        document.body.classList.add("modal-open");
        $(".close-detail", modal).focus();
      };
      card.addEventListener("click", activate);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activate();
        }
      });
    });
    // Deep links such as projects.html#rakshit-residence should open the matching gallery.
    const openHashProject = () => {
      const id = decodeURIComponent(window.location.hash.replace(/^#/, ""));
      if (!id) return;
      const target = document.getElementById(id);
      if (target?.classList.contains("project-card")) target.click();
    };
    if (window.location.hash) {
      requestAnimationFrame(openHashProject);
    }
    window.addEventListener("hashchange", openHashProject);
    image?.addEventListener("click", () => enlarge());
    image.style.cursor = "zoom-in";
    video?.addEventListener("dblclick", () => enlarge());
    insta?.addEventListener("dblclick", () => enlarge());
    prev?.addEventListener("click", () => move(-1));
    next?.addEventListener("click", () => move(1));
    lightboxPrev?.addEventListener("click", () => move(-1));
    lightboxNext?.addEventListener("click", () => move(1));
    $(".detail-enlarge", modal)?.addEventListener("click", () => enlarge());
    $(".close-detail", modal)?.addEventListener("click", close);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) close();
    });
    $(".lightbox-close", lightbox)?.addEventListener("click", closeLightbox);
    lightbox?.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (lightbox?.classList.contains("open")) {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") move(-1);
        if (e.key === "ArrowRight") move(1);
        return;
      }
      if (!modal.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") move(-1);
      if (e.key === "ArrowRight") move(1);
    });
  }
  // Homepage project imagery: route featured images to the matching project detail entry.
  if (!document.body.classList.contains("page-projects")) {
    const homeProjectLinks = [
      [".atlas-visual img", "projects.html#mukkang-project"],
      [".interior-feature-image img", "projects.html#rakshit-residence"],
    ];
    homeProjectLinks.forEach(([selector, url]) => {
      const img = $(selector);
      if (img) {
        img.style.cursor = "pointer";
        img.setAttribute("tabindex", "0");
        img.setAttribute("role", "link");
        img.setAttribute("aria-label", "Open project details");
        const go = () => {
          window.location.href = url;
        };
        img.addEventListener("click", go);
        img.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            go();
          }
        });
      }
    });
  }

  const form = $("#enquiry-form");
  if (form)
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const d = new FormData(form),
        subject = encodeURIComponent("Project enquiry — Saiba Studio"),
        body = encodeURIComponent(
          `Name: ${d.get("name")}\nEmail: ${d.get("email")}\nProject type: ${d.get("type")}\n\n${d.get("message")}`,
        );
      window.location.href = `mailto:contact@saibastudio.in?subject=${subject}&body=${body}`;
    });

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const isProjectsPage = document.body.classList.contains("page-projects");
  const hasAnime = typeof window.anime === "function";
  const hero = $(".hero-impact");
  const revealTargets = $$(
    "main section:not(.hero-impact), .work-card, .project-card, .service-row, .team-card, .value-card",
  );
  if (reduceMotion) {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  } else if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          observer.unobserve(el);
          el.classList.add("is-visible");
          if (hasAnime) {
            window.anime({
              targets: el,
              opacity: [0, 1],
              translateY: [30, 0],
              duration: 900,
              easing: "easeOutCubic",
            });
            const children = $$(
              ".work-card, .project-card, .service-row, .value-card",
              el,
            );
            if (children.length > 1)
              window.anime({
                targets: children,
                opacity: [0, 1],
                translateY: [24, 0],
                delay: window.anime.stagger(105),
                duration: 760,
                easing: "easeOutCubic",
              });
          }
        }),
      { threshold: 0.13, rootMargin: "0px 0px -5% 0px" },
    );
    revealTargets.forEach((el) => {
      el.classList.add("reveal-on-scroll");
      observer.observe(el);
    });
  } else revealTargets.forEach((el) => el.classList.add("is-visible"));

  if (hasAnime && !reduceMotion && !isProjectsPage) {
    // Cinematic, masked image reveal and staggered editorial headline.
    if (hero) {
      const heroImage = $(".hero-impact-image img", hero);
      if (heroImage) {
        window.anime({
          targets: heroImage,
          clipPath: ["inset(0 0 100% 0)", "inset(0 0 0% 0)"],
          scale: [1.08, 1],
          duration: 1500,
          easing: "easeOutQuart",
        });
      }
      const intro = [
        $(".hero-impact-top", hero),
        $(".hero-impact-kicker", hero),
        $("#hero-title", hero),
        $(".hero-impact-bottom", hero),
        $(".hero-impact-index", hero),
      ].filter(Boolean);
      window.anime({
        targets: intro,
        opacity: [0, 1],
        translateY: [24, 0],
        delay: window.anime.stagger(145, { start: 260 }),
        duration: 950,
        easing: "easeOutCubic",
      });
      const title = $("#hero-title", hero);
      if (title)
        window.anime({
          targets: title,
          letterSpacing: ["-.12em", "-.105em"],
          duration: 1200,
          delay: 320,
          easing: "easeOutQuart",
        });
    }
    window.anime({
      targets: $$(".main-nav a"),
      opacity: [0, 1],
      translateY: [-9, 0],
      delay: window.anime.stagger(65, { start: 180 }),
      duration: 650,
      easing: "easeOutQuad",
    });
    // Image panels reveal as they enter view; hovering adds a restrained camera move.
    $$(
      ".work-image, .project-card .work-image, .split-image:not(.story-logo-frame), .interior-feature-image",
    ).forEach((frame) => {
      const img = $("img", frame);
      if (!img) return;
      frame.classList.add("motion-image-frame");
      if (!frame.closest(".hero-impact")) {
        const io = new IntersectionObserver(
          (entries) =>
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                frame.classList.add("image-revealed");
                io.disconnect();
              }
            }),
          { threshold: 0.12 },
        );
        io.observe(frame);
      }
      const card = frame.closest("a, .project-card");
      if (card) {
        card.addEventListener("mouseenter", () =>
          window.anime({
            targets: img,
            scale: 1.045,
            duration: 700,
            easing: "easeOutCubic",
          }),
        );
        card.addEventListener("mouseleave", () =>
          window.anime({
            targets: img,
            scale: 1,
            duration: 850,
            easing: "easeOutCubic",
          }),
        );
      }
    });
    // A very light scroll-linked drift on the hero image, disabled on small screens.
    if (hero && window.matchMedia("(min-width: 761px)").matches) {
      let ticking = false;
      window.addEventListener(
        "scroll",
        () => {
          if (ticking) return;
          ticking = true;
          requestAnimationFrame(() => {
            const rect = hero.getBoundingClientRect(),
              progress = Math.max(
                -1,
                Math.min(1, -rect.top / Math.max(1, rect.height)),
              );
            const img = $(".hero-impact-image img", hero);
            if (img)
              img.style.transform = `translateY(${progress * 22}px) scale(1.015)`;
            ticking = false;
          });
        },
        { passive: true },
      );
    }
  }

  // Shared GSAP timeline for the Saiba Studio logo reveal (~3s).
  const buildLogoTimeline = (stage) => {
    const barClipRect = $(".logo-bar-clip-rect", stage);
    const saibaClips = $$(".logo-saiba-clip", stage);
    const saibaGlyphs = $$(".logo-saiba-letter", stage);
    const studioLetters = $$(".logo-studio-letter", stage);
    const allGlyphs = $$(".logo-glyph", stage);
    const sweepBeam = $(".logo-sweep-beam", stage);

    window.gsap.set(stage, { autoAlpha: 0 });
    window.gsap.set(allGlyphs, { fill: "#e4e2dc" });
    if (barClipRect) window.gsap.set(barClipRect, { attr: { height: 0 } });
    saibaClips.forEach((rect) =>
      window.gsap.set(rect, {
        attr: { y: Number(rect.dataset.bottomY), height: 0 },
      }),
    );
    window.gsap.set(saibaGlyphs, { y: 8 });
    studioLetters.forEach((el) =>
      window.gsap.set(el, {
        opacity: 0,
        x: Number(el.dataset.offsetX || 0),
      }),
    );
    if (sweepBeam) window.gsap.set(sweepBeam, { attr: { x: -280 } });

    const tl = window.gsap.timeline({ paused: true });
    tl.to(stage, { autoAlpha: 1, duration: 0.45, ease: "power2.out" }, 0)
      .to(
        barClipRect,
        {
          attr: { height: Number(barClipRect?.dataset.fullHeight || 275.25) },
          duration: 0.7,
          ease: "power3.inOut",
        },
        0.32,
      )
      .to(
        saibaClips,
        {
          attr: {
            y: (_, el) => Number(el.dataset.fullY),
            height: (_, el) => Number(el.dataset.fullHeight),
          },
          duration: 0.6,
          stagger: 0.11,
          ease: "power3.out",
        },
        0.85,
      )
      .to(
        saibaGlyphs,
        {
          y: 0,
          duration: 0.6,
          stagger: 0.11,
          ease: "power3.out",
        },
        0.85,
      )
      .to(
        studioLetters,
        {
          opacity: 1,
          x: 0,
          duration: 0.86,
          ease: "power3.out",
        },
        1.62,
      )
      .to(
        sweepBeam,
        {
          attr: { x: 860 },
          duration: 0.72,
          ease: "power2.inOut",
        },
        2.26,
      )
      .to(
        allGlyphs,
        {
          fill: "#ffffff",
          duration: 0.45,
          ease: "power1.out",
        },
        2.55,
      );

    return tl;
  };

  // Home page: Opening logo animation curtain that transitions into the home page.
  const introCurtain = $("[data-site-intro]");
  if (introCurtain) {
    const dismissCurtain = () => {
      document.body.classList.remove("intro-active");
      introCurtain.hidden = true;
      introCurtain.style.display = "none";
    };

    const introStage = $("[data-logo-animation]", introCurtain);
    if (
      reduceMotion ||
      typeof window.gsap === "undefined" ||
      !introStage
    ) {
      dismissCurtain();
    } else {
      const skipBtn = $("[data-intro-skip]", introCurtain);
      const mainEl = $("main");
      const tl = buildLogoTimeline(introStage);
      let skipped = false;

      tl.to(
        introStage,
        { autoAlpha: 0, scale: 0.985, duration: 0.42, ease: "power2.inOut" },
        3.3,
      );
      if (skipBtn) {
        tl.to(skipBtn, { autoAlpha: 0, duration: 0.25 }, 3.25);
      }
      tl.to(
        introCurtain,
        {
          yPercent: -100,
          duration: 0.85,
          ease: "power3.inOut",
          onComplete: dismissCurtain,
        },
        3.42,
      );
      if (mainEl) {
        tl.fromTo(
          mainEl,
          { y: 18 },
          { y: 0, duration: 0.8, ease: "power3.out", clearProps: "transform" },
          3.55,
        );
      }

      const skipIntro = () => {
        if (skipped) return;
        skipped = true;
        tl.kill();
        window.gsap.to(introCurtain, {
          yPercent: -100,
          duration: 0.48,
          ease: "power3.inOut",
          onComplete: dismissCurtain,
        });
      };

      skipBtn?.addEventListener("click", skipIntro);
      window.addEventListener(
        "keydown",
        (e) => {
          if (e.key === "Escape") skipIntro();
        },
        { once: true },
      );

      tl.play();
    }
  }

  // Our Story: Saiba Studio original logo GSAP opening sequence (~3s, plays once on viewport entry).
  const storyLogoStage = $(".story-logo-frame [data-logo-animation]");
  if (storyLogoStage && typeof window.gsap !== "undefined" && !reduceMotion) {
    const tl = buildLogoTimeline(storyLogoStage);
    let played = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!played && entries.some((entry) => entry.isIntersecting)) {
          played = true;
          tl.play();
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(
      storyLogoStage.closest(".story-logo-frame") || storyLogoStage,
    );
  }
})();
