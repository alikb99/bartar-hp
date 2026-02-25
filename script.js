(function () {
  const hamburger = document.querySelector("[data-hamburger]");
  const mobileNav = document.querySelector("[data-mobile-nav]");
  const closeNavLinks = document.querySelectorAll("[data-close-nav]");

  const modal = document.querySelector("[data-modal]");
  const openModalBtns = document.querySelectorAll("[data-open-modal]");
  const closeModalBtns = document.querySelectorAll("[data-close-modal]");

  const accordion = document.querySelector("[data-accordion]");
  const toastBox = document.querySelector("[data-toast-box]");

  // Contact form
  const contactForm = document.getElementById("contactForm");

  function setAriaExpanded(el, value) {
    if (!el) return;
    el.setAttribute("aria-expanded", value ? "true" : "false");
  }

  // Mobile nav
  function toggleMobileNav(force) {
    if (!mobileNav || !hamburger) return;
    const shouldOpen =
      typeof force === "boolean" ? force : !mobileNav.classList.contains("is-open");
    mobileNav.classList.toggle("is-open", shouldOpen);
    setAriaExpanded(hamburger, shouldOpen);
  }

  if (hamburger && mobileNav) {
    hamburger.addEventListener("click", () => toggleMobileNav());
    closeNavLinks.forEach((a) =>
      a.addEventListener("click", () => toggleMobileNav(false))
    );
    window.addEventListener("resize", () => {
      if (window.innerWidth > 980) toggleMobileNav(false);
    });
  }

  // Modal
  function openModal() {
    if (!modal) return;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  if (modal) {
    openModalBtns.forEach((b) => b.addEventListener("click", openModal));
    closeModalBtns.forEach((b) => b.addEventListener("click", closeModal));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
    });
  }

  // Accordion
  if (accordion) {
    accordion.addEventListener("click", (e) => {
      const btn = e.target.closest(".acc-btn");
      if (!btn) return;

      const item = btn.closest(".acc-item");
      const panel = item.querySelector(".acc-panel");
      const isOpen = btn.getAttribute("aria-expanded") === "true";

      // close others
      accordion.querySelectorAll(".acc-item").forEach((it) => {
        const b = it.querySelector(".acc-btn");
        const p = it.querySelector(".acc-panel");
        if (b) b.setAttribute("aria-expanded", "false");
        if (p) p.hidden = true;
      });

      // toggle current
      btn.setAttribute("aria-expanded", (!isOpen).toString());
      if (panel) panel.hidden = isOpen;
    });
  }

  // Toast
  function showToast(message) {
    if (!toastBox) return;

    const el = document.createElement("div");
    el.className = "toast__item";
    el.textContent = message;

    toastBox.appendChild(el);

    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(6px)";
      el.style.transition = "all .18s ease";
    }, 2600);

    setTimeout(() => el.remove(), 3000);
  }

  // Click toast triggers
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-toast]");
    if (!t) return;
    showToast(t.getAttribute("data-toast"));
  });

  // ✅ AJAX Form Submit (بدون رفتن به send-mail.php)
  if (contactForm) {
    contactForm.addEventListener("submit", async function (e) {
      e.preventDefault();

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const oldText = submitBtn ? submitBtn.textContent : "";

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "در حال ارسال...";
      }

      try {
        const formData = new FormData(contactForm);

        const res = await fetch("send-mail.php", {
          method: "POST",
          body: formData,
        });

        const text = (await res.text()).trim();

        if (text === "success") {
          showToast("درخواست شما با موفقیت ثبت شد ✅");
          contactForm.reset();
        } else if (text === "invalid") {
          showToast("لطفا همه فیلدها را کامل کنید.");
        } else {
          showToast("ارسال انجام نشد. لطفا دوباره تلاش کنید.");
        }
      } catch (err) {
        showToast("مشکل در ارتباط با سرور ❌");
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = oldText;
        }
      }
    });
  }
  // AJAX Modal Form
const modalForm = document.getElementById("modalForm");

if (modalForm) {
  modalForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const submitBtn = modalForm.querySelector('button[type="submit"]');
    const oldText = submitBtn ? submitBtn.textContent : "";

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "در حال ارسال...";
    }

    try {
      const formData = new FormData(modalForm);

      const res = await fetch("send-mail.php", {
        method: "POST",
        body: formData,
      });

      const text = (await res.text()).trim();

      if (text === "success") {
        showToast("درخواست شما با موفقیت ثبت شد ✅");
        modalForm.reset();
        closeModal(); // بستن مودال بعد از موفقیت
      } else {
        showToast("ارسال انجام نشد. لطفا دوباره تلاش کنید.");
      }
    } catch (err) {
      showToast("مشکل در ارتباط با سرور ❌");
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = oldText;
      }
    }
  });
}
})();