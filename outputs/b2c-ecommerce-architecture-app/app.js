const services = [
  {
    name: "Auth Service",
    domain: "Identity",
    type: "identity",
    store: "PostgreSQL + Redis",
    events: "UserAuthenticated, TokenRevoked",
    responsibility: "Owns sign-up, login, OAuth2/OIDC, refresh tokens, device sessions, and risk-based authentication."
  },
  {
    name: "User Service",
    domain: "Identity",
    type: "identity",
    store: "PostgreSQL",
    events: "UserCreated, UserUpdated",
    responsibility: "Owns customer account records, communication preferences, consent flags, and user lifecycle state."
  },
  {
    name: "Profile Service",
    domain: "Identity",
    type: "identity",
    store: "MongoDB",
    events: "ProfileCompleted, AddressUpdated",
    responsibility: "Owns profile details, addresses, saved preferences, and personalization attributes."
  },
  {
    name: "Product Service",
    domain: "Commerce",
    type: "commerce",
    store: "PostgreSQL + S3",
    events: "ProductCreated, ProductChanged",
    responsibility: "Owns product master data, variants, media references, attributes, and publishing workflow."
  },
  {
    name: "Catalog Service",
    domain: "Commerce",
    type: "commerce",
    store: "MongoDB",
    events: "CatalogPublished, CategoryChanged",
    responsibility: "Owns storefront catalogs, categories, merchandised collections, and channel-specific availability."
  },
  {
    name: "Search Service",
    domain: "Commerce",
    type: "commerce",
    store: "OpenSearch",
    events: "SearchIndexed, QueryLogged",
    responsibility: "Owns indexing, faceted search, autocomplete, synonyms, relevance tuning, and query analytics."
  },
  {
    name: "Cart Service",
    domain: "Commerce",
    type: "commerce",
    store: "Redis + PostgreSQL",
    events: "CartCreated, CartAbandoned",
    responsibility: "Owns active carts, cart merge, guest checkout state, calculated totals, and expiration policy."
  },
  {
    name: "Wishlist Service",
    domain: "Commerce",
    type: "commerce",
    store: "PostgreSQL",
    events: "WishlistItemAdded",
    responsibility: "Owns wishlists, saved items, sharing, and back-in-stock triggers."
  },
  {
    name: "Pricing Service",
    domain: "Commerce",
    type: "commerce",
    store: "PostgreSQL + Redis",
    events: "PriceChanged, PromotionEvaluated",
    responsibility: "Owns price books, tax-inclusive calculations, promotions, markdowns, and customer segment pricing."
  },
  {
    name: "Order Service",
    domain: "Ordering",
    type: "ordering",
    store: "PostgreSQL",
    events: "OrderPlaced, OrderConfirmed, OrderCancelled",
    responsibility: "Owns order aggregate, checkout orchestration, order state machine, and saga coordination."
  },
  {
    name: "Payment Service",
    domain: "Ordering",
    type: "ordering",
    store: "Token vault + PostgreSQL",
    events: "PaymentAuthorized, PaymentCaptured, PaymentFailed",
    responsibility: "Owns PSP integration, PCI boundaries, idempotent authorization, capture, refund, and fraud hooks."
  },
  {
    name: "Invoice Service",
    domain: "Ordering",
    type: "ordering",
    store: "PostgreSQL + S3",
    events: "InvoiceGenerated",
    responsibility: "Owns invoice generation, tax records, downloadable documents, and finance integrations."
  },
  {
    name: "Inventory Service",
    domain: "Fulfillment",
    type: "fulfillment",
    store: "PostgreSQL + Redis",
    events: "StockReserved, StockReleased, StockAdjusted",
    responsibility: "Owns available-to-promise, reservation windows, warehouse stock, and oversell protection."
  },
  {
    name: "Shipping Service",
    domain: "Fulfillment",
    type: "fulfillment",
    store: "PostgreSQL",
    events: "ShipmentCreated, ShipmentDelivered",
    responsibility: "Owns carrier rates, label creation, shipment tracking, delivery promises, and split shipments."
  },
  {
    name: "Returns Service",
    domain: "Fulfillment",
    type: "fulfillment",
    store: "PostgreSQL",
    events: "ReturnRequested, ReturnApproved, RefundRequested",
    responsibility: "Owns RMA flow, return eligibility, reverse logistics, disposition, and exchange requests."
  },
  {
    name: "Review Service",
    domain: "Engagement",
    type: "engagement",
    store: "MongoDB + OpenSearch",
    events: "ReviewSubmitted, ReviewModerated",
    responsibility: "Owns ratings, reviews, moderation queues, abuse detection, and review search projection."
  },
  {
    name: "Loyalty Service",
    domain: "Engagement",
    type: "engagement",
    store: "PostgreSQL",
    events: "PointsEarned, TierChanged",
    responsibility: "Owns loyalty accounts, points ledger, tier rules, referral rewards, and redemption constraints."
  },
  {
    name: "Coupon Service",
    domain: "Engagement",
    type: "engagement",
    store: "PostgreSQL + Redis",
    events: "CouponIssued, CouponRedeemed",
    responsibility: "Owns coupon issuance, validation, redemption limits, campaign constraints, and anti-abuse checks."
  },
  {
    name: "Recommendation Engine",
    domain: "Engagement",
    type: "engagement",
    store: "Feature store + OpenSearch",
    events: "RecommendationServed, ModelRefreshed",
    responsibility: "Owns product ranking, next-best-action, collaborative filtering, and real-time personalization signals."
  }
];

