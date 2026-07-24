// ================================
// PRICEEDGE — STRATEGIES DATA
// ================================

const strategies = [
  {
    id: 1, icon: "🧠", cat: "psychological", catLabel: "Psychological",
    title: "Charm Pricing ($X.99)",
    desc: "Prices ending in .99 or .97 feel dramatically cheaper than round numbers. $49.99 outsells $50.00 consistently — the left digit effect makes buyers perceive a bigger difference than $0.01.",
    example: "A store changed $30 → $29.99. Conversion rate jumped 24% with zero change to ad spend or traffic.",
    metric1Val: "+24%", metric1Lbl: "Conversion Rate",
    metric2Val: "Easy", metric2Lbl: "To Implement",
    impact: 9, difficulty: 1, revenue: 8,
    badge: "sb-high", badgeLabel: "High Impact"
  },
  {
    id: 2, icon: "⚓", cat: "psychological", catLabel: "Psychological",
    title: "Anchor Pricing",
    desc: "Show a higher 'original' price crossed out next to your actual price. The first number customers see becomes their reference — making your real price feel like a bargain even if unchanged.",
    example: "Adding 'Was $89' above a $59 price increased add-to-cart rates by 31% for a home goods store.",
    metric1Val: "+31%", metric1Lbl: "Add-to-Cart Rate",
    metric2Val: "Easy", metric2Lbl: "To Implement",
    impact: 9, difficulty: 2, revenue: 9,
    badge: "sb-high", badgeLabel: "High Impact"
  },
  {
    id: 3, icon: "📦", cat: "bundle", catLabel: "Bundle & Upsell",
    title: "Product Bundling",
    desc: "Group related products and sell them together at a slight discount. Bundles increase average order value while the 'savings' perception makes customers feel they're winning — even if your margins improve.",
    example: "A beauty brand created a 3-product bundle at $49 (vs $62 separate). AOV increased 41%, margin held at 68%.",
    metric1Val: "+41%", metric1Lbl: "Average Order Value",
    metric2Val: "Medium", metric2Lbl: "To Implement",
    impact: 10, difficulty: 4, revenue: 10,
    badge: "sb-high", badgeLabel: "High Impact"
  },
  {
    id: 4, icon: "🏆", cat: "value", catLabel: "Value-Based",
    title: "Value-Based Pricing",
    desc: "Price based on what the outcome is worth to the customer — not what it costs you. A product that saves someone 5 hours per week is worth far more than its production cost suggests.",
    example: "A productivity tool priced at cost-plus was $29. After value-based repricing at $79, conversion held and revenue increased 172%.",
    metric1Val: "+172%", metric1Lbl: "Revenue Impact",
    metric2Val: "Hard", metric2Lbl: "To Implement",
    impact: 10, difficulty: 8, revenue: 10,
    badge: "sb-high", badgeLabel: "High Impact"
  },
  {
    id: 5, icon: "🔀", cat: "competitive", catLabel: "Competitive",
    title: "Competitor-Based Pricing",
    desc: "Monitor competitor prices and position strategically — slightly above (premium signal), at parity (head-to-head), or below (price leader). Don't copy blindly; understand your differentiation first.",
    example: "After competitor analysis, a store repositioned 8% above the market average with premium packaging. Revenue per visitor grew 19%.",
    metric1Val: "+19%", metric1Lbl: "Revenue per Visitor",
    metric2Val: "Medium", metric2Lbl: "To Implement",
    impact: 7, difficulty: 5, revenue: 7,
    badge: "sb-med", badgeLabel: "Medium Impact"
  },
  {
    id: 6, icon: "📊", cat: "dynamic", catLabel: "Dynamic",
    title: "Dynamic / Time-Based Pricing",
    desc: "Adjust prices based on demand signals — time of day, day of week, stock levels, or season. Flash pricing windows create urgency. Higher prices during peak demand maximize revenue from motivated buyers.",
    example: "An accessories store ran 6-hour flash price drops Mon–Fri 12–6pm. Those hours generated 38% of weekly revenue.",
    metric1Val: "+38%", metric1Lbl: "Peak Hour Revenue",
    metric2Val: "Hard", metric2Lbl: "To Implement",
    impact: 8, difficulty: 8, revenue: 9,
    badge: "sb-med", badgeLabel: "Medium Impact"
  },
  {
    id: 7, icon: "⬆️", cat: "bundle", catLabel: "Bundle & Upsell",
    title: "Price Tiering (Good / Better / Best)",
    desc: "Offer 3 versions of your product at different price points. Most buyers choose the middle tier — use this to your advantage by making your actual target margin product the 'Better' option.",
    example: "Adding a Basic ($19) and Pro ($79) tier to a $39 product moved 45% of buyers to the $79 tier.",
    metric1Val: "+45%", metric1Lbl: "Buyers at Higher Tier",
    metric2Val: "Medium", metric2Lbl: "To Implement",
    impact: 9, difficulty: 5, revenue: 9,
    badge: "sb-high", badgeLabel: "High Impact"
  },
  {
    id: 8, icon: "🚚", cat: "psychological", catLabel: "Psychological",
    title: "Free Shipping Threshold",
    desc: "Set a free shipping threshold 20–30% above your average order value. Customers spend more to avoid the shipping fee — even when spending more costs them more than the shipping would have.",
    example: "Raising free shipping threshold from $35 to $50 (AOV was $42) increased AOV to $58. 64% of customers hit the threshold.",
    metric1Val: "+38%", metric1Lbl: "Average Order Value",
    metric2Val: "Easy", metric2Lbl: "To Implement",
    impact: 9, difficulty: 2, revenue: 8,
    badge: "sb-high", badgeLabel: "High Impact"
  },
  {
    id: 9, icon: "🔄", cat: "value", catLabel: "Value-Based",
    title: "Subscription / Recurring Pricing",
    desc: "Convert one-time buyers into subscribers with a small discount. Predictable recurring revenue, higher LTV, and lower CAC per order. Works best for consumables and replenishable products.",
    example: "A supplement brand added 'Subscribe & Save 15%'. 28% of buyers chose subscription, increasing 6-month LTV by 3.4x.",
    metric1Val: "3.4x", metric1Lbl: "Lifetime Value",
    metric2Val: "Medium", metric2Lbl: "To Implement",
    impact: 10, difficulty: 6, revenue: 10,
    badge: "sb-high", badgeLabel: "High Impact"
  },
  {
    id: 10, icon: "💎", cat: "value", catLabel: "Value-Based",
    title: "Premium / Prestige Pricing",
    desc: "Price higher than competitors intentionally to signal quality. In many categories, the cheapest option is avoided — buyers associate low price with low quality. Premium pricing can increase both sales and margins.",
    example: "A skincare brand raised prices 60% with new premium packaging. Units sold dropped 12% but revenue grew 42%.",
    metric1Val: "+42%", metric1Lbl: "Revenue Growth",
    metric2Val: "Medium", metric2Lbl: "To Implement",
    impact: 8, difficulty: 5, revenue: 9,
    badge: "sb-med", badgeLabel: "Medium Impact"
  },
  {
    id: 11, icon: "🎯", cat: "competitive", catLabel: "Competitive",
    title: "Loss Leader Pricing",
    desc: "Price one product at near break-even to attract customers, then profit from upsells and repeat purchases. Works best with a clear upsell path or subscription backend to recover margin.",
    example: "A pet store priced dog food at cost ($8). 73% of buyers added treats or accessories, pushing AOV to $34.",
    metric1Val: "+73%", metric1Lbl: "Upsell Attach Rate",
    metric2Val: "Medium", metric2Lbl: "To Implement",
    impact: 7, difficulty: 5, revenue: 8,
    badge: "sb-med", badgeLabel: "Medium Impact"
  },
  {
    id: 12, icon: "🧪", cat: "dynamic", catLabel: "Dynamic",
    title: "A/B Price Testing",
    desc: "Systematically test different price points with real traffic. Even a 10% price increase with 5% lower conversion is net positive. Most stores have never tested their price — it's the highest-leverage experiment you can run.",
    example: "An apparel store tested $38 vs $44. $44 had 6% lower conversion but 10% higher revenue per visitor. Permanent switch added $14K/month.",
    metric1Val: "+10%", metric1Lbl: "Revenue per Visitor",
    metric2Val: "Medium", metric2Lbl: "To Implement",
    impact: 9, difficulty: 5, revenue: 9,
    badge: "sb-high", badgeLabel: "High Impact"
  },
];

