// Extras for the /admin editor (Decap CMS): connection settings, a product
// preview that looks like the website, and a Help link in the top bar.
/* global CMS, createClass, h */

// Point Decap at this site's own GitHub connection, wherever the admin is
// opened from (the live site or a preview link).
CMS.init({
  config: {
    backend: {
      base_url: location.origin,
      api_root: location.origin + "/api/github",
    },
  },
});

// ---- Product preview (right-hand side of the editor) ----------------------
// Shows the product the way visitors see it: the card on the Collection page,
// then the top of the product's own page.
CMS.registerPreviewStyle(
  "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@500;600&display=swap"
);
CMS.registerPreviewStyle("/admin/preview.css");

const money = (n) => "KES " + Number(n || 0).toLocaleString("en-KE");

const ProductPreview = createClass({
  render() {
    const entry = this.props.entry;
    const get = (k) => entry.getIn(["data", k]);
    const name = get("name") || "Product name";
    const imagePath = get("image");
    const image = imagePath ? String(this.props.getAsset(imagePath)) : "";
    const price = get("price");
    const priceText =
      price || price === 0
        ? (get("priceFrom") ? "From " : "") + money(price) + (get("unit") ? " · " + get("unit") : "")
        : "No price yet";
    const photo = (cls) =>
      image ? h("img", { className: cls, src: image, alt: "" }) : h("div", { className: cls + " empty" }, "Add a photo");

    return h(
      "div",
      { className: "pv" },
      get("hidden")
        ? h("p", { className: "pv-warn" }, "Hidden: this product won't appear on the website until you switch “Hide from the website” off.")
        : null,
      h("p", { className: "pv-label" }, "On the Collection page"),
      h(
        "div",
        { className: "pv-card" },
        photo("pv-card-photo"),
        h("div", { className: "pv-card-info" },
          h("div", { className: "pv-card-name" }, name),
          h("div", { className: "pv-card-cat" }, get("category") || "No category"),
          h("div", { className: "pv-card-price" }, priceText)
        )
      ),
      h("p", { className: "pv-label" }, "On the product's own page"),
      h(
        "div",
        { className: "pv-page" },
        photo("pv-page-photo"),
        h("div", { className: "pv-page-info" },
          h("div", { className: "pv-page-cat" }, get("category") || ""),
          h("h1", null, name),
          h("p", { className: "pv-page-price" }, priceText),
          h("p", { className: "pv-page-desc" }, get("description") || "Add a description so customers know what they're getting."),
          h("span", { className: "pv-button" }, "Enquire on WhatsApp")
        )
      ),
      h("p", { className: "pv-note" }, "Prices only show on the website while the online shop is switched on.")
    );
  },
});
CMS.registerPreviewTemplate("products", ProductPreview);

// ---- Help link in the top bar ----------------------------------------------
// Decap has no setting for extra links, so add one once its header appears.
function addHelpLink() {
  const nav = document.querySelector('[class*="-AppHeaderNavList"]');
  if (!nav || nav.querySelector(".ev-help")) return;
  const li = document.createElement("li");
  const a = document.createElement("a");
  a.className = "ev-help";
  a.href = "/admin/help.html";
  a.target = "_blank";
  a.rel = "noopener";
  a.textContent = "Help";
  li.appendChild(a);
  nav.appendChild(li);
}
new MutationObserver(addHelpLink).observe(document.body, { childList: true, subtree: true });
