
/* =========================================================
   SERVICES DYNAMIC PAGE RENDERER
   Mobile Banking | Money Transfer | Doorstep Banking

   Requires:
   js/data/services-data.js
========================================================= */

(function () {
    "use strict";

    var products = window.SERVICE_PRODUCTS || {};
    var related = window.SERVICE_RELATED || [];

    var main = document.getElementById("main");
    var mount = document.getElementById("service-detail-view");

    if (!main || !mount) return;

    var currentProduct = null;

    /* -----------------------------------------------------
       HELPERS
    ----------------------------------------------------- */

    function escapeHTML(value) {
        return String(value == null ? "" : value).replace(/[&<>"']/g, function (char) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            }[char];
        });
    }

    function icon(name) {
        return '<i class="fa-solid ' + escapeHTML(name || "fa-circle-check") + '" aria-hidden="true"></i>';
    }

    function renderList(items, className) {
        return '<ul class="' + (className || "sv-check-list") + '">' +
            (items || []).map(function (item) {
                return '<li><span class="sv-check-icon">' + icon("fa-check") +
                    '</span><span>' + escapeHTML(item) + '</span></li>';
            }).join("") +
            '</ul>';
    }

    function renderFAQs(faqs) {
        return (faqs || []).map(function (faq, index) {
            return `
                <article class="sv-faq-item">
                    <span class="sv-faq-number">${String(index + 1).padStart(2, "0")}</span>
                    <div>
                        <h3>${escapeHTML(faq.question)}</h3>
                        <p>${escapeHTML(faq.answer)}</p>
                    </div>
                </article>
            `;
        }).join("");
    }

    function renderSteps(steps) {
        return (steps || []).map(function (step) {
            return `
                <article class="sv-step">
                    <span class="sv-step-number">${escapeHTML(step.number)}</span>
                    <div>
                        <h3>${escapeHTML(step.title)}</h3>
                        <p>${escapeHTML(step.description)}</p>
                    </div>
                </article>
            `;
        }).join("");
    }

    function renderCards(items) {
        return (items || []).map(function (item, index) {
            return `
                <article class="sv-feature-card">
                    <span class="sv-feature-icon">${icon(item.icon)}</span>
                    <span class="sv-feature-index">0${index + 1}</span>
                    <h3>${escapeHTML(item.title)}</h3>
                    <p>${escapeHTML(item.description)}</p>
                </article>
            `;
        }).join("");
    }

    function renderRelated(activeId) {
        return related.filter(function (item) {
            return item.id !== activeId;
        }).map(function (item) {
            return `
                <a class="sv-related-card" href="#${escapeHTML(item.id)}">
                    <span class="sv-related-icon">${icon(item.icon)}</span>
                    <span>
                        <strong>${escapeHTML(item.name)}</strong>
                        <small>${escapeHTML(item.description)}</small>
                    </span>
                    <span class="sv-related-arrow">${icon("fa-arrow-right")}</span>
                </a>
            `;
        }).join("");
    }

    function renderCommonFooter(product) {
        return `
            <section class="sv-faq-section" id="sv-faqs">
                <div class="sv-container">
                    <div class="sv-faq-heading">
                        <div>
                            <span class="sv-eyebrow">Need more clarity?</span>
                            <h2>Frequently asked questions.</h2>
                        </div>
                        <p>Find answers to common questions about ${escapeHTML(product.name.toLowerCase())}.</p>
                    </div>

                    <div class="sv-faq-list">
                        ${renderFAQs(product.faqs)}
                    </div>
                </div>
            </section>

            <section class="sv-related-section">
                <div class="sv-container">
                    <span class="sv-eyebrow">Explore more</span>
                    <h2>Other services for your banking needs.</h2>
                    <div class="sv-related-grid">
                        ${renderRelated(product.id)}
                    </div>
                </div>
            </section>

            <section class="sv-cta-section">
                <div class="sv-container sv-cta-inner">
                    <div>
                        <span class="sv-eyebrow">We're here to help</span>
                        <h2>${escapeHTML(product.cta.title)}</h2>
                        <p>${escapeHTML(product.cta.description)}</p>
                    </div>
                    <div class="sv-cta-actions">
                        <a class="sv-button sv-button-light"
                           href="../pages/contact.html?product=${encodeURIComponent(product.name)}#enquiry">
                            Send an enquiry ${icon("fa-arrow-right")}
                        </a>
                        <a class="sv-phone-link" data-tel="phone">
                            ${icon("fa-phone")} <span data-config="phone"></span>
                        </a>
                    </div>
                </div>
            </section>
        `;
    }

    /* -----------------------------------------------------
       MOBILE BANKING LAYOUT
    ----------------------------------------------------- */

    function renderMobile(product) {
        var d = product;

        return `
            <div class="sv-page sv-mobile-page">

                <section class="sv-mobile-hero">
                    <div class="sv-container sv-mobile-hero-grid">

                        <div class="sv-mobile-hero-copy">
                            <nav class="sv-breadcrumb" aria-label="Breadcrumb">
                                <a href="../index.html">Home</a>
                                <span>/</span>
                                <a href="index.html">Services</a>
                                <span>/</span>
                                <span>${escapeHTML(d.name)}</span>
                            </nav>

                            <span class="sv-eyebrow">${escapeHTML(d.hero.eyebrow)}</span>
                            <h1>${escapeHTML(d.hero.title)}</h1>
                            <p>${escapeHTML(d.hero.description)}</p>

                            <div class="sv-hero-actions">
                                <a href="#sv-activation" class="sv-button sv-button-green">
                                    Get started ${icon("fa-arrow-down")}
                                </a>
                                <a href="#sv-features" class="sv-text-link">
                                    Explore facilities ${icon("fa-arrow-right")}
                                </a>
                            </div>

                            <div class="sv-mobile-trust">
                                <span>${icon("fa-shield-halved")}</span>
                                <span>Stay informed. Bank responsibly.</span>
                            </div>
                        </div>

                        <div class="sv-phone-stage">
                            <div class="sv-phone-glow"></div>

                            <div class="sv-phone">
                                <div class="sv-phone-speaker"></div>
                                <div class="sv-phone-screen">
                                    <div class="sv-phone-status">
                                        <span>9:41</span>
                                        <span>${icon("fa-signal")} ${icon("fa-wifi")} ${icon("fa-battery-full")}</span>
                                    </div>

                                    <div class="sv-phone-brand">
                                        <span class="sv-phone-brand-icon">${icon("fa-building-columns")}</span>
                                        <span>Banking services</span>
                                    </div>

                                    <div class="sv-phone-welcome">
                                        <small>Welcome</small>
                                        <strong>Your banking, simplified.</strong>
                                    </div>

                                    <div class="sv-phone-balance">
                                        <small>Account information</small>
                                        <strong>Explore services</strong>
                                        <span>Availability to be confirmed</span>
                                    </div>

                                    <div class="sv-phone-quick-title">Quick access</div>

                                    <div class="sv-phone-app-grid">
                                        <span>${icon("fa-wallet")}<small>Accounts</small></span>
                                        <span>${icon("fa-money-bill-transfer")}<small>Transfer</small></span>
                                        <span>${icon("fa-file-lines")}<small>Statements</small></span>
                                        <span>${icon("fa-bell")}<small>Alerts</small></span>
                                    </div>

                                    <div class="sv-phone-security">
                                        ${icon("fa-shield-halved")}
                                        <span>Keep your account secure</span>
                                    </div>
                                </div>
                            </div>

                            <div class="sv-phone-float sv-phone-float-top">
                                ${icon("fa-lock")}
                                <span>Security first</span>
                            </div>

                            <div class="sv-phone-float sv-phone-float-bottom">
                                ${icon("fa-mobile-screen")}
                                <span>${escapeHTML(d.hero.visualLabel)}</span>
                            </div>
                        </div>
                    </div>
                </section>

                <section class="sv-mobile-intro sv-section" id="sv-introduction">
                    <div class="sv-container sv-mobile-intro-grid">
                        <div>
                            <span class="sv-eyebrow">${escapeHTML(d.introduction.eyebrow)}</span>
                            <h2>${escapeHTML(d.introduction.title)}</h2>
                        </div>
                        <div>
                            <p class="sv-section-description">${escapeHTML(d.introduction.description)}</p>
                            ${renderList(d.introduction.points)}
                        </div>
                    </div>
                </section>

                <section class="sv-mobile-features sv-section" id="sv-features">
                    <div class="sv-container">
                        <div class="sv-section-heading">
                            <div>
                                <span class="sv-eyebrow">${escapeHTML(d.appFeatures.eyebrow)}</span>
                                <h2>${escapeHTML(d.appFeatures.title)}</h2>
                            </div>
                            <p>${escapeHTML(d.appFeatures.description)}</p>
                        </div>

                        <div class="sv-mobile-feature-grid">
                            ${renderCards(d.appFeatures.items)}
                        </div>

                        <p class="sv-disclaimer">
                            ${icon("fa-circle-info")}
                            <span>Actual mobile banking features and availability must be confirmed with the institution.</span>
                        </p>
                    </div>
                </section>

                <section class="sv-mobile-activation sv-section" id="sv-activation">
                    <div class="sv-container">
                        <div class="sv-section-heading">
                            <div>
                                <span class="sv-eyebrow">${escapeHTML(d.activation.eyebrow)}</span>
                                <h2>${escapeHTML(d.activation.title)}</h2>
                            </div>
                            <p>${escapeHTML(d.activation.description)}</p>
                        </div>

                        <div class="sv-mobile-steps">
                            ${renderSteps(d.activation.steps)}
                        </div>
                    </div>
                </section>

                <section class="sv-security-section sv-section" id="sv-security">
                    <div class="sv-container sv-security-grid">
                        <div class="sv-security-visual">
                            <div class="sv-security-circle">
                                ${icon("fa-shield-halved")}
                            </div>
                            <span class="sv-security-caption">Your information deserves protection.</span>
                        </div>
                        <div>
                            <span class="sv-eyebrow">${escapeHTML(d.security.eyebrow)}</span>
                            <h2>${escapeHTML(d.security.title)}</h2>
                            <p class="sv-section-description">${escapeHTML(d.security.description)}</p>
                            ${renderList(d.security.points)}
                        </div>
                    </div>
                </section>

                ${renderCommonFooter(d)}
            </div>
        `;
    }

    /* -----------------------------------------------------
       MONEY TRANSFER LAYOUT
    ----------------------------------------------------- */

    function renderMoneyTransfer(product) {
        var d = product;

        return `
            <div class="sv-page sv-transfer-page">

                <section class="sv-transfer-hero">
                    <div class="sv-container">

                        <nav class="sv-breadcrumb sv-transfer-breadcrumb" aria-label="Breadcrumb">
                            <a href="../index.html">Home</a>
                            <span>/</span>
                            <a href="index.html">Services</a>
                            <span>/</span>
                            <span>${escapeHTML(d.name)}</span>
                        </nav>

                        <div class="sv-transfer-hero-grid">
                            <div class="sv-transfer-copy">
                                <span class="sv-eyebrow">${escapeHTML(d.hero.eyebrow)}</span>
                                <h1>${escapeHTML(d.hero.title)}</h1>
                                <p>${escapeHTML(d.hero.description)}</p>

                                <a href="#sv-transfer-methods" class="sv-button sv-button-dark">
                                    Explore transfer options ${icon("fa-arrow-right")}
                                </a>
                            </div>

                            <div class="sv-transfer-visual">
                                <div class="sv-transfer-orbit sv-transfer-orbit-one"></div>
                                <div class="sv-transfer-orbit sv-transfer-orbit-two"></div>

                                <div class="sv-transfer-node sv-transfer-sender">
                                    ${icon("fa-user")}
                                    <span>Sender</span>
                                </div>

                                <div class="sv-transfer-path">
                                    <span class="sv-transfer-dot"></span>
                                    <span class="sv-transfer-path-line"></span>
                                    <span class="sv-transfer-arrow">${icon("fa-arrow-right")}</span>
                                </div>

                                <div class="sv-transfer-center">
                                    ${icon("fa-building-columns")}
                                </div>

                                <div class="sv-transfer-node sv-transfer-receiver">
                                    ${icon("fa-user-check")}
                                    <span>Receiver</span>
                                </div>

                                <div class="sv-transfer-caption">
                                    <strong>${escapeHTML(d.hero.visualLabel)}</strong>
                                    <small>${escapeHTML(d.hero.visualDescription)}</small>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section class="sv-transfer-intro sv-section" id="sv-introduction">
                    <div class="sv-container sv-transfer-intro-grid">
                        <div>
                            <span class="sv-eyebrow">${escapeHTML(d.introduction.eyebrow)}</span>
                            <h2>${escapeHTML(d.introduction.title)}</h2>
                        </div>
                        <div>
                            <p class="sv-section-description">${escapeHTML(d.introduction.description)}</p>
                            ${renderList(d.introduction.points)}
                        </div>
                    </div>
                </section>

                <section class="sv-transfer-methods sv-section" id="sv-transfer-methods">
                    <div class="sv-container">
                        <div class="sv-section-heading">
                            <div>
                                <span class="sv-eyebrow">${escapeHTML(d.transferMethods.eyebrow)}</span>
                                <h2>${escapeHTML(d.transferMethods.title)}</h2>
                            </div>
                            <p>${escapeHTML(d.transferMethods.description)}</p>
                        </div>

                        <div class="sv-transfer-method-grid">
                            ${renderCards(d.transferMethods.items)}
                        </div>

                        <div class="sv-method-note">
                            ${icon("fa-circle-info")}
                            <p>Transfer methods, transaction limits, operating hours and charges must be confirmed with the institution.</p>
                        </div>
                    </div>
                </section>

                <section class="sv-transfer-journey sv-section" id="sv-journey">
                    <div class="sv-container">
                        <div class="sv-transfer-journey-heading">
                            <span class="sv-eyebrow">${escapeHTML(d.transferJourney.eyebrow)}</span>
                            <h2>${escapeHTML(d.transferJourney.title)}</h2>
                            <p>${escapeHTML(d.transferJourney.description)}</p>
                        </div>

                        <div class="sv-transfer-timeline">
                            ${renderSteps(d.transferJourney.steps)}
                        </div>
                    </div>
                </section>

                <section class="sv-transfer-requirements sv-section" id="sv-requirements">
                    <div class="sv-container sv-requirements-grid">
                        <div>
                            <span class="sv-eyebrow">${escapeHTML(d.requirements.eyebrow)}</span>
                            <h2>${escapeHTML(d.requirements.title)}</h2>
                            <p class="sv-section-description">${escapeHTML(d.requirements.note)}</p>
                        </div>

                        <div class="sv-requirements-list">
                            ${renderList(d.requirements.points)}
                        </div>
                    </div>
                </section>

                <section class="sv-transfer-safety sv-section" id="sv-safety">
                    <div class="sv-container sv-transfer-safety-inner">
                        <div class="sv-safety-icon">${icon("fa-shield-halved")}</div>
                        <div>
                            <span class="sv-eyebrow">${escapeHTML(d.safety.eyebrow)}</span>
                            <h2>${escapeHTML(d.safety.title)}</h2>
                            <p>${escapeHTML(d.safety.description)}</p>
                        </div>
                        <div class="sv-transfer-safety-list">
                            ${renderList(d.safety.points)}
                        </div>
                    </div>
                </section>

                ${renderCommonFooter(d)}
            </div>
        `;
    }

    /* -----------------------------------------------------
       DOORSTEP BANKING LAYOUT
    ----------------------------------------------------- */

    function renderDoorstep(product) {
        var d = product;

        return `
            <div class="sv-page sv-doorstep-page">

                <section class="sv-doorstep-hero">
                    <div class="sv-container">

                        <nav class="sv-breadcrumb" aria-label="Breadcrumb">
                            <a href="../index.html">Home</a>
                            <span>/</span>
                            <a href="index.html">Services</a>
                            <span>/</span>
                            <span>${escapeHTML(d.name)}</span>
                        </nav>

                        <div class="sv-doorstep-hero-grid">
                            <div class="sv-doorstep-copy">
                                <span class="sv-eyebrow">${escapeHTML(d.hero.eyebrow)}</span>
                                <h1>${escapeHTML(d.hero.title)}</h1>
                                <p>${escapeHTML(d.hero.description)}</p>

                                <a href="#sv-visit-process" class="sv-button sv-button-green">
                                    Understand the process ${icon("fa-arrow-right")}
                                </a>

                                <div class="sv-doorstep-note">
                                    ${icon("fa-house")}
                                    <span>Assistance at your location, subject to availability.</span>
                                </div>
                            </div>

                            <div class="sv-doorstep-image">
                                <div class="sv-doorstep-image-art">
                                    <div class="sv-house-shape">
                                        <div class="sv-house-roof"></div>
                                        <div class="sv-house-body">
                                            <div class="sv-house-door"></div>
                                            <div class="sv-house-window"></div>
                                        </div>
                                    </div>
                                    <div class="sv-visit-person">
                                        ${icon("fa-user-tie")}
                                    </div>
                                    <div class="sv-visit-check">
                                        ${icon("fa-shield-check")}
                                    </div>
                                </div>
                                <div class="sv-image-caption">
                                    <span>${icon("fa-location-dot")}</span>
                                    <span>${escapeHTML(d.hero.visualLabel)}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section class="sv-doorstep-intro sv-section" id="sv-introduction">
                    <div class="sv-container sv-doorstep-intro-grid">
                        <div class="sv-doorstep-intro-number">01</div>
                        <div>
                            <span class="sv-eyebrow">${escapeHTML(d.introduction.eyebrow)}</span>
                            <h2>${escapeHTML(d.introduction.title)}</h2>
                        </div>
                        <div>
                            <p class="sv-section-description">${escapeHTML(d.introduction.description)}</p>
                            ${renderList(d.introduction.points)}
                        </div>
                    </div>
                </section>

                <section class="sv-doorstep-services sv-section" id="sv-available-services">
                    <div class="sv-container">
                        <div class="sv-section-heading">
                            <div>
                                <span class="sv-eyebrow">${escapeHTML(d.doorstepServices.eyebrow)}</span>
                                <h2>${escapeHTML(d.doorstepServices.title)}</h2>
                            </div>
                            <p>${escapeHTML(d.doorstepServices.description)}</p>
                        </div>

                        <div class="sv-doorstep-service-grid">
                            ${renderCards(d.doorstepServices.items)}
                        </div>

                        <div class="sv-doorstep-confirmation">
                            ${icon("fa-circle-info")}
                            <p>These are possible service categories, not a confirmation of available facilities. Please check with the institution before publishing specific services.</p>
                        </div>
                    </div>
                </section>

                <section class="sv-doorstep-process sv-section" id="sv-visit-process">
                    <div class="sv-container">
                        <div class="sv-doorstep-process-heading">
                            <span class="sv-eyebrow">${escapeHTML(d.visitJourney.eyebrow)}</span>
                            <h2>${escapeHTML(d.visitJourney.title)}</h2>
                            <p>${escapeHTML(d.visitJourney.description)}</p>
                        </div>

                        <div class="sv-doorstep-process-grid">
                            ${renderSteps(d.visitJourney.steps)}
                        </div>
                    </div>
                </section>

                <section class="sv-doorstep-availability sv-section" id="sv-availability">
                    <div class="sv-container sv-availability-grid">
                        <div>
                            <span class="sv-eyebrow">${escapeHTML(d.availability.eyebrow)}</span>
                            <h2>${escapeHTML(d.availability.title)}</h2>
                            <p>Get the latest information directly from your branch before arranging a visit.</p>
                        </div>

                        <div class="sv-availability-list">
                            ${(d.availability.points || []).map(function (item, index) {
                                return `
                                    <div class="sv-availability-item">
                                        <span>0${index + 1}</span>
                                        <div>
                                            <strong>${escapeHTML(item.label)}</strong>
                                            <p>${escapeHTML(item.value)}</p>
                                        </div>
                                    </div>
                                `;
                            }).join("")}
                        </div>
                    </div>
                </section>

                <section class="sv-doorstep-safety sv-section" id="sv-safety">
                    <div class="sv-container sv-doorstep-safety-grid">
                        <div class="sv-doorstep-safety-visual">
                            <div class="sv-doorstep-safety-circle">
                                ${icon("fa-user-shield")}
                            </div>
                            <span>Verify before you proceed.</span>
                        </div>

                        <div>
                            <span class="sv-eyebrow">${escapeHTML(d.safety.eyebrow)}</span>
                            <h2>${escapeHTML(d.safety.title)}</h2>
                            <p class="sv-section-description">${escapeHTML(d.safety.description)}</p>
                            ${renderList(d.safety.points)}
                        </div>
                    </div>
                </section>

                ${renderCommonFooter(d)}
            </div>
        `;
    }

    /* -----------------------------------------------------
       DYNAMIC CSS
    ----------------------------------------------------- */

    function addStyles() {
        if (document.getElementById("services-dynamic-styles")) return;

        var style = document.createElement("style");
        style.id = "services-dynamic-styles";

        style.textContent = `
            #service-detail-view {
                width: 100%;
                overflow: visible !important;
            }

            .sv-page {
                --sv-green: #244c3b;
                --sv-green-dark: #17392c;
                --sv-gold: #c69a50;
                --sv-cream: #f5f4ed;
                --sv-text: #24342d;
                --sv-muted: #6f7b73;
                color: var(--sv-text);
                font-family: "Inter", sans-serif;
                overflow: clip;
            }

            .sv-page * { box-sizing: border-box; }

            .sv-container {
                width: min(1160px, calc(100% - 40px));
                margin: 0 auto;
            }

            .sv-section { padding: 88px 0; }

            .sv-eyebrow {
                display: inline-block;
                margin-bottom: 16px;
                color: #a47b36;
                font-size: 11px;
                font-weight: 700;
                letter-spacing: 2px;
                line-height: 1.5;
                text-transform: uppercase;
            }

            .sv-page h1,
            .sv-page h2,
            .sv-page h3 {
                font-family: "Manrope", sans-serif;
                font-weight: 800;
                letter-spacing: -1.2px;
            }

            .sv-page h1 {
                font-size: clamp(36px, 5vw, 61px);
                line-height: 1.12;
            }

            .sv-page h2 {
                font-size: clamp(28px, 3.5vw, 42px);
                line-height: 1.2;
            }

            .sv-page h3 {
                font-size: 17px;
                line-height: 1.4;
            }

            .sv-page p {
                line-height: 1.8;
            }

            .sv-breadcrumb {
                display: flex;
                flex-wrap: wrap;
                gap: 10px;
                align-items: center;
                margin-bottom: 42px;
                color: #748078;
                font-size: 12px;
            }

            .sv-breadcrumb a { color: inherit; text-decoration: none; }
            .sv-breadcrumb a:hover { color: var(--sv-gold); }

            .sv-section-description {
                margin-top: 18px;
                color: var(--sv-muted);
                font-size: 14px;
                line-height: 1.9;
            }

            .sv-check-list {
                display: grid;
                gap: 15px;
                margin-top: 25px;
                padding: 0;
                list-style: none;
            }

            .sv-check-list li {
                display: flex;
                gap: 12px;
                align-items: flex-start;
                color: #58675e;
                font-size: 13px;
                line-height: 1.7;
            }

            .sv-check-icon {
                display: inline-flex;
                flex: 0 0 23px;
                width: 23px;
                height: 23px;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                background: #e7eee7;
                color: var(--sv-green);
                font-size: 10px;
            }

            .sv-button {
                display: inline-flex;
                min-height: 48px;
                align-items: center;
                justify-content: center;
                gap: 12px;
                padding: 0 22px;
                border-radius: 5px;
                font-size: 12px;
                font-weight: 700;
                text-decoration: none;
                transition: .25s ease;
            }

            .sv-button:hover { transform: translateY(-2px); }

            .sv-button-green {
                background: var(--sv-green);
                color: #fff;
            }

            .sv-button-green:hover { background: var(--sv-green-dark); }

            .sv-button-dark {
                background: #202d29;
                color: #fff;
            }

            .sv-button-dark:hover { background: var(--sv-green); }

            .sv-button-light {
                background: #fff;
                color: var(--sv-green-dark);
            }

            .sv-hero-actions {
                display: flex;
                flex-wrap: wrap;
                gap: 22px;
                align-items: center;
                margin-top: 30px;
            }

            .sv-text-link {
                color: var(--sv-green);
                font-size: 12px;
                font-weight: 700;
                text-decoration: none;
            }

            .sv-text-link i { margin-left: 6px; }

            /* COMMON SECTION HEADINGS */

            .sv-section-heading {
                display: flex;
                justify-content: space-between;
                align-items: flex-end;
                gap: 35px;
                margin-bottom: 38px;
            }

            .sv-section-heading > div { max-width: 570px; }

            .sv-section-heading > p {
                max-width: 390px;
                color: var(--sv-muted);
                font-size: 13px;
            }

            .sv-feature-card {
                position: relative;
                min-height: 225px;
                padding: 28px;
                border: 1px solid #e8e9e1;
                background: #fff;
                transition: .25s ease;
            }

            .sv-feature-card:hover {
                transform: translateY(-5px);
                border-color: #c9b17f;
                box-shadow: 0 18px 35px rgba(30, 53, 40, .07);
            }

            .sv-feature-icon {
                display: flex;
                width: 48px;
                height: 48px;
                align-items: center;
                justify-content: center;
                margin-bottom: 27px;
                border-radius: 12px;
                background: #edf1e9;
                color: var(--sv-green);
                font-size: 19px;
            }

            .sv-feature-index {
                position: absolute;
                top: 30px;
                right: 27px;
                color: #b3b9af;
                font-size: 11px;
                font-weight: 700;
            }

            .sv-feature-card p {
                margin-top: 10px;
                color: var(--sv-muted);
                font-size: 12px;
                line-height: 1.8;
            }

            /* MOBILE BANKING */

            .sv-mobile-hero {
                position: relative;
                background: #f1f3eb;
                overflow: hidden;
            }

            .sv-mobile-hero-grid {
                display: grid;
                min-height: 650px;
                grid-template-columns: 1.05fr .95fr;
                align-items: center;
                gap: 50px;
                padding-top: 55px;
                padding-bottom: 65px;
            }

            .sv-mobile-hero-copy h1 {
                max-width: 630px;
                color: #1f3c30;
            }

            .sv-mobile-hero-copy > p {
                max-width: 510px;
                margin-top: 22px;
                color: #6a766d;
                font-size: 14px;
            }

            .sv-mobile-trust {
                display: flex;
                gap: 12px;
                align-items: center;
                margin-top: 40px;
                color: #5e6c61;
                font-size: 11px;
                font-weight: 600;
            }

            .sv-mobile-trust > span:first-child { color: #a17a39; }

            .sv-phone-stage {
                position: relative;
                display: flex;
                min-height: 500px;
                align-items: center;
                justify-content: center;
            }

            .sv-phone-glow {
                position: absolute;
                width: 380px;
                height: 380px;
                border-radius: 50%;
                background: #dce6d5;
            }

            .sv-phone {
                position: relative;
                z-index: 2;
                width: 245px;
                padding: 10px;
                border: 5px solid #24352e;
                border-radius: 35px;
                background: #24352e;
                box-shadow: 0 28px 60px rgba(22, 47, 34, .24);
                transform: rotate(-5deg);
            }

            .sv-phone-speaker {
                width: 65px;
                height: 6px;
                margin: 0 auto 8px;
                border-radius: 8px;
                background: #536158;
            }

            .sv-phone-screen {
                min-height: 390px;
                padding: 15px 12px;
                border-radius: 23px;
                background: #f8faf5;
            }

            .sv-phone-status,
            .sv-phone-brand {
                display: flex;
                align-items: center;
                justify-content: space-between;
                font-size: 9px;
            }

            .sv-phone-brand {
                justify-content: flex-start;
                gap: 8px;
                margin-top: 20px;
                font-weight: 700;
            }

            .sv-phone-brand-icon {
                display: grid;
                width: 27px;
                height: 27px;
                place-items: center;
                border-radius: 8px;
                background: #e5ede2;
                color: #244c3b;
            }

            .sv-phone-welcome { margin-top: 23px; }
            .sv-phone-welcome small,
            .sv-phone-balance small { display: block; color: #778178; font-size: 9px; }
            .sv-phone-welcome strong { display: block; margin-top: 5px; font-size: 15px; }

            .sv-phone-balance {
                margin-top: 17px;
                padding: 14px;
                border-radius: 12px;
                background: #244c3b;
                color: #fff;
            }

            .sv-phone-balance small { color: #d0ddd2; }
            .sv-phone-balance strong { display: block; margin: 8px 0; font-size: 14px; }
            .sv-phone-balance span { color: #d0ddd2; font-size: 8px; }

            .sv-phone-quick-title {
                margin-top: 20px;
                font-size: 10px;
                font-weight: 700;
            }

            .sv-phone-app-grid {
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 9px;
                margin-top: 10px;
            }

            .sv-phone-app-grid > span {
                display: flex;
                min-height: 55px;
                flex-direction: column;
                justify-content: center;
                gap: 5px;
                padding: 8px;
                border: 1px solid #e7eae2;
                border-radius: 9px;
                background: #fff;
                color: #244c3b;
                font-size: 13px;
            }

            .sv-phone-app-grid small { color: #68736a; font-size: 8px; }

            .sv-phone-security {
                display: flex;
                gap: 7px;
                align-items: center;
                margin-top: 14px;
                color: #5c705f;
                font-size: 8px;
            }

            .sv-phone-float {
                position: absolute;
                z-index: 3;
                display: flex;
                gap: 9px;
                align-items: center;
                padding: 13px 17px;
                border: 1px solid #e9ece4;
                border-radius: 8px;
                background: #fff;
                box-shadow: 0 12px 28px rgba(28, 48, 34, .10);
                color: #304a38;
                font-size: 10px;
                font-weight: 700;
            }

            .sv-phone-float i { color: #b28a47; }
            .sv-phone-float-top { top: 95px; right: 0; }
            .sv-phone-float-bottom { bottom: 75px; left: 0; }

            .sv-mobile-intro { background: #fff; }
            .sv-mobile-intro-grid {
                display: grid;
                grid-template-columns: .85fr 1.15fr;
                gap: 80px;
            }

            .sv-mobile-features { background: #f7f7f2; }

            .sv-mobile-feature-grid {
                display: grid;
                grid-template-columns: repeat(4, 1fr);
                gap: 16px;
            }

            .sv-disclaimer,
            .sv-method-note,
            .sv-doorstep-confirmation {
                display: flex;
                gap: 12px;
                align-items: flex-start;
                margin-top: 25px;
                padding: 17px 20px;
                background: #edf1e9;
                color: #647166;
                font-size: 11px;
                line-height: 1.7;
            }

            .sv-disclaimer i,
            .sv-method-note i,
            .sv-doorstep-confirmation i { color: #9b783d; }

            .sv-mobile-activation { background: #fff; }

            .sv-mobile-steps {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 30px;
                margin-top: 45px;
            }

            .sv-step {
                position: relative;
                display: flex;
                gap: 18px;
                align-items: flex-start;
            }

            .sv-step-number {
                display: grid;
                flex: 0 0 48px;
                width: 48px;
                height: 48px;
                place-items: center;
                border-radius: 50%;
                background: #e9eee5;
                color: #345440;
                font-size: 13px;
                font-weight: 800;
            }

            .sv-step p {
                margin-top: 8px;
                color: var(--sv-muted);
                font-size: 12px;
            }

            .sv-security-section { background: #f1f3eb; }

            .sv-security-grid {
                display: grid;
                grid-template-columns: .8fr 1.2fr;
                align-items: center;
                gap: 90px;
            }

            .sv-security-visual {
                display: flex;
                min-height: 310px;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                border-radius: 4px;
                background: #e2e9dc;
            }

            .sv-security-circle {
                display: grid;
                width: 155px;
                height: 155px;
                place-items: center;
                border: 1px solid #9caf9d;
                border-radius: 50%;
                color: #31533d;
                font-size: 68px;
            }

            .sv-security-caption {
                margin-top: 22px;
                color: #5b6e5d;
                font-size: 11px;
            }

            /* MONEY TRANSFER */

            .sv-transfer-hero {
                padding: 40px 0 80px;
                background: #f2f0e9;
            }

            .sv-transfer-breadcrumb { margin-bottom: 55px; }

            .sv-transfer-hero-grid {
                display: grid;
                grid-template-columns: 1fr 1fr;
                align-items: center;
                gap: 50px;
            }

            .sv-transfer-copy h1 { max-width: 570px; color: #263c34; }
            .sv-transfer-copy > p { max-width: 480px; margin: 22px 0 28px; color: #6c766f; font-size: 14px; }

            .sv-transfer-visual {
                position: relative;
                display: flex;
                min-height: 420px;
                align-items: center;
                justify-content: center;
                overflow: hidden;
                border-radius: 5px;
                background: #e2e5d9;
            }

            .sv-transfer-orbit {
                position: absolute;
                width: 310px;
                height: 310px;
                border: 1px solid rgba(44, 75, 55, .17);
                border-radius: 50%;
            }

            .sv-transfer-orbit-two { width: 220px; height: 220px; }

            .sv-transfer-center {
                position: relative;
                z-index: 2;
                display: grid;
                width: 88px;
                height: 88px;
                place-items: center;
                border: 8px solid #f0f0e9;
                border-radius: 25px;
                background: #284b3a;
                color: #fff;
                font-size: 30px;
                box-shadow: 0 15px 30px rgba(25, 53, 36, .15);
            }

            .sv-transfer-node {
                position: absolute;
                z-index: 3;
                display: flex;
                width: 90px;
                height: 90px;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                gap: 8px;
                border: 1px solid #e3e5dd;
                border-radius: 18px;
                background: #fff;
                box-shadow: 0 12px 25px rgba(25, 53, 36, .08);
                color: #31523e;
                font-size: 23px;
            }

            .sv-transfer-node span { font-size: 10px; font-weight: 700; }
            .sv-transfer-sender { top: 42px; left: 45px; }
            .sv-transfer-receiver { right: 45px; bottom: 50px; }

            .sv-transfer-path {
                position: absolute;
                z-index: 1;
                width: 65%;
                height: 2px;
                background: #b3bdac;
                transform: rotate(35deg);
            }

            .sv-transfer-dot {
                position: absolute;
                top: -4px;
                left: 30%;
                width: 10px;
                height: 10px;
                border-radius: 50%;
                background: #c49a52;
            }

            .sv-transfer-arrow {
                position: absolute;
                top: -10px;
                right: 0;
                color: #9d783e;
            }

            .sv-transfer-caption {
                position: absolute;
                right: 22px;
                bottom: 18px;
                left: 22px;
                display: flex;
                justify-content: space-between;
                gap: 15px;
                color: #59685c;
                font-size: 10px;
            }

            .sv-transfer-caption small { color: #818980; }

            .sv-transfer-intro { background: #fff; }

            .sv-transfer-intro-grid {
                display: grid;
                grid-template-columns: .85fr 1.15fr;
                gap: 80px;
            }

            .sv-transfer-methods { background: #f6f5ef; }

            .sv-transfer-method-grid {
                display: grid;
                grid-template-columns: repeat(4, 1fr);
                gap: 15px;
            }

            .sv-transfer-method-grid .sv-feature-card { min-height: 250px; }

            .sv-method-note { background: #ebece3; }

            .sv-transfer-journey { background: #fff; }

            .sv-transfer-journey-heading {
                max-width: 670px;
                margin-bottom: 48px;
            }

            .sv-transfer-journey-heading p {
                margin-top: 14px;
                color: var(--sv-muted);
                font-size: 13px;
            }

            .sv-transfer-timeline {
                display: grid;
                grid-template-columns: repeat(4, 1fr);
                gap: 0;
            }

            .sv-transfer-timeline .sv-step {
                display: block;
                padding: 0 22px;
                border-left: 1px solid #dfe3da;
            }

            .sv-transfer-timeline .sv-step:first-child {
                padding-left: 0;
                border-left: 0;
            }

            .sv-transfer-timeline .sv-step-number {
                margin-bottom: 25px;
                border-radius: 5px;
                background: #284b3a;
                color: #fff;
            }

            .sv-transfer-requirements { background: #f3f2eb; }

            .sv-requirements-grid {
                display: grid;
                grid-template-columns: .8fr 1.2fr;
                gap: 75px;
            }

            .sv-requirements-list {
                padding: 28px 35px;
                background: #fff;
            }

            .sv-transfer-safety { background: #243d32; color: #fff; }

            .sv-transfer-safety-inner {
                display: grid;
                grid-template-columns: 90px 1fr 1.15fr;
                gap: 35px;
                align-items: center;
            }

            .sv-transfer-safety .sv-eyebrow { color: #d1b16e; }
            .sv-transfer-safety h2 { color: #fff; }
            .sv-transfer-safety-inner > div:nth-child(2) > p { margin-top: 15px; color: #c7d0c8; font-size: 12px; }
            .sv-transfer-safety .sv-check-list li { color: #d8dfd9; }
            .sv-transfer-safety .sv-check-icon { background: #385546; color: #e3c27c; }

            .sv-safety-icon {
                display: grid;
                width: 75px;
                height: 75px;
                place-items: center;
                border: 1px solid #718778;
                border-radius: 50%;
                color: #e0c17e;
                font-size: 30px;
            }

            /* DOORSTEP BANKING */

            .sv-doorstep-hero {
                padding: 42px 0 80px;
                background: #f2f1e9;
            }

            .sv-doorstep-hero-grid {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 65px;
                align-items: center;
            }

            .sv-doorstep-copy h1 { color: #263f32; }
            .sv-doorstep-copy > p { margin: 22px 0 28px; color: #6d786e; font-size: 14px; }

            .sv-doorstep-note {
                display: flex;
                gap: 10px;
                align-items: center;
                margin-top: 35px;
                color: #647266;
                font-size: 11px;
            }

            .sv-doorstep-note i { color: #ad8544; }

            .sv-doorstep-image {
                position: relative;
                min-height: 410px;
                overflow: hidden;
                background: #dce6d8;
            }

            .sv-doorstep-image-art {
                position: absolute;
                inset: 0;
                display: flex;
                align-items: center;
                justify-content: center;
                background: radial-gradient(circle at 50% 48%, #eef1e5 0 20%, transparent 21%),
                    linear-gradient(140deg, #e2e9dc, #c9d8c7);
            }

            .sv-house-shape {
                position: relative;
                width: 220px;
                margin-top: 35px;
            }

            .sv-house-roof {
                width: 0;
                height: 0;
                margin: auto;
                border-right: 125px solid transparent;
                border-bottom: 100px solid #8a9c83;
                border-left: 125px solid transparent;
            }

            .sv-house-body {
                position: relative;
                height: 175px;
                margin: 0 15px;
                background: #f8f5e9;
                box-shadow: 0 12px 25px rgba(33, 59, 38, .10);
            }

            .sv-house-door {
                position: absolute;
                bottom: 0;
                left: 40px;
                width: 55px;
                height: 110px;
                border-radius: 28px 28px 0 0;
                background: #45634e;
            }

            .sv-house-window {
                position: absolute;
                top: 30px;
                right: 28px;
                width: 58px;
                height: 58px;
                border: 7px solid #fff;
                background: #d7e2d2;
            }

            .sv-visit-person {
                position: absolute;
                right: 13%;
                bottom: 25px;
                display: grid;
                width: 85px;
                height: 120px;
                place-items: center;
                border-radius: 45px 45px 8px 8px;
                background: #365a44;
                color: #fff;
                font-size: 40px;
            }

            .sv-visit-check {
                position: absolute;
                top: 75px;
                right: 15%;
                display: grid;
                width: 47px;
                height: 47px;
                place-items: center;
                border: 4px solid #e6ede0;
                border-radius: 50%;
                background: #b58c48;
                color: #fff;
            }

            .sv-image-caption {
                position: absolute;
                right: 0;
                bottom: 0;
                left: 0;
                display: flex;
                gap: 12px;
                align-items: center;
                padding: 17px 22px;
                background: rgba(255,255,255,.92);
                color: #405a45;
                font-size: 11px;
                font-weight: 700;
            }

            .sv-doorstep-intro { background: #fff; }

            .sv-doorstep-intro-grid {
                display: grid;
                grid-template-columns: 65px .9fr 1.1fr;
                gap: 35px;
                align-items: start;
            }

            .sv-doorstep-intro-number {
                color: #b58b49;
                font-family: "Manrope", sans-serif;
                font-size: 32px;
                font-weight: 800;
            }

            .sv-doorstep-services { background: #f5f4ed; }

            .sv-doorstep-service-grid {
                display: grid;
                grid-template-columns: repeat(4, 1fr);
                gap: 15px;
            }

            .sv-doorstep-service-grid .sv-feature-card {
                min-height: 260px;
                background: #fff;
            }

            .sv-doorstep-confirmation { background: #e9eee5; }

            .sv-doorstep-process { background: #fff; }

            .sv-doorstep-process-heading {
                max-width: 650px;
                margin-bottom: 45px;
            }

            .sv-doorstep-process-heading p {
                margin-top: 14px;
                color: var(--sv-muted);
                font-size: 13px;
            }

            .sv-doorstep-process-grid {
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 35px 55px;
            }

            .sv-doorstep-process-grid .sv-step {
                padding: 24px;
                border: 1px solid #e8e9e2;
                background: #fafaf7;
            }

            .sv-doorstep-process-grid .sv-step-number {
                background: #294b38;
                color: #fff;
            }

            .sv-doorstep-availability { background: #f0f1e9; }

            .sv-availability-grid {
                display: grid;
                grid-template-columns: .85fr 1.15fr;
                gap: 75px;
            }

            .sv-availability-grid > div:first-child > p {
                margin-top: 15px;
                color: var(--sv-muted);
                font-size: 13px;
            }

            .sv-availability-list {
                padding: 10px 30px;
                background: #fff;
            }

            .sv-availability-item {
                display: flex;
                gap: 22px;
                padding: 20px 0;
                border-bottom: 1px solid #e8eae3;
            }

            .sv-availability-item:last-child { border-bottom: 0; }

            .sv-availability-item > span {
                color: #b28b4b;
                font-size: 11px;
                font-weight: 800;
            }

            .sv-availability-item strong { font-size: 13px; }
            .sv-availability-item p { margin-top: 5px; color: var(--sv-muted); font-size: 11px; }

            .sv-doorstep-safety { background: #e4ebe0; }

            .sv-doorstep-safety-grid {
                display: grid;
                grid-template-columns: .8fr 1.2fr;
                gap: 85px;
                align-items: center;
            }

            .sv-doorstep-safety-visual {
                display: flex;
                min-height: 300px;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                background: #d5e1d1;
                color: #526b53;
                font-size: 11px;
                font-weight: 700;
            }

            .sv-doorstep-safety-circle {
                display: grid;
                width: 145px;
                height: 145px;
                place-items: center;
                margin-bottom: 20px;
                border: 1px solid #829b7f;
                border-radius: 50%;
                color: #34533b;
                font-size: 60px;
            }

            /* FAQ AND RELATED SERVICES */

            .sv-faq-section {
                padding: 85px 0;
                background: #fff;
            }

            .sv-faq-heading {
                display: flex;
                justify-content: space-between;
                align-items: flex-end;
                gap: 30px;
                margin-bottom: 35px;
            }

            .sv-faq-heading > p {
                max-width: 350px;
                color: var(--sv-muted);
                font-size: 12px;
            }

            .sv-faq-list { border-top: 1px solid #e5e7e0; }

            .sv-faq-item {
                display: grid;
                grid-template-columns: 55px 1fr;
                gap: 15px;
                padding: 23px 8px;
                border-bottom: 1px solid #e5e7e0;
            }

            .sv-faq-number {
                color: #ae8746;
                font-size: 11px;
                font-weight: 800;
            }

            .sv-faq-item h3 { font-size: 15px; letter-spacing: -.2px; }
            .sv-faq-item p { margin-top: 8px; color: var(--sv-muted); font-size: 12px; }

            .sv-related-section {
                padding: 75px 0;
                background: #f5f5ef;
            }

            .sv-related-section > .sv-container > h2 { max-width: 580px; }

            .sv-related-grid {
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 15px;
                margin-top: 35px;
            }

            .sv-related-card {
                display: flex;
                gap: 17px;
                align-items: center;
                padding: 20px;
                border: 1px solid #e6e8df;
                background: #fff;
                color: #304a39;
                text-decoration: none;
                transition: .2s ease;
            }

            .sv-related-card:hover {
                border-color: #bda06b;
                transform: translateY(-3px);
            }

            .sv-related-icon {
                display: grid;
                flex: 0 0 45px;
                width: 45px;
                height: 45px;
                place-items: center;
                border-radius: 10px;
                background: #edf1e9;
                color: #34543e;
                font-size: 17px;
            }

            .sv-related-card strong { display: block; font-size: 13px; }
            .sv-related-card small { display: block; margin-top: 5px; color: #788278; font-size: 10px; line-height: 1.6; }
            .sv-related-arrow { margin-left: auto; font-size: 13px; }

            .sv-cta-section {
                padding: 65px 0;
                background: #244638;
                color: #fff;
            }

            .sv-cta-inner {
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 35px;
            }

            .sv-cta-section .sv-eyebrow { color: #d4b77b; }
            .sv-cta-section h2 { color: #fff; font-size: clamp(26px, 3vw, 36px); }
            .sv-cta-section p { margin-top: 10px; color: #d1ddd3; font-size: 12px; }

            .sv-cta-actions {
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                gap: 22px;
            }

            .sv-phone-link {
                display: inline-flex;
                gap: 9px;
                align-items: center;
                color: #fff;
                font-size: 12px;
                text-decoration: none;
            }

            /* RESPONSIVE */

            @media(max-width: 900px) {
                .sv-mobile-hero-grid,
                .sv-transfer-hero-grid,
                .sv-doorstep-hero-grid {
                    grid-template-columns: 1fr;
                }

                .sv-mobile-hero-grid { padding-top: 35px; }
                .sv-mobile-hero-copy { max-width: 700px; }
                .sv-phone-stage { min-height: 480px; }

                .sv-mobile-feature-grid,
                .sv-transfer-method-grid,
                .sv-doorstep-service-grid {
                    grid-template-columns: repeat(2, 1fr);
                }

                .sv-mobile-intro-grid,
                .sv-transfer-intro-grid,
                .sv-security-grid,
                .sv-requirements-grid,
                .sv-availability-grid,
                .sv-doorstep-safety-grid {
                    gap: 35px;
                }

                .sv-transfer-safety-inner {
                    grid-template-columns: 75px 1fr;
                }

                .sv-transfer-safety-list { grid-column: 2; }

                .sv-doorstep-intro-grid {
                    grid-template-columns: 45px 1fr;
                }

                .sv-doorstep-intro-grid > div:last-child { grid-column: 2; }
            }

            @media(max-width: 600px) {
                .sv-container { width: min(100% - 32px, 1160px); }
                .sv-section { padding: 62px 0; }

                .sv-page h1 { font-size: 38px; }
                .sv-page h2 { font-size: 29px; }

                .sv-breadcrumb { margin-bottom: 28px; }

                .sv-mobile-hero-grid { gap: 15px; padding-bottom: 35px; }
                .sv-phone-stage { min-height: 430px; }
                .sv-phone { width: 220px; }
                .sv-phone-screen { min-height: 365px; }
                .sv-phone-glow { width: 290px; height: 290px; }
                .sv-phone-float-top { right: -3px; top: 65px; }
                .sv-phone-float-bottom { left: -3px; bottom: 45px; }

                .sv-mobile-intro-grid,
                .sv-transfer-intro-grid,
                .sv-security-grid,
                .sv-requirements-grid,
                .sv-availability-grid,
                .sv-doorstep-safety-grid {
                    grid-template-columns: 1fr;
                    gap: 25px;
                }

                .sv-section-heading,
                .sv-faq-heading {
                    display: block;
                }

                .sv-section-heading > p,
                .sv-faq-heading > p { margin-top: 15px; }

                .sv-mobile-feature-grid,
                .sv-transfer-method-grid,
                .sv-doorstep-service-grid {
                    grid-template-columns: 1fr;
                }

                .sv-feature-card { min-height: auto; }

                .sv-mobile-steps,
                .sv-transfer-timeline {
                    grid-template-columns: 1fr;
                    gap: 25px;
                }

                .sv-transfer-timeline .sv-step,
                .sv-transfer-timeline .sv-step:first-child {
                    padding: 0;
                    border: 0;
                }

                .sv-transfer-timeline .sv-step-number { margin-bottom: 12px; }

                .sv-transfer-hero { padding: 30px 0 55px; }
                .sv-transfer-visual { min-height: 340px; }
                .sv-transfer-sender { top: 25px; left: 18px; }
                .sv-transfer-receiver { right: 18px; bottom: 45px; }

                .sv-transfer-safety-inner {
                    grid-template-columns: 1fr;
                    gap: 20px;
                }

                .sv-transfer-safety-list { grid-column: auto; }

                .sv-doorstep-hero { padding: 30px 0 55px; }
                .sv-doorstep-image { min-height: 340px; }
                .sv-house-shape { transform: scale(.8); }
                .sv-visit-person { right: 7%; transform: scale(.85); }

                .sv-doorstep-intro-grid {
                    grid-template-columns: 35px 1fr;
                    gap: 15px;
                }

                .sv-doorstep-intro-grid > div:last-child { grid-column: 2; }

                .sv-doorstep-process-grid {
                    grid-template-columns: 1fr;
                    gap: 14px;
                }

                .sv-doorstep-process-grid .sv-step { padding: 18px; }

                .sv-availability-list { padding: 10px 18px; }

                .sv-related-grid { grid-template-columns: 1fr; }

                .sv-faq-item {
                    grid-template-columns: 35px 1fr;
                    gap: 8px;
                }

                .sv-cta-inner {
                    display: block;
                }

                .sv-cta-actions {
                    margin-top: 25px;
                    align-items: flex-start;
                    flex-direction: column;
                }

                .sv-phone-link { padding: 5px 0; }
            }

            @media(prefers-reduced-motion: reduce) {
                .sv-page *,
                .sv-page *::before,
                .sv-page *::after {
                    scroll-behavior: auto !important;
                    transition-duration: .01ms !important;
                    animation-duration: .01ms !important;
                }
            }
        `;

        document.head.appendChild(style);
    }

    /* -----------------------------------------------------
       SHOW / HIDE OVERVIEW
    ----------------------------------------------------- */

    function showOverview() {
        Array.prototype.forEach.call(main.children, function (child) {
            if (child === mount) return;

            if (child.dataset.serviceOriginalHidden !== undefined) {
                child.hidden = child.dataset.serviceOriginalHidden === "true";
                delete child.dataset.serviceOriginalHidden;
            }
        });

        mount.hidden = true;
        mount.innerHTML = "";
        currentProduct = null;

        window.scrollTo({ top: 0, behavior: "auto" });
    }

    function hideOverview() {
        Array.prototype.forEach.call(main.children, function (child) {
            if (child === mount) return;

            if (child.dataset.serviceOriginalHidden === undefined) {
                child.dataset.serviceOriginalHidden = child.hidden ? "true" : "false";
            }

            child.hidden = true;
        });

        mount.hidden = false;
    }

    /* -----------------------------------------------------
       RENDER SELECTED SERVICE
    ----------------------------------------------------- */

    function renderProduct(id, shouldScroll) {
        var product = products[id];

        if (!product) {
            showOverview();
            return;
        }

        currentProduct = id;

        addStyles();
        hideOverview();

        if (id === "mobile-banking") {
            mount.innerHTML = renderMobile(product);
        } else if (id === "money-transfer") {
            mount.innerHTML = renderMoneyTransfer(product);
        } else if (id === "doorstep-banking") {
            mount.innerHTML = renderDoorstep(product);
        }

        document.title = product.name + " | Services | NEW BRAND NAME";

        if (typeof window.applyConfig === "function") {
            window.applyConfig(mount);
        }

        if (shouldScroll) {
            window.scrollTo({ top: 0, behavior: "auto" });
        }
    }

    /* -----------------------------------------------------
       URL / HASH NAVIGATION
    ----------------------------------------------------- */

    function getCurrentSlug() {
        return decodeURIComponent(location.hash.replace(/^#/, "")).trim();
    }

    function navigateToProduct(id) {
        if (!products[id]) return;

        if (getCurrentSlug() === id) {
            renderProduct(id, true);
            return;
        }

        history.pushState({ service: id }, "", "#" + id);
        renderProduct(id, true);
    }

    function handleLocationChange() {
        var slug = getCurrentSlug();

        if (products[slug]) {
            renderProduct(slug, true);
        } else {
            showOverview();
            document.title = "Services | NEW BRAND NAME";
        }
    }

    /* -----------------------------------------------------
       SUPPORT OLD PRODUCT LINKS
       Example: mobile-banking.html -> #mobile-banking
    ----------------------------------------------------- */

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

        var match = url.pathname.match(
            /\/services\/(mobile-banking|money-transfer|doorstep-banking)\.html$/
        );

        if (match && /\/services\/index\.html$/.test(location.pathname)) {
            event.preventDefault();
            navigateToProduct(match[1]);
        }
    });

    /* -----------------------------------------------------
       BROWSER BACK / FORWARD
    ----------------------------------------------------- */

    window.addEventListener("hashchange", handleLocationChange);
    window.addEventListener("popstate", handleLocationChange);

    /* -----------------------------------------------------
       INITIAL LOAD
    ----------------------------------------------------- */

    if (getCurrentSlug() && products[getCurrentSlug()]) {
        renderProduct(getCurrentSlug(), false);
    }

})();
