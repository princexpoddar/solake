(() => {
  "use strict";
  const byId = (id) => document.getElementById(id);
  const theme = document.querySelector(".theme");
  const root = document.documentElement;
  function showTheme() {
    theme.setAttribute("aria-pressed", String(root.dataset.theme === "dark"));
  }
  theme.onclick = () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("solake-theme", root.dataset.theme);
    } catch {}
    showTheme();
  };
  showTheme();

  const menu = document.querySelector(".menu");
  function openMenu(open) {
    byId("links").classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
  }
  menu.onclick = () => openMenu(menu.getAttribute("aria-expanded") !== "true");
  document.addEventListener("click", (e) => {
    if (!menu.contains(e.target)) openMenu(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && byId("links").classList.contains("open")) {
      openMenu(false);
      menu.focus();
    }
  });

  for (const d of document.querySelectorAll("dialog")) {
    d.querySelector("[data-close]").onclick = () => d.close();
    d.addEventListener("click", (e) => {
      const rect = d.getBoundingClientRect();
      if (
        e.target === d &&
        (e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom)
      )
        d.close();
    });
  }
  const player = byId("player"),
    video = player.querySelector("video");
  for (const link of document.querySelectorAll("[data-watch]")) {
    link.onclick = (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || !player.showModal) return;
      e.preventDefault();
      player.showModal();
      video.currentTime = Number(link.dataset.watch);
      video.play().catch(() => {}); // Native controls remain usable if autoplay is blocked.
    };
  }
  player.onclose = () => video.pause();

  const shots = byId("shots"),
    cards = Array.from(shots.children);
  const lb = byId("lightbox");
  let index = 0;
  function enlarge(n) {
    index = (n + cards.length) % cards.length;
    const target = cards[index],
      img = target.querySelector("img");
    lb.querySelector("img").src = img.src;
    lb.querySelector("img").alt = img.alt;
    byId("screen-title").textContent = target.dataset.title;
    byId("screen-desc").textContent = target.dataset.description;
    if (!lb.open) lb.showModal();
  }
  cards.forEach((card, i) => (card.onclick = () => enlarge(i)));
  byId("lb-prev").onclick = () => enlarge(index - 1);
  byId("lb-next").onclick = () => enlarge(index + 1);
  lb.onkeydown = (e) => {
    if (e.key === "ArrowLeft") enlarge(index - 1);
    if (e.key === "ArrowRight") enlarge(index + 1);
  };
  function ends() {
    byId("forward").disabled = shots.scrollLeft + shots.clientWidth >= shots.scrollWidth - 2;
    byId("back").disabled = shots.scrollLeft <= 2;
  }
  function scroll(dir) {
    const step = cards[1].offsetLeft - cards[0].offsetLeft;
    shots.scrollBy({
      left: dir * step,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }
  byId("back").onclick = () => scroll(-1);
  byId("forward").onclick = () => scroll(1);
  shots.addEventListener("scroll", ends, { passive: true });
  window.addEventListener("resize", ends);
  ends();
})();
