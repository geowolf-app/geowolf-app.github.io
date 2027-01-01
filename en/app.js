const SHOTS = {
  ert: {
    img: "../assets/screenshots_en/02_ert_inversion.png?v=1",
    title: "Electrical Resistivity 2D / 4D (ERT · IP · VES)",
    desc: "2.5D Q1 FEM inversion with exact adjoint Jacobian, real topography, Oldenburg & Li DOI index, Induced Polarization (IP), 4D Time-Lapse monitoring, and direct ABEM (.ohm), IRIS Syscal & Res2DInv (.dat) import.",
    specs: [
      ["Solver", "2.5D Q1 FEM · IRLS L1/L2"],
      ["Quality Control", "k-NN MAD + AutoTuneEngine"],
      ["Formats", "ABEM .ohm · Syscal · .dat"],
    ],
  },
  territorial: {
    img: "../assets/screenshots_en/08_territorial_3d.png?v=1",
    title: "Multi-Project 2D / 3D Territorial Integration",
    desc: "Combine multi-method surveys onto a single UTM grid with live symbology, convex-hull blanking, topographic contours, hillshaded 3D Surface over real relief, GeoTIFF export for QGIS, and integrated reports.",
    specs: [
      ["Correlation", "Multi-Method UTM 2D / 3D"],
      ["Topography", "Real relief + Hillshade 3D"],
      ["GIS", "Native GeoTIFF for QGIS / ArcGIS"],
    ],
  },
  word: {
    img: "../assets/screenshots/07_word_apa_report.jpg?v=12",
    title: "Editable APA 7 Word (.docx) & PDF Technical Report",
    desc: "Client-ready editable deliverables: statistical QC, inversion parameter tables, 300–450 DPI resistivity & IP figures, probable stratigraphy, and real academic references.",
    specs: [
      ["Deliverables", "Word .docx + PDF (APA 7)"],
      ["White-Label", "Your logo, firm & license ID"],
      ["Editing", "100% editable in Microsoft Word"],
    ],
  },
  report: {
    img: "../assets/screenshots_en/03_ert_reporte_apa.png?v=1",
    title: "Interpreted Section, Geological Mockup & APA 7 Report",
    desc: "Generate interpreted cross-sections with integrated geology, engineer-editable lithology, analytical drilling recommendations, and direct export to Word (.docx), PDF, AutoCAD (.dxf) & Google Earth (.kml).",
    specs: [
      ["Reports", "Word APA 7 · PDF · 450 DPI PNG"],
      ["CAD & GIS", "AutoCAD .dxf · Google Earth .kml"],
      ["3D", "Fence Diagram + Cross-Correlation"],
    ],
  },
  gpr: {
    img: "../assets/screenshots_en/04_gpr_bscan.png?v=1",
    title: "Ground Penetrating Radar 2D / 3D (v(x,z) & C-Scan)",
    desc: "Full DSP pipeline (Dewow, Background Removal, Time-0, SEC/AGC gain), interactive hyperbola calibration, lateral-coherence horizon tracking, Stolt / Kirchhoff v(x,z) migration, and 3D C-Scan cubes.",
    specs: [
      ["Migration", "Stolt f–k · Kirchhoff · v(x,z)"],
      ["Formats", "GSSI .dzt · MALA .rd3 · Sensors .dt1"],
      ["3D & GPS", "C-Scan Time-Slices + KML"],
    ],
  },
  hv: {
    img: "../assets/screenshots_en/05_hv_nakamura.png?v=1",
    title: "Passive Seismic H/V Nakamura (SESAME 2004)",
    desc: "Native 3-component MiniSEED (.mseed) and SAF reader, STA/LTA transient rejection, Konno-Ohmachi smoothing, automated 6 SESAME criteria audit, and 0°–180° directional azimuthal map.",
    specs: [
      ["Standard", "All 6 SESAME (2004) Criteria"],
      ["3C Formats", "MiniSEED (Steim-1/2) · SAF · CSV"],
      ["Directional", "Complex 0°–180° rotation"],
    ],
  },
  potentials: {
    img: "../assets/screenshots_en/06_potenciales_2d.png?v=1",
    title: "2D Gravity & Magnetics (FFT + Talwani)",
    desc: "Complete field reductions (WGS84, Free-Air, Bouguer, drift), RTP, Analytic Signal, 1VD, 2D Euler Deconvolution, exact Talwani (1959) polygonal modeling, and regularized 2D inversion.",
    specs: [
      ["Gridding", "2D Interpolation + FFT Filters"],
      ["Modeling", "Exact Talwani (1959) Polygons"],
      ["Inversion", "Li & Oldenburg Regularized"],
    ],
  },
  hub: {
    img: "../assets/screenshots_en/01_hub_suites.png?v=1",
    title: "One Workspace for All 6 Geophysical Modules",
    desc: "Open multiple surveys in smart adaptive tabs, fuse multi-method projects in the 3D Territorial Hub, switch between Smart and Expert Mode, and work in English or Spanish seamlessly.",
    specs: [
      ["Modules", "5 methods + 3D Territorial Hub"],
      ["Access", "Google OAuth + 30 days offline"],
      ["Platform", "Native Windows · Auto-updating"],
    ],
  },
};

