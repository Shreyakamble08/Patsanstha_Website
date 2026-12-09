/* =========================================================
   DYNAMIC LOANS PAGE
   Uses data from: js/data/loans-data.js
   ========================================================= */

(function () {
  "use strict";

  var products = window.LOAN_PRODUCTS || {};
  var relatedProducts = window.LOAN_RELATED || [];

  var main = document.getElementById("main");
  var mount = document.getElementById("loan-detail-view");

  if (!main || !mount) return;

  var currentProduct = null;

  /* -----------------------------------------------------
       HELPERS
    ----------------------------------------------------- */

  function escapeHTML(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function icon(name, extraClass) {
    return (
      '<i class="fa-solid ' +
      escapeHTML(name || "fa-circle-check") +
      (extraClass ? " " + extraClass : "") +
      '" aria-hidden="true"></i>'
    );
  }

  function renderList(items, className) {
    if (!Array.isArray(items) || !items.length) return "";

    return (
      '<ul class="' +
      (className || "ln-list") +
      '">' +
      items
        .map(function (item) {
          return (
            "<li>" +
            icon("fa-check") +
            "<span>" +
            escapeHTML(item) +
            "</span>" +
            "</li>"
          );
        })
        .join("") +
      "</ul>"
    );
  }

  function contactURL(productName) {
    return (
      "../pages/contact.html?product=" +
      encodeURIComponent(productName) +
      "#enquiry"
    );
  }

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  /* -----------------------------------------------------
       DYNAMIC PAGE STYLES
    ----------------------------------------------------- */

  function addStyles() {
    if (document.getElementById("loans-dynamic-styles")) return;

    var style = document.createElement("style");
    style.id = "loans-dynamic-styles";

    style.textContent = `
          #main {
    overflow: visible !important;
}

#loan-detail-view {
    width: 100%;
    overflow: visible !important;
    position: relative;
    color: #25352d;
    background: #fff;
    font-family: inherit;
}

.ln-nav {
    position: -webkit-sticky !important;
    position: sticky !important;
    top: 0;
    z-index: 9999;
    width: 100%;
}

            #loan-detail-view *,
            #loan-detail-view *::before,
            #loan-detail-view *::after {
                box-sizing: border-box;
            }

            .ln-container {
                width: min(1180px, calc(100% - 40px));
                margin: 0 auto;
            }

            .ln-section {
                padding: clamp(48px, 6vw, 76px) 0;
                scroll-margin-top: 110px;
            }

            .ln-section-alt {
                background: #f7f8f4;
            }

            .ln-eyebrow {
                display: inline-flex;
                align-items: center;
                gap: 9px;
                margin: 0 0 14px;
                color: #a77c35;
                font-size: 11px;
                font-weight: 800;
                letter-spacing: 2px;
                text-transform: uppercase;
            }

            .ln-eyebrow::before {
                content: "";
                width: 24px;
                height: 1px;
                background: #b58a45;
            }

            .ln-heading {
                max-width: 720px;
                margin: 0;
                color: #183c2b;
                font-family: inherit;
                font-size: clamp(28px, 4vw, 43px);
                font-weight: 750;
                line-height: 1.15;
                letter-spacing: -1.2px;
            }

            .ln-description {
                max-width: 720px;
                margin: 17px 0 0;
                color: #69756d;
                font-size: 15px;
                line-height: 1.85;
            }

            /* Hero */

            .ln-hero {
                position: relative;
                overflow: hidden;
                padding: clamp(65px, 8vw, 105px) 0;
                color: #fff;
                background:
                    radial-gradient(circle at 85% 20%, rgba(193, 157, 91, .19), transparent 30%),
                    linear-gradient(120deg, #102f22, #1b4932 65%, #254c37);
            }

            .ln-hero::after {
                position: absolute;
                right: -100px;
                bottom: -240px;
                width: 500px;
                height: 500px;
                border: 1px solid rgba(255,255,255,.10);
                border-radius: 50%;
                content: "";
                box-shadow:
                    0 0 0 45px rgba(255,255,255,.025),
                    0 0 0 90px rgba(255,255,255,.02);
                pointer-events: none;
            }

            .ln-hero-grid {
                position: relative;
                z-index: 1;
                display: grid;
                grid-template-columns: 1.2fr .8fr;
                align-items: center;
                gap: 65px;
            }

            .ln-hero .ln-eyebrow {
                color: #e5c58a;
            }

            .ln-hero h1 {
                max-width: 700px;
                margin: 0;
                color: #fff;
                font-size: clamp(37px, 5.2vw, 61px);
                font-weight: 750;
                line-height: 1.08;
                letter-spacing: -2px;
            }

            .ln-hero-description {
                max-width: 610px;
                margin: 23px 0 0;
                color: rgba(255,255,255,.78);
                font-size: 16px;
                line-height: 1.85;
            }

            .ln-hero-actions {
                display: flex;
                flex-wrap: wrap;
                gap: 13px;
                margin-top: 30px;
            }

            .ln-button {
                display: inline-flex;
                min-height: 49px;
                align-items: center;
                justify-content: center;
                gap: 10px;
                padding: 12px 22px;
                border: 1px solid transparent;
                border-radius: 4px;
                background: #bd9655;
                color: #fff !important;
                font-size: 13px;
                font-weight: 750;
                text-decoration: none !important;
                transition: .25s ease;
            }

            .ln-button:hover {
                background: #a77c35;
                transform: translateY(-2px);
            }

            .ln-button-outline {
                border-color: rgba(255,255,255,.4);
                background: transparent;
                color: #fff !important;
            }

            .ln-button-outline:hover {
                border-color: #fff;
                background: rgba(255,255,255,.1);
            }

            .ln-hero-visual {
                position: relative;
                display: flex;
                min-height: 270px;
                align-items: center;
                justify-content: center;
                padding: 35px;
                border: 1px solid rgba(255,255,255,.18);
                border-radius: 5px;
                background: rgba(255,255,255,.075);
                text-align: center;
                backdrop-filter: blur(8px);
            }

            .ln-hero-icon {
                display: grid;
                width: 88px;
                height: 88px;
                margin: 0 auto 24px;
                place-items: center;
                border: 1px solid rgba(224,190,127,.55);
                border-radius: 50%;
                color: #e4c48b;
                font-size: 36px;
            }

            .ln-hero-visual h2 {
                margin: 0;
                color: #fff;
                font-size: 23px;
                font-weight: 750;
            }

            .ln-hero-visual h3 {
                margin: 9px 0 0;
                color: #e4c48b;
                font-size: 14px;
                font-weight: 650;
            }

            .ln-hero-visual p {
                margin: 12px auto 0;
                color: rgba(255,255,255,.7);
                font-size: 13px;
                line-height: 1.7;
            }

            /* Breadcrumb */

            .ln-breadcrumb {
                padding: 14px 0;
                border-bottom: 1px solid #e9ede8;
                background: #fff;
            }

            .ln-breadcrumb-inner {
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                gap: 10px;
                color: #879189;
                font-size: 12px;
            }

            .ln-breadcrumb a {
                color: #477354;
                text-decoration: none;
            }

            .ln-breadcrumb a:hover {
                color: #a77c35;
            }

            /* Sticky section navigation */

            .ln-nav {
                position: -webkit-sticky;
                position: sticky;
                top: 0;
                z-index: 50;
                border-bottom: 1px solid #e7ebe5;
                background: rgba(255,255,255,.97);
                box-shadow: 0 5px 18px rgba(20,50,32,.045);
                backdrop-filter: blur(10px);
            }

            .ln-nav-inner {
                display: flex;
                align-items: center;
                gap: 6px;
                overflow-x: auto;
                scrollbar-width: none;
            }

            .ln-nav-inner::-webkit-scrollbar {
                display: none;
            }

            .ln-nav a {
                position: relative;
                display: inline-flex;
                min-height: 58px;
                flex: 0 0 auto;
                align-items: center;
                padding: 0 15px;
                color: #657168;
                font-size: 12px;
                font-weight: 700;
                text-decoration: none;
                transition: .2s ease;
            }

            .ln-nav a:hover,
            .ln-nav a.active {
                color: #1d5135;
            }

            .ln-nav a.active::after {
                position: absolute;
                right: 14px;
                bottom: 0;
                left: 14px;
                height: 3px;
                background: #b68b49;
                content: "";
            }

            .ln-nav .ln-back-link {
                margin-left: auto;
                color: #a77c35;
            }

            /* Overview */

            .ln-overview-grid {
                display: grid;
                grid-template-columns: 1.1fr .9fr;
                align-items: center;
                gap: 55px;
            }

            .ln-purpose-card {
                padding: 32px;
                border-left: 3px solid #b68b49;
                background: #f7f8f4;
            }

            .ln-purpose-card > span {
                display: block;
                margin-bottom: 12px;
                color: #a77c35;
                font-size: 11px;
                font-weight: 800;
                letter-spacing: 1.6px;
                text-transform: uppercase;
            }

            .ln-purpose-card p {
                margin: 0;
                color: #33473a;
                font-size: 17px;
                font-weight: 650;
                line-height: 1.7;
            }

            /* Highlights */

            .ln-highlight-grid {
                display: grid;
                grid-template-columns: repeat(4, minmax(0, 1fr));
                gap: 18px;
                margin-top: 38px;
            }

            .ln-highlight-card {
                padding: 25px 22px;
                border: 1px solid #e8ece6;
                border-radius: 5px;
                background: #fff;
                transition: .25s ease;
            }

            .ln-highlight-card:hover {
                border-color: #c5a36e;
                box-shadow: 0 12px 28px rgba(25,58,38,.07);
                transform: translateY(-4px);
            }

            .ln-highlight-icon {
                display: grid;
                width: 48px;
                height: 48px;
                margin-bottom: 19px;
                place-items: center;
                border-radius: 4px;
                background: #f5f0e7;
                color: #a77c35;
                font-size: 20px;
            }

            .ln-highlight-card h3 {
                margin: 0;
                color: #244332;
                font-size: 15px;
                font-weight: 750;
            }

            .ln-highlight-card p {
                margin: 10px 0 0;
                color: #78837a;
                font-size: 12px;
                line-height: 1.75;
            }

            .ln-note {
                margin-top: 24px;
                padding: 15px 18px;
                border: 1px solid #eadfc9;
                border-radius: 4px;
                background: #fbf8f1;
                color: #756344;
                font-size: 12px;
                line-height: 1.7;
            }

            .ln-note i {
                margin-right: 8px;
                color: #a77c35;
            }

            /* Feature cards */

            .ln-feature-grid {
                display: grid;
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 22px;
                margin-top: 35px;
            }

            .ln-feature-card {
                padding: 32px;
                border: 1px solid #e6ebe4;
                border-radius: 5px;
                background: #fff;
            }

            .ln-feature-heading {
                display: flex;
                align-items: center;
                gap: 14px;
                margin-bottom: 23px;
            }

            .ln-feature-heading > span {
                display: grid;
                width: 45px;
                height: 45px;
                flex: 0 0 auto;
                place-items: center;
                border-radius: 4px;
                background: #edf3ed;
                color: #2c6744;
                font-size: 19px;
            }

            .ln-feature-heading h3 {
                margin: 0;
                color: #234332;
                font-size: 19px;
                font-weight: 750;
            }

            .ln-list {
                display: grid;
                gap: 15px;
                margin: 0;
                padding: 0;
                list-style: none;
            }

            .ln-list li {
                display: flex;
                align-items: flex-start;
                gap: 11px;
                color: #68756c;
                font-size: 13px;
                line-height: 1.7;
            }

            .ln-list li > i {
                margin-top: 4px;
                color: #ad874c;
                font-size: 12px;
            }

            /* Eligibility and documents */

            .ln-requirements-grid {
                display: grid;
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 25px;
                margin-top: 35px;
            }

            .ln-requirement-card {
                padding: 30px;
                border: 1px solid #e6ebe4;
                border-radius: 5px;
                background: #fff;
            }

            .ln-requirement-card h3 {
                display: flex;
                align-items: center;
                gap: 12px;
                margin: 0 0 24px;
                color: #234332;
                font-size: 19px;
                font-weight: 750;
            }

            .ln-requirement-card h3 i {
                color: #b18a4e;
            }

            /* Terms */

            .ln-terms-wrap {
                overflow: hidden;
                margin-top: 35px;
                border: 1px solid #e5eae3;
                border-radius: 5px;
                background: #fff;
            }

            .ln-terms-table {
                width: 100%;
                border-collapse: collapse;
            }

            .ln-terms-table th,
            .ln-terms-table td {
                padding: 17px 22px;
                border-bottom: 1px solid #edf0eb;
                text-align: left;
                font-size: 13px;
                line-height: 1.6;
            }

            .ln-terms-table th {
                width: 38%;
                background: #f6f8f4;
                color: #31523d;
                font-weight: 750;
            }

            .ln-terms-table td {
                color: #68756c;
            }

            .ln-terms-table tr:last-child th,
            .ln-terms-table tr:last-child td {
                border-bottom: 0;
            }

            /* FAQs */

            .ln-faq-list {
                display: grid;
                gap: 14px;
                margin-top: 35px;
            }

            .ln-faq-item {
                padding: 23px 25px;
                border: 1px solid #e6ebe4;
                border-radius: 5px;
                background: #fff;
            }

            .ln-faq-item h3 {
                display: flex;
                align-items: flex-start;
                gap: 12px;
                margin: 0;
                color: #254633;
                font-size: 15px;
                font-weight: 750;
                line-height: 1.55;
            }

            .ln-faq-item h3 i {
                margin-top: 3px;
                color: #b18a4e;
            }

            .ln-faq-item p {
                margin: 12px 0 0 28px;
                color: #738077;
                font-size: 13px;
                line-height: 1.8;
            }

            /* Related products */

            .ln-related-grid {
                display: grid;
                grid-template-columns: repeat(3, minmax(0, 1fr));
                gap: 18px;
                margin-top: 35px;
            }

            .ln-related-card {
                display: flex;
                align-items: flex-start;
                gap: 16px;
                padding: 23px;
                border: 1px solid #e6ebe4;
                border-radius: 5px;
                background: #fff;
                color: inherit;
                text-decoration: none !important;
                transition: .25s ease;
            }

            .ln-related-card:hover {
                border-color: #c5a36e;
                box-shadow: 0 10px 25px rgba(25,58,38,.06);
                transform: translateY(-3px);
            }

            .ln-related-icon {
                display: grid;
                width: 45px;
                height: 45px;
                flex: 0 0 auto;
                place-items: center;
                border-radius: 4px;
                background: #f5f0e7;
                color: #a77c35;
                font-size: 18px;
            }

            .ln-related-card h3 {
                margin: 0;
                color: #254633;
                font-size: 14px;
                font-weight: 750;
            }

            .ln-related-card p {
                margin: 8px 0 0;
                color: #7b867e;
                font-size: 12px;
                line-height: 1.65;
            }

            /* CTA */

            .ln-cta {
                position: relative;
                overflow: hidden;
                padding: 65px 0;
                background: linear-gradient(115deg, #153a28, #24543a);
                color: #fff;
            }

            .ln-cta-inner {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 30px;
            }

            .ln-cta h2 {
                margin: 0;
                color: #fff;
                font-size: clamp(25px, 3.5vw, 37px);
                font-weight: 750;
                line-height: 1.2;
            }

            .ln-cta p {
                max-width: 620px;
                margin: 13px 0 0;
                color: rgba(255,255,255,.72);
                font-size: 14px;
                line-height: 1.75;
            }

            .ln-cta .ln-button {
                flex: 0 0 auto;
            }

            .ln-back-bottom {
                display: inline-flex;
                align-items: center;
                gap: 9px;
                margin-top: 28px;
                color: #4b7659;
                font-size: 13px;
                font-weight: 750;
                text-decoration: none;
            }

            .ln-back-bottom:hover {
                color: #a77c35;
            }

            @media (max-width: 900px) {
                .ln-hero-grid {
                    grid-template-columns: 1fr .8fr;
                    gap: 30px;
                }

                .ln-highlight-grid {
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                }

                .ln-related-grid {
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                }
            }

            @media (max-width: 680px) {
                .ln-container {
                    width: min(100% - 30px, 1180px);
                }

                .ln-hero {
                    padding: 60px 0;
                }

                .ln-hero-grid,
                .ln-overview-grid,
                .ln-feature-grid,
                .ln-requirements-grid {
                    grid-template-columns: 1fr;
                }

                .ln-hero-grid {
                    gap: 35px;
                }

                .ln-hero h1 {
                    font-size: clamp(34px, 10vw, 46px);
                }

                .ln-hero-visual {
                    min-height: 225px;
                }

                .ln-nav a {
                    min-height: 52px;
                    padding: 0 12px;
                    font-size: 11px;
                }

                .ln-nav .ln-back-link {
                    display: none;
                }

                .ln-highlight-grid {
                    gap: 12px;
                }

                .ln-highlight-card {
                    padding: 19px 15px;
                }

                .ln-feature-card,
                .ln-requirement-card {
                    padding: 23px 19px;
                }

                .ln-related-grid {
                    grid-template-columns: 1fr;
                }

                .ln-cta-inner {
                    align-items: flex-start;
                    flex-direction: column;
                }

                .ln-terms-table th,
                .ln-terms-table td {
                    padding: 13px 14px;
                    font-size: 12px;
                }

                .ln-terms-table th {
                    width: 42%;
                }

                .ln-faq-item {
                    padding: 19px;
                }

                .ln-faq-item p {
                    margin-left: 0;
                }
            }

            @media (max-width: 390px) {
                .ln-highlight-grid {
                    grid-template-columns: 1fr;
                }
            }
        `;

    document.head.appendChild(style);
  }

  /* -----------------------------------------------------
       RENDER SECTIONS
    ----------------------------------------------------- */

  function renderHero(product) {
    var hero = product.hero || {};

    return `
            <section class="ln-hero">
                <div class="ln-container ln-hero-grid">
                    <div>
                        <p class="ln-eyebrow">${escapeHTML(hero.kicker)}</p>

                        <h1>${escapeHTML(hero.title || product.name)}</h1>

                        <p class="ln-hero-description">
                            ${escapeHTML(hero.description)}
                        </p>

                        <div class="ln-hero-actions">
                            <a class="ln-button" href="${contactURL(product.name)}">
                                Enquire Now ${icon("fa-arrow-right")}
                            </a>

                            <a class="ln-button ln-button-outline" href="#ln-overview">
                                Explore Details ${icon("fa-arrow-down")}
                            </a>
                        </div>
                    </div>

                    <div class="ln-hero-visual">
                        <div>
                            <div class="ln-hero-icon">
                                ${icon(product.icon, "")}
                            </div>

                            <h2>${escapeHTML(hero.visualTitle || product.name)}</h2>
                            <h3>${escapeHTML(hero.visualSubtitle || "")}</h3>
                            <p>${escapeHTML(hero.visualDescription || "")}</p>
                        </div>
                    </div>
                </div>
            </section>
        `;
  }

  function renderBreadcrumb(product) {
    return `
            <div class="ln-breadcrumb">
                <div class="ln-container ln-breadcrumb-inner">
                    <a href="../index.html">Home</a>
                    <span>/</span>
                    <a href="index.html">Loans</a>
                    <span>/</span>
                    <span>${escapeHTML(product.name)}</span>
                </div>
            </div>
        `;
  }

  function renderNavigation() {
    var links = [
      ["ln-overview", "Overview"],
      ["ln-highlights", "Highlights"],
      ["ln-features", "Features"],
      ["ln-eligibility", "Eligibility"],
      ["ln-documents", "Documents"],
      ["ln-terms", "Loan Terms"],
      ["ln-faqs", "FAQs"],
      ["ln-related", "Related Loans"],
    ];

    return `
            <nav class="ln-nav" aria-label="Loan details navigation">
                <div class="ln-container ln-nav-inner">
                    ${links
                      .map(function (item, index) {
                        return `
                            <a href="#${item[0]}" ${index === 0 ? 'class="active"' : ""}>
                                ${item[1]}
                            </a>
                        `;
                      })
                      .join("")}

                    <a href="index.html" class="ln-back-link">
                        ${icon("fa-arrow-left")} Overview
                    </a>
                </div>
            </nav>
        `;
  }

  function renderOverview(product) {
    var overview = product.overview || {};

    return `
            <section class="ln-section" id="ln-overview">
                <div class="ln-container ln-overview-grid">
                    <div>
                        <p class="ln-eyebrow">${escapeHTML(overview.eyebrow || "Introduction")}</p>

                        <h2 class="ln-heading">
                            ${escapeHTML(overview.title || product.name)}
                        </h2>

                        <p class="ln-description">
                            ${escapeHTML(overview.description)}
                        </p>
                    </div>

                    <div class="ln-purpose-card">
                        <span>Purpose of the loan</span>
                        <p>${escapeHTML(overview.purpose)}</p>
                    </div>
                </div>
            </section>
        `;
  }

  function renderHighlights(product) {
    var items = product.highlights || [];

    return `
            <section class="ln-section ln-section-alt" id="ln-highlights">
                <div class="ln-container">
                    <p class="ln-eyebrow">At a glance</p>
                    <h2 class="ln-heading">A closer look at ${escapeHTML(product.name)}.</h2>

                    <div class="ln-highlight-grid">
                        ${items
                          .map(function (item) {
                            return `
                                <article class="ln-highlight-card">
                                    <div class="ln-highlight-icon">
                                        ${icon(item.icon)}
                                    </div>

                                    <h3>${escapeHTML(item.title)}</h3>
                                    <p>${escapeHTML(item.description)}</p>
                                </article>
                            `;
                          })
                          .join("")}
                    </div>

                    ${
                      product.highlightNote
                        ? `
                        <div class="ln-note">
                            ${icon("fa-circle-info")}
                            ${escapeHTML(product.highlightNote)}
                        </div>
                    `
                        : ""
                    }
                </div>
            </section>
        `;
  }

  function renderFeatures(product) {
    var features = product.features || [];

    return `
            <section class="ln-section" id="ln-features">
                <div class="ln-container">
                    <p class="ln-eyebrow">Explore the details</p>
                    <h2 class="ln-heading">Features and benefits.</h2>

                    <p class="ln-description">
                        Understand the important features and benefits before applying.
                    </p>

                    <div class="ln-feature-grid">
                        ${features
                          .map(function (feature) {
                            return `
                                <article class="ln-feature-card">
                                    <div class="ln-feature-heading">
                                        <span>${icon(feature.icon)}</span>
                                        <h3>${escapeHTML(feature.title)}</h3>
                                    </div>

                                    ${renderList(feature.items)}
                                </article>
                            `;
                          })
                          .join("")}
                    </div>
                </div>
            </section>
        `;
  }

  function renderRequirements(product) {
    return `
            <section class="ln-section ln-section-alt" id="ln-eligibility">
                <div class="ln-container">
                    <p class="ln-eyebrow">Before you apply</p>
                    <h2 class="ln-heading">Eligibility and requirements.</h2>

                    <p class="ln-description">
                        Review the basic requirements and keep the relevant documents ready.
                        Additional documents may be requested during verification.
                    </p>

                    <div class="ln-requirements-grid">
                        <article class="ln-requirement-card">
                            <h3>${icon("fa-user-check")} Eligibility</h3>
                            ${renderList(product.eligibility)}
                        </article>

                        <article class="ln-requirement-card" id="ln-documents">
                            <h3>${icon("fa-folder-open")} Documents required</h3>
                            ${renderList(product.documents)}
                        </article>
                    </div>
                </div>
            </section>
        `;
  }

  function renderTerms(product) {
    return `
            <section class="ln-section" id="ln-terms">
                <div class="ln-container">
                    <p class="ln-eyebrow">Important information</p>
                    <h2 class="ln-heading">Loan details and terms.</h2>

                    <p class="ln-description">
                        The following details should be confirmed with the society
                        before proceeding with an application.
                    </p>

                    <div class="ln-terms-wrap">
                        <table class="ln-terms-table">
                            <tbody>
                                ${(product.terms || [])
                                  .map(function (term) {
                                    return `
                                        <tr>
                                            <th scope="row">${escapeHTML(term.label)}</th>
                                            <td>${escapeHTML(term.value)}</td>
                                        </tr>
                                    `;
                                  })
                                  .join("")}
                            </tbody>
                        </table>
                    </div>

                    ${
                      product.termsNote
                        ? `
                        <div class="ln-note">
                            ${icon("fa-circle-info")}
                            ${escapeHTML(product.termsNote)}
                        </div>
                    `
                        : ""
                    }
                </div>
            </section>
        `;
  }

  function renderFAQs(product) {
    return `
            <section class="ln-section ln-section-alt" id="ln-faqs">
                <div class="ln-container">
                    <p class="ln-eyebrow">Need more clarity?</p>
                    <h2 class="ln-heading">Frequently asked questions.</h2>

                    <div class="ln-faq-list">
                        ${(product.faqs || [])
                          .map(function (faq) {
                            return `
                                <article class="ln-faq-item">
                                    <h3>
                                        ${icon("fa-circle-question")}
                                        <span>${escapeHTML(faq.question)}</span>
                                    </h3>

                                    <p>${escapeHTML(faq.answer)}</p>
                                </article>
                            `;
                          })
                          .join("")}
                    </div>
                </div>
            </section>
        `;
  }

  function renderRelated(product) {
    var related = relatedProducts.filter(function (item) {
      return item.id !== product.id && products[item.id];
    });

    return `
            <section class="ln-section" id="ln-related">
                <div class="ln-container">
                    <p class="ln-eyebrow">Explore more</p>
                    <h2 class="ln-heading">Other loan options.</h2>

                    <p class="ln-description">
                        Explore other financial options offered by the society.
                    </p>

                    <div class="ln-related-grid">
                        ${related
                          .map(function (item) {
                            return `
                                <a class="ln-related-card"
                                   href="#${encodeURIComponent(item.id)}"
                                   data-loan-product="${escapeHTML(item.id)}">

                                    <span class="ln-related-icon">
                                        ${icon(item.icon)}
                                    </span>

                                    <span>
                                        <h3>${escapeHTML(item.name)}</h3>
                                        <p>${escapeHTML(item.description)}</p>
                                    </span>
                                </a>
                            `;
                          })
                          .join("")}
                    </div>

                    <a class="ln-back-bottom" href="index.html">
                        ${icon("fa-arrow-left")} Back to all loan options
                    </a>
                </div>
            </section>
        `;
  }

  function renderCTA(product) {
    return `
            <section class="ln-cta">
                <div class="ln-container ln-cta-inner">
                    <div>
                        <h2>Let's discuss your requirements.</h2>
                        <p>
                            Contact the society to understand the eligibility,
                            documents and terms applicable to ${escapeHTML(product.name)}.
                        </p>
                    </div>

                    <a class="ln-button" href="${contactURL(product.name)}">
                        Make an Enquiry ${icon("fa-arrow-right")}
                    </a>
                </div>
            </section>
        `;
  }

  /* -----------------------------------------------------
       BUILD PRODUCT PAGE
    ----------------------------------------------------- */

  function renderProduct(product) {
    mount.innerHTML =
      renderHero(product) +
      renderBreadcrumb(product) +
      renderNavigation() +
      renderOverview(product) +
      renderHighlights(product) +
      renderFeatures(product) +
      renderRequirements(product) +
      renderTerms(product) +
      renderFAQs(product) +
      renderRelated(product) +
      renderCTA(product);
  }

  /* -----------------------------------------------------
       SHOW / HIDE ORIGINAL OVERVIEW
    ----------------------------------------------------- */

  function setOverviewVisibility(showOverview) {
    Array.from(main.children).forEach(function (child) {
      if (child === mount) return;

      child.hidden = !showOverview;
    });

    mount.hidden = showOverview;
  }

  /* -----------------------------------------------------
       URL AND PRODUCT NAVIGATION
    ----------------------------------------------------- */

  function getProductFromHash() {
    var slug = decodeURIComponent(location.hash.replace(/^#/, ""));

    if (!slug || slug === "loan-overview") return null;

    return products[slug] ? slug : null;
  }

  function showProduct(slug, updateURL) {
    var product = products[slug];

    if (!product) return;

    currentProduct = slug;

    if (updateURL) {
      history.pushState(
        { loanProduct: slug },
        "",
        "#" + encodeURIComponent(slug),
      );
    }

    renderProduct(product);
    setOverviewVisibility(false);
    updateSectionNavigation();

    scrollToTop();
  }

  function showOverview(updateURL) {
    currentProduct = null;

    if (updateURL && location.hash) {
      history.pushState(
        { loanProduct: null },
        "",
        location.pathname + location.search,
      );
    }

    mount.innerHTML = "";
    setOverviewVisibility(true);
  }

  function handleURLChange() {
    var slug = getProductFromHash();

    if (slug) {
      if (slug !== currentProduct) {
        showProduct(slug, false);
      }
    } else {
      showOverview(false);
    }
  }

  /* -----------------------------------------------------
       OLD PRODUCT URL SUPPORT
       Example: personal-loan.html -> #personal-loan
    ----------------------------------------------------- */

  function getLegacySlug(url) {
    var pathname = url.pathname.toLowerCase();
    var match = pathname.match(/\/loans\/([^/]+)\.html$/);

    if (!match) return null;

    var slug = match[1];

    return products[slug] ? slug : null;
  }

  function handleLegacyLinks() {
    document.addEventListener("click", function (event) {
      var link = event.target.closest("a[href]");

      if (!link) return;

      var url;

      try {
        url = new URL(link.href, location.href);
      } catch (error) {
        return;
      }

      if (url.origin !== location.origin) return;

      var slug = getLegacySlug(url);

      if (!slug) return;

      event.preventDefault();

      if (slug === currentProduct) return;

      showProduct(slug, true);
    });
  }

  /* -----------------------------------------------------
       SECTION NAVIGATION
    ----------------------------------------------------- */

  function updateSectionNavigation() {
    var navLinks = mount.querySelectorAll(".ln-nav a[href^='#']");

    if (!navLinks.length) return;

    navLinks.forEach(function (link) {
      link.classList.remove("active");
    });

    var sections = Array.from(mount.querySelectorAll(".ln-section[id]"));

    var activeSection = null;
    var navOffset = 150;

    sections.forEach(function (section) {
      var rect = section.getBoundingClientRect();

      if (rect.top <= navOffset) {
        activeSection = section.id;
      }
    });

    if (!activeSection && sections.length) {
      activeSection = sections[0].id;
    }

    navLinks.forEach(function (link) {
      if (link.getAttribute("href") === "#" + activeSection) {
        link.classList.add("active");
      }
    });
  }

  function setupSectionNavigation() {
    mount.addEventListener("click", function (event) {
      var link = event.target.closest(".ln-nav a[href^='#']");

      if (!link) return;

      var targetId = link.getAttribute("href").slice(1);
      var target = document.getElementById(targetId);

      if (!target) return;

      event.preventDefault();

      var stickyNav = mount.querySelector(".ln-nav");
      var offset = stickyNav ? stickyNav.offsetHeight + 18 : 90;

      var top =
        target.getBoundingClientRect().top + window.pageYOffset - offset;

      window.scrollTo({
        top: top,
        behavior: "smooth",
      });

      mount.querySelectorAll(".ln-nav a").forEach(function (item) {
        item.classList.remove("active");
      });

      link.classList.add("active");
    });

    window.addEventListener("scroll", updateSectionNavigation, {
      passive: true,
    });
  }

  /* -----------------------------------------------------
       INITIALISE
    ----------------------------------------------------- */

  function init() {
    addStyles();
    handleLegacyLinks();
    setupSectionNavigation();

    var slug = getProductFromHash();

    if (slug) {
      showProduct(slug, false);
    } else {
      showOverview(false);
    }

    window.addEventListener("hashchange", handleURLChange);
    window.addEventListener("popstate", handleURLChange);
  }

  init();
})();
