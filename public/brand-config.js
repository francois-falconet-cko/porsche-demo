/**
 * Porsche brand for the whole demo. Its Flow `appearance` is applied on
 * every slide (see countryMountOptions in flow-controller.js); "Brand It
 * Your Way" adds the live customization controls on top.
 * @see https://www.checkout.com/docs/payments/accept-payments/accept-a-payment-on-your-website/customize-your-flow-integration
 */
window.BrandConfig = (() => {
  const BRANDS = [
    {
      /**
       * Porsche — porsche.com/france. Dark Porsche Design System palette
       * (#0E0E12 base, #212225 surface, #FBFCFF contrast-high) with white
       * primary CTAs and tight 4px radii.
       *
       * `scene` takes over the whole preview panel (see .brand-scene--porsche
       * in index.html / style.css) so Flow is shown as if embedded on the
       * Porsche website.
       */
      id: "porsche",
      // The official PORSCHE wordmark (from porsche.com) instead of text.
      wordmark: { text: "Porsche", img: "logos/porsche-wordmark.svg" },
      name: "Porsche",
      icon: { letter: "P", bg: "#0E0E12", color: "#FBFCFF", border: "#FBFCFF" },
      scene: "porsche",
      flowOptions: {
        locale: "fr-FR",
        componentOptions: {
          card: {
            displayCardholderName: "top",
          },
        },
      },
      appearance: {
        "colorAction": "#FBFCFF",
        // Transparent so the slideshow shows through the frosted panel
        // around Flow (.flow-mount in style.css). Flow writes these tokens
        // straight into CSS, so rgba values work.
        "colorBackground": "rgba(14, 14, 18, 0)",
        // No outline around Flow on the Porsche scene (outer accordion border)
        "colorBorder": "rgba(64, 64, 68, 0)",
        "colorDisabled": "#535457",
        "colorError": "#FC4040",
        "colorFormBackground": "rgba(33, 34, 37, 0.7)",
        "colorFormBorder": "#535457",
        "colorInverse": "#010205",
        "colorOutline": "#88898C",
        "colorPrimary": "#FBFCFF",
        "colorSecondary": "#88898C",
        "colorSuccess": "#09D087",
        "button": {
          "fontFamily": "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Arial, sans-serif",
          "fontSize": "16px",
          "fontWeight": 600,
          "letterSpacing": "0px",
          "lineHeight": "24px"
        },
        "footnote": {
          "fontFamily": "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Arial, sans-serif",
          "fontSize": "14px",
          "fontWeight": 400,
          "letterSpacing": "0px",
          "lineHeight": "20px"
        },
        "input": {
          "fontFamily": "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Arial, sans-serif",
          "fontSize": "16px",
          "fontWeight": 400,
          "letterSpacing": "0px",
          "lineHeight": "24px"
        },
        "label": {
          "fontFamily": "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Arial, sans-serif",
          "fontSize": "14px",
          "fontWeight": 500,
          "letterSpacing": "0px",
          "lineHeight": "20px"
        },
        "subheading": {
          "fontFamily": "Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Arial, sans-serif",
          "fontSize": "16px",
          "fontWeight": 600,
          "letterSpacing": "0px",
          "lineHeight": "24px"
        },
        "borderRadius": [
          "4px",
          "4px"
        ],
      },
    },
  ];

  const DEFAULT_BRAND_ID = "porsche";

  function getAll() {
    return BRANDS.slice();
  }

  function getById(id) {
    return BRANDS.find((brand) => brand.id === id) || null;
  }

  function getDefault() {
    return getById(DEFAULT_BRAND_ID) || BRANDS[0];
  }

  return {
    DEFAULT_BRAND_ID,
    getAll,
    getById,
    getDefault,
  };
})();