let activeCat = "all";
let activeSort = "impact";

// ================================
// RENDER STRATEGIES
// ================================
function renderStrategies() {
  const grid = document.getElementById("strategiesGrid");
  const count = document.getElementById("stratCount");

  let list = activeCat === "all" ? [...strategies] : strategies.filter(s => s.cat === activeCat);

  if (activeSort === "difficulty") list.sort((a, b) => a.difficulty - b.difficulty);
  else if (activeSort === "revenue") list.sort((a, b) => b.revenue - a.revenue);
  else list.sort((a, b) => b.impact - a.impact);

  count.textContent = `Showing ${list.length} strateg${list.length === 1 ? "y" : "ies"}`;

  if (!list.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px;color:#8A8480;">No strategies found.</div>`;
    return;
  }

  grid.innerHTML = list.map(s => `
    <div class="strat-card">
      <div class="sc-head">
        <div class="sc-icon-title">
          <span class="sc-icon">${s.icon}</span>
          <div>
            <div class="sc-cat">${s.catLabel}</div>
            <div class="sc-title">${s.title}</div>
          </div>
        </div>
        <span class="sc-badge ${s.badge}">${s.badgeLabel}</span>
      </div>
      <div class="sc-body">
        <p class="sc-desc">${s.desc}</p>
        <div class="sc-example">
          <div class="sc-example-label">Real Example</div>
          <p>${s.example}</p>
        </div>
        <div class="sc-metrics">
          <div class="sc-metric">
            <div class="scm-val">${s.metric1Val}</div>
            <div class="scm-lbl">${s.metric1Lbl}</div>
          </div>
          <div class="sc-metric">
            <div class="scm-val">${s.metric2Val}</div>
            <div class="scm-lbl">${s.metric2Lbl}</div>
          </div>
        </div>
      </div>
      <div class="sc-foot">
        <button class="sc-btn" onclick="handleStrategy('${s.title}')">Learn This Strategy →</button>
      </div>
    </div>
  `).join("");

  // Scroll reveal
  const cards = document.querySelectorAll(".strat-card");
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = "1";
        e.target.style.transform = "translateY(0)";
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.06 });
  cards.forEach(c => {
    c.style.opacity = "0";
    c.style.transform = "translateY(18px)";
    c.style.transition = "opacity 0.35s ease, transform 0.35s ease, box-shadow 0.22s ease";
    io.observe(c);
  });
}

