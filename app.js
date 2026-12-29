(() => {
  "use strict";

  const STORAGE_KEY = "tab-optimizer-records-v1";
  const LANGUAGE_KEY = "tab-optimizer-language";
  const tests = [
    { key: "mass", measurement: "massMeasured", min: "massMin", max: "massMax", unit: "mg", causes: { fr: ["variation de profondeur de remplissage ou d'écoulement de poudre", "variation d'échantillonnage ou de balance"], en: ["fill depth or powder-flow variation", "sampling or balance variation"] }, actions: { fr: ["vérifier l'échantillonnage et l'état de la balance", "examiner l'écoulement de poudre et les réglages de remplissage approuvés"], en: ["verify sampling and balance status", "review powder flow and approved fill-depth settings"] } },
    { key: "hardness", measurement: "hardnessMeasured", min: "hardnessMin", max: "hardnessMax", unit: "N", causes: { fr: ["variation d'humidité ou de granulométrie", "usure de l'outillage ou variation de mesure"], en: ["granule moisture or particle-size variation", "tooling wear or measurement variation"] }, actions: { fr: ["vérifier les dossiers matière et environnementaux", "inspecter l'outillage et vérifier le duromètre"], en: ["check material and environmental records", "inspect tooling and verify the hardness tester"] } },
    { key: "friability", measurement: "friabilityMeasured", min: "friabilityMin", max: "friabilityMax", unit: "%", causes: { fr: ["variation de cohésion du comprimé ou d'humidité", "conditions d'essai ou manipulation de l'échantillon"], en: ["tablet bonding or moisture variation", "test setup or sample handling"] }, actions: { fr: ["examiner les dossiers matière et procédé", "confirmer la procédure approuvée de friabilité"], en: ["review material and process records", "confirm the approved friability-test procedure"] } },
    { key: "disintegration", measurement: "disintegrationMeasured", min: "disintegrationMin", max: "disintegrationMax", unit: "min", causes: { fr: ["variation de formulation, granulation ou lubrification", "variation des conditions d'essai ou de l'appareil"], en: ["formulation, granulation, or lubrication variation", "test conditions or apparatus variation"] }, actions: { fr: ["examiner le dossier de lot et les attributs matières", "vérifier l'appareil et les conditions d'essai"], en: ["review batch records and material attributes", "verify apparatus and test conditions"] } }
  ];
  const text = {
    fr: {
      workspace: "ESPACE DE PRODUCTION", title: "Suivi de compression", subtitle: "Enregistrez les paramètres et contrôles. Les limites produit restent distinctes des mesures réelles.",
      machineProfile: "PROFIL MACHINE", newRecord: "Nouveau contrôle", history: "Historique", safety: "Outil d'aide à l'investigation uniquement. Aucune consigne automatique de pression n'est fournie.",
      productInfo: "Produit et lot", productInfoSub: "Identification et dimensions nominales", productName: "Nom du produit", productPlaceholder: "Nom interne / code produit",
      batch: "Numéro de lot", batchPlaceholder: "Ex. LOT-2026-001", date: "Date de fabrication", tooling: "Outillage", customTooling: "Autre (préciser)", toolingDetails: "Détail de l'outillage",
      shape: "Forme", shapePlaceholder: "Rond, ovale…", diameter: "Diamètre / longueur (mm)", thickness: "Épaisseur nominale (mm)", targetMass: "Masse cible (mg)",
      pressParameters: "Paramètres de compression", pressSub: "Valeurs relevées sur la machine — pas de recommandations", turretSpeed: "Vitesse tourelle (tr/min)", fillDepth: "Profondeur de remplissage (mm)",
      precompression: "Précompression (unité machine)", mainCompression: "Compression principale (unité machine)", ejection: "Éjection (unité machine)", operator: "Opérateur / initiales", pressNotes: "Notes machine",
      qualityChecks: "Contrôles qualité", qualitySub: "Saisissez séparément les plages validées et les valeurs mesurées", test: "Contrôle", validatedRange: "Plage validée", measuredValue: "Valeur mesurée",
      mass: "Masse", hardness: "Dureté", friability: "Friabilité", disintegration: "Désagrégation", mg: "mg", newton: "N", minutes: "min",
      measuredMass: "Masse mesurée", measuredHardness: "Dureté mesurée", measuredFriability: "Friabilité mesurée", measuredDisintegration: "Désagrégation mesurée",
      massMinLabel: "Masse minimale validée (mg)", massMaxLabel: "Masse maximale validée (mg)", hardnessMinLabel: "Dureté minimale validée (N)", hardnessMaxLabel: "Dureté maximale validée (N)",
      friabilityMinLabel: "Friabilité minimale validée (%)", friabilityMaxLabel: "Friabilité maximale validée (%)", disintegrationMinLabel: "Désagrégation minimale validée (min)", disintegrationMaxLabel: "Désagrégation maximale validée (min)",
      rangeHint: "N'utilisez que des limites issues de documents produit approuvés. Une plage vide n'est pas interprétée comme une limite.",
      assessment: "Évaluation", assessmentSub: "Pistes à vérifier — toute action reste soumise aux procédures approuvées",
      diagnosticEmpty: "Saisissez une valeur mesurée et une plage validée pour afficher le résultat de comparaison.",
      investigationNotes: "Notes d'investigation / actions évaluées", investigationPlaceholder: "Consignez vos observations. Ne modifiez pas les paramètres hors procédure approuvée.",
      localStorage: "Enregistrement local sur cet appareil", saveRecord: "Enregistrer le contrôle", savedRecords: "Contrôles enregistrés", historyLocal: "Historique stocké uniquement dans ce navigateur",
      exportCsv: "Exporter CSV", privacyTitle: "Données locales", privacyText: "Les données ne sont ni synchronisées ni chiffrées. Exportez-les régulièrement. Évitez toute information confidentielle.",
      prototype: "Prototype — aide à l'investigation, pas un logiciel GMP validé", offline: "Hors ligne prêt", online: "En ligne", noRecords: "Aucun contrôle enregistré sur cet appareil.",
      pass: "Dans les limites saisies", review: "À examiner", rangeMissing: "Plage validée incomplète ou absente", measuredMissing: "Aucune mesure saisie",
      notEvaluated: "Non évalué",
      possibleCauses: "Pistes possibles", actionsToAssess: "Actions à évaluer", compareOnly: "Comparaison indicative uniquement — confirmer selon la procédure approuvée. Aucune consigne de réglage n'est générée.",
      saved: "Contrôle enregistré sur cet appareil.", exported: "Export CSV téléchargé.", deleted: "Contrôle supprimé.", confirmDelete: "Supprimer ce contrôle de cet appareil ?",
      required: "Renseignez le produit, le lot et la date.", rangeError: "Pour chaque contrôle, la limite minimale doit être inférieure ou égale à la limite maximale.",
      measured: "mesuré", delete: "Supprimer", noValidatedRange: "Sans plage validée enregistrée", footerData: "Valeurs historiques : non synchronisées"
    },
    en: {
      workspace: "PRODUCTION WORKSPACE", title: "Compression tracking", subtitle: "Record press parameters and checks. Product limits stay separate from actual measurements.",
      machineProfile: "MACHINE PROFILE", newRecord: "New check", history: "History", safety: "Investigation support only. The app does not provide automatic pressure instructions.",
      productInfo: "Product and batch", productInfoSub: "Identification and nominal dimensions", productName: "Product name", productPlaceholder: "Internal name / product code",
      batch: "Batch number", batchPlaceholder: "e.g. LOT-2026-001", date: "Manufacturing date", tooling: "Tooling", customTooling: "Other (specify)", toolingDetails: "Tooling details",
      shape: "Shape", shapePlaceholder: "Round, oval…", diameter: "Diameter / length (mm)", thickness: "Nominal thickness (mm)", targetMass: "Target mass (mg)",
      pressParameters: "Compression parameters", pressSub: "Values read from the press — no recommendations", turretSpeed: "Turret speed (rpm)", fillDepth: "Fill depth (mm)",
      precompression: "Pre-compression (machine unit)", mainCompression: "Main compression (machine unit)", ejection: "Ejection (machine unit)", operator: "Operator / initials", pressNotes: "Machine notes",
      qualityChecks: "Quality checks", qualitySub: "Enter validated ranges separately from measured values", test: "Test", validatedRange: "Validated range", measuredValue: "Measured value",
      mass: "Mass", hardness: "Hardness", friability: "Friability", disintegration: "Disintegration", mg: "mg", newton: "N", minutes: "min",
      measuredMass: "Measured mass", measuredHardness: "Measured hardness", measuredFriability: "Measured friability", measuredDisintegration: "Measured disintegration",
      massMinLabel: "Validated minimum mass (mg)", massMaxLabel: "Validated maximum mass (mg)", hardnessMinLabel: "Validated minimum hardness (N)", hardnessMaxLabel: "Validated maximum hardness (N)",
      friabilityMinLabel: "Validated minimum friability (%)", friabilityMaxLabel: "Validated maximum friability (%)", disintegrationMinLabel: "Validated minimum disintegration (min)", disintegrationMaxLabel: "Validated maximum disintegration (min)",
      rangeHint: "Use only limits from approved product documents. A blank range is not treated as a limit.",
      assessment: "Assessment", assessmentSub: "Items to investigate — all actions remain subject to approved procedures",
      diagnosticEmpty: "Enter a measured value and a validated range to see a comparison result.",
      investigationNotes: "Investigation notes / actions assessed", investigationPlaceholder: "Record observations. Do not change settings outside an approved procedure.",
      localStorage: "Stored locally on this device", saveRecord: "Save check", savedRecords: "Saved checks", historyLocal: "History stored only in this browser",
      exportCsv: "Export CSV", privacyTitle: "Local data", privacyText: "Data is not synced or encrypted. Export records regularly. Avoid confidential information.",
      prototype: "Prototype — investigation support, not validated GMP software", offline: "Offline ready", online: "Online", noRecords: "No checks saved on this device.",
      pass: "Within entered limits", review: "Review", rangeMissing: "Validated range missing or incomplete", measuredMissing: "No measurement entered",
      notEvaluated: "Not evaluated",
      possibleCauses: "Possible factors", actionsToAssess: "Actions to assess", compareOnly: "Indicative comparison only — confirm under the approved procedure. No setting instruction is generated.",
      saved: "Check saved on this device.", exported: "CSV export downloaded.", deleted: "Check deleted.", confirmDelete: "Delete this check from this device?",
      required: "Enter product, batch, and date.", rangeError: "For each test, the minimum limit must be less than or equal to the maximum limit.",
      measured: "measured", delete: "Delete", noValidatedRange: "No validated range recorded", footerData: "Historical values: not synced"
    }
  };
  let language = localStorage.getItem(LANGUAGE_KEY) === "en" ? "en" : "fr";
  let records = readRecords();

  function readRecords() {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(stored) ? stored : [];
    } catch (error) {
      console.error("Could not read saved records.", error);
      return [];
    }
  }

  function t(key) { return text[language][key] || text.fr[key] || key; }
  function setLanguage(next) {
    language = next;
    localStorage.setItem(LANGUAGE_KEY, language);
    document.documentElement.lang = language;
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const value = t(element.dataset.i18n);
      if (element.tagName === "INPUT" || element.tagName === "TEXTAREA") element.placeholder = value;
      else element.textContent = value;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => { element.placeholder = t(element.dataset.i18nPlaceholder); });
    document.querySelectorAll("[data-i18n-aria]").forEach((element) => { element.setAttribute("aria-label", t(element.dataset.i18nAria)); });
    document.getElementById("language-toggle").textContent = language === "fr" ? "EN" : "FR";
    document.getElementById("connection-label").textContent = navigator.onLine ? t("online") : t("offline");
    renderHistory();
    updateDiagnostics();
  }

  function formValue(form, name) {
    const raw = form.elements[name]?.value ?? "";
    return raw.trim();
  }
  function asNumber(value) {
    if (value === "" || value === undefined || value === null) return null;
    const number = Number(value);
    return Number.isFinite(number) ? number : null;
  }

  function inspectTest(test, data) {
    const measured = asNumber(data[test.measurement]);
    const min = asNumber(data[test.min]);
    const max = asNumber(data[test.max]);
    if (measured === null) return { state: "missing", test };
    if (min === null || max === null) return { state: "unbounded", test, measured };
    return { state: measured < min || measured > max ? "out" : "pass", test, measured, min, max };
  }

  function diagnoses(data) {
    return tests.map((test) => inspectTest(test, data));
  }

  function updateDiagnostics() {
    const form = document.getElementById("record-form");
    if (!form) return;
    const values = Object.fromEntries(new FormData(form).entries());
    const results = diagnoses(values);
    const evaluated = results.filter((item) => item.state === "pass" || item.state === "out");
    const outside = evaluated.filter((item) => item.state === "out");
    const preview = document.getElementById("diagnostic-preview");
    if (!evaluated.length) {
      preview.className = "diagnostic-preview";
      preview.innerHTML = `<span class="status-icon">i</span><span>${escapeHtml(t("diagnosticEmpty"))}</span>`;
      return;
    }
    const labels = outside.length
      ? outside.map((item) => `${t(item.test.key)} (${item.measured} ${item.test.unit})`).join(", ")
      : evaluated.map((item) => `${t(item.test.key)}: ${item.measured} ${item.test.unit}`).join(" · ");
    const causes = [...new Set(outside.flatMap((item) => item.test.causes[language]))].map((item) => `<li>${escapeHtml(item)}</li>`).join("");
    const actions = [...new Set(outside.flatMap((item) => item.test.actions[language]))].map((item) => `<li>${escapeHtml(item)}</li>`).join("");
    const advisories = outside.length
      ? `<div><strong>${escapeHtml(t("possibleCauses"))}</strong><ul>${causes}</ul><strong>${escapeHtml(t("actionsToAssess"))}</strong><ul>${actions}</ul></div>`
      : "";
    preview.className = `diagnostic-preview ${outside.length ? "alert" : "ok"}`;
    preview.innerHTML = `<span class="status-icon">${outside.length ? "!" : "✓"}</span><div><strong>${escapeHtml(outside.length ? t("review") : t("pass"))}</strong><div>${escapeHtml(labels)}</div>${advisories}<small>${escapeHtml(t("compareOnly"))}</small></div>`;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
  }

  function collectRecord(form) {
    const values = Object.fromEntries(new FormData(form).entries());
    const record = {};
    for (const [key, value] of Object.entries(values)) {
      if (key === "customTooling" && values.tooling !== "custom") continue;
      record[key] = typeof value === "string" ? value.trim() : value;
    }
    record.createdAt = new Date().toISOString();
    record.id = `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    record.results = diagnoses(record);
    const evaluated = record.results.some((item) => item.state === "pass" || item.state === "out");
    record.overall = record.results.some((item) => item.state === "out") ? "review" : evaluated ? "pass" : "notEvaluated";
    return record;
  }

  function renderHistory() {
    const container = document.getElementById("history-list");
    if (!container) return;
    document.getElementById("history-count").textContent = String(records.length);
    document.getElementById("export-button").disabled = records.length === 0;
    if (!records.length) {
      container.innerHTML = `<div class="empty-state">${escapeHtml(t("noRecords"))}</div>`;
      return;
    }
    const sorted = [...records].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    container.innerHTML = sorted.map((record) => {
      const stats = tests.map((test) => {
        const result = inspectTest(test, record);
        if (result.state === "missing") return "";
        const suffix = result.state === "unbounded" ? ` · ${escapeHtml(t("noValidatedRange"))}` : result.state === "out" ? ` · ${escapeHtml(t("review"))}` : "";
        return `<span class="stat-pill">${escapeHtml(t(test.key))}: ${escapeHtml(result.measured)} ${test.unit}${suffix}</span>`;
      }).filter(Boolean).join("");
      const tooling = record.tooling === "custom" ? record.customTooling : record.tooling;
      const badgeClass = record.overall === "review" ? "review" : record.overall === "pass" ? "pass" : "";
      return `<article class="history-card"><div><h3>${escapeHtml(record.product)} <span class="result-badge ${badgeClass}">${escapeHtml(t(record.overall))}</span></h3><div class="history-meta">${escapeHtml(record.batch)} · ${escapeHtml(record.date)} · ${escapeHtml(tooling || "")} · PTK PR-2000</div><div class="history-stats">${stats || `<span class="stat-pill">${escapeHtml(t("noValidatedRange"))}</span>`}</div></div><div class="history-actions"><span class="history-meta">${escapeHtml(new Date(record.createdAt).toLocaleString(language === "fr" ? "fr-FR" : "en-US"))}</span><button class="delete-button" type="button" data-delete="${escapeHtml(record.id)}">${escapeHtml(t("delete"))}</button></div></article>`;
    }).join("");
  }

  function csvCell(value) {
    const string = value === null || value === undefined ? "" : String(value);
    return `"${string.replace(/"/g, '""')}"`;
  }

  function exportCsv() {
    const headers = ["product", "batch", "date", "tooling", "shape", "dimension_mm", "thickness_mm", "target_mass_mg", "turret_speed_rpm", "fill_depth_mm", "precompression", "main_compression", "ejection", "operator", ...tests.flatMap((test) => [`${test.key}_min`, `${test.key}_max`, `${test.key}_measured`]), "press_notes", "investigation_notes", "created_at"];
    const rows = records.map((record) => {
      const values = headers.map((header) => {
        if (header === "created_at") return record.createdAt;
        if (header === "tooling") return record.tooling === "custom" ? record.customTooling : record.tooling;
        if (header.endsWith("_min")) return record[`${header.slice(0, -4)}Min`];
        if (header.endsWith("_max")) return record[`${header.slice(0, -4)}Max`];
        if (header.endsWith("_measured")) return record[`${header.slice(0, -9)}Measured`];
        const keys = { dimension_mm: "dimension", thickness_mm: "thickness", target_mass_mg: "targetMass", turret_speed_rpm: "turretSpeed", fill_depth_mm: "fillDepth", press_notes: "pressNotes", investigation_notes: "investigationNotes" };
        return record[keys[header] || header];
      });
      return values.map(csvCell).join(",");
    });
    const blob = new Blob(["\ufeff", headers.map(csvCell).join(","), "\r\n", rows.join("\r\n")], { type: "text/csv;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `tab-optimizer-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
    showToast(t("exported"));
  }

  let toastTimer;
  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  document.getElementById("language-toggle").addEventListener("click", () => setLanguage(language === "fr" ? "en" : "fr"));
  document.querySelectorAll(".tab").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((tab) => tab.classList.toggle("active", tab === button));
      document.getElementById("record-view").classList.toggle("hidden", button.dataset.view !== "record");
      document.getElementById("history-view").classList.toggle("hidden", button.dataset.view !== "history");
      if (button.dataset.view === "history") renderHistory();
    });
  });

  const form = document.getElementById("record-form");
  form.elements.tooling.addEventListener("change", () => {
    document.getElementById("custom-tooling-field").classList.toggle("hidden", form.elements.tooling.value !== "custom");
  });
  form.addEventListener("input", updateDiagnostics);
  form.addEventListener("change", updateDiagnostics);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const record = collectRecord(form);
    for (const test of tests) {
      const min = asNumber(record[test.min]);
      const max = asNumber(record[test.max]);
      if (min !== null && max !== null && min > max) {
        showToast(t("rangeError"));
        form.elements[test.min].focus();
        return;
      }
    }
    if (!record.product || !record.batch || !record.date) {
      showToast(t("required"));
      return;
    }
    records.push(record);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch (error) {
      records.pop();
      console.error("Could not save record.", error);
      showToast(language === "fr" ? "Enregistrement impossible : stockage local indisponible ou plein." : "Could not save: local storage is unavailable or full.");
      return;
    }
    renderHistory();
    showToast(t("saved"));
    form.reset();
    form.elements.date.value = new Date().toISOString().slice(0, 10);
    document.getElementById("custom-tooling-field").classList.add("hidden");
    updateDiagnostics();
  });

  document.getElementById("history-list").addEventListener("click", (event) => {
    const button = event.target.closest("[data-delete]");
    if (!button) return;
    if (!window.confirm(t("confirmDelete"))) return;
    const previous = records;
    records = records.filter((record) => record.id !== button.dataset.delete);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
      renderHistory();
      showToast(t("deleted"));
    } catch (error) {
      records = previous;
      console.error("Could not delete record.", error);
      showToast(language === "fr" ? "Suppression impossible : stockage local indisponible." : "Could not delete: local storage is unavailable.");
    }
  });
  document.getElementById("export-button").addEventListener("click", exportCsv);
  window.addEventListener("online", () => { document.getElementById("connection-label").textContent = t("online"); });
  window.addEventListener("offline", () => { document.getElementById("connection-label").textContent = t("offline"); });
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    window.addEventListener("load", () => navigator.serviceWorker.register("./service-worker.js").catch((error) => console.error("Service worker registration failed.", error)));
  }
  form.elements.date.value = new Date().toISOString().slice(0, 10);
  setLanguage(language);
  renderHistory();
})();
