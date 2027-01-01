const SHOTS = {
  ert: {
    img: "assets/screenshots/02_ert_inversion.png?v=12",
    title: "Geoeléctrica 2D / 4D (ERT · IP · SEV)",
    desc: "Inversión 2.5D Q1 FEM con Jacobiano adjunto exacto, topografía real, índice DOI de Oldenburg & Li, Polarización Inducida (IP), monitoreo Time-Lapse 4D y lectura directa de ABEM (.ohm), IRIS Syscal y Res2DInv (.dat).",
    specs: [
      ["Solver", "2.5D Q1 FEM · IRLS L1/L2"],
      ["Control de calidad", "k-NN MAD + AutoTuneEngine"],
      ["Formatos", "ABEM .ohm · Syscal · .dat"],
    ],
  },
  territorial: {
    img: "assets/screenshots/08_territorial_3d.png?v=12",
    title: "Integración Territorial 2D / 3D Multi-Proyecto",
    desc: "Combina proyectos de distintos métodos en una sola malla UTM con simbología interpretativa en vivo, curvas de nivel topográficas (m s.n.m.), Superficie 3D sobre relieve real, exportación GeoTIFF para QGIS y reporte integrado.",
    specs: [
      ["Correlación", "Malla UTM Multi-Método 2D/3D"],
      ["Topografía", "Curvas m s.n.m. + Superficie 3D"],
      ["GIS", "GeoTIFF nativo para QGIS / ArcGIS"],
    ],
  },
  word: {
    img: "assets/screenshots/07_word_apa_report.jpg?v=12",
    title: "Informe Técnico Word (.docx) en Norma APA 7",
    desc: "Documento editable listo para entregar al cliente o tesis: control de calidad estadístico, tablas de parámetros de inversión, figuras de resistividad y cargabilidad IP a 300–450 DPI, estratigrafía probable y referencias bibliográficas.",
    specs: [
      ["Formato", "Word .docx + PDF (APA 7)"],
      ["Marca Blanca", "Tu logotipo, consultora y cédula"],
      ["Edición", "100% editable en Microsoft Word"],
    ],
  },
  report: {
    img: "assets/screenshots/03_ert_reporte_apa.png?v=12",
    title: "Interpretación, Maqueta Geológica y Reporte APA 7",
    desc: "Genera secciones interpretadas con cartografía geológica integrada, litología editable por el ingeniero, recomendación analítica de perforación y exportación directa a Word (.docx), PDF, AutoCAD (.dxf) y Google Earth (.kml).",
    specs: [
      ["Entregables", "Word APA 7 · PDF · PNG 450 DPI"],
      ["CAD y GIS", "AutoCAD .dxf · Google Earth .kml"],
      ["3D", "Diagrama de Vallas + Correlación"],
    ],
  },
  gpr: {
    img: "assets/screenshots/04_gpr_bscan.png?v=12",
    title: "Georradar GPR 2D / 3D (v(x,z) y C-Scan)",
    desc: "Cadena DSP completa (Dewow, Background Removal, Time-0, ganancia SEC/AGC), calibración de hipérbolas, detección de horizontes por coherencia lateral, migración Stolt / Kirchhoff v(x,z) y cubos C-Scan 3D.",
    specs: [
      ["Migración", "Stolt f–k · Kirchhoff · Variable v(x,z)"],
      ["Formatos", "GSSI .dzt · MALA .rd3 · Sensors .dt1"],
      ["3D y GPS", "C-Scan Time-Slices + KML"],
    ],
  },
  hv: {
    img: "assets/screenshots/05_hv_nakamura.png?v=12",
    title: "Sísmica Pasiva H/V Nakamura (SESAME 2004)",
    desc: "Lectura nativa de registros triaxiales MiniSEED (.mseed) y SAF, rechazo automático de transitorios STA/LTA, suavizado Konno-Ohmachi, evaluación de los 6 criterios SESAME y mapa direccional azimutal 0°–180°.",
    specs: [
      ["Estándar", "6 Criterios SESAME (2004)"],
      ["Formatos 3C", "MiniSEED (Steim-1/2) · SAF · CSV"],
      ["Direccional", "Rotación compleja 0°–180°"],
    ],
  },
  potentials: {
    img: "assets/screenshots/06_potenciales_2d.png?v=12",
    title: "Gravimetría y Magnetometría 2D (FFT + Talwani)",
    desc: "Reducciones completas de campo (WGS84, Aire Libre, Bouguer, deriva), RTP, Señal Analítica, Derivada Vertical 1VD, Deconvolución de Euler 2D, modelado poligonal Talwani (1959) e inversión 2D regularizada.",
    specs: [
      ["Grillas", "Interpolación 2D + Filtros FFT"],
      ["Modelado", "Polígonos exactos Talwani (1959)"],
      ["Inversión", "Regularizada Li & Oldenburg"],
    ],
  },
  hub: {
    img: "assets/screenshots/01_hub_suites.png?v=12",
    title: "Un solo espacio de trabajo para tus 6 módulos",
    desc: "Abre múltiples proyectos en pestañas adaptativas, integra estudios multimétodo en el módulo Territorial 3D, alterna entre Modo Inteligente y Experto y trabaja en Español o Inglés al instante.",
    specs: [
      ["Módulos", "5 métodos + Integración Territorial 3D"],
      ["Acceso", "Google OAuth + 30 días offline"],
      ["Operación", "Nativo Windows · Auto-actualizable"],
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
      ? `Ahorras $${(oldTotal - gwPrice).toLocaleString("en-US")} USD (${savePct}%)`
      : "Selecciona 1 o más métodos";
}

let currentBillingMode = "yearly";
let currentCheckoutTier = "pro";

function setBilling(mode) {
  currentBillingMode = mode;
  document.querySelectorAll(".billing-btn").forEach((b) => b.classList.toggle("active", b.dataset.bill === mode));
  const pAcad = document.getElementById("price-acad");
  const pPro = document.getElementById("price-pro");
  const pDesp = document.getElementById("price-despacho");
  pAcad.innerHTML = `$99 <span>USD / semestre</span>`;
  if (mode === "monthly") {
    pPro.innerHTML = `$119 <span>USD / mes</span>`;
    if (pDesp) pDesp.innerHTML = `$299 <span>USD / mes</span>`;
  } else {
    pPro.innerHTML = `<s style="font-size:20px;font-weight:600;color:#64748b;margin-right:6px;">$1,199</s>$999 <span>USD / año</span>`;
    if (pDesp) pDesp.innerHTML = `$2,499 <span>USD / año</span>`;
  }
}

function buildFullPhone(ladaId, phoneId) {
  const lada = (document.getElementById(ladaId)?.value || "+52").trim();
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
  const modStr = mods.join(", ") || "Todos";

  const sbUrl = (cfg.supabaseUrl || "https://asscdubjypvvfktmunki.supabase.co").replace(/\/$/, "");
  const sbKey = cfg.supabaseAnonKey || "sb_publishable_q0hL1GSSr0wnEBT0bhHC3g_Ja5j2Q5Q";
  const btn = document.getElementById("beta-submit-btn");
  const st = document.getElementById("beta-status");
  btn.disabled = true;
  btn.textContent = "Enviando solicitud…";
  st.style.display = "block";
  st.style.color = "#0284c7";
  st.textContent = "Registrando tu solicitud de Beta Tester…";

  try {
    const dbRes = await fetch(`${sbUrl}/rest/v1/beta_requests`, {
      method: "POST",
      headers: {
        apikey: sbKey,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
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
    if (!dbRes.ok) throw new Error("No se pudo registrar la solicitud.");

    // Disparar alerta push instantánea al celular del administrador
    fetch(`${sbUrl}/functions/v1/public-notify`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kind: "beta",
        name,
        email,
        extra: `Tel: ${phone || "—"} · ${role} · Drive auto: ${shareFiles ? "Sí" : "No"}`,
      }),
    }).catch(() => {});

    st.style.color = "#15803d";
    st.textContent = "✓ Solicitud enviada con éxito. En cuanto aprobemos tu acceso podrás iniciar sesión en GeoWolf con tu cuenta de Google o correo.";
    document.getElementById("beta-form").reset();
    setTimeout(() => closeBetaModal(), 2800);
  } catch (err) {
    st.style.color = "#dc2626";
    st.textContent = "Error al enviar solicitud (" + (err?.message || "red") + "). Intenta de nuevo en unos segundos.";
  } finally {
    btn.disabled = false;
    btn.textContent = "Aceptar compromiso y enviar";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const cfg = window.GEOWOLF_CONFIG || {};
  document.querySelectorAll(".js-download-btn").forEach((el) => (el.href = cfg.downloadWindowsUrl || "#"));

  // Navbar light/dark transition on scroll + subtle hero parallax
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

  // Scroll-reveal choreography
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

  // Interactive screenshot stage + Lightbox zoom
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
    title: "Términos de Servicio — GeoWolf",
    html: `<p><b>1. Licencia de uso:</b> GeoWolf otorga una licencia no exclusiva, revocable e intransferible para instalar y utilizar la aplicación de escritorio en hasta 2 equipos vinculados a tu cuenta mientras tu suscripción permanezca activa.</p>
<p><b>2. Planes:</b> El plan <b>Académico</b> es de uso estrictamente educativo, docente o de investigación sin fines comerciales. El plan <b>GeoWolf Pro</b> autoriza uso comercial ilimitado y generación de entregables Marca Blanca.</p>
<p><b>3. Responsabilidad técnica:</b> GeoWolf es una herramienta de análisis e inversión geofísica. La validación geológica, geotécnica o de obra civil corresponde siempre al ingeniero responsable del proyecto.</p>
<p><b>4. Cancelación:</b> Puedes cancelar la renovación automática en cualquier momento desde tu portal de cliente sin cargos adicionales.</p>`,
  },
  privacy: {
    title: "Política de Privacidad — GeoWolf",
    html: `<p><b>1. Datos de tus proyectos:</b> Todos tus archivos geofísicos, inversiones, mapas y reportes se procesan <b>localmente en tu computadora</b>. GeoWolf no sube ni almacena tus datos de campo en servidores externos.</p>
<p><b>2. Datos de cuenta:</b> Únicamente almacenamos tu correo electrónico y el estado de tu suscripción (vía Supabase Auth y Stripe) para habilitar el inicio de sesión con Google o correo y sincronizar tu membresía.</p>
<p><b>3. Pagos:</b> Los cobros con tarjeta son procesados de forma segura por Stripe; GeoWolf nunca tiene acceso a los números de tu tarjeta.</p>`,
  },
  refund: {
    title: "Política de Reembolso — GeoWolf",
    html: `<p><b>1. Garantía en primera suscripción (14 días):</b> Si es tu primera compra en GeoWolf (Académico o Pro) y el software presenta incompatibilidad técnica comprobable o no cumple lo descrito, puedes solicitar evaluación de reembolso dentro de los primeros <b>14 días naturales</b> escribiendo a soporte.</p>
<p><b>2. Condiciones anti-abuso (software profesional):</b> La garantía aplica <b>una sola vez por persona, cuenta o equipo (Machine ID)</b> y <b>no procede</b> si ya se generó uso comercial entregable (exportación de reportes Word APA 7, PDF, AutoCAD DXF o GeoTIFF), ni en renovaciones o segundas suscripciones.</p>
<p><b>3. Cancelación sin penalizaciones:</b> Puedes cancelar la renovación automática en cualquier momento antes de tu siguiente fecha de cobro desde tu portal de cliente.</p>`,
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
  const el = document.getElementById("legal-modal");
  if (el) el.classList.remove("open");
}

function openAcademicModal() {
  const st = document.getElementById("academic-status");
  if (st) st.style.display = "none";
  const el = document.getElementById("academic-modal");
  if (el) el.classList.add("open");
}

function closeAcademicModal() {
  const el = document.getElementById("academic-modal");
  if (el) el.classList.remove("open");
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
  const fileInput = document.getElementById("a-file");
  const file = fileInput && fileInput.files ? fileInput.files[0] : null;
  const statusEl = document.getElementById("academic-status");
  const btn = document.getElementById("academic-submit-btn");

  if (!file) return;
  if (file.size > 5 * 1024 * 1024) {
    statusEl.style.color = "#dc2626";
    statusEl.textContent = "El archivo supera los 5 MB. Sube una foto más ligera.";
    statusEl.style.display = "block";
    return;
  }

  btn.disabled = true;
  btn.textContent = "Subiendo credencial…";
  statusEl.style.color = "#0284c7";
  statusEl.textContent = "Enviando tu credencial de forma segura…";
  statusEl.style.display = "block";

  try {
    const ext = (file.name.split(".").pop() || "jpg").replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
    const safeEmail = email.replace(/[^a-z0-9._-]/g, "_");
    const objectPath = `${safeEmail}_${Date.now()}.${ext}`;

    const upRes = await fetch(`${sbUrl}/storage/v1/object/academic-ids/${objectPath}`, {
      method: "POST",
      headers: {
        apikey: sbKey,
        "Content-Type": file.type || "application/octet-stream",
      },
      body: file,
    });
    if (!upRes.ok) {
      const errTxt = await upRes.text().catch(() => "");
      throw new Error(`Storage ${upRes.status}: ${errTxt.slice(0, 120) || "Error al subir"}`);
    }

    const dbRes = await fetch(`${sbUrl}/rest/v1/academic_requests`, {
      method: "POST",
      headers: {
        apikey: sbKey,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        full_name: name,
        email,
        phone,
        institution: inst,
        credential_path: objectPath,
        status: "pending",
      }),
    });
    if (!dbRes.ok) throw new Error("No se pudo registrar la solicitud.");

    // Disparar alerta push instantánea al celular del administrador
    fetch(`${sbUrl}/functions/v1/public-notify`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: "academic", name, email, extra: `${inst} · Tel: ${phone || "—"}` }),
    }).catch(() => {});

    statusEl.style.color = "#15803d";
    statusEl.innerHTML =
      "<b>¡Credencial recibida!</b> Validaremos tu documento en menos de 24 h y te enviaremos tu enlace exclusivo de pago del Plan Académico a <b>" +
      email +
      "</b>.";
    document.getElementById("academic-form").reset();
  } catch (err) {
    statusEl.style.color = "#dc2626";
    statusEl.textContent =
      "No se pudo enviar automáticamente (" + (err?.message || "red") + "). Intenta nuevamente en unos segundos.";
  } finally {
    btn.disabled = false;
    btn.textContent = "Enviar credencial para validación";
  }
}