// ================================
// STRATEGY CLICK
// ================================
function handleStrategy(title) {
  alert(`💡 Strategy: ${title}\n\n✅ Subscribe below to get our complete implementation guide for this strategy — including templates, scripts, and step-by-step setup instructions.`);
}

// ================================
// PROFIT CALCULATOR
// ================================
function initCalculator() {
  document.getElementById("calcBtn").addEventListener("click", () => {
    const cost   = parseFloat(document.getElementById("cCost").value)  || 0;
    const ship   = parseFloat(document.getElementById("cShip").value)  || 0;
    const fees   = parseFloat(document.getElementById("cFees").value)  || 0;
    const ads    = parseFloat(document.getElementById("cAds").value)   || 0;
    const price  = parseFloat(document.getElementById("cPrice").value) || 0;
    const target = parseFloat(document.getElementById("cTarget").value)|| 30;

    if (price <= 0) { alert("Please enter your selling price."); return; }

    const feesAmt    = price * (fees / 100);
    const totalCost  = cost + ship + feesAmt + ads;
    const profit     = price - totalCost;
    const margin     = price > 0 ? (profit / price) * 100 : 0;
    const breakeven  = totalCost;
    const targetPrice = totalCost / (1 - target / 100);

    let marginClass = margin >= target ? "green" : margin >= 0 ? "amber" : "red";
    let suggestion = "";
    if (margin < 0) {
      suggestion = `<strong>⚠️ You're losing money at this price.</strong> Your break-even price is <strong>$${breakeven.toFixed(2)}</strong>. Raise your price to at least $${targetPrice.toFixed(2)} to hit your ${target}% margin target.`;
    } else if (margin < target) {
      suggestion = `<strong>📈 You're profitable but below your ${target}% target.</strong> Raise your price to <strong>$${targetPrice.toFixed(2)}</strong> to hit your goal. Consider charm pricing: $${(Math.ceil(targetPrice) - 0.01).toFixed(2)}.`;
    } else {
      suggestion = `<strong>✅ Great margins!</strong> You're hitting ${margin.toFixed(1)}% — above your ${target}% target. Consider testing a price increase to $${(price * 1.1).toFixed(2)} to see if conversion holds.`;
    }

    document.getElementById("calcResults").innerHTML = `
      <div class="cr-title">Your Pricing Analysis</div>
      <div class="cr-grid">
        <div class="cr-item">
          <div class="cr-item-label">Total Cost per Unit</div>
          <div class="cr-item-val">$${totalCost.toFixed(2)}</div>
        </div>
        <div class="cr-item">
          <div class="cr-item-label">Profit per Unit</div>
          <div class="cr-item-val ${marginClass}">$${profit.toFixed(2)}</div>
        </div>
        <div class="cr-item">
          <div class="cr-item-label">Profit Margin</div>
          <div class="cr-item-val ${marginClass}">${margin.toFixed(1)}%</div>
        </div>
        <div class="cr-item">
          <div class="cr-item-label">Price for ${target}% Margin</div>
          <div class="cr-item-val">$${targetPrice.toFixed(2)}</div>
        </div>
      </div>
      <div class="cr-suggestion">${suggestion}</div>
    `;
  });
}

