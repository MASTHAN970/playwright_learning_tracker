(function () {
  const STORAGE_KEY = "automation-syllabus-tracker-v2";
  const curriculum = window.PLAYWRIGHT_CURRICULUM || [];

  const el = {
    startDate: document.getElementById("startDate"),
    dateLine: document.getElementById("dateLine"),
    dayLabel: document.getElementById("dayLabel"),
    todayFocus: document.getElementById("todayFocus"),
    todayTasks: document.getElementById("todayTasks"),
    todayLinks: document.getElementById("todayLinks"),
    tomorrowPreview: document.getElementById("tomorrowPreview"),
    tomorrowDayPill: document.getElementById("tomorrowDayPill"),
    ringProgress: document.getElementById("ringProgress"),
    pctText: document.getElementById("pctText"),
    streakLine: document.getElementById("streakLine"),
    btnCompleteDay: document.getElementById("btnCompleteDay"),
    dayGrid: document.getElementById("dayGrid"),
    btnExport: document.getElementById("btnExport"),
    btnImport: document.getElementById("btnImport"),
    importFile: document.getElementById("importFile"),
    btnReset: document.getElementById("btnReset"),
    btnNotify: document.getElementById("btnNotify"),
    hero: document.querySelector(".hero"),
  };

  /** @returns {{ startDate: string, taskState: Record<string, boolean[]>, daysDone: Record<string, boolean>, notifyEnabled?: boolean }} */
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return { ...defaultState(), ...parsed, taskState: parsed.taskState || {}, daysDone: parsed.daysDone || {} };
    } catch {
      return defaultState();
    }
  }

  function defaultState() {
    const today = formatLocalDate(new Date());
    return {
      startDate: today,
      taskState: {},
      daysDone: {},
      notifyEnabled: false,
    };
  }

  function saveState(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function formatLocalDate(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function parseISODate(s) {
    const [y, m, d] = s.split("-").map(Number);
    return new Date(y, m - 1, d);
  }

  /** Inclusive day index from course start: 1 = first day. */
  function calendarDayIndex(startStr, todayStr) {
    const start = parseISODate(startStr);
    const today = parseISODate(todayStr);
    const diffMs = today - start;
    const diffDays = Math.floor(diffMs / 86400000);
    return diffDays + 1;
  }

  /** @returns {number | null} Active lesson day (1–28), or null if before start / after course window. */
  function getCurrentDayNumber(state) {
    const todayStr = formatLocalDate(new Date());
    const idx = calendarDayIndex(state.startDate, todayStr);
    if (idx < 1 || idx > curriculum.length) return null;
    return idx;
  }

  function isCourseComplete(state) {
    const todayStr = formatLocalDate(new Date());
    const idx = calendarDayIndex(state.startDate, todayStr);
    return idx > curriculum.length;
  }

  function streakDays(state) {
    let streak = 0;
    for (let i = 0; i < 120; i++) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const s = formatLocalDate(d);
      const dayNum = calendarDayIndex(state.startDate, s);
      if (dayNum < 1) break;
      if (dayNum > curriculum.length) continue;
      const key = String(dayNum);
      if (state.daysDone[key]) streak++;
      else break;
    }
    return streak;
  }

  function ensureTaskArray(dayNum, len, state) {
    const key = String(dayNum);
    if (!state.taskState[key] || state.taskState[key].length !== len) {
      state.taskState[key] = new Array(len).fill(false);
    }
  }

  function allTasksChecked(dayNum, state) {
    const day = curriculum[dayNum - 1];
    if (!day) return false;
    ensureTaskArray(dayNum, day.tasks.length, state);
    return state.taskState[String(dayNum)].every(Boolean);
  }

  function daysUntilStart(state) {
    const todayStr = formatLocalDate(new Date());
    const idx = calendarDayIndex(state.startDate, todayStr);
    return 1 - idx;
  }

  function render() {
    const state = loadState();
    el.startDate.value = state.startDate;

    const todayStr = formatLocalDate(new Date());
    const todayPretty = new Date().toLocaleDateString(undefined, {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });

    const rawIndex = calendarDayIndex(state.startDate, todayStr);
    if (rawIndex < 1) {
      const wait = daysUntilStart(state);
      el.dateLine.textContent = todayPretty;
      el.dayLabel.textContent =
        wait === 1
          ? "Your course starts tomorrow — preview Lesson 1 below."
          : `Course starts in ${wait} days. Here’s a preview of Lesson 1.`;
      el.todayFocus.textContent = curriculum[0].focus;
      el.btnCompleteDay.style.display = "inline-flex";
      el.tomorrowPreview.textContent = `${curriculum[1].title} — ${curriculum[1].focus}`;
      el.tomorrowDayPill.textContent =
        curriculum.length > 1 ? "Next: Lesson 2 (when you begin)" : "Next lesson when you begin";
      el.todayTasks.innerHTML = "";
      curriculum[0].tasks.forEach((text, i) => {
        const li = document.createElement("li");
        const cb = document.createElement("input");
        cb.type = "checkbox";
        cb.disabled = true;
        const label = document.createElement("label");
        label.textContent = text;
        li.appendChild(cb);
        li.appendChild(label);
        el.todayTasks.appendChild(li);
      });
      fillLinks(curriculum[0]);
      const doneCount = Object.keys(state.daysDone).filter((k) => state.daysDone[k]).length;
      setRing(doneCount, curriculum.length);
      el.streakLine.textContent =
        "Set your course start date above, or wait until day one — your progress will unlock on the start date.";
      renderGrid(state);
      el.btnCompleteDay.disabled = true;
      el.btnCompleteDay.textContent = "Unlocks on start date";
      el.btnCompleteDay.onclick = null;
      injectRingGradient();
      return;
    }

    el.btnCompleteDay.disabled = false;
    el.btnCompleteDay.textContent = "Mark this lesson done";

    if (isCourseComplete(state)) {
      el.dateLine.textContent = todayPretty;
      el.dayLabel.textContent = `Course complete — you finished all ${curriculum.length} lessons.`;
      el.todayFocus.textContent =
        "Amazing work. Keep building real tests, skim the docs when you forget a detail, and teach someone else — that locks it in.";
      el.todayTasks.innerHTML = "";
      el.btnCompleteDay.style.display = "none";
      el.tomorrowPreview.textContent =
        "Pick a real repo at work or a GitHub sample app and own the test suite — you’re past the tutorial trail.";
      el.tomorrowDayPill.textContent = "Beyond the syllabus";
      const doneTotal = Object.keys(state.daysDone).filter((k) => state.daysDone[k]).length;
      setRing(doneTotal, curriculum.length);
      renderGrid(state);
      el.streakLine.textContent = `Streak: ${streakDays(state)} calendar day(s) with a completed lesson.`;
      el.todayLinks.hidden = true;
      el.todayLinks.innerHTML = "";
      injectRingGradient();
      return;
    }

    const currentDay = getCurrentDayNumber(state);
    if (currentDay === null) return;
    const dayData = curriculum[currentDay - 1];

    el.dateLine.textContent = todayPretty;
    el.dayLabel.textContent = `Lesson ${currentDay} of ${curriculum.length} · Phase ${dayData.phase}: ${dayData.phaseTitle} · ${dayData.title}`;
    el.todayFocus.textContent = dayData.focus;
    el.btnCompleteDay.style.display = "inline-flex";

    ensureTaskArray(currentDay, dayData.tasks.length, state);

    el.todayTasks.innerHTML = "";
    dayData.tasks.forEach((text, i) => {
      const li = document.createElement("li");
      const checked = state.taskState[String(currentDay)][i];
      if (checked) li.classList.add("done");

      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.id = `task-${currentDay}-${i}`;
      cb.checked = checked;
      cb.addEventListener("change", () => {
        const st = loadState();
        ensureTaskArray(currentDay, dayData.tasks.length, st);
        st.taskState[String(currentDay)][i] = cb.checked;
        saveState(st);
        render();
        maybeNotifyDaily(st, currentDay);
      });

      const label = document.createElement("label");
      label.htmlFor = cb.id;
      label.textContent = text;

      li.appendChild(cb);
      li.appendChild(label);
      el.todayTasks.appendChild(li);
    });

    fillLinks(dayData);

    const nextNum = currentDay + 1;
    if (nextNum <= curriculum.length) {
      const nd = curriculum[nextNum - 1];
      el.tomorrowPreview.textContent = `${nd.title} — ${nd.focus}`;
      el.tomorrowDayPill.textContent = `Next: Lesson ${nextNum}`;
    } else {
      el.tomorrowPreview.textContent =
        "This is your last scheduled lesson. Finish strong, then apply everything on a real codebase.";
      el.tomorrowDayPill.textContent = "End of syllabus";
    }

    const doneCount = Object.keys(state.daysDone).filter((k) => state.daysDone[k]).length;
    setRing(doneCount, curriculum.length);
    el.streakLine.textContent = `Streak: ${streakDays(state)} calendar day(s) · ${doneCount}/${curriculum.length} lessons marked done overall.`;

    renderGrid(state);

    el.btnCompleteDay.onclick = () => {
      const st = loadState();
      if (!allTasksChecked(currentDay, st)) {
        if (!window.confirm("Not all checkboxes are ticked yet. Mark today complete anyway?")) return;
      }
      st.daysDone[String(currentDay)] = true;
      saveState(st);
      burstConfetti();
      el.hero.classList.remove("celebrate");
      void el.hero.offsetWidth;
      el.hero.classList.add("celebrate");
      render();
    };

    injectRingGradient();
    maybeNotifyDaily(loadState(), currentDay);
  }

  function fillLinks(dayData) {
    el.todayLinks.innerHTML = "";
    el.todayLinks.hidden = true;
    (dayData.links || []).forEach((link) => {
      const a = document.createElement("a");
      a.href = link.href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = link.label;
      el.todayLinks.appendChild(a);
    });
    if (el.todayLinks.children.length) el.todayLinks.hidden = false;
  }

  function setRing(done, total) {
    const circumference = 2 * Math.PI * 52;
    const pct = total === 0 ? 0 : done / total;
    const offset = circumference * (1 - pct);
    el.ringProgress.style.strokeDashoffset = String(offset);
    el.pctText.textContent = `${Math.round(pct * 100)}%`;
  }

  function injectRingGradient() {
    if (document.getElementById("ringGradDef")) return;
    const svg = el.ringProgress.closest("svg");
    const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
    defs.innerHTML = `
      <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#34d399"/>
        <stop offset="100%" style="stop-color:#2dd4bf"/>
      </linearGradient>
    `;
    defs.id = "ringGradDef";
    svg.insertBefore(defs, svg.firstChild);
  }

  function renderGrid(state) {
    el.dayGrid.innerHTML = "";
    const todayStr = formatLocalDate(new Date());
    const idx = calendarDayIndex(state.startDate, todayStr);
    const complete = isCourseComplete(state);
    const todayNum = complete ? null : getCurrentDayNumber(state);

    curriculum.forEach((_, i) => {
      const num = i + 1;
      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = "day-cell";
      cell.textContent = String(num);
      cell.title = `Phase ${curriculum[i].phase}: ${curriculum[i].title}`;

      const isFuture = !complete && idx >= 1 && num > idx;
      const isPastMissed =
        !complete && todayNum !== null && num < todayNum && !state.daysDone[String(num)];

      if (todayNum !== null && num === todayNum) cell.classList.add("today");
      if (state.daysDone[String(num)]) cell.classList.add("done");
      if (isFuture) cell.classList.add("future");
      if (isPastMissed) cell.classList.add("past-not-done");

      cell.addEventListener("click", () => {
        const c = curriculum[i];
        alert(`Lesson ${num} · Phase ${c.phase}\n${c.title}\n\n${c.focus}`);
      });

      el.dayGrid.appendChild(cell);
    });
  }

  function burstConfetti() {
    const old = document.querySelector(".confetti");
    if (old) old.remove();
    const wrap = document.createElement("div");
    wrap.className = "confetti";
    const colors = ["#6ee7b7", "#a78bfa", "#fbbf24", "#fb7185", "#38bdf8"];
    for (let i = 0; i < 48; i++) {
      const s = document.createElement("span");
      s.style.setProperty("--x", `${Math.random() * 100}%`);
      s.style.setProperty("--d", `${Math.random() * 0.4}s`);
      s.style.setProperty("--c", colors[i % colors.length]);
      wrap.appendChild(s);
    }
    document.body.appendChild(wrap);
    setTimeout(() => wrap.remove(), 2500);
  }

  el.startDate.addEventListener("change", () => {
    const st = loadState();
    st.startDate = el.startDate.value;
    saveState(st);
    render();
  });

  el.btnExport.addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(loadState(), null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `playwright-tracker-backup-${formatLocalDate(new Date())}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  });

  el.btnImport.addEventListener("click", () => el.importFile.click());
  el.importFile.addEventListener("change", () => {
    const file = el.importFile.files && el.importFile.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result));
        if (typeof data.startDate !== "string") throw new Error("Invalid backup");
        saveState({ ...defaultState(), ...data });
        render();
        alert("Backup imported successfully.");
      } catch {
        alert("Could not import that file.");
      }
      el.importFile.value = "";
    };
    reader.readAsText(file);
  });

  el.btnReset.addEventListener("click", () => {
    if (!window.confirm("Clear all progress and start fresh?")) return;
    localStorage.removeItem(STORAGE_KEY);
    render();
  });

  el.btnNotify.addEventListener("click", async () => {
    if (!("Notification" in window)) {
      alert("Browser notifications are not supported here. Open this file via a local server or use a modern browser.");
      return;
    }
    const permission = await Notification.requestPermission();
    const st = loadState();
    st.notifyEnabled = permission === "granted";
    saveState(st);
    if (permission === "granted") {
      new Notification("Playwright tracker", {
        body: "Reminders enabled. You'll get a nudge when you open this page on a new study day.",
        icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect fill='%2334d399' width='32' height='32' rx='8'/%3E%3Cpath fill='%23042f2e' d='M10 10h12v2H10zm0 5h12v2H10zm0 5h8v2h-8z'/%3E%3C/svg%3E",
      });
      el.btnNotify.textContent = "Reminders on";
      el.btnNotify.disabled = true;
    } else {
      alert("Notifications blocked. You can enable them in the browser site settings.");
    }
  });

  /** Optional ping when a new calendar day begins and today's lesson isn't done */
  function maybeNotifyDaily(state, currentDay) {
    if (!state.notifyEnabled || !("Notification" in window) || Notification.permission !== "granted") return;
    const key = "lastNotifyDate";
    const todayStr = formatLocalDate(new Date());
    const last = localStorage.getItem(key);
    if (last === todayStr) return;
    if (state.daysDone[String(currentDay)]) {
      localStorage.setItem(key, todayStr);
      return;
    }
    const dayData = curriculum[currentDay - 1];
    new Notification(`Lesson ${currentDay} · Phase ${dayData.phase}: ${dayData.title}`, {
      body: dayData.focus,
      tag: "playwright-daily",
    });
    localStorage.setItem(key, todayStr);
  }

  render();

  const st0 = loadState();
  if (st0.notifyEnabled && Notification.permission === "granted") {
    el.btnNotify.textContent = "Reminders on";
    el.btnNotify.disabled = true;
  }
})();
