// AgroIA - Interactive demo of the landing page (Sprint 2).
// Basic JavaScript: all state lives in memory and is cleared when the page reloads.
// Image analysis, coordinates, alert delivery and the chat are SIMULATED.
// Every visible text comes from i18n.js, so the demo works in Spanish, English and Quechua.
(function () {
  "use strict";

  const t = function (key, params) { return window.i18n.t(key, params); };
  const byId = function (id) { return document.getElementById(id); };

  const INCONCLUSIVE_CONFIDENCE = 60;
  const HIGH_CONFIDENCE = 85;

  const SEVERITY = {
    3: { key: "critical", icon: "▲", className: "sev-3" },
    2: { key: "moderate", icon: "◆", className: "sev-2" },
    1: { key: "mild", icon: "●", className: "sev-1" },
    0: { key: "healthy", icon: "✔", className: "sev-0" }
  };

  const IMAGES = {
    frostyPodRot: "assets/images/frosty-pod-rot.jpg",
    blackPod: "assets/images/black-pod-rot.jpg",
    coffeeRust: "assets/images/coffee-leaf-rust.jpg",
    hero: "assets/images/hero.jpg"
  };

  const SAMPLES = [
    { id: 1, nameKey: "frostyPodRot", image: IMAGES.frostyPodRot, crop: "cocoa", pest: "frostyPodRot", confidence: 92, severity: 3, quality: "ok", effect: "", box: { x: 8, y: 14, w: 80, h: 70 } },
    { id: 2, nameKey: "blackPod", image: IMAGES.blackPod, crop: "cocoa", pest: "blackPod", confidence: 84, severity: 2, quality: "ok", effect: "", box: { x: 14, y: 18, w: 66, h: 62 } },
    { id: 3, nameKey: "coffeeRust", image: IMAGES.coffeeRust, crop: "coffee", pest: "coffeeRust", confidence: 78, severity: 1, quality: "ok", effect: "", box: { x: 20, y: 20, w: 58, h: 60 } },
    { id: 4, nameKey: "blurry", image: IMAGES.hero, crop: "cocoa", pest: "frostyPodRot", confidence: 0, severity: 0, quality: "blur", effect: "fx-blur", box: null },
    { id: 5, nameKey: "dark", image: IMAGES.coffeeRust, crop: "coffee", pest: "coffeeRust", confidence: 0, severity: 0, quality: "dark", effect: "fx-dark", box: null },
    { id: 6, nameKey: "doubtful", image: IMAGES.blackPod, crop: "cocoa", pest: "blackPod", confidence: 46, severity: 1, quality: "ok", effect: "fx-gray", box: { x: 25, y: 25, w: 50, h: 50 } }
  ];

  const MEMBERS = [
    { code: "001", place: "Ledoy", crop: "cocoa", season: "2026", pest: "frostyPodRot", cases: 6, severity: 3, plots: [{ name: "A", hectares: 4 }, { name: "B", hectares: 2 }] },
    { code: "002", place: "Ledoy", crop: "cocoa", season: "2026", pest: "blackPod", cases: 3, severity: 2, plots: [{ name: "A", hectares: 3 }] },
    { code: "003", place: "Mariscal Cáceres", crop: "coffee", season: "2026", pest: "coffeeRust", cases: 4, severity: 2, plots: [{ name: "A", hectares: 5 }] },
    { code: "004", place: "Mariscal Cáceres", crop: "coffee", season: "2025", pest: "coffeeRust", cases: 2, severity: 1, plots: [{ name: "A", hectares: 2 }, { name: "B", hectares: 1 }] },
    { code: "005", place: "Ledoy", crop: "cocoa", season: "2025", pest: "frostyPodRot", cases: 5, severity: 3, plots: [{ name: "A", hectares: 6 }] },
    { code: "006", place: "Ledoy", crop: "cocoa", season: "2026", pest: "blackPod", cases: 1, severity: 1, plots: [{ name: "A", hectares: 2 }] },
    { code: "007", place: "Mariscal Cáceres", crop: "coffee", season: "2026", pest: "coffeeRust", cases: 7, severity: 3, plots: [{ name: "A", hectares: 3 }, { name: "B", hectares: 3 }] },
    { code: "008", place: "Ledoy", crop: "cocoa", season: "2025", pest: "frostyPodRot", cases: 0, severity: 0, plots: [{ name: "A", hectares: 2 }] }
  ];

  const state = {
    crop: "cocoa", cameraAllowed: false, sample: null, result: null, isSaved: false,
    isOnline: false, inspections: [], alerts: [], thresholdSeverity: 2, thresholdConfidence: 60, sequence: 0,
    selectedInspectionId: null, selectedAlertId: null, treatmentInspectionId: null, pendingChat: [], isChatOpen: false
  };

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- helpers ----------
  function daysFromToday(offset) { const date = new Date(); date.setDate(date.getDate() + offset); return date; }
  function formatDate(date) { return window.i18n.formatDate(date); }
  function cropName(crop) { return t("crops." + crop); }
  function pestName(pest) { return t("pests." + pest); }
  function plotName(plot) { return t("plots." + plot); }
  function severityName(severity) { return severity < 0 ? t("severity.inconclusive") : t("severity." + SEVERITY[severity].key); }
  function capitalize(text) { return text.charAt(0).toUpperCase() + text.slice(1); }
  function setMessage(id, parts) { window.i18n.setMessage(byId(id), parts); }
  function scrollIntoViewIfNeeded(element) { element.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "nearest" }); }

  function escapeHtml(text) {
    return String(text).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[char];
    });
  }

  function severityChipHtml(severity) {
    const level = SEVERITY[severity];
    return "<span class=\"severity " + level.className + "\"><span aria-hidden=\"true\">" + level.icon + "</span> " + escapeHtml(severityName(severity)) + "</span>";
  }

  function fillList(listId, items, emptyText) {
    const list = byId(listId);
    list.innerHTML = "";
    if (items.length === 0 && emptyText) { items = [emptyText]; }
    items.forEach(function (text) {
      const item = document.createElement("li");
      item.textContent = text;
      list.appendChild(item);
    });
  }

  function definitionListHtml(rows) {
    return rows.map(function (row) { return "<dt>" + escapeHtml(row[0]) + "</dt><dd>" + row[1] + "</dd>"; }).join("");
  }

  let toastTimer = null;
  function showToast(text) {
    const toast = byId("toast");
    toast.textContent = text;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 3200);
  }

  // ---------- sample data (follow-up of plot 1) ----------
  function loadExampleInspections() {
    const examples = [
      { days: -14, pest: "frostyPodRot", crop: "cocoa", severity: 1, confidence: 82, x: 30, y: 38, image: IMAGES.frostyPodRot, plot: "plot1" },
      { days: -7, pest: "frostyPodRot", crop: "cocoa", severity: 2, confidence: 86, x: 34, y: 42, image: IMAGES.frostyPodRot, plot: "plot1" },
      { days: -3, pest: "coffeeRust", crop: "coffee", severity: 2, confidence: 79, x: 72, y: 64, image: IMAGES.coffeeRust, plot: "plot3" }
    ];
    examples.forEach(function (example) {
      const inspection = {
        id: ++state.sequence, date: daysFromToday(example.days), crop: example.crop, pest: example.pest,
        confidence: example.confidence, severity: example.severity, plot: example.plot, x: example.x, y: example.y,
        image: example.image, effect: "", notes: null, actions: [], syncStatus: "synced", season: "2026", isExample: true
      };
      state.inspections.push(inspection);
      if (inspection.severity >= 2) { createAlert(inspection, true); }
    });
  }

  // ---------- tabs (ARIA tabs pattern: arrows, Home and End) ----------
  function setupTabs() {
    const tabs = Array.prototype.slice.call(document.querySelectorAll(".tab"));
    function showTab(tab, moveFocus) {
      tabs.forEach(function (other) {
        const isActive = other === tab;
        other.setAttribute("aria-selected", isActive ? "true" : "false");
        other.tabIndex = isActive ? 0 : -1;
        byId(other.getAttribute("aria-controls")).hidden = !isActive;
      });
      if (moveFocus) { tab.focus(); }
      renderAll();
    }
    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () { showTab(tab, true); });
      tab.addEventListener("keydown", function (event) {
        let next = -1;
        if (event.key === "ArrowRight") { next = (index + 1) % tabs.length; }
        if (event.key === "ArrowLeft") { next = (index - 1 + tabs.length) % tabs.length; }
        if (event.key === "Home") { next = 0; }
        if (event.key === "End") { next = tabs.length - 1; }
        if (next >= 0) { event.preventDefault(); showTab(tabs[next], true); }
      });
    });
    return function goToTab(id) { showTab(byId(id), true); };
  }

  function renderAll() {
    renderHistory();
    renderInspectionDetail();
    renderAlerts();
    renderMap();
    renderAlertDetail();
    renderTreatmentSelector();
    renderTreatment();
    renderCooperative();
    renderQueue();
  }

  // ---------- connection (US17, US21, US42) ----------
  function renderQueue() {
    let queued = 0;
    state.alerts.forEach(function (alert) { if (alert.delivery === "queued") { queued++; } });
    if (queued === 0) { setMessage("queue-text", "demo.connection.queueEmpty"); }
    else if (queued === 1) { setMessage("queue-text", "demo.connection.queueOne"); }
    else { setMessage("queue-text", { key: "demo.connection.queueMany", params: { count: queued } }); }
    byId("connection-text").setAttribute("data-i18n", state.isOnline ? "demo.connection.online" : "demo.connection.offline");
    byId("connection-text").textContent = t(state.isOnline ? "demo.connection.online" : "demo.connection.offline");
  }

  function setupConnection() {
    byId("connection-btn").addEventListener("click", function () {
      state.isOnline = !state.isOnline;
      this.setAttribute("aria-checked", state.isOnline ? "true" : "false");
      if (state.isOnline) {
        let sent = 0;
        state.alerts.forEach(function (alert) { if (alert.delivery === "queued") { alert.delivery = "sent"; sent++; } });
        showToast(sent > 0 ? t("demo.connection.backOnlineSent", { count: sent }) : t("demo.connection.backOnline"));
        flushPendingChat();
      } else {
        showToast(t("demo.connection.wentOffline"));
      }
      renderAll();
    });
  }

  // ---------- 1. DIAGNOSIS ----------
  function setStep(step) {
    document.querySelectorAll(".step-chip").forEach(function (chip) {
      const chipStep = Number(chip.getAttribute("data-step"));
      chip.classList.toggle("is-current", chipStep === step);
      chip.classList.toggle("is-done", chipStep < step);
      if (chipStep === step) { chip.setAttribute("aria-current", "step"); } else { chip.removeAttribute("aria-current"); }
    });
  }

  function renderSamples() {
    const container = byId("sample-grid");
    container.innerHTML = "";
    SAMPLES.forEach(function (sample) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "sample";
      button.setAttribute("aria-pressed", state.sample && state.sample.id === sample.id ? "true" : "false");
      button.setAttribute("data-id", sample.id);
      button.innerHTML = "<img class=\"" + sample.effect + "\" src=\"" + sample.image + "\" alt=\"\">" + sample.id + " " + escapeHtml(t("demo.samples." + sample.nameKey));
      button.addEventListener("click", function () {
        if (!state.cameraAllowed) {
          setMessage("photo-msg", "demo.photo.allowCameraFirst");
          return;
        }
        selectSample(sample.id);
      });
      container.appendChild(button);
    });
  }

  function markPhotoGuide(framing, focus, light) {
    const values = { framing: framing, focus: focus, light: light };
    document.querySelectorAll("#photo-guide li").forEach(function (item) {
      const value = values[item.getAttribute("data-guide")];
      item.className = value === null ? "" : (value ? "ok" : "bad");
    });
  }

  function showPhoto(source, effect, altParts) {
    const image = byId("viewer-image");
    image.src = source;
    image.removeAttribute("data-i18n-message");
    image.alt = t(altParts.key, altParts.params);
    image.className = effect || "";
    image.hidden = false;
    byId("viewer-empty").hidden = true;
    byId("bbox").hidden = true;
    byId("result-card").hidden = true;
    state.result = null;
    state.isSaved = false;
  }

  function selectSample(id) {
    const sample = SAMPLES.filter(function (item) { return item.id === id; })[0];
    state.sample = sample;
    document.querySelectorAll(".sample").forEach(function (button) {
      button.setAttribute("aria-pressed", Number(button.getAttribute("data-id")) === id ? "true" : "false");
    });
    showPhoto(sample.image, sample.effect, { key: "demo.photo.sampleAlt", params: { name: { key: "demo.samples." + sample.nameKey } } });
    checkPhotoQuality(sample.quality);
  }

  function checkPhotoQuality(quality) {
    const analyzeButton = byId("analyze-btn");
    byId("retake-btn").hidden = true;
    if (quality === "blur" || quality === "dark") {
      markPhotoGuide(true, quality !== "blur", quality !== "dark");
      setMessage("photo-msg", quality === "blur" ? "demo.photo.blurry" : "demo.photo.tooDark");
      analyzeButton.disabled = true;
      byId("retake-btn").hidden = false;
      return;
    }
    markPhotoGuide(true, true, true);
    setMessage("photo-msg", null);
    analyzeButton.disabled = false;
    setStep(3);
  }

  function retakePhoto() {
    state.sample = null;
    state.result = null;
    byId("viewer-image").hidden = true;
    byId("viewer-empty").hidden = false;
    byId("bbox").hidden = true;
    byId("result-card").hidden = true;
    byId("analyze-btn").disabled = true;
    byId("retake-btn").hidden = true;
    setMessage("photo-msg", null);
    markPhotoGuide(null, null, null);
    document.querySelectorAll(".sample").forEach(function (button) { button.setAttribute("aria-pressed", "false"); });
    byId("photo-file").value = "";
    setStep(3);
  }

  function setupPhoto() {
    byId("photo-file").addEventListener("change", function () {
      const file = this.files[0];
      if (!file) { return; }
      if (file.type.indexOf("image/") !== 0) { setMessage("photo-msg", "demo.photo.notAnImage"); return; }
      const fileUrl = URL.createObjectURL(file);
      // Simulation: the result depends on the file size and the selected crop.
      const candidates = SAMPLES.filter(function (sample) {
        return sample.crop === state.crop && sample.quality === "ok" && sample.confidence >= INCONCLUSIVE_CONFIDENCE;
      });
      const base = candidates[file.size % candidates.length];
      state.sample = {
        id: 0, nameKey: "ownPhoto", image: fileUrl, crop: base.crop, pest: base.pest, confidence: 70 + (file.size % 25),
        severity: base.severity, quality: "ok", effect: "", box: base.box
      };
      showPhoto(fileUrl, "", { key: "demo.photo.uploadedAlt" });
      checkPhotoQuality("ok");
    });
    byId("retake-btn").addEventListener("click", retakePhoto);
  }

  function setupCamera() {
    setMessage("camera-msg", "demo.camera.notEnabled");
    byId("allow-camera-btn").addEventListener("click", function () {
      state.cameraAllowed = true;
      setMessage("camera-msg", "demo.camera.enabled");
      setMessage("photo-msg", null);
      setStep(3);
    });
    byId("deny-camera-btn").addEventListener("click", function () {
      state.cameraAllowed = false;
      setMessage("camera-msg", "demo.camera.denied");
      setStep(2);
    });
    document.querySelectorAll("input[name='crop']").forEach(function (radio) {
      radio.addEventListener("change", function () {
        state.crop = this.value;
        setStep(2);
        showToast(t("demo.crop.selected", { crop: cropName(state.crop) }));
      });
    });
  }

  function analyzePhoto() {
    const sample = state.sample;
    if (!sample) { return; }
    if (sample.crop !== state.crop) {
      setMessage("photo-msg", { key: "demo.photo.cropMismatch", params: {
        photoCrop: { key: "crops." + sample.crop, lower: true },
        selectedCrop: { key: "crops." + state.crop, lower: true }
      } });
      return;
    }
    setMessage("photo-msg", null);
    byId("analyze-btn").disabled = true;
    byId("progress").hidden = false;
    setStep(4);
    let percent = 0;
    const timer = setInterval(function () {
      percent = Math.min(percent + 12, 100);
      byId("progress-bar").style.width = percent + "%";
      byId("progress-bar").setAttribute("aria-valuenow", percent);
      setMessage("progress-text", { key: "demo.viewer.analyzing", params: { percent: percent } });
      if (percent >= 100) {
        clearInterval(timer);
        byId("progress").hidden = true;
        byId("progress-bar").style.width = "0";
        showResult(sample);
      }
    }, prefersReducedMotion ? 40 : 150);
  }

  function renderGpsText() {
    setMessage("gps-text", byId("gps-check").checked ? "demo.result.gpsOn" : "demo.result.gpsOff");
  }

  function renderResult() {
    const sample = state.result;
    if (!sample) { return; }
    const isInconclusive = sample.confidence < INCONCLUSIVE_CONFIDENCE;
    const chip = byId("severity-chip");
    if (isInconclusive) {
      chip.className = "severity sev-x";
      chip.textContent = t("demo.result.inconclusiveChip");
      byId("result-pest").textContent = t("demo.result.inconclusiveTitle");
      byId("result-detail").textContent = t("demo.result.inconclusiveText");
      byId("bbox").hidden = true;
    } else {
      const level = SEVERITY[sample.severity];
      chip.className = "severity " + level.className;
      chip.textContent = level.icon + " " + capitalize(t("demo.result.severityChip", { severity: severityName(sample.severity).toLowerCase() }));
      byId("result-pest").textContent = pestName(sample.pest);
      byId("result-detail").textContent = t(sample.severity === 3 ? "demo.result.adviceCritical" : (sample.severity === 2 ? "demo.result.adviceModerate" : "demo.result.adviceMild"));
      const box = sample.box;
      const bbox = byId("bbox");
      bbox.style.left = box.x + "%";
      bbox.style.top = box.y + "%";
      bbox.style.width = box.w + "%";
      bbox.style.height = box.h + "%";
      byId("bbox-label").textContent = pestName(sample.pest) + " · " + sample.confidence + " %";
      bbox.hidden = false;
    }
    byId("meter-fill").style.width = sample.confidence + "%";
    byId("meter").setAttribute("aria-valuenow", sample.confidence);
    byId("meter").setAttribute("aria-valuetext", sample.confidence + " %");
    const qualifier = isInconclusive ? "demo.result.confidenceLow" : (sample.confidence >= HIGH_CONFIDENCE ? "demo.result.confidenceHigh" : "demo.result.confidenceMedium");
    byId("result-confidence").textContent = t("demo.result.confidence", { percent: sample.confidence }) + t(qualifier);
    byId("see-treatment-btn").disabled = isInconclusive;
    renderGpsText();
  }

  function showResult(sample) {
    state.result = sample;
    state.isSaved = false;
    byId("result-card").hidden = false;
    byId("analyze-btn").disabled = false;
    setMessage("save-msg", null);
    setStep(5);
    renderResult();
    byId("result-card").focus();
    scrollIntoViewIfNeeded(byId("result-card"));
  }

  function saveDiagnosis() {
    const sample = state.result;
    if (!sample) { return; }
    if (state.isSaved) { setMessage("save-msg", "demo.result.alreadySaved"); return; }
    const hasGps = byId("gps-check").checked;
    const isInconclusive = sample.confidence < INCONCLUSIVE_CONFIDENCE;
    const inspection = {
      id: ++state.sequence, date: new Date(), crop: sample.crop, pest: isInconclusive ? "inconclusive" : sample.pest,
      confidence: sample.confidence, severity: isInconclusive ? -1 : sample.severity, plot: byId("plot-select").value,
      x: hasGps ? 10 + Math.round(Math.random() * 80) : null, y: hasGps ? 12 + Math.round(Math.random() * 74) : null,
      image: sample.image, effect: sample.effect, notes: "", actions: [], syncStatus: state.isOnline ? "synced" : "pending",
      season: "2026", isExample: false
    };
    state.inspections.push(inspection);
    state.isSaved = true;
    if (!isInconclusive) { state.treatmentInspectionId = inspection.id; }
    const parts = [state.isOnline ? "demo.result.savedSynced" : "demo.result.savedPending"];
    if (!isInconclusive && inspection.severity >= state.thresholdSeverity && inspection.confidence >= state.thresholdConfidence) {
      const alert = createAlert(inspection, false);
      parts.push(alert.delivery === "sent" ? "demo.result.alertSent" : "demo.result.alertQueued");
    }
    setMessage("save-msg", parts);
    showToast(t("demo.result.savedToast"));
    renderAll();
  }

  // ---------- 2. HISTORY ----------
  function filteredInspections() {
    const plot = byId("history-plot-filter").value;
    const crop = byId("history-crop-filter").value;
    const pest = byId("history-pest-filter").value;
    const order = byId("history-order").value;
    return state.inspections
      .filter(function (inspection) {
        return !(plot && inspection.plot !== plot) && !(crop && inspection.crop !== crop) && !(pest && inspection.pest !== pest);
      })
      .sort(function (a, b) { return order === "asc" ? a.date - b.date : b.date - a.date; });
  }

  function findInspection(id) {
    return state.inspections.filter(function (inspection) { return inspection.id === id; })[0] || null;
  }

  function renderHistory() {
    const list = byId("history-list");
    list.innerHTML = "";
    const inspections = filteredInspections();
    const empty = byId("history-empty");
    empty.hidden = inspections.length > 0;
    empty.textContent = t(state.inspections.length === 0 ? "demo.history.emptyNone" : "demo.history.emptyFiltered");
    inspections.forEach(function (inspection) {
      const item = document.createElement("li");
      const button = document.createElement("button");
      const isSynced = inspection.syncStatus === "synced";
      button.type = "button";
      button.className = "record-item";
      button.setAttribute("aria-pressed", state.selectedInspectionId === inspection.id ? "true" : "false");
      button.innerHTML = "<img class=\"" + inspection.effect + "\" src=\"" + inspection.image + "\" alt=\"\">" +
        "<span class=\"record-main\"><strong>" + escapeHtml(pestName(inspection.pest) + " · " + severityName(inspection.severity)) + "</strong>" +
        "<span>" + escapeHtml(formatDate(inspection.date) + " · " + plotName(inspection.plot) + " · " + cropName(inspection.crop)) + "</span></span>" +
        "<span class=\"badge " + (isSynced ? "badge-sync" : "badge-pend") + "\">" + escapeHtml(t(isSynced ? "demo.history.synced" : "demo.history.pending")) + "</span>";
      button.addEventListener("click", function () {
        state.selectedInspectionId = inspection.id;
        renderHistory();
        renderInspectionDetail();
      });
      item.appendChild(button);
      list.appendChild(item);
    });
    const pendingCount = state.inspections.filter(function (inspection) { return inspection.syncStatus === "pending"; }).length;
    setMessage("sync-status", pendingCount === 0 ? "demo.history.syncNone" : { key: "demo.history.syncPendingCount", params: { count: pendingCount } });
  }

  function actionLine(action) {
    const status = t(action.status === "pending" ? "demo.history.statusPending" : "demo.history.statusDone");
    const text = action.text === null ? t("demo.treatment.defaultActionText") : action.text;
    return formatDate(action.date) + " · " + status + ": " + text;
  }

  function renderInspectionDetail() {
    const inspection = findInspection(state.selectedInspectionId);
    byId("detail-empty").hidden = Boolean(inspection);
    byId("detail-content").hidden = !inspection;
    if (!inspection) { return; }
    const image = byId("detail-image");
    image.src = inspection.image;
    image.className = "detail-image " + inspection.effect;
    image.alt = t("demo.history.photoAlt", { date: formatDate(inspection.date) });
    const location = inspection.x === null ? t("demo.history.noGps") : t("demo.history.sampleCoordinates", { x: inspection.x, y: inspection.y });
    byId("detail-data").innerHTML = definitionListHtml([
      [t("demo.history.date"), escapeHtml(formatDate(inspection.date))],
      [t("common.crop"), escapeHtml(cropName(inspection.crop))],
      [t("common.pestShort"), escapeHtml(pestName(inspection.pest))],
      [t("demo.history.severity"), escapeHtml(severityName(inspection.severity))],
      [t("demo.history.confidence"), inspection.confidence + " %"],
      [t("demo.result.plot"), escapeHtml(plotName(inspection.plot))],
      [t("demo.history.location"), escapeHtml(location)]
    ]);
    const notes = byId("detail-notes");
    notes.value = inspection.notes === null ? t("demo.history.exampleNote") : inspection.notes;
    const isEditable = inspection.syncStatus === "pending";
    notes.disabled = !isEditable;
    byId("save-note-btn").disabled = !isEditable;
    setMessage("detail-notes-help", isEditable ? "demo.history.notesEditable" : "demo.history.notesLocked");
    fillList("detail-actions", inspection.actions.map(actionLine), t("demo.history.noActions"));
  }

  function setInputError(inputId, messageKey) {
    const input = byId(inputId);
    input.closest(".field").classList.toggle("invalid", Boolean(messageKey));
    if (messageKey) { input.setAttribute("aria-invalid", "true"); input.focus(); } else { input.removeAttribute("aria-invalid"); }
    setMessage(inputId + "-error", messageKey || null);
    return !messageKey;
  }

  function setupHistory() {
    ["history-plot-filter", "history-crop-filter", "history-pest-filter", "history-order"].forEach(function (id) {
      byId(id).addEventListener("change", renderHistory);
    });
    byId("save-note-btn").addEventListener("click", function () {
      const inspection = findInspection(state.selectedInspectionId);
      if (inspection && inspection.syncStatus === "pending") {
        inspection.notes = byId("detail-notes").value.trim();
        showToast(t("demo.history.noteSaved"));
      }
    });
    byId("log-action-btn").addEventListener("click", function () {
      const inspection = findInspection(state.selectedInspectionId);
      const input = byId("action-text");
      if (!setInputError("action-text", input.value.trim().length < 3 ? "demo.history.actionError" : "")) { return; }
      inspection.actions.push({ date: new Date(), status: "done", text: input.value.trim(), origin: "history" });
      input.value = "";
      showToast(t("demo.history.actionLogged"));
      renderInspectionDetail();
    });
    byId("sync-btn").addEventListener("click", function () {
      if (!state.isOnline) {
        setMessage("sync-status", "demo.history.syncOffline");
        showToast(t("demo.history.syncNoSignal"));
        return;
      }
      let synced = 0;
      state.inspections.forEach(function (inspection) {
        if (inspection.syncStatus === "pending") { inspection.syncStatus = "synced"; synced++; }
      });
      showToast(synced === 0 ? t("demo.history.syncNothing") : t("demo.history.syncDone", { count: synced }));
      renderAll();
    });
  }

  // ---------- 3. ALERTS AND MAP ----------
  function createAlert(inspection, isExample) {
    const alert = {
      id: state.alerts.length + 1, inspectionId: inspection.id, date: inspection.date,
      delivery: (state.isOnline || isExample) ? "sent" : "queued", reinspectionDate: null
    };
    state.alerts.push(alert);
    return alert;
  }

  function sortedAlerts() {
    const mode = byId("alerts-order").value;
    return state.alerts.slice().sort(function (a, b) {
      const inspectionA = findInspection(a.inspectionId);
      const inspectionB = findInspection(b.inspectionId);
      if (mode === "date") { return inspectionB.date - inspectionA.date; }
      if (inspectionB.severity !== inspectionA.severity) { return inspectionB.severity - inspectionA.severity; }
      return inspectionB.confidence - inspectionA.confidence;
    });
  }

  function findAlert(id) {
    return state.alerts.filter(function (alert) { return alert.id === id; })[0] || null;
  }

  function selectAlert(id) {
    state.selectedAlertId = id;
    renderAlerts();
    renderAlertDetail();
    renderMap();
  }

  function renderAlerts() {
    const list = byId("alerts-list");
    list.innerHTML = "";
    const alerts = sortedAlerts();
    byId("alerts-empty").hidden = alerts.length > 0;
    alerts.forEach(function (alert) {
      const inspection = findInspection(alert.inspectionId);
      const isSent = alert.delivery === "sent";
      const item = document.createElement("li");
      const button = document.createElement("button");
      button.type = "button";
      button.className = "record-item";
      button.setAttribute("aria-pressed", state.selectedAlertId === alert.id ? "true" : "false");
      button.innerHTML = severityChipHtml(inspection.severity) +
        "<span class=\"record-main\"><strong>" + escapeHtml(pestName(inspection.pest)) + "</strong>" +
        "<span>" + escapeHtml(formatDate(alert.date) + " · " + plotName(inspection.plot)) + "</span></span>" +
        "<span class=\"badge " + (isSent ? "badge-sync" : "badge-pend") + "\">" + escapeHtml(t(isSent ? "demo.alerts.sent" : "demo.alerts.queued")) + "</span>";
      button.addEventListener("click", function () { selectAlert(alert.id); });
      item.appendChild(button);
      list.appendChild(item);
    });
  }

  const SHORT_ACTION_KEYS = { 3: "demo.alerts.actionCritical", 2: "demo.alerts.actionModerate", 1: "demo.alerts.actionMild" };

  function renderAlertDetail() {
    const alert = findAlert(state.selectedAlertId);
    byId("alert-empty").hidden = Boolean(alert);
    byId("alert-data").hidden = !alert;
    byId("alert-actions").hidden = !alert;
    if (!alert) { return; }
    const inspection = findInspection(alert.inspectionId);
    const location = inspection.x === null ? t("demo.history.noGps") : t("demo.alerts.onMap", { x: inspection.x, y: inspection.y });
    byId("alert-data").innerHTML = definitionListHtml([
      [t("common.pestShort"), escapeHtml(pestName(inspection.pest))],
      [t("demo.history.severity"), severityChipHtml(inspection.severity)],
      [t("demo.history.confidence"), inspection.confidence + " %"],
      [t("demo.history.location"), escapeHtml(location)],
      [t("demo.alerts.action"), escapeHtml(t(SHORT_ACTION_KEYS[inspection.severity]))],
      [t("demo.alerts.sendStatus"), escapeHtml(t(alert.delivery === "sent" ? "demo.alerts.sent" : "demo.alerts.queued"))],
      [t("demo.alerts.reinspection"), escapeHtml(alert.reinspectionDate ? formatDate(alert.reinspectionDate) : t("demo.alerts.notScheduled"))]
    ]);

    // Evolution (US26): inspections of the same plot and pest.
    const series = state.inspections
      .filter(function (item) { return item.plot === inspection.plot && item.pest === inspection.pest; })
      .sort(function (a, b) { return a.date - b.date; });
    const chart = byId("evolution");
    chart.innerHTML = "";
    series.forEach(function (item) {
      const bar = document.createElement("div");
      bar.className = "evo-bar sev-" + item.severity;
      bar.style.height = (28 + item.severity * 22) + "px";
      bar.textContent = formatDate(item.date).slice(0, 5);
      bar.title = t("demo.alerts.evolutionBar", { date: formatDate(item.date), severity: severityName(item.severity).toLowerCase() });
      chart.appendChild(bar);
    });
    let evolutionKey = "demo.alerts.evolutionSingle";
    if (series.length >= 2) {
      const last = series[series.length - 1].severity;
      const previous = series[series.length - 2].severity;
      evolutionKey = last > previous ? "demo.alerts.evolutionWorse" : (last === previous ? "demo.alerts.evolutionSame" : "demo.alerts.evolutionBetter");
    }
    byId("evolution-text").textContent = t(evolutionKey);
    // The chart is an image for assistive technology: its label summarizes every bar and the trend.
    chart.setAttribute("aria-label", t("demo.alerts.evolutionLabel") + ": " + series.map(function (item) {
      return t("demo.alerts.evolutionBar", { date: formatDate(item.date), severity: severityName(item.severity).toLowerCase() });
    }).join("; ") + ". " + t(evolutionKey));
  }

  function renderMap() {
    const map = byId("plot-map");
    map.innerHTML = "";
    const mode = document.querySelector("input[name='map-mode']:checked").value;
    state.inspections.forEach(function (inspection) {
      if (inspection.x === null || inspection.severity < 0) { return; }
      if (mode === "heat") {
        const spot = document.createElement("div");
        const size = 70 + inspection.severity * 40;
        const color = inspection.severity >= 3 ? "198, 40, 40" : (inspection.severity === 2 ? "230, 120, 20" : "250, 200, 40");
        spot.className = "heat";
        spot.style.cssText = "left:" + inspection.x + "%;top:" + inspection.y + "%;width:" + size + "px;height:" + size + "px;" +
          "background:radial-gradient(circle, rgba(" + color + ",0.75) 0%, rgba(" + color + ",0) 70%);";
        map.appendChild(spot);
        return;
      }
      const alert = state.alerts.filter(function (item) { return item.inspectionId === inspection.id; })[0] || null;
      const pin = document.createElement("button");
      pin.type = "button";
      pin.className = "pin " + SEVERITY[inspection.severity].className;
      pin.style.left = inspection.x + "%";
      pin.style.top = inspection.y + "%";
      pin.textContent = SEVERITY[inspection.severity].icon;
      pin.setAttribute("aria-label", t("demo.map.pinLabel", { pest: pestName(inspection.pest), severity: severityName(inspection.severity).toLowerCase() }));
      pin.setAttribute("aria-pressed", alert && state.selectedAlertId === alert.id ? "true" : "false");
      pin.addEventListener("click", function () {
        if (alert) { selectAlert(alert.id); } else { showToast(t("demo.map.noAlert")); }
      });
      map.appendChild(pin);
    });
    byId("map-legend").textContent = t(mode === "heat" ? "demo.map.legendHeat" : "demo.map.legendPins");
  }

  function toIsoDate(date) {
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return date.getFullYear() + "-" + month + "-" + day;
  }

  function setupAlerts() {
    const severitySelect = byId("threshold-severity");
    const confidenceRange = byId("threshold-confidence");
    function saveThreshold() {
      state.thresholdSeverity = Number(severitySelect.value);
      state.thresholdConfidence = Number(confidenceRange.value);
      byId("threshold-confidence-value").textContent = confidenceRange.value;
      setMessage("threshold-msg", { key: "demo.alerts.thresholdSaved", params: {
        severity: { key: "severity." + SEVERITY[state.thresholdSeverity].key, lower: true },
        percent: confidenceRange.value
      } });
    }
    severitySelect.addEventListener("change", saveThreshold);
    confidenceRange.addEventListener("input", saveThreshold);
    byId("alerts-order").addEventListener("change", renderAlerts);
    document.querySelectorAll("input[name='map-mode']").forEach(function (radio) { radio.addEventListener("change", renderMap); });
    const today = toIsoDate(new Date());
    byId("reinspection-date").min = today;
    byId("schedule-btn").addEventListener("click", function () {
      const alert = findAlert(state.selectedAlertId);
      const value = byId("reinspection-date").value;
      let error = "";
      if (!value) { error = "demo.alerts.dateRequired"; } else if (value < today) { error = "demo.alerts.datePast"; }
      if (!setInputError("reinspection-date", error)) { return; }
      const parts = value.split("-");
      alert.reinspectionDate = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
      setMessage("reinspection-msg", { key: "demo.alerts.scheduled", params: { date: formatDate(alert.reinspectionDate) } });
      renderAlertDetail();
    });
  }

  // ---------- 4. TREATMENT ----------
  function treatablePest(pest) { return pest === "frostyPodRot" || pest === "blackPod" || pest === "coffeeRust"; }

  function renderTreatmentSelector() {
    const select = byId("treatment-inspection");
    let selectedId = state.treatmentInspectionId;
    select.innerHTML = "";
    const treatable = state.inspections.filter(function (inspection) { return inspection.severity >= 0 && treatablePest(inspection.pest); });
    treatable.forEach(function (inspection) {
      const option = document.createElement("option");
      option.value = inspection.id;
      option.textContent = pestName(inspection.pest) + " · " + severityName(inspection.severity) + " · " + formatDate(inspection.date) + " · " + plotName(inspection.plot);
      select.appendChild(option);
    });
    byId("treatment-empty").hidden = treatable.length > 0;
    if (treatable.length > 0) {
      const current = findInspection(selectedId);
      if (!current || current.severity < 0) { selectedId = treatable[treatable.length - 1].id; }
      select.value = selectedId;
      state.treatmentInspectionId = selectedId;
    }
  }

  function renderTreatment() {
    const inspection = findInspection(state.treatmentInspectionId);
    byId("treatment-content").hidden = !inspection;
    byId("treatment-log").hidden = !inspection;
    if (!inspection) { return; }
    const plan = "demo.treatment.plans." + inspection.pest;
    const level = SEVERITY[inspection.severity];
    const severityChip = byId("treatment-severity");
    severityChip.className = "severity " + level.className;
    severityChip.textContent = level.icon + " " + capitalize(t("demo.result.severityChip", { severity: severityName(inspection.severity).toLowerCase() }));
    byId("treatment-pest").textContent = pestName(inspection.pest) + " · " + cropName(inspection.crop);
    byId("treatment-priority").textContent = t(inspection.severity === 3 ? "demo.treatment.priorityHigh" : (inspection.severity === 2 ? "demo.treatment.priorityMedium" : "demo.treatment.priorityLow"));
    byId("treatment-recommendation").textContent = t(plan + ".recommendation");
    const ipm = byId("treatment-ipm");
    ipm.hidden = inspection.severity !== 1;
    ipm.innerHTML = "<strong>" + escapeHtml(t("demo.treatment.ipmTitle")) + "</strong> " + escapeHtml(t(plan + ".ipm") + " " + t("demo.treatment.ipmSuffix"));
    fillList("treatment-steps", t(plan + ".steps"));
    fillList("treatment-dosage", t("demo.treatment.dosageItems"));
    fillList("treatment-warnings", t("demo.treatment.warningItems"));
    const treatmentActions = inspection.actions.filter(function (action) { return action.origin === "treatment"; });
    fillList("treatment-status", treatmentActions.map(actionLine), t("demo.treatment.noTreatment"));
    byId("support-btn").className = inspection.severity === 3 ? "btn btn-small" : "btn btn-outline btn-small";
    byId("support-help").textContent = t(inspection.severity === 3 ? "demo.treatment.supportCritical" : "demo.treatment.supportDefault");
  }

  function logTreatment(isPending) {
    const inspection = findInspection(state.treatmentInspectionId);
    const input = byId("treatment-action");
    const text = input.value.trim();
    if (!setInputError("treatment-action", !isPending && text.length < 3 ? "demo.treatment.actionError" : "")) { return; }
    inspection.actions.push({ date: new Date(), status: isPending ? "pending" : "done", text: text || null, origin: "treatment" });
    input.value = "";
    setMessage("treatment-msg", isPending ? "demo.treatment.pendingSaved" : "demo.treatment.doneSaved");
    renderTreatment();
  }

  // Simulated in-memory chat (US36).
  function addChatMessage(sender, text) {
    const log = byId("chat-log");
    const bubble = document.createElement("div");
    bubble.className = "msg " + (sender === "farmer" ? "msg-me" : "msg-them");
    bubble.appendChild(document.createTextNode(text));
    const meta = document.createElement("small");
    meta.textContent = t(sender === "farmer" ? "demo.chat.you" : "demo.chat.technician") + " · " + window.i18n.formatTime(new Date());
    bubble.appendChild(meta);
    log.appendChild(bubble);
    log.scrollTop = log.scrollHeight;
  }

  function technicianReply(text) {
    const lower = text.toLowerCase();
    if (/cobre|copper|fungicid|dosis|dose|aplic|apply|spray/.test(lower)) { return t("demo.chat.replyDosage"); }
    if (/hoy|today|urgen|cr[ií]tic|grave|serious/.test(lower)) { return t("demo.chat.replyUrgent"); }
    return t("demo.chat.replyDefault");
  }

  function sendToTechnician(text) {
    setTimeout(function () { addChatMessage("technician", technicianReply(text)); }, 1100);
  }

  function flushPendingChat() {
    const pending = state.pendingChat.slice();
    state.pendingChat = [];
    pending.forEach(sendToTechnician);
  }

  function setupTreatment() {
    byId("treatment-inspection").addEventListener("change", function () {
      state.treatmentInspectionId = Number(this.value);
      setMessage("treatment-msg", null);
      renderTreatment();
    });
    byId("treatment-save-btn").addEventListener("click", function () { logTreatment(false); });
    byId("treatment-pending-btn").addEventListener("click", function () { logTreatment(true); });
    byId("support-btn").addEventListener("click", function () {
      byId("chat").hidden = false;
      if (!state.isChatOpen) {
        state.isChatOpen = true;
        addChatMessage("technician", t("demo.chat.greeting"));
      }
      byId("chat-input").focus();
    });
    byId("chat-form").addEventListener("submit", function (event) {
      event.preventDefault();
      const input = byId("chat-input");
      const text = input.value.trim();
      if (!text) { return; }
      addChatMessage("farmer", text);
      input.value = "";
      if (state.isOnline) {
        sendToTechnician(text);
      } else {
        state.pendingChat.push(text);
        showToast(t("demo.chat.queuedOffline"));
      }
    });
  }

  // ---------- 5. COOPERATIVE ----------
  function filteredMembers() {
    const season = byId("report-season").value;
    const crop = byId("report-crop").value;
    const pest = byId("report-pest").value;
    return MEMBERS.filter(function (member) {
      return !(season && member.season !== season) && !(crop && member.crop !== crop) && !(pest && member.pest !== pest);
    });
  }

  function memberName(member) { return t("demo.coop.memberName", { code: member.code, place: member.place }); }
  function memberPest(member) { return member.cases === 0 ? t("pests.none") : pestName(member.pest); }

  function renderCooperative() {
    const members = filteredMembers();
    let plots = 0;
    let criticalMembers = 0;
    MEMBERS.forEach(function (member) {
      plots += member.plots.length;
      if (member.severity === 3) { criticalMembers++; }
    });
    const kpis = [
      [MEMBERS.length, "demo.coop.activeMembers"],
      [plots, "demo.coop.monitoredPlots"],
      [state.alerts.length, "demo.coop.receivedAlerts"],
      [criticalMembers, "demo.coop.criticalMembers"]
    ];
    byId("kpis").innerHTML = kpis.map(function (kpi) {
      return "<div class=\"kpi\"><strong>" + kpi[0] + "</strong>" + escapeHtml(t(kpi[1])) + "</div>";
    }).join("");
    const body = document.querySelector("#members-table tbody");
    body.innerHTML = "";
    members.forEach(function (member) {
      const row = document.createElement("tr");
      row.innerHTML = "<td><button type=\"button\" class=\"link-btn\">" + escapeHtml(memberName(member)) + "</button></td>" +
        "<td>" + escapeHtml(cropName(member.crop)) + "</td><td>" + member.season + "</td>" +
        "<td>" + escapeHtml(memberPest(member)) + "</td><td>" + member.cases + "</td><td>" + severityChipHtml(member.severity) + "</td>";
      row.querySelector(".link-btn").addEventListener("click", function () { showMember(member); });
      body.appendChild(row);
    });
    if (members.length === 0) {
      body.innerHTML = "<tr><td colspan=\"6\">" + escapeHtml(t("demo.coop.noMatch")) + "</td></tr>";
    }
    if (state.selectedMember) { renderMember(state.selectedMember); }
  }

  function renderMember(member) {
    byId("member-name").textContent = memberName(member);
    byId("member-summary").textContent = t("demo.coop.summary", {
      crop: cropName(member.crop), season: member.season, cases: member.cases, pest: memberPest(member).toLowerCase()
    });
    fillList("member-plots", member.plots.map(function (plot) {
      return t("demo.coop.plotItem", { name: plot.name, hectares: plot.hectares, crop: cropName(member.crop).toLowerCase() });
    }));
  }

  function showMember(member) {
    state.selectedMember = member;
    byId("member-detail").hidden = false;
    renderMember(member);
    byId("member-detail").focus();
    scrollIntoViewIfNeeded(byId("member-detail"));
  }

  function csvCell(value) { return "\"" + String(value).replace(/"/g, "\"\"") + "\""; }

  function exportReport() {
    const members = filteredMembers();
    const rows = [t("demo.coop.csvHeader")];
    members.forEach(function (member) {
      rows.push([memberName(member), cropName(member.crop), member.season, memberPest(member), member.cases, severityName(member.severity)].map(csvCell).join(","));
    });
    const blob = new Blob(["﻿" + rows.join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = t("demo.coop.csvFileName");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setMessage("export-msg", { key: "demo.coop.exported", params: { count: members.length } });
  }

  function setupCooperative() {
    ["report-season", "report-crop", "report-pest"].forEach(function (id) {
      byId(id).addEventListener("change", function () {
        setMessage("export-msg", null);
        renderCooperative();
      });
    });
    byId("export-btn").addEventListener("click", exportReport);
  }

  // ---------- read aloud (inclusion: users with limited literacy) ----------
  function setupReadAloud() {
    byId("listen-btn").addEventListener("click", function () {
      if (!("speechSynthesis" in window)) { showToast(t("demo.result.speechUnsupported")); return; }
      const utterance = new SpeechSynthesisUtterance(
        byId("result-pest").textContent + ". " + byId("result-detail").textContent + " " + byId("result-confidence").textContent
      );
      utterance.lang = window.i18n.getSpeechLocale();
      utterance.rate = 0.9;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utterance);
    });
  }

  // ---------- start ----------
  document.addEventListener("DOMContentLoaded", function () {
    loadExampleInspections();
    renderSamples();
    const goToTab = setupTabs();
    setupConnection();
    setupCamera();
    setupPhoto();
    setupHistory();
    setupAlerts();
    setupTreatment();
    setupCooperative();
    setupReadAloud();
    byId("analyze-btn").addEventListener("click", analyzePhoto);
    byId("save-btn").addEventListener("click", saveDiagnosis);
    byId("gps-check").addEventListener("change", renderGpsText);
    byId("see-treatment-btn").addEventListener("click", function () {
      const sample = state.result;
      if (!sample || sample.confidence < INCONCLUSIVE_CONFIDENCE) { return; }
      if (!state.isSaved) { saveDiagnosis(); }
      goToTab("tab-treatment");
    });
    renderAll();
  });

  // Dynamic content is rebuilt in the new language.
  document.addEventListener("i18n:change", function () {
    if (!byId("sample-grid")) { return; }
    renderSamples();
    renderResult();
    const image = byId("viewer-image");
    if (!image.hidden && state.sample) {
      image.alt = state.sample.id === 0 ? t("demo.photo.uploadedAlt") : t("demo.photo.sampleAlt", { name: t("demo.samples." + state.sample.nameKey) });
    }
    renderAll();
  });
})();