function setShot(key) {
  const s = SHOTS[key];
  if (!s) return;
  document.querySelectorAll(".stage-tab").forEach((b) => {
    b.classList.toggle("active", b.dataset.shot === key);
  });
  const img = document.getElementById("stage-img");
  img.style.opacity = "0";
  setTimeout(() => {
    img.src = s.img;
    img.alt = s.title;
    img.style.opacity = "1";
  }, 160);
  document.getElementById("stage-title").textContent = s.title;
  document.getElementById("stage-desc").textContent = s.desc;
  document.getElementById("stage-specs").innerHTML = s.specs
    .map(([k, v]) => `<div class="stage-spec"><span>${k}</span><strong>${v}</strong></div>`)
    .join("");
}

function openLightbox(src) {
  const lb = document.getElementById("lightbox");
  document.getElementById("lightbox-img").src = src;
  lb.classList.add("open");
}
function closeLightbox() {
  document.getElementById("lightbox").classList.remove("open");
}

function updateCalculator() {
  let oldTotal = 0;
  document.querySelectorAll(".calc-check:checked").forEach((cb) => {
    oldTotal += Number(cb.dataset.price || 0);
  });
  const gwPrice = 999;
  document.getElementById("calc-old").textContent = `$${oldTotal.toLocaleString("en-US")} USD`;
  const savePct = oldTotal > gwPrice ? Math.round(((oldTotal - gwPrice) / oldTotal) * 100) : 0;
  document.getElementById("calc-save").textContent =
    oldTotal > gwPrice
      ? `You save $${(oldTotal - gwPrice).toLocaleString("en-US")} USD (${savePct}%)`
      : "Select 1 or more methods";
}

let currentBillingMode = "yearly";
let currentCheckoutTier = "pro";

function setBilling(mode) {
  currentBillingMode = mode;
  document.querySelectorAll(".billing-btn").forEach((b) => b.classList.toggle("active", b.dataset.bill === mode));
  const pAcad = document.getElementById("price-acad");
  const pPro = document.getElementById("price-pro");
  const pDesp = document.getElementById("price-despacho");
  pAcad.innerHTML = `$99 <span>USD / semester</span>`;
  if (mode === "monthly") {
    pPro.innerHTML = `$119 <span>USD / month</span>`;
    if (pDesp) pDesp.innerHTML = `$299 <span>USD / month</span>`;
  } else {
    pPro.innerHTML = `<s style="font-size:20px;font-weight:600;color:#64748b;margin-right:6px;">$1,199</s>$999 <span>USD / year</span>`;
    if (pDesp) pDesp.innerHTML = `$2,499 <span>USD / year</span>`;
  }
}

function buildFullPhone(ladaId, phoneId) {
  const lada = (document.getElementById(ladaId)?.value || "+1").trim();
  const num = (document.getElementById(phoneId)?.value || "").replace(/\D/g, "");
  return num ? `${lada} ${num}` : "";
}

function openBetaModal() {
  const st = document.getElementById("beta-status");
  if (st) st.style.display = "none";
  document.getElementById("beta-modal").classList.add("open");
}
function closeBetaModal() {
  document.getElementById("beta-modal").classList.remove("open");
}

