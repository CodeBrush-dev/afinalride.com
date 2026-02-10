// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.afinalride.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.afinalride.com","title_tag":"Equine Disposal Nebraska Options | A Final Ride Services","meta_description":"Compassionate horse death services in Nebraska. Equine disposal options including transport for burial, cremation and landfill per Nebraska horse regulations."},{"page_url":"https://www.afinalride.com/when-your-horse-dies","title_tag":"Horse Death Services & Disposal Help | A Final Ride","meta_description":"Horse death services in Nebraska. Learn equine disposal options including burial, cremation, composting and haul away under Nebraska horse regulations."},{"page_url":"https://www.afinalride.com/nebraska-rules","title_tag":"Nebraska Horse Regulations & Burial Rules | A Final Ride","meta_description":"Overview of Nebraska horse regulations and equine disposal options. Learn legal horse burial, cremation and disposal requirements in Nebraska."},{"page_url":"https://www.afinalride.com/final-ride-services","title_tag":"Final Ride Services & Equine Disposal | A Final Ride","meta_description":"Caring, compassionate horse disposal help Nebraska. Final Ride Services provides compliant equine disposal, transport for burial, cremation and landfill."},{"page_url":"https://www.afinalride.com/pricing","title_tag":"Horse Disposal Help Nebraska Pricing | A Final Ride","meta_description":"Pricing for horse disposal help Nebraska. Final Ride Services equine disposal options with base pickup fee and mileage to approved burial or cremation sites."},{"page_url":"https://www.afinalride.com/accepted-payments","title_tag":"Horse Death Services Payment Options | A Final Ride","meta_description":"Payment options for Final Ride Services in Nebraska. Learn how to pay for compassionate horse death services and equine disposal in Nebraska."},{"page_url":"https://www.afinalride.com/blank","title_tag":"Compassionate Horse Disposal Help Nebraska | A Final Ride","meta_description":"Contact Final Ride Services for compassionate horse disposal help Nebraska. Caring equine disposal services that meet Nebraska horse regulations."}],"keywords":["Equine Disposal Nebraska","Horse Cremation Nebraska","Horse Burial Nebraska","Final Ride Services","Nebraska Horse Regulations","Horse Death Services","Compassionate Horse Disposal","Nebraska Equine Services","Equine Disposal Options","Horse Disposal Help Nebraska"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.afinalride.com/#localbusiness",
  "name": "A Final Ride",
  "url": "https://www.afinalride.com/",
  "description": "Caring, compassionate equine after care and equine disposal services in Nebraska. Final Ride transports horses to state-approved burial sites, cremation service locations, or landfills that agree to accept the horse, in full compliance with Nebraska statutes and regulations.",
  "telephone": "+1-402-873-2731",
  "image": [
    "https://static.wixstatic.com/media/912da90a795c482e9c71b92d8401335c.jpeg/v1/fill/w_288,h_192,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/912da90a795c482e9c71b92d8401335c.jpeg",
    "https://static.wixstatic.com/media/4def94_3fa608fa2ac44ef7a60096714c3bcc2c~mv2.jpeg/v1/fill/w_173,h_171,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/4def94_3fa608fa2ac44ef7a60096714c3bcc2c~mv2.jpeg"
  ],
  "areaServed": {
    "@type": "State",
    "name": "Nebraska"
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday"
    ],
    "opens": "00:00",
    "closes": "23:59"
  },
  "paymentAccepted": [
    "Cash"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+1-402-873-2731",
    "contactType": "customer service",
    "availableLanguage": "en"
  },
  "sameAs": [],
  "makesOffer": [
    {
      "@type": "Offer",
      "name": "Equine body pickup and transportation",
      "description": "Pickup and transportation of a horse's body to a state-approved burial site, cremation service location, or landfill that agrees to accept the horse, in compliance with Nebraska regulations.",
      "priceSpecification": [
        {
          "@type": "UnitPriceSpecification",
          "name": "Base pickup fee",
          "price": 350.00,
          "priceCurrency": "USD",
          "unitText": "per pickup"
        },
        {
          "@type": "UnitPriceSpecification",
          "name": "Additional trip charge beyond 125 miles from Nebraska City, Nebraska",
          "price": 0.50,
          "priceCurrency": "USD",
          "unitText": "per mile (one-way) beyond 125 miles"
        },
        {
          "@type": "UnitPriceSpecification",
          "name": "Mileage from pickup location to approved destination",
          "price": 1.25,
          "priceCurrency": "USD",
          "unitText": "per mile"
        }
      ]
    }
  ]
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