// ================================
// FILTER
// ================================
function initFilters() {
  document.querySelectorAll(".pill").forEach(pill => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".pill").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      activeCat = pill.dataset.cat;
      renderStrategies();
    });
  });
}

// ================================
// SORT
// ================================
function initSort() {
  document.getElementById("sortEl").addEventListener("change", e => {
    activeSort = e.target.value;
    renderStrategies();
  });
}

// ================================
// MOBILE MENU
// ================================
function initMobileMenu() {
  const btn  = document.getElementById("hamburger");
  const menu = document.getElementById("mobileMenu");
  btn.addEventListener("click", () => menu.classList.toggle("open"));
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => menu.classList.remove("open")));
}

// ================================
// NEWSLETTER
// ================================
function initNewsletter() {
  document.getElementById("nlBtn").addEventListener("click", () => {
    const name  = document.getElementById("nlName").value.trim();
    const email = document.getElementById("nlEmail").value.trim();
    if (!name)  { alert("Please enter your first name."); return; }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { alert("Please enter a valid email."); return; }
    const btn = document.getElementById("nlBtn");
    btn.textContent = "Sending...";
    btn.disabled = true;
    setTimeout(() => {
      document.getElementById("nlSuccess").style.display = "block";
      btn.style.display = "none";
      document.getElementById("nlName").value  = "";
      document.getElementById("nlEmail").value = "";
    }, 1200);
  });
}

// ================================
// NAVBAR SHADOW
// ================================
function initNavScroll() {
  window.addEventListener("scroll", () => {
    document.querySelector(".navbar").style.boxShadow =
      window.scrollY > 8 ? "0 2px 20px rgba(26,23,20,0.09)" : "none";
  });
}

// ================================
// INIT
// ================================
document.addEventListener("DOMContentLoaded", () => {
  renderStrategies();
  initFilters();
  initSort();
  initCalculator();
  initMobileMenu();
  initNewsletter();
  initNavScroll();
});
