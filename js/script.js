/* ==========================================================================
   India Realty — Interactive Application Script (Vanilla JavaScript)
   Features:
     1. Sticky navigation & scroll state
     2. Smooth scrolling & active navigation highlighting
     3. Responsive mobile hamburger menu
     4. Buy / Rent / Sell / Invest tab switching
     5. Multi-filter property search (City, Property Type, Budget)
     6. Clickable category card filtering
     7. Dynamic property card rendering & View All toggle
     8. Wishlist toggle with localStorage persistence + Saved filter
     9. Rich Property Details modal & Legal info modals
    10. Contact form validation & success confirmation
    11. Toast notifications & helpful quick-jump links
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_KEY = "india_realty_wishlist_v1";

  /* ------------------------------------------------------------------------
     Property Dataset
     First 4 properties match the flagship featured Hyderabad listings.
     Additional properties power "View All Properties", all 6 categories,
     and multi-city search filtering.
  ------------------------------------------------------------------------ */
  const PROPERTIES = [
    {
      id: "p1",
      featured: true,
      title: "2 BHK Apartment",
      location: "Uppal, Hyderabad",
      city: "Hyderabad",
      category: "Apartments",
      mode: "buy",
      badge: "Sale",
      badgeClass: "badge-sale",
      price: "₹75 Lakhs",
      priceLakhs: 75,
      bedrooms: "2 Bedrooms",
      bathrooms: "2 Bathrooms",
      area: "1,100 sq.ft.",
      facing: "East Facing",
      possession: "Ready to Move",
      reraId: "TSRERA/P02200004812",
      image: "images/apartment.jpg",
      description:
        "Thoughtfully designed 2 BHK residence in a gated community moments from Uppal Metro Station. Features cross-ventilated rooms, modular granite kitchen, private sunlit balcony, and dedicated covered car parking.",
      highlights: [
        "5 min walk to Uppal Metro Station",
        "24/7 CCTV & gated security",
        "Clubhouse, gym & children's play zone",
        "100% power backup & rainwater harvesting",
        "Clear GHMC & HMDA approved title",
        "Vastu-compliant East-facing layout"
      ]
    },
    {
      id: "p2",
      featured: true,
      title: "3 BHK Villa",
      location: "Kompally, Hyderabad",
      city: "Hyderabad",
      category: "Villas",
      mode: "buy",
      badge: "Sale",
      badgeClass: "badge-sale",
      price: "₹1.35 Cr",
      priceLakhs: 135,
      bedrooms: "3 Bedrooms",
      bathrooms: "3 Bathrooms",
      area: "2,400 sq.ft.",
      facing: "North Facing",
      possession: "Ready to Move",
      reraId: "TSRERA/P02200005190",
      image: "images/villa.jpg",
      description:
        "Contemporary triplex-style 3 BHK independent villa nestled inside a lush, low-density gated enclave in Kompally. Enjoy a private landscaped courtyard, double-height living room, Italian marble flooring, and tranquil green avenues.",
      highlights: [
        "Private garden lawn & dual car porch",
        "Italian marble & teak wood interiors",
        "Solar water heater & EV charging point",
        "Resort pool & walking track inside community",
        "15 min drive to Outer Ring Road Exit 6",
        "Top international schools within 3 km"
      ]
    },
    {
      id: "p3",
      featured: true,
      title: "2 BHK Apartment",
      location: "Hitech City, Hyderabad",
      city: "Hyderabad",
      category: "Apartments",
      mode: "rent",
      badge: "Rent",
      badgeClass: "badge-rent",
      price: "₹28,000/month",
      monthlyRent: 28000,
      priceLakhs: 0,
      bedrooms: "2 Bedrooms",
      bathrooms: "2 Bathrooms",
      area: "1,200 sq.ft.",
      facing: "West Facing",
      possession: "Immediate",
      reraId: "VERIFIED LEASE • IR-304",
      image: "images/apartment-interior.jpg",
      description:
        "Semi-furnished luxury 2 BHK apartment ideal for IT professionals and young families in the heart of Hitech City. Abundant natural daylight, sleek false ceilings, split ACs, spacious wardrobes, and serene balcony views.",
      highlights: [
        "10 min commute to Mindspace & Cyber Towers",
        "Modular kitchen with chimney & hob",
        "High-speed fiber broadband ready",
        "Reserved basement parking included",
        "Transparent 11-month lease agreement",
        "Zero brokerage on direct advisor visits"
      ]
    },
    {
      id: "p4",
      featured: true,
      title: "Residential Plot",
      location: "Shamshabad, Hyderabad",
      city: "Hyderabad",
      category: "Plots / Land",
      mode: "buy",
      badge: "Plot",
      badgeClass: "badge-plot",
      price: "₹35,000/sq.ft.",
      priceLakhs: 95,
      bedrooms: null,
      bathrooms: null,
      area: "200 sq.yds.",
      facing: "East Corner Plot",
      possession: "Immediate Registration",
      reraId: "HMDA/LP/000412/SHM",
      image: "images/plots.jpg",
      description:
        "Prime HMDA-approved residential open plot located in a fast-appreciating corridor near Rajiv Gandhi International Airport, Shamshabad. Surrounded by wide 40-ft blacktop roads, underground utilities, and landscaped avenue parks.",
      highlights: [
        "HMDA & RERA approved clear-title layout",
        "12 min drive to Hyderabad Airport (RGIA)",
        "40-ft & 60-ft internal CC roads with curbs",
        "Underground electricity, drainage & water lines",
        "24/7 perimeter compound wall & arch gate",
        "High appreciation zone near ORR Exit 16"
      ]
    },
    {
      id: "p5",
      featured: false,
      title: "3 BHK Sky Apartment",
      location: "Indiranagar, Bengaluru",
      city: "Bengaluru",
      category: "Apartments",
      mode: "buy",
      badge: "Sale",
      badgeClass: "badge-sale",
      price: "₹1.85 Cr",
      priceLakhs: 185,
      bedrooms: "3 Bedrooms",
      bathrooms: "3 Bathrooms",
      area: "1,780 sq.ft.",
      facing: "North-East Facing",
      possession: "Ready to Move",
      reraId: "PRM/KA/RERA/1251/446",
      image: "images/apartment-interior.jpg",
      description:
        "Airy corner 3 BHK sky apartment off 100 Feet Road, Indiranagar. Combines warm timber finishes, floor-to-ceiling glass, smart home lighting, and walkable access to Bengaluru's premier dining and metro corridor.",
      highlights: [
        "400m from Indiranagar Metro Station",
        "Rooftop infinity pool & sky lounge",
        "Smart biometric entry & video intercom",
        "Double-glazed acoustic windows",
        "Two covered EV-ready parking bays",
        "BBMP A-Khata verified property"
      ]
    },
    {
      id: "p6",
      featured: false,
      title: "Aurum Business Suite",
      location: "Gachibowli, Hyderabad",
      city: "Hyderabad",
      category: "Commercial",
      mode: "invest",
      badge: "Invest",
      badgeClass: "badge-sale",
      price: "₹2.40 Cr",
      priceLakhs: 240,
      bedrooms: null,
      bathrooms: "2 Washrooms",
      area: "2,200 sq.ft.",
      facing: "Main Road Facing",
      possession: "Mid 2027",
      reraId: "TSRERA/P02400007311",
      image: "images/commercial.jpg",
      description:
        "Grade-A LEED Gold commercial office suite in Gachibowli's financial belt. Pre-positioned for multinational IT occupiers with an estimated 8.5% annual rental yield and strong long-term capital appreciation.",
      highlights: [
        "Projected 8.5% gross rental yield",
        "LEED Gold certified glass facade tower",
        "High-speed destination-controlled elevators",
        "Dedicated executive lobby & food court",
        "Flexible lease-back option for investors",
        "Direct connectivity to Financial District"
      ]
    },
    {
      id: "p7",
      featured: false,
      title: "High-Street Retail Showroom",
      location: "Bandra West, Mumbai",
      city: "Mumbai",
      category: "Shops & Retail",
      mode: "invest",
      badge: "Invest",
      badgeClass: "badge-rent",
      price: "₹3.10 Cr",
      priceLakhs: 310,
      bedrooms: null,
      bathrooms: "1 Washroom",
      area: "950 sq.ft.",
      facing: "Corner Frontage",
      possession: "Ready to Lease",
      reraId: "MAHARERA/P51800029410",
      image: "images/retail.jpg",
      description:
        "Ground-floor luxury boutique showroom boasting a 28-foot full-glass frontage inside a bustling Bandra West retail arcade. Ideal for fine jewelry, designer fashion, or flagship wellness brands.",
      highlights: [
        "28-ft wide illuminated corner glass frontage",
        "High daily affluent footfall location",
        "Dedicated valet drop-off & visitor parking",
        "Fire-compliant mezzanine storage ready",
        "Long-term corporate tenant demand",
        "100% clear OC & society NOC"
      ]
    },
    {
      id: "p8",
      featured: false,
      title: "Deccan Grove Farmhouse",
      location: "Moinabad, Hyderabad",
      city: "Hyderabad",
      category: "Farm Houses",
      mode: "buy",
      badge: "Sale",
      badgeClass: "badge-plot",
      price: "₹2.10 Cr",
      priceLakhs: 210,
      bedrooms: "3 Bedrooms",
      bathrooms: "4 Bathrooms",
      area: "600 sq.yds.",
      facing: "East Facing",
      possession: "Ready to Move",
      reraId: "IR-FARM-HYD-802",
      image: "images/farmhouse.jpg",
      description:
        "Private weekend sanctuary set amidst mature mango groves in Moinabad. Complete with a resort-style swimming pool, sunlit veranda, teakwood deck, manicured lawn, and gated estate security.",
      highlights: [
        "Private swimming pool & shaded pergola",
        "22 organic fruit trees with drip irrigation",
        "35 min from Jubilee Hills via Chilkur Road",
        "Solar backup & automated borewell system",
        "Outdoor barbecue lawn & guest cottage",
        "Registered clear agricultural-residential title"
      ]
    },
    {
      id: "p9",
      featured: false,
      title: "Emerald Crown Sky Villa",
      location: "Kokapet, Hyderabad",
      city: "Hyderabad",
      category: "Villas",
      mode: "invest",
      badge: "Invest",
      badgeClass: "badge-sale",
      price: "₹1.65 Cr",
      priceLakhs: 165,
      bedrooms: "3 Bedrooms",
      bathrooms: "3 Bathrooms",
      area: "2,260 sq.ft.",
      facing: "East Facing",
      possession: "Dec 2028",
      reraId: "TSRERA/P02400008814",
      image: "images/projects.jpg",
      description:
        "Flagship pre-launch residence in Kokapet's Neopolis skyline. Elevated podium living surrounded by sky gardens, wellness spas, co-working lounges, and sweeping sunset lake vistas.",
      highlights: [
        "45,000 sq.ft. five-level luxury clubhouse",
        "78% open landscaped podium greens",
        "Direct Neopolis Trumpet Road access",
        "Double-height sky-deck sit-out balcony",
        "Flexible construction-linked payment plan",
        "Top-tier Tier-1 architectural design"
      ]
    },
    {
      id: "p10",
      featured: false,
      title: "Executive 2 BHK Residence",
      location: "Koregaon Park, Pune",
      city: "Pune",
      category: "Apartments",
      mode: "rent",
      badge: "Rent",
      badgeClass: "badge-rent",
      price: "₹36,000/month",
      monthlyRent: 36000,
      priceLakhs: 0,
      bedrooms: "2 Bedrooms",
      bathrooms: "2 Bathrooms",
      area: "1,180 sq.ft.",
      facing: "Park Facing",
      possession: "Immediate",
      reraId: "VERIFIED LEASE • IR-410",
      image: "images/apartment.jpg",
      description:
        "Leafy, sunlit 2 BHK residence overlooking a private garden lane in Koregaon Park. Curated interiors, modular kitchen appliances, quiet work-from-home nook, and rapid access to Pune's cafés and business hubs.",
      highlights: [
        "Tree-lined quiet residential lane",
        "Dedicated balcony overlooking park greens",
        "24/7 security & backup generator",
        "10 min to Kalyani Nagar IT parks",
        "Freshly painted & deep-cleaned handover",
        "Flexible corporate lease terms"
      ]
    }
  ];

  const MODE_META = {
    buy: {
      label: "Search Properties",
      hint: "Exploring verified homes, villas, plots, and estates available for purchase."
    },
    rent: {
      label: "Find Rentals",
      hint: "Browsing move-in ready apartments and executive homes available for rent."
    },
    sell: {
      label: "List Your Property",
      hint: "Ready to sell? Connect with our advisors for a complimentary valuation & buyer match."
    },
    invest: {
      label: "Explore Investments",
      hint: "Discover pre-launch towers, commercial suites, and high-yield retail assets."
    }
  };

  const LEGAL_CONTENT = {
    privacy: {
      title: "Privacy Policy",
      paragraphs: [
        "At India Realty, we respect your privacy and safeguard every detail you share while exploring properties, saving favourites, or submitting enquiries.",
        "Contact details entered into our enquiry form are used solely by our verified real estate advisors to respond to your request, arrange site visits, and provide tailored market updates. We never sell or rent your personal information to third-party brokers.",
        "Your saved wishlist preferences are stored locally inside your browser using localStorage so you can seamlessly revisit shortlisted properties at any time."
      ]
    },
    terms: {
      title: "Terms & Conditions",
      paragraphs: [
        "Property listings, indicative pricing, carpet areas, and availability shown on India Realty are curated for informational purposes and remain subject to final verification and developer updates prior to execution of a formal sale or lease agreement.",
        "All RERA registration references are provided to support transparent buyer due diligence. Prospective buyers and investors are encouraged to conduct independent legal verification with our advisory desk during site inspection.",
        "Use of this website indicates acceptance of our standard advisory terms governing inquiries, consultations, and property showcases across India."
      ]
    }
  };

  /* ------------------------------------------------------------------------
     Application State
  ------------------------------------------------------------------------ */
  const state = {
    mode: "buy",
    city: "all",
    type: "all",
    budget: "all",
    showAll: false,
    onlySaved: false,
    wishlist: loadWishlist()
  };

  /* ------------------------------------------------------------------------
     DOM References
  ------------------------------------------------------------------------ */
  const header = document.getElementById("siteHeader");
  const navMenu = document.getElementById("navMenu");
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));

  const searchTabs = Array.from(document.querySelectorAll(".search-tab"));
  const searchForm = document.getElementById("propertySearchForm");
  const searchCity = document.getElementById("searchCity");
  const searchType = document.getElementById("searchType");
  const searchBudget = document.getElementById("searchBudget");
  const searchBtnLabel = document.getElementById("searchBtnLabel");
  const searchModeHint = document.getElementById("searchModeHint");

  const categoryCards = Array.from(document.querySelectorAll(".category-card"));
  const propertiesGrid = document.getElementById("propertiesGrid");
  const resultsSummary = document.getElementById("resultsSummary");
  const activeFiltersEl = document.getElementById("activeFilters");
  const emptyState = document.getElementById("emptyState");
  const resetFiltersBtn = document.getElementById("resetFiltersBtn");
  const emptyResetBtn = document.getElementById("emptyResetBtn");
  const viewAllBtn = document.getElementById("viewAllBtn");
  const wishlistFilterBtn = document.getElementById("wishlistFilterBtn");
  const wishlistCountEl = document.getElementById("wishlistCount");

  const propertyModal = document.getElementById("propertyModal");
  const modalContent = document.getElementById("modalContent");
  const modalCloseBtn = document.getElementById("modalCloseBtn");

  const legalModal = document.getElementById("legalModal");
  const legalModalBody = document.getElementById("legalModalBody");
  const legalModalCloseBtn = document.getElementById("legalModalCloseBtn");

  const contactForm = document.getElementById("contactForm");
  const fullNameInput = document.getElementById("fullName");
  const emailInput = document.getElementById("email");
  const phoneInput = document.getElementById("phone");
  const messageInput = document.getElementById("message");
  const formSuccess = document.getElementById("formSuccess");

  const toastEl = document.getElementById("toast");
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  let toastTimer = null;

  /* ------------------------------------------------------------------------
     Helpers
  ------------------------------------------------------------------------ */
  function loadWishlist() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  }

  function saveWishlist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.wishlist));
    } catch {
      // Ignore storage quota / privacy mode errors gracefully
    }
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2800);
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  function scrollToEl(selector) {
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function updateWishlistBadge() {
    wishlistCountEl.textContent = String(state.wishlist.length);
  }

  function updateCategoryCounts() {
    categoryCards.forEach((card) => {
      const cat = card.dataset.category;
      const count = PROPERTIES.filter((p) => p.category === cat).length;
      const countEl = card.querySelector("[data-count-for]");
      if (countEl) {
        countEl.textContent = `${count} ${count === 1 ? "Listing" : "Listings"} →`;
      }
    });
  }

  function hasActiveFilters() {
    return (
      state.city !== "all" ||
      state.type !== "all" ||
      state.budget !== "all" ||
      state.onlySaved ||
      (state.mode !== "buy" && state.mode !== "sell")
    );
  }

  /* ------------------------------------------------------------------------
     Filtering Logic
  ------------------------------------------------------------------------ */
  function matchesBudget(property, budgetKey) {
    if (budgetKey === "all") return true;
    if (budgetKey === "rent-under-40k") {
      return property.mode === "rent" && property.monthlyRent <= 40000;
    }
    if (property.mode === "rent") return false;
    if (budgetKey === "under-1cr") return property.priceLakhs > 0 && property.priceLakhs < 100;
    if (budgetKey === "1cr-2cr") return property.priceLakhs >= 100 && property.priceLakhs <= 200;
    if (budgetKey === "above-2cr") return property.priceLakhs > 200;
    return true;
  }

  function getFilteredProperties() {
    const filtered = PROPERTIES.filter((p) => {
      if (state.onlySaved && !state.wishlist.includes(p.id)) return false;
      if (state.city !== "all" && p.city !== state.city) return false;
      if (state.type !== "all" && p.category !== state.type) return false;
      if (!matchesBudget(p, state.budget)) return false;

      // Apply transaction mode filter only when explicitly narrowing via Rent or Invest
      if (!state.onlySaved && state.mode === "rent" && p.mode !== "rent") return false;
      if (!state.onlySaved && state.mode === "invest" && p.mode !== "invest") return false;
      return true;
    });

    // On initial default view, showcase the 4 flagship featured properties cleanly
    if (!state.showAll && !hasActiveFilters()) {
      return filtered.filter((p) => p.featured);
    }
    return filtered;
  }

  /* ------------------------------------------------------------------------
     Rendering: Active Filter Chips & Property Cards
  ------------------------------------------------------------------------ */
  function renderActiveChips() {
    const chips = [];
    if (state.mode === "rent" || state.mode === "invest") {
      chips.push({ key: "mode", label: `Mode: ${state.mode === "rent" ? "Rent" : "Invest"}` });
    }
    if (state.city !== "all") {
      chips.push({ key: "city", label: `City: ${state.city}` });
    }
    if (state.type !== "all") {
      chips.push({ key: "type", label: `Category: ${state.type}` });
    }
    if (state.budget !== "all") {
      const budgetLabels = {
        "rent-under-40k": "Under ₹40,000/mo",
        "under-1cr": "Under ₹1 Cr",
        "1cr-2cr": "₹1 Cr – ₹2 Cr",
        "above-2cr": "Above ₹2 Cr"
      };
      chips.push({ key: "budget", label: `Budget: ${budgetLabels[state.budget] || state.budget}` });
    }
    if (state.onlySaved) {
      chips.push({ key: "saved", label: "Saved Wishlist Only" });
    }

    activeFiltersEl.innerHTML = chips
      .map(
        (c) => `
        <span class="filter-chip">
          ${escapeHtml(c.label)}
          <button type="button" data-clear-filter="${c.key}" aria-label="Remove ${escapeHtml(c.label)}">&times;</button>
        </span>
      `
      )
      .join("");

    resetFiltersBtn.hidden = chips.length === 0;
  }

  function buildSpecsHtml(p) {
    const parts = [];
    if (p.bedrooms) {
      parts.push(`
        <span class="spec-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true">
            <path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9" />
          </svg>
          ${escapeHtml(p.bedrooms)}
        </span>
      `);
    }
    if (p.bathrooms) {
      parts.push(`
        <span class="spec-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true">
            <path d="M4 12h16a1 1 0 0 1 1 1v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-3a1 1 0 0 1 1-1Z" />
            <path d="M6 12V5a2 2 0 0 1 2-2h3v2.25" />
          </svg>
          ${escapeHtml(p.bathrooms)}
        </span>
      `);
    }
    parts.push(`
      <span class="spec-item">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true">
          <path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z" />
          <path d="m14.5 12.5 2-2M11.5 9.5l2-2M8.5 6.5l2-2M17.5 15.5l2-2" />
        </svg>
        ${escapeHtml(p.area)}
      </span>
    `);
    return parts.join("");
  }

  function renderProperties() {
    const items = getFilteredProperties();
    renderActiveChips();

    // Sync category card visual selection
    categoryCards.forEach((card) => {
      const isSelected = state.type === card.dataset.category;
      card.classList.toggle("active", isSelected);
      card.setAttribute("aria-pressed", String(isSelected));
    });

    if (items.length === 0) {
      propertiesGrid.innerHTML = "";
      emptyState.hidden = false;
      resultsSummary.textContent = state.onlySaved
        ? "You haven't saved any properties matching these filters yet."
        : "No listings matched your current filter criteria.";
      viewAllBtn.hidden = true;
      return;
    }

    emptyState.hidden = true;
    propertiesGrid.innerHTML = items
      .map((p, idx) => {
        const isSaved = state.wishlist.includes(p.id);
        return `
          <article class="property-card" style="animation-delay: ${Math.min(idx * 60, 300)}ms">
            <div class="property-media">
              <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)} in ${escapeHtml(p.location)}" loading="lazy" />
              <div class="property-badges">
                <span class="badge ${p.badgeClass}">${escapeHtml(p.badge)}</span>
                <span class="badge badge-category">${escapeHtml(p.category)}</span>
              </div>
              <button
                type="button"
                class="wishlist-btn ${isSaved ? "saved" : ""}"
                data-wishlist-id="${p.id}"
                aria-label="${isSaved ? "Remove from wishlist" : "Save to wishlist"}"
                aria-pressed="${isSaved}"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </button>
            </div>

            <div class="property-body">
              <div class="property-header">
                <h3 class="property-title">${escapeHtml(p.title)}</h3>
                <span class="property-price">${escapeHtml(p.price)}</span>
              </div>

              <p class="property-location">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                ${escapeHtml(p.location)}
              </p>

              <div class="property-specs">
                ${buildSpecsHtml(p)}
              </div>

              <div class="property-actions">
                <span class="property-tag-note">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" aria-hidden="true">
                    <path d="m9 12 2 2 4-4" />
                    <circle cx="12" cy="12" r="9" />
                  </svg>
                  ${escapeHtml(p.possession)}
                </span>
                <button type="button" class="btn btn-outline-emerald" data-open-property="${p.id}">
                  View Details
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    // Update summary & View All button label
    if (state.onlySaved) {
      resultsSummary.textContent = `Showing ${items.length} saved ${items.length === 1 ? "property" : "properties"} from your wishlist.`;
      viewAllBtn.hidden = false;
      viewAllBtn.innerHTML = `Explore All Listings <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`;
    } else if (hasActiveFilters()) {
      resultsSummary.textContent = `Showing ${items.length} verified ${items.length === 1 ? "property" : "properties"} matching your filters.`;
      viewAllBtn.hidden = false;
      viewAllBtn.innerHTML = `Show All ${PROPERTIES.length} Properties <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`;
    } else if (state.showAll) {
      resultsSummary.textContent = `Viewing our complete verified portfolio of ${items.length} properties across India.`;
      viewAllBtn.hidden = false;
      viewAllBtn.innerHTML = `Show Featured 4 Only <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 15l-6-6-6 6"/></svg>`;
    } else {
      resultsSummary.textContent = "Showing our 4 flagship verified residences and plots in Hyderabad.";
      viewAllBtn.hidden = false;
      viewAllBtn.innerHTML = `View All Properties (${PROPERTIES.length}) <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`;
    }
  }

  function resetAllFilters({ keepViewAll = false } = {}) {
    state.mode = "buy";
    state.city = "all";
    state.type = "all";
    state.budget = "all";
    state.onlySaved = false;
    if (!keepViewAll) state.showAll = false;

    searchCity.value = "all";
    searchType.value = "all";
    searchBudget.value = "all";
    wishlistFilterBtn.classList.remove("active");
    wishlistFilterBtn.setAttribute("aria-pressed", "false");
    setSearchMode("buy", false);
    renderProperties();
  }

  /* ------------------------------------------------------------------------
     Wishlist Toggle (localStorage backed)
  ------------------------------------------------------------------------ */
  function toggleWishlist(propertyId) {
    const property = PROPERTIES.find((p) => p.id === propertyId);
    if (!property) return;

    const index = state.wishlist.indexOf(propertyId);
    if (index === -1) {
      state.wishlist.push(propertyId);
      showToast(`Saved "${property.title}" to your wishlist.`);
    } else {
      state.wishlist.splice(index, 1);
      showToast(`Removed "${property.title}" from your wishlist.`);
    }
    saveWishlist();
    updateWishlistBadge();
    renderProperties();

    // Sync wishlist button inside open modal if active
    const modalWishBtn = modalContent.querySelector("[data-modal-wishlist]");
    if (modalWishBtn && modalWishBtn.dataset.modalWishlist === propertyId) {
      const saved = state.wishlist.includes(propertyId);
      modalWishBtn.innerHTML = saved ? "♥ Saved to Wishlist" : "♡ Save to Wishlist";
      modalWishBtn.classList.toggle("btn-emerald", saved);
      modalWishBtn.classList.toggle("btn-outline-emerald", !saved);
    }
  }

  /* ------------------------------------------------------------------------
     Property Details & Legal Modals
  ------------------------------------------------------------------------ */
  function openPropertyModal(propertyId) {
    const p = PROPERTIES.find((item) => item.id === propertyId);
    if (!p) return;

    const isSaved = state.wishlist.includes(p.id);
    const specs = [
      { label: "Category", value: p.category },
      { label: "Area", value: p.area },
      { label: "Facing", value: p.facing },
      { label: "Status", value: p.possession }
    ];
    if (p.bedrooms) specs.splice(1, 0, { label: "Config", value: p.bedrooms });

    modalContent.innerHTML = `
      <div class="modal-hero">
        <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)} in ${escapeHtml(p.location)}" />
        <div class="property-badges">
          <span class="badge ${p.badgeClass}">${escapeHtml(p.badge)}</span>
          <span class="badge badge-category">${escapeHtml(p.reraId)}</span>
        </div>
      </div>
      <div class="modal-body">
        <div class="modal-top">
          <h2 class="modal-title" id="modalTitle">${escapeHtml(p.title)}</h2>
          <span class="modal-price">${escapeHtml(p.price)}</span>
        </div>
        <p class="modal-location">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          ${escapeHtml(p.location)}
        </p>

        <div class="modal-specs-grid">
          ${specs
            .map(
              (s) => `
              <div class="modal-spec-box">
                <span>${escapeHtml(s.label)}</span>
                <strong>${escapeHtml(s.value)}</strong>
              </div>
            `
            )
            .join("")}
        </div>

        <p class="modal-desc">${escapeHtml(p.description)}</p>

        <h4 class="modal-highlights-title">Key Property Highlights</h4>
        <ul class="modal-highlights">
          ${p.highlights
            .map(
              (h) => `
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true">
                  <path d="m9 12 2 2 4-4" />
                  <circle cx="12" cy="12" r="9" />
                </svg>
                ${escapeHtml(h)}
              </li>
            `
            )
            .join("")}
        </ul>

        <div class="modal-actions">
          <button type="button" class="btn btn-gold" data-inquire-property="${escapeHtml(p.title)} — ${escapeHtml(p.location)} (${escapeHtml(p.price)})">
            Schedule Site Visit
          </button>
          <button
            type="button"
            class="btn ${isSaved ? "btn-emerald" : "btn-outline-emerald"}"
            data-modal-wishlist="${p.id}"
          >
            ${isSaved ? "&#9829; Saved to Wishlist" : "&#9825; Save to Wishlist"}
          </button>
        </div>
      </div>
    `;

    propertyModal.hidden = false;
    document.body.style.overflow = "hidden";
    modalCloseBtn.focus();
  }

  function closePropertyModal() {
    propertyModal.hidden = true;
    document.body.style.overflow = "";
  }

  function openLegalModal(type) {
    const content = LEGAL_CONTENT[type];
    if (!content) return;
    legalModalBody.innerHTML = `
      <h3 id="legalModalTitle">${escapeHtml(content.title)}</h3>
      ${content.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
      <button type="button" class="btn btn-emerald" data-close-legal="true">Close</button>
    `;
    legalModal.hidden = false;
    document.body.style.overflow = "hidden";
    legalModalCloseBtn.focus();
  }

  function closeLegalModal() {
    legalModal.hidden = true;
    document.body.style.overflow = "";
  }

  /* ------------------------------------------------------------------------
     Search Tab Switching
  ------------------------------------------------------------------------ */
  function setSearchMode(mode, shouldRender = true) {
    state.mode = mode;
    searchTabs.forEach((tab) => {
      const active = tab.dataset.mode === mode;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    const meta = MODE_META[mode] || MODE_META.buy;
    searchBtnLabel.textContent = meta.label;
    searchModeHint.textContent = meta.hint;
    if (shouldRender) {
      renderProperties();
    }
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation & Scroll Spy
  ------------------------------------------------------------------------ */
  function closeMobileMenu() {
    navMenu.classList.remove("open");
    hamburgerBtn.classList.remove("open");
    hamburgerBtn.setAttribute("aria-expanded", "false");
  }

  function updateHeaderAndActiveNav() {
    header.classList.toggle("scrolled", window.scrollY > 24);
    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle("is-hidden", window.scrollY < 260);
    }

    const scrollPosition = window.scrollY + header.offsetHeight + 80;
    let currentSectionId = "home";

    sections.forEach((section) => {
      if (section.offsetTop <= scrollPosition) {
        currentSectionId = section.id;
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      const targetId = href ? href.slice(1) : "";
      // Highlight Properties nav link while browsing Categories too
      const isMatch =
        targetId === currentSectionId ||
        (currentSectionId === "categories" && targetId === "properties");
      link.classList.toggle("active", isMatch);
    });
  }

  /* ------------------------------------------------------------------------
     Contact Form Validation
  ------------------------------------------------------------------------ */
  function setFieldError(input, errorId, message) {
    const errorEl = document.getElementById(errorId);
    if (message) {
      input.classList.add("invalid");
      errorEl.textContent = message;
      return false;
    }
    input.classList.remove("invalid");
    errorEl.textContent = "";
    return true;
  }

  function validateContactForm() {
    const nameVal = fullNameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const phoneVal = phoneInput.value.trim();
    const messageVal = messageInput.value.trim();

    const phoneDigits = phoneVal.replace(/\D/g, "");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    const vName =
      nameVal.length >= 2
        ? setFieldError(fullNameInput, "fullNameError", "")
        : setFieldError(fullNameInput, "fullNameError", "Please enter your full name (at least 2 characters).");

    const vEmail = emailPattern.test(emailVal)
      ? setFieldError(emailInput, "emailError", "")
      : setFieldError(emailInput, "emailError", "Please enter a valid email address.");

    const vPhone =
      phoneDigits.length >= 10 && phoneDigits.length <= 15
        ? setFieldError(phoneInput, "phoneError", "")
        : setFieldError(phoneInput, "phoneError", "Please enter a valid phone number (10–15 digits).");

    const vMsg =
      messageVal.length >= 10
        ? setFieldError(messageInput, "messageError", "")
        : setFieldError(messageInput, "messageError", "Please share a brief message (at least 10 characters).");

    return vName && vEmail && vPhone && vMsg;
  }

  /* ------------------------------------------------------------------------
     Event Listeners
  ------------------------------------------------------------------------ */
  // Scroll effects & active nav
  window.addEventListener("scroll", updateHeaderAndActiveNav, { passive: true });
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
  window.addEventListener("resize", () => {
    if (window.innerWidth > 960) closeMobileMenu();
  });

  // Mobile hamburger toggle
  hamburgerBtn.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    hamburgerBtn.classList.toggle("open", isOpen);
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
  });

  // Close mobile menu when clicking a nav link
  navLinks.forEach((link) => {
    link.addEventListener("click", () => closeMobileMenu());
  });

  // Search tabs (Buy / Rent / Sell / Invest)
  searchTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const mode = tab.dataset.mode;
      state.onlySaved = false;
      wishlistFilterBtn.classList.remove("active");
      wishlistFilterBtn.setAttribute("aria-pressed", "false");
      setSearchMode(mode, true);
    });
  });

  // Property search submit
  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (state.mode === "sell") {
      messageInput.value = `I would like to sell my ${
        searchType.value !== "all" ? searchType.value : "property"
      } in ${
        searchCity.value !== "all" ? searchCity.value : "India"
      }. Please contact me for a free valuation.`;
      scrollToEl("#contact");
      setTimeout(() => fullNameInput.focus(), 550);
      showToast("Share your details below to list your property.");
      return;
    }

    state.city = searchCity.value;
    state.type = searchType.value;
    state.budget = searchBudget.value;
    state.onlySaved = false;
    state.showAll = true;
    wishlistFilterBtn.classList.remove("active");
    wishlistFilterBtn.setAttribute("aria-pressed", "false");

    renderProperties();
    scrollToEl("#properties");
  });

  // Category cards filtering
  categoryCards.forEach((card) => {
    card.addEventListener("click", () => {
      const cat = card.dataset.category;
      state.onlySaved = false;
      wishlistFilterBtn.classList.remove("active");
      wishlistFilterBtn.setAttribute("aria-pressed", "false");

      if (state.type === cat) {
        state.type = "all";
        searchType.value = "all";
        showToast("Showing all property categories.");
      } else {
        state.type = cat;
        state.mode = "buy";
        setSearchMode("buy", false);
        searchType.value = cat;
        state.showAll = true;
        showToast(`Filtered by ${cat}.`);
      }

      renderProperties();
      scrollToEl("#properties");
    });
  });

  // Active chip removal
  activeFiltersEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-clear-filter]");
    if (!btn) return;
    const key = btn.dataset.clearFilter;
    if (key === "city") {
      state.city = "all";
      searchCity.value = "all";
    } else if (key === "type") {
      state.type = "all";
      searchType.value = "all";
    } else if (key === "budget") {
      state.budget = "all";
      searchBudget.value = "all";
    } else if (key === "mode") {
      setSearchMode("buy", false);
    } else if (key === "saved") {
      state.onlySaved = false;
      wishlistFilterBtn.classList.remove("active");
      wishlistFilterBtn.setAttribute("aria-pressed", "false");
    }
    renderProperties();
  });

  // Reset filters buttons
  resetFiltersBtn.addEventListener("click", () => resetAllFilters());
  emptyResetBtn.addEventListener("click", () => resetAllFilters());

  // Saved wishlist filter toggle
  wishlistFilterBtn.addEventListener("click", () => {
    state.onlySaved = !state.onlySaved;
    wishlistFilterBtn.classList.toggle("active", state.onlySaved);
    wishlistFilterBtn.setAttribute("aria-pressed", String(state.onlySaved));
    renderProperties();
  });

  // View All Properties toggle
  viewAllBtn.addEventListener("click", () => {
    if (state.onlySaved || hasActiveFilters()) {
      resetAllFilters({ keepViewAll: true });
      state.showAll = true;
      renderProperties();
      return;
    }
    state.showAll = !state.showAll;
    renderProperties();
    if (!state.showAll) {
      scrollToEl("#properties");
    }
  });

  // Delegated click handler for property cards, projects, modals & footer jumps
  document.addEventListener("click", (e) => {
    const wishBtn = e.target.closest("[data-wishlist-id]");
    if (wishBtn) {
      toggleWishlist(wishBtn.dataset.wishlistId);
      return;
    }

    const modalWishBtn = e.target.closest("[data-modal-wishlist]");
    if (modalWishBtn) {
      toggleWishlist(modalWishBtn.dataset.modalWishlist);
      return;
    }

    const detailBtn = e.target.closest("[data-open-property]");
    if (detailBtn) {
      openPropertyModal(detailBtn.dataset.openProperty);
      return;
    }

    const inquireBtn = e.target.closest("[data-inquire-property]");
    if (inquireBtn) {
      const label = inquireBtn.dataset.inquireProperty;
      closePropertyModal();
      messageInput.value = `Hello India Realty, I would like to schedule a site visit and get full details for: ${label}.`;
      formSuccess.hidden = true;
      scrollToEl("#contact");
      setTimeout(() => fullNameInput.focus(), 550);
      return;
    }

    const serviceBtn = e.target.closest("[data-service-mode]");
    if (serviceBtn) {
      const mode = serviceBtn.dataset.serviceMode;
      if (mode === "sell") {
        messageInput.value = "Hello India Realty, I would like to request a valuation and list my property for sale.";
        scrollToEl("#contact");
        setTimeout(() => fullNameInput.focus(), 550);
      } else {
        state.onlySaved = false;
        state.city = "all";
        state.type = "all";
        state.budget = "all";
        searchCity.value = "all";
        searchType.value = "all";
        searchBudget.value = "all";
        state.showAll = true;
        setSearchMode(mode, true);
        scrollToEl("#properties");
      }
      return;
    }

    const cityBtn = e.target.closest("[data-city-jump]");
    if (cityBtn) {
      const city = cityBtn.dataset.cityJump;
      state.onlySaved = false;
      state.type = "all";
      state.budget = "all";
      state.mode = "buy";
      state.city = city;
      searchCity.value = city;
      searchType.value = "all";
      searchBudget.value = "all";
      state.showAll = true;
      setSearchMode("buy", true);
      scrollToEl("#properties");
      return;
    }

    const legalBtn = e.target.closest("[data-legal]");
    if (legalBtn) {
      openLegalModal(legalBtn.dataset.legal);
      return;
    }

    if (e.target.closest("[data-close-legal]")) {
      closeLegalModal();
    }
  });

  // Modal close handlers
  modalCloseBtn.addEventListener("click", closePropertyModal);
  propertyModal.addEventListener("click", (e) => {
    if (e.target === propertyModal) closePropertyModal();
  });

  legalModalCloseBtn.addEventListener("click", closeLegalModal);
  legalModal.addEventListener("click", (e) => {
    if (e.target === legalModal) closeLegalModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!propertyModal.hidden) closePropertyModal();
      if (!legalModal.hidden) closeLegalModal();
      closeMobileMenu();
    }
  });

  // Clear individual form field error as user types
  [
    [fullNameInput, "fullNameError"],
    [emailInput, "emailError"],
    [phoneInput, "phoneError"],
    [messageInput, "messageError"]
  ].forEach(([input, errorId]) => {
    input.addEventListener("input", () => {
      if (input.classList.contains("invalid")) {
        setFieldError(input, errorId, "");
      }
    });
  });

  // Contact form submit
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    formSuccess.hidden = true;

    if (!validateContactForm()) {
      showToast("Please check the highlighted fields and try again.");
      return;
    }

    contactForm.reset();
    formSuccess.hidden = false;
    showToast("Inquiry sent! Our advisor will reach out shortly.");
    formSuccess.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  /* ------------------------------------------------------------------------
     Initial Boot
  ------------------------------------------------------------------------ */
  updateWishlistBadge();
  updateCategoryCounts();
  renderProperties();
  updateHeaderAndActiveNav();
})();
