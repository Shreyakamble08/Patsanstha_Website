window.SiteComponents.footer = function (slot) {
  slot.querySelector("[data-year]").textContent = new Date().getFullYear();
};