async function submitBetaRequest(e) {
  e.preventDefault();
  const cfg = window.GEOWOLF_CONFIG || {};
  const commit = document.getElementById("b-commit");
  if (!commit || !commit.checked) {
    commit?.focus();
    return;
  }

  const name = document.getElementById("b-name").value.trim();
  const email = document.getElementById("b-email").value.trim().toLowerCase();
  const phone = buildFullPhone("b-lada", "b-phone");
  const shareFiles = Boolean(document.getElementById("b-share-files")?.checked);
  const role = document.getElementById("b-role").value;
  const mods = Array.from(document.querySelectorAll('input[name="b-mod"]:checked')).map((el) => el.value);
  const modStr = mods.join(", ") || "All";

  const sbUrl = (cfg.supabaseUrl || "https://asscdubjypvvfktmunki.supabase.co").replace(/\/$/, "");
  const sbKey = cfg.supabaseAnonKey || "sb_publishable_q0hL1GSSr0wnEBT0bhHC3g_Ja5j2Q5Q";
  const btn = document.getElementById("beta-submit-btn");
  const st = document.getElementById("beta-status");
  btn.disabled = true;
  btn.textContent = "Submitting…";
  st.style.display = "block";
  st.style.color = "#0284c7";
  st.textContent = "Registering your Beta Tester application…";

  try {
    const dbRes = await fetch(`${sbUrl}/rest/v1/beta_requests`, {
      method: "POST",
      headers: { apikey: sbKey, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify({
        full_name: name,
        email,
        phone,
        role,
        modules: modStr,
        committed: true,
        share_files_consent: shareFiles,
        status: "pending",
      }),
    });
    if (!dbRes.ok) throw new Error("Could not register application.");

    fetch(`${sbUrl}/functions/v1/public-notify`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kind: "beta",
        name,
        email,
        extra: `[EN] Tel: ${phone || "—"} · ${role} · Auto Drive: ${shareFiles ? "Yes" : "No"}`,
      }),
    }).catch(() => {});

    st.style.color = "#15803d";
    st.textContent = "✓ Application received! Once approved, you can sign in to GeoWolf with Google or email.";
    document.getElementById("beta-form").reset();
    setTimeout(() => closeBetaModal(), 2800);
  } catch (err) {
    st.style.color = "#dc2626";
    st.textContent = "Submission error (" + (err?.message || "network") + "). Please try again.";
  } finally {
    btn.disabled = false;
    btn.textContent = "Accept & Submit Application";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const cfg = window.GEOWOLF_CONFIG || {};
  document.querySelectorAll(".js-download-btn").forEach((el) => (el.href = cfg.downloadWindowsUrl || "#"));

  const nav = document.getElementById("main-nav");
  const heroBg = document.getElementById("hero-bg");
  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      nav.classList.toggle("scrolled", y > 64);
      if (heroBg && y < 900) {
        heroBg.style.transform = `scale(${1.04 + y * 0.00012}) translateY(${y * 0.14}px)`;
      }
    },
    { passive: true }
  );

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-visible");
          obs.unobserve(en.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll("[data-reveal]").forEach((el) => obs.observe(el));

  document.querySelectorAll(".stage-tab").forEach((b) => b.addEventListener("click", () => setShot(b.dataset.shot)));
  document.getElementById("stage-zoom-trigger").addEventListener("click", () => {
    openLightbox(document.getElementById("stage-img").src);
  });
  document.querySelectorAll(".js-lightbox").forEach((card) => {
    card.addEventListener("click", () => openLightbox(card.dataset.src));
  });
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") {
      closeLightbox();
      closeBetaModal();
      closeAcademicModal();
      closeProModal();
      closeLegalModal();
    }
  });

  const contactLink = document.getElementById("footer-contact-link");
  if (contactLink && (window.GEOWOLF_CONFIG || {}).contactEmail) {
    contactLink.href = `mailto:${window.GEOWOLF_CONFIG.contactEmail}`;
  }

  document.querySelectorAll(".calc-check").forEach((c) => c.addEventListener("change", updateCalculator));
  document.querySelectorAll(".billing-btn").forEach((b) => b.addEventListener("click", () => setBilling(b.dataset.bill)));
  document.getElementById("beta-form").addEventListener("submit", submitBetaRequest);
  const acadForm = document.getElementById("academic-form");
  if (acadForm) acadForm.addEventListener("submit", submitAcademicVerification);
  const proForm = document.getElementById("pro-form");
  if (proForm) proForm.addEventListener("submit", submitProCheckout);

  setShot("ert");
  updateCalculator();
  setBilling("yearly");
});

