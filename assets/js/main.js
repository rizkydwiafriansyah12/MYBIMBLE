const MyBimbel = {
  debounce(callback, wait = 160) {
    let timeoutId;

    return (...args) => {
      window.clearTimeout(timeoutId);
      timeoutId = window.setTimeout(() => callback(...args), wait);
    };
  },

  init() {
    document.documentElement.classList.add("js-ready");
    this.bindMenu();
    this.bindFaq();
    this.bindLeadForm();
    this.bindActiveNav();
    this.bindAdminAuth();
    this.bindDashboard();
  },

  bindMenu() {
    const toggle = document.querySelector("[data-menu-toggle]");
    const menu = document.querySelector("[data-mobile-menu]");

    if (!toggle || !menu) return;

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!isOpen));
      menu.classList.toggle("hidden", isOpen);
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        toggle.setAttribute("aria-expanded", "false");
        menu.classList.add("hidden");
      });
    });
  },

  bindFaq() {
    document.querySelectorAll(".faq-item").forEach((item) => {
      const button = item.querySelector(".faq-button");

      if (!button) return;

      button.addEventListener("click", () => {
        const isOpen = !item.classList.contains("is-open");
        document.querySelectorAll(".faq-item").forEach((entry) => {
          entry.classList.remove("is-open");
          entry.querySelector(".faq-button")?.setAttribute("aria-expanded", "false");
        });

        item.classList.toggle("is-open", isOpen);
        button.setAttribute("aria-expanded", String(isOpen));
      });
    });
  },

  bindLeadForm() {
    const form = document.querySelector("[data-lead-form]");
    const status = document.querySelector("[data-form-status]");

    if (!form || !status) return;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const phone = String(data.get("phone") || "").trim();
      const target = String(data.get("target") || "").trim();
      const grade = String(data.get("grade") || "").trim();
      const message = String(data.get("message") || "").trim();

      if (!name || !phone || !target || !grade) {
        status.textContent = "Mohon lengkapi nama, WhatsApp, target, dan kelas terlebih dahulu.";
        return;
      }

      const whatsappText = encodeURIComponent(
        `Halo MyBimbel, saya ingin daftar konsultasi.\n\nNama: ${name}\nWhatsApp: ${phone}\nTarget: ${target}\nKelas: ${grade}\nCatatan: ${message || "-"}`
      );
      const whatsappUrl = `https://wa.me/6281234567890?text=${whatsappText}`;

      status.textContent = `Terima kasih, ${name}. Data pendaftaran sudah siap. `;
      const link = document.createElement("a");
      link.className = "font-bold text-maroon underline";
      link.href = whatsappUrl;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "Kirim via WhatsApp";
      status.append(link, ".");
      form.reset();
    });
  },

  bindActiveNav() {
    const links = [...document.querySelectorAll(".nav-link, .mobile-link")].filter((link) =>
      link.getAttribute("href")?.startsWith("#")
    );

    if (!links.length || !("IntersectionObserver" in window)) return;

    const sections = links
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    const setActive = (id) => {
      links.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target?.id) setActive(visible.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0.15, 0.35, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));
  },

  isAdminAuthenticated() {
    return localStorage.getItem("mybimbel_admin_auth") === "true";
  },

  bindAdminAuth() {
    const loginForm = document.querySelector("[data-admin-login-form]");
    const statusText = document.querySelector("[data-admin-login-status]");
    const logoutButton = document.querySelector("[data-admin-logout]");
    const authKey = "mybimbel_admin_auth";
    const validUsername = "admin";
    const validPassword = "Admin2026";

    if (loginForm) {
      if (this.isAdminAuthenticated()) {
        window.location.href = "index.html";
        return;
      }

      loginForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const formData = new FormData(loginForm);
        const username = String(formData.get("username") || "").trim();
        const password = String(formData.get("password") || "").trim();

        if (!username || !password) {
          if (statusText) statusText.textContent = "Mohon masukkan username dan password admin.";
          return;
        }

        if (username === validUsername && password === validPassword) {
          localStorage.setItem(authKey, "true");
          window.location.href = "index.html";
          return;
        }

        if (statusText) statusText.textContent = "Username atau password tidak valid.";
      });
    }

    if (logoutButton) {
      logoutButton.addEventListener("click", () => {
        localStorage.removeItem(authKey);
        window.location.href = "login.html";
      });
    }
  },

  bindDashboard() {
    const authKey = "mybimbel_admin_auth";
    const isDashboard = window.location.pathname.endsWith("pages/dashboard/index.html") || window.location.pathname.endsWith("/dashboard/index.html");

    if (isDashboard && localStorage.getItem(authKey) !== "true") {
      window.location.href = "login.html";
      return;
    }

    const table = document.querySelector("[data-dashboard-table]");
    const form = document.querySelector("[data-cms-form]");

    if (!table || !form) return;

    const state = {
      module: "Dashboard",
      query: "",
      page: 1,
      perPage: 5,
      items: [
        {
          id: 1,
          title: "Hero UTBK Elite Track",
          module: "Banner",
          status: "Published",
          updated: "04 Jul 2026",
          description: "Banner utama landing page.",
        },
        {
          id: 2,
          title: "UTBK Intensive",
          module: "Program",
          status: "Published",
          updated: "04 Jul 2026",
          description: "Program persiapan PTN favorit.",
        },
        {
          id: 3,
          title: "Overseas Prep",
          module: "Program",
          status: "Published",
          updated: "04 Jul 2026",
          description: "Program persiapan kuliah luar negeri.",
        },
        {
          id: 4,
          title: "Anisa Nur",
          module: "Mentor",
          status: "Draft",
          updated: "03 Jul 2026",
          description: "Mentor UTBK Saintek.",
        },
        {
          id: 5,
          title: "Testimoni Orang Tua",
          module: "Testimoni",
          status: "Review",
          updated: "03 Jul 2026",
          description: "Feedback orang tua siswa.",
        },
        {
          id: 6,
          title: "Statistik Mentoring",
          module: "Prestasi",
          status: "Published",
          updated: "02 Jul 2026",
          description: "Ringkasan pencapaian akademik.",
        },
        {
          id: 7,
          title: "Prioritas Materi UTBK",
          module: "Artikel",
          status: "Review",
          updated: "02 Jul 2026",
          description: "Artikel strategi belajar.",
        },
        {
          id: 8,
          title: "Admission Clinic",
          module: "Galeri",
          status: "Draft",
          updated: "01 Jul 2026",
          description: "Dokumentasi sesi admission.",
        },
        {
          id: 9,
          title: "FAQ Laporan Orang Tua",
          module: "FAQ",
          status: "Published",
          updated: "01 Jul 2026",
          description: "Pertanyaan tentang progress report.",
        },
        {
          id: 10,
          title: "Pengaturan WhatsApp",
          module: "Settings",
          status: "Published",
          updated: "30 Jun 2026",
          description: "Nomor CTA WhatsApp.",
        },
        {
          id: 11,
          title: "Admin Konten",
          module: "Users",
          status: "Published",
          updated: "30 Jun 2026",
          description: "Akun pengelola konten.",
        },
      ],
    };

    const title = document.querySelector("[data-dashboard-title]");
    const caption = document.querySelector("[data-table-caption]");
    const search = document.querySelector("[data-dashboard-search]");
    const pageLabel = document.querySelector("[data-page-label]");
    const statusText = document.querySelector("[data-cms-status-text]");
    const preview = document.querySelector("[data-image-preview]");
    const uploadInput = document.querySelector("[data-image-upload]");
    const moduleInput = document.querySelector("[data-cms-module]");
    const idInput = document.querySelector("[data-cms-id]");
    const titleInput = document.querySelector("[data-cms-title-input]");
    const statusInput = document.querySelector("[data-cms-status]");
    const descriptionInput = document.querySelector("[data-cms-description]");

    const getFilteredItems = () => {
      return state.items.filter((item) => {
        const matchesModule = state.module === "Dashboard" || item.module === state.module;
        const haystack = `${item.title} ${item.module} ${item.status}`.toLowerCase();
        return matchesModule && haystack.includes(state.query.toLowerCase());
      });
    };

    const updateStats = () => {
      const total = document.querySelector("[data-stat-total]");
      const published = document.querySelector("[data-stat-published]");
      const draft = document.querySelector("[data-stat-draft]");

      if (total) total.textContent = state.items.length;
      if (published) {
        published.textContent = state.items.filter((item) => item.status === "Published").length;
      }
      if (draft) draft.textContent = state.items.filter((item) => item.status === "Draft").length;
    };

    const renderTable = () => {
      const filtered = getFilteredItems();
      const totalPages = Math.max(1, Math.ceil(filtered.length / state.perPage));
      state.page = Math.min(state.page, totalPages);
      const start = (state.page - 1) * state.perPage;
      const visible = filtered.slice(start, start + state.perPage);

      table.innerHTML = visible
        .map((item) => {
          const statusClass = item.status.toLowerCase();
          return `
            <tr>
              <td>
                <strong class="block text-maroon">${item.title}</strong>
                <span class="text-xs text-ink/50">${item.description}</span>
              </td>
              <td>${item.module}</td>
              <td><span class="dashboard-status is-${statusClass}">${item.status}</span></td>
              <td>${item.updated}</td>
              <td>
                <div class="flex flex-col gap-2 sm:flex-row">
                  <button class="dashboard-ghost-button" type="button" data-edit-id="${item.id}">Edit</button>
                  <button class="dashboard-danger-button" type="button" data-delete-id="${item.id}">Hapus</button>
                </div>
              </td>
            </tr>
          `;
        })
        .join("");

      if (!visible.length) {
        table.innerHTML = `
          <tr>
            <td colspan="5">Konten tidak ditemukan.</td>
          </tr>
        `;
      }

      if (pageLabel) pageLabel.textContent = `${state.page} / ${totalPages}`;
      document.querySelector("[data-prev-page]")?.toggleAttribute("disabled", state.page <= 1);
      document.querySelector("[data-next-page]")?.toggleAttribute("disabled", state.page >= totalPages);
      if (caption) {
        caption.textContent =
          state.module === "Dashboard"
            ? "Mengelola semua konten landing page."
            : `Mengelola konten modul ${state.module}.`;
      }
      updateStats();
    };

    const resetForm = () => {
      form.reset();
      idInput.value = "";
      moduleInput.value = state.module === "Dashboard" ? "Banner" : state.module;
      if (uploadInput) uploadInput.value = "";
      if (preview) preview.textContent = "Preview gambar";
      if (statusText) statusText.textContent = "";
    };

    document.querySelectorAll("[data-module]").forEach((button) => {
      button.addEventListener("click", () => {
        state.module = button.dataset.module || "Dashboard";
        state.page = 1;
        document
          .querySelectorAll("[data-module]")
          .forEach((item) => item.classList.toggle("is-active", item === button));
        if (title) title.textContent = state.module;
        resetForm();
        renderTable();

        const nav = document.querySelector("[data-dashboard-nav]");
        const toggle = document.querySelector("[data-dashboard-menu-toggle]");
        if (nav && toggle && window.innerWidth < 1024) {
          nav.classList.add("hidden");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    });

    document.querySelector("[data-dashboard-menu-toggle]")?.addEventListener("click", (event) => {
      const toggle = event.currentTarget;
      const nav = document.querySelector("[data-dashboard-nav]");
      const isOpen = toggle.getAttribute("aria-expanded") === "true";

      if (!nav) return;

      toggle.setAttribute("aria-expanded", String(!isOpen));
      nav.classList.toggle("hidden", isOpen);
    });

    search?.addEventListener("input", this.debounce((event) => {
      state.query = event.target.value;
      state.page = 1;
      renderTable();
    }));

    document.querySelector("[data-prev-page]")?.addEventListener("click", () => {
      state.page = Math.max(1, state.page - 1);
      renderTable();
    });

    document.querySelector("[data-next-page]")?.addEventListener("click", () => {
      const totalPages = Math.max(1, Math.ceil(getFilteredItems().length / state.perPage));
      state.page = Math.min(totalPages, state.page + 1);
      renderTable();
    });

    document.querySelector("[data-new-content]")?.addEventListener("click", resetForm);
    document.querySelector("[data-reset-form]")?.addEventListener("click", resetForm);

    table.addEventListener("click", (event) => {
      const editButton = event.target.closest("[data-edit-id]");
      const deleteButton = event.target.closest("[data-delete-id]");

      if (deleteButton) {
        const id = Number(deleteButton.dataset.deleteId);
        const item = state.items.find((entry) => entry.id === id);
        state.items = state.items.filter((entry) => entry.id !== id);
        resetForm();
        if (statusText && item) statusText.textContent = `${item.title} dihapus dari UI CMS.`;
        renderTable();
        return;
      }

      if (!editButton) return;

      const item = state.items.find((entry) => entry.id === Number(editButton.dataset.editId));
      if (!item) return;

      idInput.value = item.id;
      moduleInput.value = item.module;
      titleInput.value = item.title;
      statusInput.value = item.status;
      descriptionInput.value = item.description;
      if (statusText) statusText.textContent = `${item.title} siap diedit.`;
      titleInput.focus();
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const payload = {
        id: Number(data.get("id")) || Date.now(),
        title: data.get("title"),
        module: data.get("module"),
        status: data.get("status"),
        updated: "04 Jul 2026",
        description: data.get("description") || "Konten CMS MyBimbel.",
      };

      const existingIndex = state.items.findIndex((item) => item.id === payload.id);
      if (existingIndex >= 0) {
        state.items[existingIndex] = payload;
      } else {
        state.items.unshift(payload);
      }

      state.module = payload.module;
      state.page = 1;
      document.querySelectorAll("[data-module]").forEach((button) => {
        button.classList.toggle("is-active", button.dataset.module === state.module);
      });
      if (title) title.textContent = state.module;
      if (statusText) statusText.textContent = `${payload.title} berhasil disimpan di UI CMS.`;
      renderTable();
    });

    uploadInput?.addEventListener("change", (event) => {
      const file = event.target.files?.[0];
      if (!file || !preview) return;

      const reader = new FileReader();
      reader.addEventListener("load", () => {
        preview.innerHTML = `<img src="${reader.result}" alt="Preview gambar CMS" />`;
      });
      reader.readAsDataURL(file);
    });

    resetForm();
    renderTable();
  },
};

document.addEventListener("DOMContentLoaded", () => {
  MyBimbel.init();
});