function openProModal(tier) {
  currentCheckoutTier = tier === "despacho" ? "despacho" : "pro";
  const titleEl = document.querySelector("#pro-modal h3");
  if (titleEl) {
    titleEl.textContent = currentCheckoutTier === "despacho" ? "Activar GeoWolf Despacho (3 Asientos)" : "Activar GeoWolf Pro";
  }
  const sum = document.getElementById("pro-plan-summary");
  if (sum) {
    if (currentCheckoutTier === "despacho") {
      sum.textContent =
        currentBillingMode === "monthly"
          ? "Plan seleccionado: GeoWolf Despacho Mensual ($299 USD / mes · 3 asientos)"
          : "Plan seleccionado: GeoWolf Despacho Anual ($2,499 USD / año · 3 asientos, ahorra 30%)";
    } else {
      sum.textContent =
        currentBillingMode === "monthly"
          ? "Plan seleccionado: GeoWolf Pro Mensual ($119 USD / mes)"
          : "Plan seleccionado: GeoWolf Pro Anual ($999 USD / año · Precio de lanzamiento, lista $1,199)";
    }
  }
  const el = document.getElementById("pro-modal");
  if (el) el.classList.add("open");
}

function closeProModal() {
  const el = document.getElementById("pro-modal");
  if (el) el.classList.remove("open");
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
  btn.textContent = "Redirigiendo a Stripe…";

  try {
    await fetch(`${sbUrl}/rest/v1/pro_leads`, {
      method: "POST",
      headers: {
        apikey: sbKey,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        full_name: name,
        email,
        phone,
        company,
        billing_cycle: `${currentCheckoutTier}_${currentBillingMode}`,
      }),
    });
  } catch {
    // No bloquear el pago si falla el registro de lead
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