const LEGAL_TEXTS = {
  terms: {
    title: "Terms of Service — GeoWolf",
    html: `<p><b>1. License:</b> GeoWolf grants a non-exclusive, revocable, non-transferable license to install and run the desktop suite on up to 2 machines linked to your account while your subscription is active (or up to 3 seats on the Team plan).</p>
<p><b>2. Plans:</b> The <b>Academic</b> plan is strictly for non-commercial education, teaching, or research. <b>GeoWolf Pro</b> and <b>Team</b> authorize full commercial consulting and white-label deliverables.</p>
<p><b>3. Engineering Responsibility:</b> GeoWolf is a geophysical modeling and inversion tool. Final geological, geotechnical, or civil engineering sign-off always rests with the licensed project engineer.</p>
<p><b>4. Cancellation:</b> Cancel auto-renewal anytime from your customer billing portal with no extra fees.</p>`,
  },
  privacy: {
    title: "Privacy Policy — GeoWolf",
    html: `<p><b>1. Your Project Data:</b> All geophysical files, inversions, maps, and reports are processed <b>locally on your PC</b>. GeoWolf does not upload or store client survey files on external servers (unless a Beta Tester explicitly opts in to diagnostic file sharing).</p>
<p><b>2. Account Data:</b> We store only your email and subscription status (via Supabase Auth &amp; Stripe) to enable Google/email sign-in and license sync.</p>
<p><b>3. Payments:</b> Card payments are securely processed by Stripe; GeoWolf never sees or stores card numbers.</p>`,
  },
  refund: {
    title: "Refund Policy — GeoWolf",
    html: `<p><b>1. First-Time Guarantee (14 days):</b> On your first GeoWolf purchase (Academic, Pro, or Team), if the software exhibits verifiable technical incompatibility, you may request a refund evaluation within <b>14 calendar days</b>.</p>
<p><b>2. Anti-Abuse Conditions:</b> The guarantee applies <b>once per person, account, or Machine ID</b> and does <b>not apply</b> once commercial deliverables (Word APA 7, PDF, AutoCAD DXF, or GeoTIFF) have been exported, nor on renewals or repeat subscriptions.</p>
<p><b>3. Penalty-Free Cancellation:</b> Cancel auto-renewal anytime before your next billing date.</p>`,
  },
};

function openLegalModal(kind) {
  const item = LEGAL_TEXTS[kind];
  if (!item) return;
  document.getElementById("legal-title").textContent = item.title;
  document.getElementById("legal-body").innerHTML = item.html;
  document.getElementById("legal-modal").classList.add("open");
}
function closeLegalModal() {
  document.getElementById("legal-modal")?.classList.remove("open");
}
function openAcademicModal() {
  const st = document.getElementById("academic-status");
  if (st) st.style.display = "none";
  document.getElementById("academic-modal")?.classList.add("open");
}
function closeAcademicModal() {
  document.getElementById("academic-modal")?.classList.remove("open");
}

async function submitAcademicVerification(e) {
  e.preventDefault();
  const cfg = window.GEOWOLF_CONFIG || {};
  const sbUrl = (cfg.supabaseUrl || "https://asscdubjypvvfktmunki.supabase.co").replace(/\/$/, "");
  const sbKey = cfg.supabaseAnonKey || "sb_publishable_q0hL1GSSr0wnEBT0bhHC3g_Ja5j2Q5Q";

  const name = document.getElementById("a-name").value.trim();
  const email = document.getElementById("a-email").value.trim().toLowerCase();
  const phone = buildFullPhone("a-lada", "a-phone");
  const inst = document.getElementById("a-inst").value.trim();
  const file = document.getElementById("a-file")?.files?.[0] || null;
  const statusEl = document.getElementById("academic-status");
  const btn = document.getElementById("academic-submit-btn");

  if (!file) return;
  if (file.size > 5 * 1024 * 1024) {
    statusEl.style.color = "#dc2626";
    statusEl.textContent = "File exceeds 5 MB. Please upload a smaller image.";
    statusEl.style.display = "block";
    return;
  }

  btn.disabled = true;
  btn.textContent = "Uploading ID…";
  statusEl.style.color = "#0284c7";
  statusEl.textContent = "Securely uploading your academic ID…";
  statusEl.style.display = "block";

  try {
    const ext = (file.name.split(".").pop() || "jpg").replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
    const safeEmail = email.replace(/[^a-z0-9._-]/g, "_");
    const objectPath = `${safeEmail}_${Date.now()}.${ext}`;

    const upRes = await fetch(`${sbUrl}/storage/v1/object/academic-ids/${objectPath}`, {
      method: "POST",
      headers: { apikey: sbKey, "Content-Type": file.type || "application/octet-stream" },
      body: file,
    });
    if (!upRes.ok) throw new Error(`Storage ${upRes.status}`);

    const dbRes = await fetch(`${sbUrl}/rest/v1/academic_requests`, {
      method: "POST",
      headers: { apikey: sbKey, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify({ full_name: name, email, phone, institution: inst, credential_path: objectPath, status: "pending" }),
    });
    if (!dbRes.ok) throw new Error("Could not submit request.");

    fetch(`${sbUrl}/functions/v1/public-notify`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: "academic", name, email, extra: `[EN] ${inst} · Tel: ${phone || "—"}` }),
    }).catch(() => {});

    statusEl.style.color = "#15803d";
    statusEl.innerHTML =
      "<b>ID received!</b> We will verify your document within 24 hours and send your private Academic checkout link to <b>" + email + "</b>.";
    document.getElementById("academic-form").reset();
  } catch (err) {
    statusEl.style.color = "#dc2626";
    statusEl.textContent = "Upload error (" + (err?.message || "network") + "). Please try again.";
  } finally {
    btn.disabled = false;
    btn.textContent = "Submit ID for Verification";
  }
}

