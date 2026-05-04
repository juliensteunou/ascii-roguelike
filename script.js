const siteConfig = {
  projectName: "Les Profondeurs Oubliees",
  companyName: "Julien Steunou",
  supportEmail: "jsteunou+asciiroguelikesupport@gmail.com",
  supportResponseTime: "48 heures",
  buildLabel: "App 1.0.0 · com.jsteunou.asciiroguelike",
  platforms: "iOS et Android",
  lastUpdated: "4 mai 2026",
};

function applyConfig() {
  document.querySelectorAll("[data-config]").forEach((node) => {
    const key = node.dataset.config;
    if (siteConfig[key]) {
      node.textContent = siteConfig[key];
    }
  });

  document.querySelectorAll("[data-config-link]").forEach((node) => {
    const key = node.dataset.configLink;
    if (key === "mailtoSupport") {
      node.href = `mailto:${siteConfig.supportEmail}`;
      node.textContent = siteConfig.supportEmail;
    }
  });
}

function injectBannerIfPlaceholder() {
  if (!siteConfig.supportEmail.includes(".example")) {
    return;
  }

  const banner = document.createElement("div");
  banner.className = "config-banner";
  banner.innerHTML =
    "<strong>Configuration requise:</strong> remplacez l'adresse email, le nom du studio et la date de mise a jour dans <code>script.js</code> avant de publier sur Vercel.";

  const shell = document.querySelector(".page-shell");
  const hero = document.querySelector(".hero");
  if (shell && hero) {
    shell.insertBefore(banner, hero.nextSibling);
  }
}

applyConfig();
injectBannerIfPlaceholder();
