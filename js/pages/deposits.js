/*
|--------------------------------------------------------------------------
| DEPOSITS PAGE - DYNAMIC PRODUCT DETAILS
|--------------------------------------------------------------------------
| Requires:
| 1. js/data/deposits-data.js
| 2. <div id="deposit-detail-view" hidden></div> inside <main>
|
| Features:
| - Displays individual deposit details using URL hashes.
| - Supports browser Back and Forward.
| - Keeps the original deposit overview unchanged.
| - FAQs are always visible.
|--------------------------------------------------------------------------
*/

(function () {
  "use strict";

  const products = window.DEPOSIT_PRODUCTS || {};
  const relatedProducts = window.DEPOSIT_RELATED || [];

  const detailView = document.getElementById("deposit-detail-view");
  const main = document.getElementById("main");

  if (!detailView || !main) {
    console.error("Deposit detail container or main element not found.");
    return;
  }

  if (!Object.keys(products).length) {
    console.error("Deposit product data not found. Check deposits-data.js.");
    return;
  }

  /* =========================================================
         1. STYLES
      ========================================================= */

  const styles = `
        .dp-detail {
            --dp-green: #244d37;
            --dp-green-dark: #183b2a;
            --dp-gold: #c59b45;
            --dp-paper: #f5f5ef;
            --dp-text: #27352b;
            --dp-muted: #69756c;
            color: var(--dp-text);
            font-family: inherit;
        }

        .dp-detail * {
            box-sizing: border-box;
        }

        .dp-container {
            width: min(1160px, calc(100% - 40px));
            margin: 0 auto;
        }

        .dp-breadcrumb {
            display: flex;
            align-items: center;
            flex-wrap: wrap;
            gap: 10px;
            margin-bottom: 34px;
            font-size: 11px;
            color: #718076;
        }

        .dp-breadcrumb a {
            color: var(--dp-green);
            text-decoration: none;
        }

        .dp-breadcrumb i {
            font-size: 9px;
            color: #a5ada5;
        }

        .dp-hero {
            position: relative;
            overflow: hidden;
            padding: 68px 0 75px;
            background: var(--dp-paper);
        }

        .dp-hero-grid {
            display: grid;
            grid-template-columns: 1.05fr .95fr;
            align-items: center;
            gap: 55px;
        }

        .dp-eyebrow {
            margin: 0 0 15px;
            color: #a17b32;
            font-size: 10px;
            font-weight: 700;
            letter-spacing: 2px;
            text-transform: uppercase;
        }

        .dp-hero h1 {
            max-width: 620px;
            margin: 0 0 20px;
            color: var(--dp-green-dark);
            font-size: clamp(38px, 5vw, 62px);
            line-height: 1.1;
            font-weight: 700;
            letter-spacing: -2px;
        }

        .dp-hero-copy {
            max-width: 520px;
            margin: 0;
            color: var(--dp-muted);
            font-size: 14px;
            line-height: 1.9;
        }

        .dp-hero-actions {
            display: flex;
            align-items: center;
            flex-wrap: wrap;
            gap: 12px;
            margin-top: 29px;
        }

        .dp-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            min-height: 46px;
            padding: 12px 20px;
            border: 1px solid transparent;
            border-radius: 3px;
            text-decoration: none;
            font-size: 11px;
            font-weight: 700;
            transition: .25s ease;
        }

        .dp-btn-primary {
            background: var(--dp-green);
            color: #fff;
        }

        .dp-btn-primary:hover {
            background: var(--dp-green-dark);
            color: #fff;
            transform: translateY(-2px);
        }

        .dp-btn-outline {
            border-color: #b9c2b8;
            color: var(--dp-green);
            background: transparent;
        }

        .dp-btn-outline:hover {
            border-color: var(--dp-green);
            background: #fff;
        }

        .dp-hero-visual {
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: 330px;
        }

        .dp-visual-ring {
            position: absolute;
            width: 300px;
            height: 300px;
            border: 1px solid rgba(36,77,55,.16);
            border-radius: 50%;
        }

        .dp-visual-ring::before,
        .dp-visual-ring::after {
            position: absolute;
            content: "";
            border: 1px solid rgba(197,155,69,.23);
            border-radius: 50%;
        }

        .dp-visual-ring::before {
            inset: 23px;
        }

        .dp-visual-ring::after {
            inset: 47px;
        }

        .dp-visual-card {
            position: relative;
            z-index: 1;
            width: min(350px, 90%);
            padding: 27px;
            border: 1px solid rgba(255,255,255,.15);
            border-radius: 9px;
            background: linear-gradient(140deg, #315d43, #183b2a);
            box-shadow: 0 25px 60px rgba(23,55,38,.22);
            color: #fff;
        }

        .dp-visual-card-top,
        .dp-visual-card-bottom {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
        }

        .dp-visual-card-top {
            color: #e7d5a7;
            font-size: 9px;
            font-weight: 700;
            letter-spacing: 1.5px;
        }

        .dp-visual-icon {
            display: grid;
            width: 43px;
            height: 43px;
            place-items: center;
            border: 1px solid rgba(255,255,255,.25);
            border-radius: 50%;
            color: #e4c77e;
            font-size: 19px;
        }

        .dp-visual-card strong {
            display: block;
            margin-top: 28px;
            font-size: 27px;
            line-height: 1.25;
            font-weight: 600;
        }

        .dp-visual-card small {
            display: block;
            margin-top: 9px;
            color: rgba(255,255,255,.72);
            font-size: 11px;
            line-height: 1.7;
        }

        .dp-visual-card-bottom {
            margin-top: 30px;
            padding-top: 16px;
            border-top: 1px solid rgba(255,255,255,.2);
            color: rgba(255,255,255,.75);
            font-size: 9px;
            letter-spacing: 1px;
        }

        .dp-nav {
            position: sticky;
            z-index: 20;
            top: 0;
            background: #fff;
            border-bottom: 1px solid #e8ebe5;
            box-shadow: 0 5px 15px rgba(0,0,0,.035);
        }

        .dp-nav-inner {
            display: flex;
            align-items: center;
            gap: 28px;
            overflow-x: auto;
            scrollbar-width: none;
        }

        .dp-nav-inner::-webkit-scrollbar {
            display: none;
        }

        .dp-nav a {
            position: relative;
            flex: 0 0 auto;
            padding: 19px 0;
            color: #68746b;
            text-decoration: none;
            font-size: 10px;
            font-weight: 600;
            transition: .2s ease;
        }

        .dp-nav a:hover,
        .dp-nav a.active {
            color: var(--dp-green);
        }

        .dp-nav a.active::after {
            position: absolute;
            right: 0;
            bottom: 0;
            left: 0;
            height: 2px;
            background: var(--dp-gold);
            content: "";
        }

                .dp-section {
                padding: 75px 0;
                scroll-margin-top: 95px;
            }

            .dp-prep-card,
            #dp-features {
                scroll-margin-top: 95px;
            }

        .dp-section.paper {
            background: var(--dp-paper);
        }

        #deposit-detail-view {
    overflow: visible !important;
}

.dp-nav {
    position: -webkit-sticky;
    position: sticky;
    top: 0;
    z-index: 999;
    width: 100%;
}

        .dp-intro-grid {
            display: grid;
            grid-template-columns: 1fr .9fr;
            align-items: center;
            gap: 65px;
        }

        .dp-title {
            max-width: 560px;
            margin: 0 0 17px;
            color: var(--dp-green-dark);
            font-size: clamp(27px, 3.2vw, 39px);
            line-height: 1.2;
            font-weight: 650;
            letter-spacing: -.8px;
        }

        .dp-description {
            color: var(--dp-muted);
            font-size: 13px;
            line-height: 1.9;
        }

        .dp-purpose {
            display: flex;
            align-items: flex-start;
            gap: 14px;
            margin-top: 25px;
            padding: 19px;
            border-left: 3px solid var(--dp-gold);
            background: var(--dp-paper);
        }

        .dp-purpose > i {
            margin-top: 3px;
            color: #a17b32;
            font-size: 17px;
        }

        .dp-purpose strong {
            display: block;
            margin-bottom: 5px;
            color: var(--dp-green);
            font-size: 12px;
        }

        .dp-purpose span {
            display: block;
            color: var(--dp-muted);
            font-size: 11px;
            line-height: 1.7;
        }

        .dp-highlights {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 10px;
            margin-bottom: 17px;
        }

        .dp-highlight {
            min-width: 0;
            padding: 19px 13px;
            border: 1px solid #e8eae3;
            background: #fff;
        }

        .dp-highlight span {
            display: block;
            color: var(--dp-muted);
            font-size: 9px;
            line-height: 1.5;
        }

        .dp-highlight strong {
            display: block;
            margin-top: 8px;
            color: var(--dp-green);
            font-size: 17px;
            line-height: 1.3;
        }

        .dp-note {
            margin: 10px 0 0;
            color: #929b94;
            font-size: 10px;
            line-height: 1.6;
        }

        .dp-feature-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 15px;
        }

        .dp-feature-card {
            padding: 23px;
            border: 1px solid #e9ebe5;
            background: #fff;
        }

        .dp-feature-icon {
            display: grid;
            width: 40px;
            height: 40px;
            margin-bottom: 15px;
            place-items: center;
            border-radius: 50%;
            background: #f3f2e9;
            color: #a17b32;
            font-size: 15px;
        }

        .dp-feature-card h3 {
            margin: 0 0 15px;
            color: var(--dp-green);
            font-size: 14px;
            font-weight: 700;
        }

        .dp-check-list {
            display: grid;
            gap: 11px;
            margin: 0;
            padding: 0;
            list-style: none;
        }

        .dp-check-list li {
            display: flex;
            align-items: flex-start;
            gap: 10px;
            color: var(--dp-muted);
            font-size: 11px;
            line-height: 1.7;
        }

        .dp-check-list li i {
            flex: 0 0 auto;
            margin-top: 4px;
            color: #a17b32;
            font-size: 10px;
        }

        .dp-section-heading {
            display: flex;
            align-items: flex-end;
            justify-content: space-between;
            gap: 30px;
            margin-bottom: 32px;
        }

        .dp-section-heading .dp-title {
            margin-bottom: 0;
        }

        .dp-section-heading > p {
            max-width: 400px;
            margin: 0;
            color: var(--dp-muted);
            font-size: 12px;
            line-height: 1.8;
        }

        .dp-prep-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 18px;
        }

        .dp-prep-card {
            padding: 27px;
            border: 1px solid #e8ebe4;
            background: #fff;
            scroll-margin-top: 90px;
        }

        .dp-prep-head {
            display: flex;
            align-items: center;
            gap: 14px;
            margin-bottom: 18px;
        }

        .dp-prep-icon {
            display: grid;
            width: 45px;
            height: 45px;
            flex: 0 0 auto;
            place-items: center;
            border-radius: 50%;
            background: #f2f1e8;
            color: #a17b32;
            font-size: 17px;
        }

        .dp-prep-number {
            display: block;
            margin-bottom: 5px;
            color: #a17b32;
            font-size: 9px;
            font-weight: 700;
            letter-spacing: 1px;
        }

        .dp-prep-card h3 {
            margin: 0;
            color: var(--dp-green);
            font-size: 17px;
        }

        .dp-prep-card > p {
            margin: 0 0 17px;
            color: var(--dp-muted);
            font-size: 11px;
            line-height: 1.8;
        }

        .dp-terms-layout {
            display: grid;
            grid-template-columns: .8fr 1.2fr;
            align-items: start;
            gap: 65px;
        }

        .dp-terms-table-wrap {
            overflow-x: auto;
            border: 1px solid #e7eae3;
            background: #fff;
        }

        .dp-terms-table {
            width: 100%;
            border-collapse: collapse;
            text-align: left;
        }

        .dp-terms-table th,
        .dp-terms-table td {
            padding: 16px 19px;
            border-bottom: 1px solid #edf0ea;
            font-size: 11px;
            line-height: 1.6;
        }

        .dp-terms-table tr:last-child th,
        .dp-terms-table tr:last-child td {
            border-bottom: 0;
        }

        .dp-terms-table th {
            width: 48%;
            color: var(--dp-green);
            font-weight: 650;
        }

        .dp-terms-table td {
            color: var(--dp-muted);
        }

        .dp-terms-note {
            display: flex;
            gap: 12px;
            margin-top: 20px;
            padding: 17px;
            background: #f2f1e8;
            color: #6c756c;
            font-size: 10px;
            line-height: 1.7;
        }

        .dp-terms-note i {
            margin-top: 2px;
            color: #a17b32;
        }

        .dp-faq-list {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 14px;
        }

        .dp-faq-item {
            padding: 21px;
            border: 1px solid #e7eae3;
            background: #fff;
        }

        .dp-faq-item h3 {
            display: flex;
            align-items: flex-start;
            gap: 11px;
            margin: 0 0 11px;
            color: var(--dp-green);
            font-size: 13px;
            line-height: 1.6;
        }

        .dp-faq-item h3 i {
            margin-top: 3px;
            color: #b28a3d;
            font-size: 13px;
        }

        .dp-faq-item p {
            margin: 0 0 0 24px;
            color: var(--dp-muted);
            font-size: 11px;
            line-height: 1.8;
        }

        .dp-related-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 13px;
        }

        .dp-related-card {
            display: block;
            padding: 21px;
            border: 1px solid #e7eae3;
            background: #fff;
            color: inherit;
            text-decoration: none;
            transition: .25s ease;
        }

        .dp-related-card:hover {
            border-color: var(--dp-gold);
            transform: translateY(-4px);
        }

        .dp-related-card > i {
            display: grid;
            width: 40px;
            height: 40px;
            margin-bottom: 17px;
            place-items: center;
            border-radius: 50%;
            background: #f2f1e8;
            color: #a17b32;
        }

        .dp-related-card h3 {
            margin: 0 0 9px;
            color: var(--dp-green);
            font-size: 13px;
        }

        .dp-related-card p {
            margin: 0;
            color: var(--dp-muted);
            font-size: 10px;
            line-height: 1.7;
        }

        .dp-related-card span {
            display: inline-block;
            margin-top: 15px;
            color: #a17b32;
            font-size: 10px;
            font-weight: 700;
        }

        .dp-cta {
            padding: 48px 0;
            background: var(--dp-green-dark);
            color: #fff;
        }

        .dp-cta-inner {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 30px;
        }

        .dp-cta h2 {
            margin: 0 0 10px;
            font-size: 27px;
            line-height: 1.3;
        }

        .dp-cta p {
            margin: 0;
            color: rgba(255,255,255,.7);
            font-size: 12px;
            line-height: 1.7;
        }

        .dp-cta .dp-btn {
            flex: 0 0 auto;
            background: var(--dp-gold);
            color: #172c20;
        }

        .dp-cta .dp-btn:hover {
            background: #e0bd72;
        }

        .dp-back-link {
            display: inline-flex;
            align-items: center;
            gap: 9px;
            margin-top: 27px;
            color: var(--dp-green);
            text-decoration: none;
            font-size: 11px;
            font-weight: 700;
        }

        .dp-back-link:hover {
            color: #a17b32;
        }

        @media(max-width:850px) {
            .dp-hero-grid,
            .dp-intro-grid,
            .dp-terms-layout {
                grid-template-columns: 1fr;
                gap: 35px;
            }

            .dp-hero-visual {
                min-height: 290px;
            }

            .dp-section {
                padding: 58px 0;
            }

            .dp-related-grid {
                grid-template-columns: repeat(2, 1fr);
            }
        }

        @media(max-width:600px) {
            .dp-container {
                width: min(100% - 30px, 1160px);
            }

            .dp-hero {
                padding: 35px 0 45px;
            }

            .dp-breadcrumb {
                margin-bottom: 23px;
            }

            .dp-hero h1 {
                font-size: 39px;
                letter-spacing: -1.3px;
            }

            .dp-hero-copy {
                font-size: 12px;
            }

            .dp-hero-visual {
                min-height: 245px;
            }

            .dp-visual-ring {
                width: 235px;
                height: 235px;
            }

            .dp-visual-card {
                width: min(310px, 90%);
                padding: 22px;
            }

            .dp-nav-inner {
                gap: 22px;
            }

            .dp-nav a {
                padding: 16px 0;
                font-size: 10px;
            }

            .dp-section {
                padding: 45px 0;
            }

            .dp-title {
                font-size: 29px;
            }

            .dp-description {
                font-size: 12px;
            }

            .dp-highlights {
                gap: 7px;
            }

            .dp-highlight {
                padding: 14px 9px;
            }

            .dp-highlight strong {
                font-size: 14px;
            }

            .dp-highlight span {
                font-size: 8px;
            }

            .dp-feature-grid,
            .dp-prep-grid,
            .dp-faq-list {
                grid-template-columns: 1fr;
            }

            .dp-section-heading {
                display: block;
            }

            .dp-section-heading > p {
                margin-top: 13px;
            }

            .dp-prep-card,
            .dp-feature-card {
                padding: 20px;
            }

            .dp-terms-table th,
            .dp-terms-table td {
                padding: 13px 11px;
                font-size: 10px;
            }

            .dp-related-grid {
                grid-template-columns: 1fr 1fr;
                gap: 9px;
            }

            .dp-related-card {
                padding: 15px;
            }

            .dp-cta-inner {
                align-items: flex-start;
                flex-direction: column;
            }

            .dp-cta h2 {
                font-size: 23px;
            }
        }

        @media(max-width:370px) {
            .dp-related-grid {
                grid-template-columns: 1fr;
            }

            .dp-hero h1 {
                font-size: 34px;
            }
        }
    `;

  const styleElement = document.createElement("style");
  styleElement.id = "deposit-detail-styles";
  styleElement.textContent = styles;
  document.head.appendChild(styleElement);

  /* =========================================================
         2. HELPER FUNCTIONS
      ========================================================= */

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function (char) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      }[char];
    });
  }

  function renderList(items) {
    return (items || [])
      .map(function (item) {
        return `
                <li>
                    <i class="fa-solid fa-check"></i>
                    <span>${escapeHTML(item)}</span>
                </li>
            `;
      })
      .join("");
  }

  function renderHighlights(items) {
    return (items || [])
      .map(function (item) {
        return `
                <div class="dp-highlight">
                    <span>${escapeHTML(item.label)}</span>
                    <strong>${escapeHTML(item.value)}</strong>
                </div>
            `;
      })
      .join("");
  }

  function renderTerms(items) {
    return (items || [])
      .map(function (item) {
        return `
                <tr>
                    <th scope="row">${escapeHTML(item.label)}</th>
                    <td>${escapeHTML(item.value)}</td>
                </tr>
            `;
      })
      .join("");
  }

  function renderFeatures(items) {
    return (items || [])
      .map(function (item) {
        return `
                <article class="dp-feature-card">
                    <div class="dp-feature-icon">
                        <i class="fa-solid ${escapeHTML(item.icon)}"></i>
                    </div>

                    <h3>${escapeHTML(item.title)}</h3>

                    <ul class="dp-check-list">
                        ${renderList(item.items)}
                    </ul>
                </article>
            `;
      })
      .join("");
  }

  function renderFAQs(items) {
    return (items || [])
      .map(function (item) {
        return `
                <article class="dp-faq-item">
                    <h3>
                        <i class="fa-regular fa-circle-question"></i>
                        <span>${escapeHTML(item.question)}</span>
                    </h3>

                    <p>${escapeHTML(item.answer)}</p>
                </article>
            `;
      })
      .join("");
  }

  function renderRelated(currentId) {
    return relatedProducts
      .filter(function (item) {
        return item.id !== currentId;
      })
      .map(function (item) {
        return `
                    <a class="dp-related-card"
                       href="#${encodeURIComponent(item.id)}"
                       data-deposit-product="${escapeHTML(item.id)}">

                        <i class="fa-solid ${escapeHTML(item.icon)}"></i>

                        <h3>${escapeHTML(item.name)}</h3>

                        <p>${escapeHTML(item.description)}</p>

                        <span>Explore account
                            <i class="fa-solid fa-arrow-right"></i>
                        </span>
                    </a>
                `;
      })
      .join("");
  }

  /* =========================================================
         3. PRODUCT DETAIL TEMPLATE
      ========================================================= */

  function renderProduct(product) {
    const enquiryURL =
      "../pages/contact.html?product=" +
      encodeURIComponent(product.name) +
      "#enquiry";

    return `
            <div class="dp-detail">

                <!-- HERO -->
                <section class="dp-hero">
                    <div class="dp-container">

                        <div class="dp-breadcrumb">
                            <a href="../index.html">Home</a>
                            <i class="fa-solid fa-chevron-right"></i>
                            <a href="#deposit-overview" data-deposit-back>
                                Deposits
                            </a>
                            <i class="fa-solid fa-chevron-right"></i>
                            <span>${escapeHTML(product.name)}</span>
                        </div>

                        <div class="dp-hero-grid">

                            <div>
                                <p class="dp-eyebrow">
                                    ${escapeHTML(product.hero.kicker)}
                                </p>

                                <h1>${escapeHTML(product.hero.title)}</h1>

                                <p class="dp-hero-copy">
                                    ${escapeHTML(product.hero.description)}
                                </p>

                                <div class="dp-hero-actions">
                                    <a class="dp-btn dp-btn-primary"
                                       href="${enquiryURL}">
                                        Enquire now
                                        <i class="fa-solid fa-arrow-right"></i>
                                    </a>

                                    <a class="dp-btn dp-btn-outline"
                                       href="#dp-documents">
                                        Documents required
                                    </a>
                                </div>
                            </div>

                            <div class="dp-hero-visual">
                                <div class="dp-visual-ring"></div>

                                <div class="dp-visual-card">

                                    <div class="dp-visual-card-top">
                                        <span>${escapeHTML(product.name)}</span>

                                        <span class="dp-visual-icon">
                                            <i class="fa-solid ${escapeHTML(product.icon)}"></i>
                                        </span>
                                    </div>

                                    <strong>
                                        ${escapeHTML(product.hero.visualTitle)}
                                        <br>
                                        ${escapeHTML(product.hero.visualSubtitle)}
                                    </strong>

                                    <small>
                                        ${escapeHTML(product.hero.visualDescription)}
                                    </small>

                                    <div class="dp-visual-card-bottom">
                                        <span>DEPOSIT SERVICES</span>
                                        <span>PLAN · SAVE · GROW</span>
                                    </div>

                                </div>
                            </div>

                        </div>
                    </div>
                </section>


                <!-- STICKY NAVIGATION -->
                <nav class="dp-nav" aria-label="Deposit product sections">
                    <div class="dp-container dp-nav-inner">
                        <a href="#dp-overview" class="active">Overview</a>
                        <a href="#dp-features">Features</a>
                        <a href="#dp-eligibility">Eligibility</a>
                        <a href="#dp-documents">Documents</a>
                        <a href="#dp-terms">Account terms</a>
                        <a href="#dp-faqs">FAQs</a>
                        <a href="#dp-related">Related deposits</a>
                    </div>
                </nav>


                <!-- OVERVIEW -->
                <section class="dp-section" id="dp-overview">
                    <div class="dp-container dp-intro-grid">

                        <div>
                            <p class="dp-eyebrow">
                                ${escapeHTML(product.overview.eyebrow)}
                            </p>

                            <h2 class="dp-title">
                                ${escapeHTML(product.overview.title)}
                            </h2>

                            <p class="dp-description">
                                ${escapeHTML(product.overview.description)}
                            </p>

                            <div class="dp-purpose">
                                <i class="fa-solid fa-bullseye"></i>

                                <div>
                                    <strong>Purpose</strong>
                                    <span>
                                        ${escapeHTML(product.overview.purpose)}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div>
                            <div class="dp-highlights">
                                ${renderHighlights(product.highlights)}
                            </div>

                            ${
                              product.highlightNote
                                ? `
                                <p class="dp-note">
                                    ${escapeHTML(product.highlightNote)}
                                </p>
                            `
                                : ""
                            }

                            <div class="dp-feature-grid" id="dp-features">
                                ${renderFeatures(product.features)}
                            </div>
                        </div>

                    </div>
                </section>


                <!-- ELIGIBILITY AND DOCUMENTS -->
                <section class="dp-section paper">
                    <div class="dp-container">

                        <div class="dp-section-heading">
                            <div>
                                <p class="dp-eyebrow">Before you apply</p>
                                <h2 class="dp-title">
                                    A simple start to your deposit journey.
                                </h2>
                            </div>

                            <p>
                                Review the basic eligibility and keep the
                                necessary documents ready before visiting
                                your branch.
                            </p>
                        </div>

                        <div class="dp-prep-grid">

                            <article class="dp-prep-card"
                                     id="dp-eligibility">

                                <div class="dp-prep-head">
                                    <div class="dp-prep-icon">
                                        <i class="fa-solid fa-user-check"></i>
                                    </div>

                                    <div>
                                        <span class="dp-prep-number">
                                            01 / ELIGIBILITY
                                        </span>

                                        <h3>Who can apply?</h3>
                                    </div>
                                </div>

                                <p>
                                    Review the basic eligibility criteria
                                    for this deposit product.
                                </p>

                                <ul class="dp-check-list">
                                    ${renderList(product.eligibility)}
                                </ul>

                            </article>


                            <article class="dp-prep-card"
                                     id="dp-documents">

                                <div class="dp-prep-head">
                                    <div class="dp-prep-icon">
                                        <i class="fa-solid fa-folder-open"></i>
                                    </div>

                                    <div>
                                        <span class="dp-prep-number">
                                            02 / DOCUMENTATION
                                        </span>

                                        <h3>Documents required.</h3>
                                    </div>
                                </div>

                                <p>
                                    Keep these basic documents handy
                                    for a smoother application process.
                                </p>

                                <ul class="dp-check-list">
                                    ${renderList(product.documents)}
                                </ul>

                            </article>

                        </div>

                        <p class="dp-note">
                            <i class="fa-solid fa-circle-info"></i>
                            Indicative information. Confirm final eligibility
                            and documentation with the society.
                        </p>

                    </div>
                </section>


                <!-- ACCOUNT TERMS -->
                <section class="dp-section" id="dp-terms">
                    <div class="dp-container dp-terms-layout">

                        <div>
                            <p class="dp-eyebrow">Know before you open</p>

                            <h2 class="dp-title">
                                Understand your account terms.
                            </h2>

                            <p class="dp-description">
                                Review the important details of the
                                ${escapeHTML(product.name)} before applying.
                            </p>

                            <div class="dp-terms-note">
                                <i class="fa-solid fa-circle-info"></i>

                                <span>
                                    ${escapeHTML(product.termsNote)}
                                </span>
                            </div>
                        </div>

                        <div class="dp-terms-table-wrap">
                            <table class="dp-terms-table">
                                <tbody>
                                    ${renderTerms(product.terms)}
                                </tbody>
                            </table>
                        </div>

                    </div>
                </section>


                <!-- FAQS - ALWAYS VISIBLE -->
                <section class="dp-section paper" id="dp-faqs">
                    <div class="dp-container">

                        <div class="dp-section-heading">
                            <div>
                                <p class="dp-eyebrow">A little more clarity</p>

                                <h2 class="dp-title">
                                    Frequently asked questions.
                                </h2>
                            </div>

                            <p>
                                Find answers to common questions about
                                ${escapeHTML(product.name)}.
                            </p>
                        </div>

                        <div class="dp-faq-list">
                            ${renderFAQs(product.faqs)}
                        </div>

                    </div>
                </section>


                <!-- RELATED DEPOSITS -->
                <section class="dp-section" id="dp-related">
                    <div class="dp-container">

                        <div class="dp-section-heading">
                            <div>
                                <p class="dp-eyebrow">Explore more options</p>

                                <h2 class="dp-title">
                                    Find a deposit for your next goal.
                                </h2>
                            </div>

                            <p>
                                Explore other deposit options and choose
                                the one that suits your saving needs.
                            </p>
                        </div>

                        <div class="dp-related-grid">
                            ${renderRelated(product.id)}
                        </div>

                    </div>
                </section>


                <!-- CTA -->
                <section class="dp-cta">
                    <div class="dp-container dp-cta-inner">

                        <div>
                            <h2>Let's plan your next step.</h2>

                            <p>
                                Talk to our team about ${escapeHTML(product.name)},
                                applicable terms and the documents you may need.
                            </p>
                        </div>

                        <a class="dp-btn"
                           href="${enquiryURL}">
                            Send an enquiry
                            <i class="fa-solid fa-arrow-right"></i>
                        </a>

                    </div>
                </section>


                <!-- BACK TO DEPOSITS -->
                <div class="dp-container">
                    <a href="#deposit-overview"
                       class="dp-back-link"
                       data-deposit-back>
                        <i class="fa-solid fa-arrow-left"></i>
                        Back to all deposits
                    </a>
                </div>

            </div>
        `;
  }

  /* =========================================================
         4. SHOW ORIGINAL OVERVIEW OR PRODUCT DETAIL
      ========================================================= */

  function toggleOverview(showOverview) {
    Array.from(main.children).forEach(function (element) {
      if (element === detailView) {
        return;
      }

      element.style.display = showOverview ? "" : "none";
    });

    detailView.hidden = showOverview;
  }

  function getProductFromHash() {
    const hash = decodeURIComponent(window.location.hash.replace(/^#/, ""));

    if (!hash || hash === "deposit-overview") {
      return null;
    }

    return products[hash] ? hash : null;
  }

  function showOverview() {
    detailView.innerHTML = "";
    toggleOverview(true);

    document.title = "Deposits | NEW BRAND NAME";
  }

  function showProduct(productId) {
    const product = products[productId];

    if (!product) {
      showOverview();
      return;
    }

    detailView.innerHTML = renderProduct(product);

    toggleOverview(false);

    document.title = product.name + " | Deposits";

    window.scrollTo({
      top: 0,
      behavior: "instant",
    });

    setupSectionNavigation();
  }

  function updatePage() {
    const productId = getProductFromHash();

    if (productId) {
      showProduct(productId);
    } else {
      showOverview();
    }
  }

  /* =========================================================
         5. PRODUCT LINK CLICK HANDLING
      ========================================================= */

  document.addEventListener("click", function (event) {
    const backLink = event.target.closest("[data-deposit-back]");

    if (backLink) {
      event.preventDefault();

      if (window.location.hash) {
        history.pushState(null, "", window.location.pathname);
      }

      showOverview();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const productLink = event.target.closest(
      "a[href*='savings-account.html'], " +
        "a[href*='current-account.html'], " +
        "a[href*='fixed-deposit.html'], " +
        "a[href*='recurring-deposit.html'], " +
        "a[href*='daily-deposit.html'], " +
        "[data-deposit-product]",
    );

    if (!productLink) {
      return;
    }

    const href = productLink.getAttribute("href") || "";

    let productId = productLink.dataset.depositProduct;

    if (!productId) {
      const match = href.match(
        /(savings-account|current-account|fixed-deposit|recurring-deposit|daily-deposit)\.html/,
      );

      if (match) {
        productId = match[1];
      }
    }

    if (!productId || !products[productId]) {
      return;
    }

    event.preventDefault();

    if (window.location.hash !== "#" + productId) {
      history.pushState(null, "", "#" + productId);
    }

    showProduct(productId);
  });

  /* =========================================================
         6. BROWSER BACK AND FORWARD SUPPORT
      ========================================================= */

  window.addEventListener("popstate", updatePage);
  window.addEventListener("hashchange", updatePage);

  /* =========================================================
         7. SECTION NAVIGATION ACTIVE STATE
      ========================================================= */

  function setupSectionNavigation() {
    const nav = detailView.querySelector(".dp-nav");

    if (!nav) {
      return;
    }

    const navLinks = nav.querySelectorAll("a");

    const sections = Array.from(navLinks)
      .map(function (link) {
        const targetId = link.getAttribute("href");

        return detailView.querySelector(targetId);
      })
      .filter(Boolean);

    // Handle navigation clicks inside the detail page
    nav.addEventListener("click", function (event) {
      const link = event.target.closest("a[href^='#dp-']");

      if (!link) {
        return;
      }

      event.preventDefault();
      event.stopPropagation();

      const targetId = link.getAttribute("href");
      const targetSection = detailView.querySelector(targetId);

      if (!targetSection) {
        return;
      }

      targetSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      navLinks.forEach(function (navLink) {
        navLink.classList.toggle("active", navLink === link);
      });
    });

    // Update active navigation while scrolling
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) {
              return;
            }

            navLinks.forEach(function (link) {
              link.classList.toggle(
                "active",
                link.getAttribute("href") === "#" + entry.target.id,
              );
            });
          });
        },
        {
          rootMargin: "-20% 0px -65% 0px",
          threshold: 0,
        },
      );

      sections.forEach(function (section) {
        observer.observe(section);
      });
    }
  }

  /* =========================================================
         8. INITIAL PAGE LOAD
      ========================================================= */

  updatePage();
})();