function openProModal(tier) {
  currentCheckoutTier = tier === "despacho" ? "despacho" : "pro";
  const titleEl = document.querySelector("#pro-modal h3");
  if (titleEl) {
    titleEl.textContent = currentCheckoutTier === "despacho" ? "Activate GeoWolf Team (3 Seats)" : "Activate GeoWolf Pro";
  }
  const sum = document.getElementById("pro-plan-summary");
  if (sum) {
    if (currentCheckoutTier === "despacho") {
      sum.textContent =
        currentBillingMode === "monthly"
          ? "Selected plan: GeoWolf Team Monthly ($299 USD / month · 3 seats)"
          : "Selected plan: GeoWolf Team Annual ($2,499 USD / year · 3 seats, save 30%)";
    } else {
      sum.textContent =
        currentBillingMode === "monthly"
          ? "Selected plan: GeoWolf Pro Monthly ($119 USD / month)"
          : "Selected plan: GeoWolf Pro Annual ($999 USD / year · Launch offer, list $1,199)";
    }
  }
  document.getElementById("pro-modal")?.classList.add("open");
}

function closeProModal() {
  document.getElementById("pro-modal")?.classList.remove("open");
}

async function submitProCheckout(e) {
  e.preventDefault();
  const cfg = window.GEOWOLF_CONFIG || {};
  const sbUrl = (cfg.supabaseUrl || "https://asscdubjypvvfktmunki.supabase.co").replace(/\/$/, "");
  const sbKey = cfg.supabaseAnonKey || "sb_publishable_q0hL1GSSr0wnEBT0bhHC3g_Ja5j2Q5Q";

  const name = document.getElementById("p-name").value.trim();
  const email = document.getElementById("p-email").value.trim().toLowerCase();
  const phone = buildFullPhone("p-lada", "p-phone");
  const company = (document.getElementById("p-company")?.value || "").trim();
  const btn = document.getElementById("pro-submit-btn");

  btn.disabled = true;
  btn.textContent = "Redirecting to Stripe…";

  try {
    await fetch(`${sbUrl}/rest/v1/pro_leads`, {
      method: "POST",
      headers: { apikey: sbKey, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify({
        full_name: name,
        email,
        phone,
        company,
        billing_cycle: `${currentCheckoutTier}_${currentBillingMode}_en`,
      }),
    });
  } catch {
    // Do not block checkout
  }

  let baseUrl = "";
  if (currentCheckoutTier === "despacho") {
    baseUrl =
      currentBillingMode === "monthly"
        ? cfg.checkoutDespachoMonthly || "https://buy.stripe.com/eVq6oJgHTfuea0RcXU7kc09"
        : cfg.checkoutDespachoYearly || "https://buy.stripe.com/6oU5kFajv81Mdd31fc7kc0a";
  } else {
    baseUrl =
      currentBillingMode === "monthly"
        ? cfg.checkoutProMonthly || "https://buy.stripe.com/bJe3cxcrD3Lw3Ct4ro7kc07"
        : cfg.checkoutProYearly || "https://buy.stripe.com/dRm00l9freqaeh7ga67kc08";
  }
  const sep = baseUrl.includes("?") ? "&" : "?";
  window.location.href = `${baseUrl}${sep}prefilled_email=${encodeURIComponent(email)}`;
}
