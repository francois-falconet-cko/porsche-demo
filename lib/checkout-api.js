const fetch = require("node-fetch");
const {
  buildPaymentSessionPayload,
  getSessionAccount,
  getSupportedCountryCodes,
  getSupportedJourneys,
  getSupportedVariants,
  isCountrySupported,
  isJourneySupported,
  isVariantSupported,
  normalizeCountryCode,
  normalizeJourney,
  normalizeVariant,
} = require("./country-sessions");

/**
 * Checkout.com accounts the demo creates sessions on. Countries pick one via
 * `account` in country-sessions.js; everything else uses "default".
 */
const CHECKOUT_ACCOUNTS = {
  default: {
    apiBaseUrl: "https://api.sandbox.checkout.com",
    publicKeyVar: "CHECKOUT_PUBLIC_KEY",
    secretKeyVar: "CHECKOUT_SECRET_KEY",
  },
  // Porsche sandbox — client cli_m2gjjao3uhdenp7caawinyiul4. Newer accounts
  // must call their own base URL ({first 8 chars of the client ID}.api…);
  // the shared one answers 403 base_url_invalid.
  porsche: {
    apiBaseUrl: "https://m2gjjao3.api.sandbox.checkout.com",
    publicKeyVar: "PORSCHE_PUBLIC_KEY",
    secretKeyVar: "PORSCHE_SECRET_KEY",
  },
};

function getCheckoutKeys(account = "default") {
  const config = CHECKOUT_ACCOUNTS[account] || CHECKOUT_ACCOUNTS.default;
  const publicKey = process.env[config.publicKeyVar];
  const secretKey = process.env[config.secretKeyVar];

  if (!publicKey || !secretKey) {
    const error = new Error(
      `Missing ${config.publicKeyVar} or ${config.secretKeyVar} environment variables`,
    );
    error.statusCode = 500;
    throw error;
  }

  return { apiBaseUrl: config.apiBaseUrl, publicKey, secretKey };
}

function getConfigResponse() {
  const { publicKey } = getCheckoutKeys();
  return {
    statusCode: 200,
    body: {
      publicKey,
      supportedCountries: getSupportedCountryCodes(),
    },
  };
}

async function createPaymentSessionResponse(
  countryInput,
  variantInput,
  journeyInput,
) {
  const country = normalizeCountryCode(countryInput || "us");
  const variant = normalizeVariant(variantInput);
  const journey = normalizeJourney(journeyInput);

  if (!isCountrySupported(country)) {
    return {
      statusCode: 400,
      body: {
        error: `Unsupported country "${country}"`,
        supportedCountries: getSupportedCountryCodes(),
      },
    };
  }

  if (!isVariantSupported(variant)) {
    return {
      statusCode: 400,
      body: {
        error: `Unsupported processing-channel variant "${variant}"`,
        supportedVariants: getSupportedVariants(),
      },
    };
  }

  if (!isJourneySupported(journey)) {
    return {
      statusCode: 400,
      body: {
        error: `Unsupported shopper journey "${journey}"`,
        supportedJourneys: getSupportedJourneys(),
      },
    };
  }

  const { apiBaseUrl, publicKey, secretKey } = getCheckoutKeys(
    getSessionAccount(country, variant),
  );
  const payload = buildPaymentSessionPayload(country, variant, journey);

  const request = await fetch(
    `${apiBaseUrl}/payment-sessions`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secretKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    },
  );

  const parsedPayload = await request.json();

  return {
    statusCode: request.status,
    // Flow must be initialised with the public key of the account that
    // created the session, so it travels with the session.
    body: request.ok ? { ...parsedPayload, public_key: publicKey } : parsedPayload,
  };
}

module.exports = {
  getConfigResponse,
  createPaymentSessionResponse,
};
