(() => {
  const body = document.body;
  const progress = document.querySelector(".reading-progress span");
  if (progress) {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const percent = scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0;
      progress.style.width = `${percent}%`;
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
  }

  const navigationLinks = document.querySelectorAll(".primary-navigation > a");
  const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
  navigationLinks.forEach((link) => {
    const linkPath = new URL(link.href).pathname.replace(/\/+$/, "") || "/";
    if (linkPath === currentPath || (currentPath !== "/" && linkPath !== "/" && currentPath.startsWith(linkPath))) {
      link.setAttribute("aria-current", "page");
    }
  });

  if ("IntersectionObserver" in window) {
    const revealTargets = document.querySelectorAll(
      ".hero-copy, .hero-visual, .section-heading, .post-card, .category-tile, .about-band-inner, .social-heading, .social-card, .profile-facts, .story-prose"
    );
    revealTargets.forEach((target, index) => {
      target.classList.add("reveal-ready");
      if (target.classList.contains("post-card") || target.classList.contains("social-card")) {
        target.style.setProperty("--reveal-index", String(index % 4));
      }
    });
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px" });
    revealTargets.forEach((target) => observer.observe(target));
  }
  const themeButton = document.querySelector(".theme-toggle");
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-navigation");

  if (themeButton) {
    let savedTheme = null;
    try {
      savedTheme = window.localStorage.getItem("limon-theme");
    } catch (error) {
      console.warn("Theme preference could not be read.", error);
    }
    if (savedTheme === "dark") body.classList.add("dark-mode");
    themeButton.addEventListener("click", () => {
      body.classList.toggle("dark-mode");
      try {
        window.localStorage.setItem("limon-theme", body.classList.contains("dark-mode") ? "dark" : "light");
      } catch (error) {
        console.warn("Theme preference could not be saved.", error);
      }
    });
  }

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      navigation.classList.toggle("is-open", !isOpen);
    });
    navigation.addEventListener("click", (event) => {
      if (event.target instanceof HTMLAnchorElement) {
        menuButton.setAttribute("aria-expanded", "false");
        navigation.classList.remove("is-open");
      }
    });
  }

  const search = document.querySelector("#post-search");
  const categoryFilter = document.querySelector("#category-filter");
  const postList = document.querySelector("#post-list");
  if (search && categoryFilter && postList) {
    const cards = Array.from(postList.querySelectorAll(".post-card"));
    const pagination = document.querySelector("#pagination");
    const resultCount = document.querySelector("#result-count");
    const noPosts = document.querySelector("#no-posts");
    const noResults = document.querySelector("#no-results");
    const pageSize = 9;
    let currentPage = 1;

    const updateList = () => {
      const query = search.value.trim().toLocaleLowerCase();
      const category = categoryFilter.value;
      const matchingCards = cards.filter((card) => {
        const text = card.textContent.toLocaleLowerCase();
        const matchesQuery = !query || text.includes(query);
        const categoryLabel = card.querySelector(".post-card-category")?.textContent.trim();
        const matchesCategory = !category || categoryLabel === category;
        return matchesQuery && matchesCategory;
      });
      const pageCount = Math.ceil(matchingCards.length / pageSize);
      currentPage = Math.min(currentPage, Math.max(pageCount, 1));
      cards.forEach((card) => card.classList.add("is-hidden"));
      matchingCards.slice((currentPage - 1) * pageSize, currentPage * pageSize)
        .forEach((card) => card.classList.remove("is-hidden"));
      if (resultCount) resultCount.textContent = `${matchingCards.length}টি লেখা`;
      if (noPosts) noPosts.classList.toggle("is-hidden", cards.length > 0);
      if (noResults) noResults.classList.toggle("is-hidden", cards.length === 0 || matchingCards.length > 0);

      if (pagination) {
        pagination.replaceChildren();
        for (let page = 1; page <= pageCount; page += 1) {
          const button = document.createElement("button");
          button.type = "button";
          button.textContent = String(page);
          button.setAttribute("aria-label", `পৃষ্ঠা ${page}`);
          if (page === currentPage) button.setAttribute("aria-current", "page");
          button.addEventListener("click", () => {
            currentPage = page;
            updateList();
            postList.scrollIntoView({ behavior: "smooth", block: "start" });
          });
          pagination.append(button);
        }
      }
    };

    search.addEventListener("input", () => {
      currentPage = 1;
      updateList();
    });
    categoryFilter.addEventListener("change", () => {
      currentPage = 1;
      updateList();
    });
    updateList();
  }

  const readingTarget = document.querySelector("#article-content");
  const readingLabel = document.querySelector("[data-reading-time]");
  if (readingTarget && readingLabel) {
    const words = readingTarget.textContent.trim().split(/\s+/).filter(Boolean).length;
    const minutes = Math.max(1, Math.ceil(words / 200));
    readingLabel.textContent = `${minutes} মিনিট পড়া`;
  }

  const copyButton = document.querySelector("[data-copy-article]");
  const shareButton = document.querySelector("[data-share-article]");
  const feedback = document.querySelector(".tool-feedback");
  const article = document.querySelector("#article-content");
  const articleTitle = document.querySelector(".article-heading h1")?.textContent.trim();

  if (copyButton && article && feedback) {
    copyButton.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(`${articleTitle}\n\n${article.innerText}`);
        feedback.textContent = "লেখাটি কপি হয়েছে।";
      } catch (error) {
        feedback.textContent = "কপি করা যায়নি—ব্রাউজারের অনুমতি পরীক্ষা করুন।";
        console.error("Article copy failed.", error);
      }
    });
  }
  if (shareButton && feedback) {
    shareButton.addEventListener("click", async () => {
      try {
        if (navigator.share) {
          await navigator.share({ title: articleTitle || document.title, url: window.location.href });
        } else {
          await navigator.clipboard.writeText(window.location.href);
          feedback.textContent = "লিংক কপি হয়েছে।";
        }
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
        feedback.textContent = "শেয়ার করা যায়নি।";
        console.error("Article share failed.", error);
      }
    });
  }
})();
