document.documentElement.classList.add("js");

$(function () {
  const $menu = $(".menu-toggle");
  const $navigation = $(".site-nav");

  $menu.on("click", function () {
    const isOpen = $(this).attr("aria-expanded") === "true";
    $(this).attr("aria-expanded", String(!isOpen));
    $navigation.stop(true, true).slideToggle(180).toggleClass("is-open", !isOpen);
  });

  $(".site-nav a").on("click", function () {
    if (window.matchMedia("(max-width: 640px)").matches) {
      $navigation.stop(true, true).slideUp(150).removeClass("is-open");
      $menu.attr("aria-expanded", "false");
    }
  });

  const year = new Date().getFullYear();
  $("#current-year, #footer-year").text(year);
  $("#print-page").on("click", function () { window.print(); });

  const revealTargets = document.querySelectorAll(
    ".overview-card, .quote-card, .profile-aside, .detail-content, .education-card, .resume-section, .timeline-item, .skill-item, .project-card, .data-row, .interest-tags span, .page-hero-inner, .contact-band"
  );
  revealTargets.forEach((element, index) => {
    element.classList.add("reveal");
    element.style.transitionDelay = `${(index % 4) * 90}ms`;
  });

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });
    revealTargets.forEach((element) => revealObserver.observe(element));
  } else {
    revealTargets.forEach((element) => element.classList.add("is-visible"));
  }

  const photoFrame = document.querySelector(".photo-frame");
  if (photoFrame && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    photoFrame.addEventListener("pointermove", (event) => {
      const bounds = photoFrame.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      photoFrame.style.transform = `rotateY(${x * 3.5}deg) rotateX(${-y * 3.5}deg) translateY(-3px)`;
    });
    photoFrame.addEventListener("pointerleave", () => { photoFrame.style.transform = ""; });
  }

  document.querySelectorAll(".button").forEach((button) => {
    button.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse") return;
      const bounds = button.getBoundingClientRect();
      const x = event.clientX - bounds.left - bounds.width / 2;
      const y = event.clientY - bounds.top - bounds.height / 2;
      button.style.transform = `translate3d(${x * 0.08}px, ${y * 0.12 - 2}px, 0)`;
    });
    button.addEventListener("pointerleave", () => { button.style.transform = ""; });
  });
});
  const scrollProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
    document.documentElement.style.setProperty("--scroll-progress", String(progress));
  };
  let scrollFrame = 0;
  window.addEventListener("scroll", () => {
    if (scrollFrame) return;
    scrollFrame = window.requestAnimationFrame(() => {
      scrollProgress();
      scrollFrame = 0;
    });
  }, { passive: true });
  scrollProgress();

  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse") return;
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      card.style.setProperty("--mouse-x", `${event.clientX - bounds.left}px`);
      card.style.setProperty("--mouse-y", `${event.clientY - bounds.top}px`);
      card.style.transform = `perspective(1000px) rotateX(${-y * 4}deg) rotateY(${x * 5}deg) translateY(-4px)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