const operationalLists = {
  mobile: [
    "Flutter single codebase for Android, iOS, Web, tablet, desktop, and PWA targets.",
    "Clean Architecture with presentation, application, domain, and infrastructure layers.",
    "Offline-first cart and profile cache with encrypted local storage and sync conflict policy.",
    "Feature flags, remote config, crash telemetry, deep links, and accessibility-ready UI."
  ],
  security: [
    "OAuth2/OIDC, short-lived JWTs, refresh token rotation, and device binding.",
    "WAF rules, bot management, rate limits, mTLS in the mesh, and secrets from a managed vault.",
    "PCI isolation for payment workflows, tokenized cards, audit logs, and least-privilege IAM.",
    "SAST, SCA, container scanning, IaC scanning, DAST, and signed release artifacts."
  ],
  reliability: [
    "Active-active or warm-standby multi-region deployment with tested failover runbooks.",
    "Outbox pattern, idempotency keys, dead-letter topics, and compensating saga actions.",
    "Redis caching, CDN edge caching, OpenSearch replicas, and database read replicas.",
    "SLOs for checkout, search, catalog browsing, payment authorization, and inventory reserve."
  ],
  pipeline: [
    "Trunk-based development with pull request checks, preview environments, and policy gates.",
    "Immutable container images, SBOM generation, provenance, and vulnerability budgets.",
    "GitOps promotion through dev, staging, performance, and production environments.",
    "Blue-green or canary releases with automated rollback from metrics and synthetic probes."
  ]
};

const eventFlow = [
  {
    title: "Cart Checked Out",
    body: "Cart Service freezes the basket, Pricing Service validates totals, and Order Service opens the saga."
  },
  {
    title: "Stock Reserved",
    body: "Inventory Service reserves items with an expiration window and publishes reservation state."
  },
  {
    title: "Payment Authorized",
    body: "Payment Service authorizes through the PSP using idempotency and fraud risk metadata."
  },
  {
    title: "Order Confirmed",
    body: "Order Service commits the order aggregate and emits a durable confirmation event."
  },
  {
    title: "Shipment Created",
    body: "Shipping Service selects carrier options, creates labels, and updates delivery promises."
  },
  {
    title: "Invoice Published",
    body: "Invoice Service generates records and documents while analytics projections update asynchronously."
  }
];

const servicePlane = document.querySelector("#service-plane");
const serviceCatalog = document.querySelector("#service-catalog");
const serviceFilter = document.querySelector("#service-filter");

function renderServicePlane() {
  servicePlane.innerHTML = `
    <h3>Business Microservices</h3>
    <div class="service-map">
      ${services.map(service => `
        <div class="service-node ${service.type}">
          <strong>${service.name}</strong>
          <span>${service.domain}</span>
        </div>
      `).join("")}
    </div>
  `;
}

function renderServiceCatalog(filter = "") {
  const term = filter.trim().toLowerCase();
  const filteredServices = services.filter(service => {
    return [service.name, service.domain, service.store, service.events, service.responsibility]
      .join(" ")
      .toLowerCase()
      .includes(term);
  });

  serviceCatalog.innerHTML = filteredServices.map(service => `
    <article class="service-card">
      <header>
        <h3>${service.name}</h3>
        <span class="badge">${service.domain}</span>
      </header>
      <p>${service.responsibility}</p>
      <div class="meta-row">
        <span>${service.store}</span>
        <span>${service.events}</span>
      </div>
    </article>
  `).join("");
}

function renderList(id, items) {
  document.querySelector(id).innerHTML = items.map(item => `<li>${item}</li>`).join("");
}

function renderEventFlow() {
  document.querySelector("#event-timeline").innerHTML = eventFlow.map((step, index) => `
    <article class="event-step">
      <span>${index + 1}</span>
      <h3>${step.title}</h3>
      <p>${step.body}</p>
    </article>
  `).join("");
}

document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.view;
    document.querySelectorAll(".tab").forEach(item => item.classList.toggle("active", item === tab));
    document.querySelectorAll(".view").forEach(view => view.classList.toggle("active", view.id === target));
  });
});

serviceFilter.addEventListener("input", event => {
  renderServiceCatalog(event.target.value);
});

renderServicePlane();
renderServiceCatalog();
renderList("#mobile-list", operationalLists.mobile);
renderList("#security-list", operationalLists.security);
renderList("#reliability-list", operationalLists.reliability);
renderList("#pipeline-list", operationalLists.pipeline);
renderEventFlow();
