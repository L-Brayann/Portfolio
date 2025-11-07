// ========= Prefers reduced motion =========
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ========= Menu mobile (toggle) =========
const navToggle = document.querySelector(".nav-toggle");
const menu = document.getElementById("menu");

if (navToggle && menu) {
  const closeMenu = () => {
    menu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  };

  navToggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Fecha ao clicar num link
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) closeMenu();
  });

  // Fecha com ESC
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });
}

// ========= Botão "Copiar e-mail" =========
const copyBtn = document.getElementById("copy-email-btn");
const emailSpan = document.getElementById("email-copy");

if (copyBtn && emailSpan) {
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(emailSpan.textContent.trim());
      copyBtn.innerHTML = '<i class="fas fa-check"></i> Copiado!';
      copyBtn.style.filter = "brightness(1.2)";
      setTimeout(() => {
        copyBtn.innerHTML = '<i class="fas fa-copy"></i> Copiar e-mail';
        copyBtn.style.filter = "";
      }, 1800);
    } catch {
      alert("Não foi possível copiar. Copie manualmente: " + emailSpan.textContent.trim());
    }
  });
}

// ========= Scroll reveal =========
if (!prefersReducedMotion && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries, obs) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
} else {
  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
}

// ========= Ano automático =========
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ========= Efeito de digitação =========
document.addEventListener("DOMContentLoaded", () => {
  const typingElement = document.getElementById("typing-text");
  if (!typingElement) return;

  const texts = ["Prazer, meu nome é Luan", "Bem-vindo 👋"];
  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const current = texts[textIndex];
    const partial = current.substring(0, charIndex);

    // destaca "Luan" conforme digita
    const formatted = partial.replace(
      /(L)(u?)(a?)(n?)/,
      (_, l, u, a, n) => `<span class="typing-accent">${l}${u}${a}${n}</span>`
    );

    typingElement.innerHTML = formatted;

    let speed = isDeleting ? 40 : 100;

    if (!isDeleting && charIndex < current.length) {
      charIndex++;
    } else if (!isDeleting && charIndex === current.length) {
      setTimeout(() => (isDeleting = true), 1000);
    } else if (isDeleting && charIndex > 0) {
      charIndex--;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
    }

    setTimeout(type, speed);
  }

  type();
});
