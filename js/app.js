(function () {
  "use strict";

  var THEME_KEY = "lt_theme_v1";
  var MISTAKES_KEY = "lt_mistakes_v1";
  var MCQ_LETTERS = ["أ", "ب", "ج", "د"];
  var AUTO_ADVANCE_MS = 10000;

  var questionById = {};
  for (var j = 0; j < QUESTIONS.length; j++) {
    questionById[QUESTIONS[j].id] = QUESTIONS[j];
  }

  var state = {
    activeTab: "bank", // "bank" | "mistakes"
    source: "all",     // "all" | "thisYear" | "pastYears"
    type: "all",       // "all" | "mcq" | "tf"
    shuffled: false,
    algoOpen: false,

    // حالة جلسة بنك الأسئلة
    queue: [],
    index: 0,
    answers: {},       // { [questionId]: { selected, isCorrect } }
    finished: false,

    // حالة أخطائي (Adaptive Spaced Repetition)
    mistakes: loadMistakes(),
    mistakeHistory: [],
    mistakeCurrentId: null,
    mistakeAnswerState: null, // null | { selected, isCorrect, masteredNow }
    confirmClear: false,

    autoTimer: null,
    autoToken: 0,
    autoTargetKey: null
  };

  // عناصر DOM
  var els = {
    topProgressBar: document.getElementById("topProgressBar"),
    themeToggle: document.getElementById("themeToggle"),
    metaThemeColor: document.getElementById("metaThemeColor"),
    tabBank: document.getElementById("tabBank"),
    tabMistakes: document.getElementById("tabMistakes"),
    mistakesBadge: document.getElementById("mistakesBadge"),

    bankSection: document.getElementById("bankSection"),
    mistakesSection: document.getElementById("mistakesSection"),

    countAll: document.getElementById("countAll"),
    countThisYear: document.getElementById("countThisYear"),
    countPastYears: document.getElementById("countPastYears"),

    shuffleBtn: document.getElementById("shuffleBtn"),
    resetBtn: document.getElementById("resetBtn"),

    algoToggle: document.getElementById("algoToggle"),
    algoBody: document.getElementById("algoBody"),
    bankStage: document.getElementById("bankStage"),

    mistakesBar: document.getElementById("mistakesBar"),
    mistakesSummary: document.getElementById("mistakesSummary"),
    clearMistakesBtn: document.getElementById("clearMistakesBtn"),
    clearMistakesLabel: document.getElementById("clearMistakesLabel"),
    mistakesStage: document.getElementById("mistakesStage")
  };

  // =========================================================
  // التخزين المحلي
  // =========================================================
  function loadMistakes() {
    try {
      var raw = localStorage.getItem(MISTAKES_KEY);
      if (!raw) return {};
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return {};
      var clean = {};
      var keys = Object.keys(parsed);
      for (var k = 0; k < keys.length; k++) {
        var id = keys[k];
        if (questionById[id]) {
          var item = parsed[id];
          clean[id] = {
            wrongCount: Math.max(1, Number(item.wrongCount) || 1),
            streak: Math.max(0, Math.min(1, Number(item.streak) || 0)),
            lastWrongAt: Number(item.lastWrongAt) || 0,
            lastSeenAt: Number(item.lastSeenAt) || 0
          };
        }
      }
      return clean;
    } catch (e) {
      return {};
    }
  }

  function saveMistakes() {
    try {
      localStorage.setItem(MISTAKES_KEY, JSON.stringify(state.mistakes));
    } catch (e) {}
  }

  function recordMistakeSilently(questionId) {
    var now = Date.now();
    var existing = state.mistakes[questionId];
    if (existing) {
      existing.wrongCount += 1;
      existing.streak = 0;
      existing.lastWrongAt = now;
      existing.lastSeenAt = now;
    } else {
      state.mistakes[questionId] = {
        wrongCount: 1,
        streak: 0,
        lastWrongAt: now,
        lastSeenAt: now
      };
    }
    saveMistakes();
    updateMistakesBadge();
  }

  // =========================================================
  // المظهر (فاتح / غامق)
  // =========================================================
  function toggleTheme() {
    var isDark = document.documentElement.getAttribute("data-theme") === "dark";
    var next = isDark ? "light" : "dark";
    if (next === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
      if (els.metaThemeColor) els.metaThemeColor.setAttribute("content", "#09090B");
    } else {
      document.documentElement.removeAttribute("data-theme");
      if (els.metaThemeColor) els.metaThemeColor.setAttribute("content", "#FFFFFF");
    }
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch (e) {}
  }

  // =========================================================
  // أدوات مساعدة
  // =========================================================
  function cancelAutoAdvance() {
    if (state.autoTimer !== null) {
      clearTimeout(state.autoTimer);
      state.autoTimer = null;
    }
    state.autoToken += 1;
    state.autoTargetKey = null;
    var existingBars = document.querySelectorAll(".card-countdown");
    for (var b = 0; b < existingBars.length; b++) {
      existingBars[b].remove();
    }
  }

  function startAutoAdvance(targetKey, onComplete) {
    cancelAutoAdvance();
    var token = state.autoToken;
    state.autoTargetKey = targetKey;
    state.autoTimer = setTimeout(function () {
      if (state.autoToken !== token) return;
      state.autoTimer = null;
      state.autoTargetKey = null;
      onComplete();
    }, AUTO_ADVANCE_MS);
  }

  function renderCountdownHtml(targetKey) {
    if (state.autoTargetKey !== targetKey) return "";
    return '<div class="card-countdown" aria-hidden="true"><div class="card-countdown__bar"></div></div>';
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatQuestionHtml(text) {
    var safe = escapeHtml(text);
    // تنسيق الأبيات الشعرية المحصورة بين «...» والتي تحتوي على شطرين
    var formatted = safe.replace(/«([^»]+)»/g, function (full, inner) {
      if (inner.indexOf(" ... ") !== -1 || inner.indexOf(" / ") !== -1) {
        var sep = inner.indexOf(" ... ") !== -1 ? " ... " : " / ";
        var parts = inner.split(sep);
        if (parts.length === 2) {
          return (
            '<span class="verse-block">' +
              '<span class="verse-hemistich">' + parts[0].trim() + '</span>' +
              '<span class="verse-hemistich">' + parts[1].trim() + '</span>' +
            '</span>'
          );
        }
      }
      return '<span class="inline-quote">«' + inner + '»</span>';
    });
    return formatted;
  }

  function shuffleArray(list) {
    var arr = list.slice();
    for (var idx = arr.length - 1; idx > 0; idx--) {
      var rand = Math.floor(Math.random() * (idx + 1));
      var tmp = arr[idx];
      arr[idx] = arr[rand];
      arr[rand] = tmp;
    }
    return arr;
  }

  function matchesSource(q, source) {
    if (source === "thisYear") return q.isThisYear === true;
    if (source === "pastYears") return q.isPastYears === true;
    return true;
  }

  function matchesType(q, type) {
    if (type === "mcq") return q.type === "mcq";
    if (type === "tf") return q.type === "tf";
    return true;
  }

  function getFilteredQuestions() {
    var list = [];
    for (var idx = 0; idx < QUESTIONS.length; idx++) {
      var q = QUESTIONS[idx];
      if (!matchesSource(q, state.source)) continue;
      if (!matchesType(q, state.type)) continue;
      list.push(q);
    }

    if (state.source === "thisYear") {
      list.sort(function (a, b) {
        return (a.thisYearOrder || 999) - (b.thisYearOrder || 999);
      });
    }

    if (state.shuffled) {
      list = shuffleArray(list);
    }
    return list;
  }

  // =========================================================
  // بناء الفلاتر وويدجت خوارزمية الإجابات
  // =========================================================
  function updateSourceCounts() {
    var total = QUESTIONS.length;
    var thisYear = 0;
    var pastYears = 0;
    for (var idx = 0; idx < QUESTIONS.length; idx++) {
      if (QUESTIONS[idx].isThisYear) thisYear++;
      if (QUESTIONS[idx].isPastYears) pastYears++;
    }
    els.countAll.textContent = total;
    els.countThisYear.textContent = thisYear;
    els.countPastYears.textContent = pastYears;
  }

  function renderAlgoWidget() {
    if (!state.algoOpen) return;

    var list = state.queue;
    var mcqCounts = [0, 0, 0, 0];
    var mcqTotal = 0;
    var tfTrue = 0;
    var tfFalse = 0;

    for (var idx = 0; idx < list.length; idx++) {
      var q = list[idx];
      if (q.type === "mcq") {
        mcqCounts[q.answer]++;
        mcqTotal++;
      } else {
        if (q.answer) tfTrue++;
        else tfFalse++;
      }
    }

    var tfTotal = tfTrue + tfFalse;
    var blocks = [];

    if (mcqTotal > 0) {
      var maxMcq = Math.max(mcqCounts[0], mcqCounts[1], mcqCounts[2], mcqCounts[3]);
      var mcqRows = "";
      for (var m = 0; m < 4; m++) {
        var pct = Math.round((mcqCounts[m] / mcqTotal) * 100);
        var isTop = mcqCounts[m] === maxMcq && maxMcq > 0;
        mcqRows +=
          '<div class="algo-row">' +
            '<span class="algo-row__label">' + MCQ_LETTERS[m] + '</span>' +
            '<div class="algo-row__track">' +
              '<div class="algo-row__fill' + (isTop ? " algo-row__fill--top" : "") + '" style="width:' + pct + '%"></div>' +
            '</div>' +
            '<span class="algo-row__val">' + pct + '%</span>' +
          '</div>';
      }
      blocks.push(
        '<div class="algo-block">' +
          '<div class="algo-block__head"><span>اختر</span><span>' + mcqTotal + '</span></div>' +
          '<div class="algo-bars">' + mcqRows + '</div>' +
        '</div>'
      );
    }

    if (tfTotal > 0) {
      var truePct = Math.round((tfTrue / tfTotal) * 100);
      var falsePct = 100 - truePct;
      blocks.push(
        '<div class="algo-block">' +
          '<div class="algo-block__head"><span>صح وخطأ</span><span>' + tfTotal + '</span></div>' +
          '<div class="algo-bars">' +
            '<div class="algo-row algo-row--tf">' +
              '<span class="algo-row__label">صح</span>' +
              '<div class="algo-row__track">' +
                '<div class="algo-row__fill algo-row__fill--true" style="width:' + truePct + '%"></div>' +
              '</div>' +
              '<span class="algo-row__val">' + truePct + '%</span>' +
            '</div>' +
            '<div class="algo-row algo-row--tf">' +
              '<span class="algo-row__label">خطأ</span>' +
              '<div class="algo-row__track">' +
                '<div class="algo-row__fill algo-row__fill--false" style="width:' + falsePct + '%"></div>' +
              '</div>' +
              '<span class="algo-row__val">' + falsePct + '%</span>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    els.algoBody.innerHTML = blocks.join("");
  }

  function updateProgressBar() {
    if (state.activeTab === "bank") {
      if (!state.queue.length) {
        els.topProgressBar.style.width = "0%";
        return;
      }
      var pct = state.finished
        ? 100
        : Math.round(((state.index + 1) / state.queue.length) * 100);
      els.topProgressBar.style.width = pct + "%";
    } else {
      var ids = Object.keys(state.mistakes);
      if (!ids.length) {
        els.topProgressBar.style.width = "0%";
        return;
      }
      var totalSteps = ids.length * 2;
      var doneSteps = 0;
      for (var k = 0; k < ids.length; k++) {
        doneSteps += state.mistakes[ids[k]].streak;
      }
      var mPct = Math.round((doneSteps / totalSteps) * 100);
      els.topProgressBar.style.width = mPct + "%";
    }
  }

  function updateMistakesBadge() {
    var count = Object.keys(state.mistakes).length;
    els.mistakesBadge.textContent = count;
    els.mistakesBadge.hidden = count === 0;
    els.mistakesSummary.textContent = count;
    els.mistakesBar.hidden = count === 0;
  }

  // =========================================================
  // جلسة بنك الأسئلة
  // =========================================================
  function rebuildBankSession() {
    cancelAutoAdvance();
    state.queue = getFilteredQuestions();
    state.index = 0;
    state.answers = {};
    state.finished = false;
    renderAlgoWidget();
    renderBankStage();
    updateProgressBar();
  }

  function getSessionScores() {
    var correct = 0;
    var wrong = 0;
    var ids = Object.keys(state.answers);
    for (var k = 0; k < ids.length; k++) {
      if (state.answers[ids[k]].isCorrect) correct++;
      else wrong++;
    }
    return { correct: correct, wrong: wrong };
  }

  function buildCorrectText(q) {
    if (q.type === "mcq") {
      return MCQ_LETTERS[q.answer] + ") " + q.options[q.answer];
    }
    return q.answer ? "صح" : "خطأ";
  }

  function renderOptionsHtml(q, answerRecord) {
    var answered = Boolean(answerRecord);
    if (q.type === "mcq") {
      var html = '<div class="options">';
      for (var idx = 0; idx < q.options.length; idx++) {
        var cls = "option-btn";
        if (answered) {
          if (idx === q.answer) cls += " is-correct";
          else if (idx === answerRecord.selected) cls += " is-wrong";
          else cls += " is-muted";
        }
        html +=
          '<button type="button" class="' + cls + '" data-choice="' + idx + '"' + (answered ? " disabled" : "") + '>' +
            '<span class="option-btn__key">' + MCQ_LETTERS[idx] + '</span>' +
            '<span class="option-btn__text">' + escapeHtml(q.options[idx]) + '</span>' +
            '<span class="option-btn__kbd">' + (idx + 1) + '</span>' +
          '</button>';
      }
      html += "</div>";
      return html;
    }

    // صح وخطأ
    var tfChoices = [
      { value: true, label: "صح", key: "1" },
      { value: false, label: "خطأ", key: "2" }
    ];
    var tfHtml = '<div class="options options--tf">';
    for (var t = 0; t < tfChoices.length; t++) {
      var ch = tfChoices[t];
      var tfCls = "option-btn";
      if (answered) {
        if (ch.value === q.answer) tfCls += " is-correct";
        else if (ch.value === answerRecord.selected) tfCls += " is-wrong";
        else tfCls += " is-muted";
      }
      tfHtml +=
        '<button type="button" class="' + tfCls + '" data-choice="' + (ch.value ? "true" : "false") + '"' + (answered ? " disabled" : "") + '>' +
          '<span class="option-btn__text">' + ch.label + '</span>' +
          '<span class="option-btn__kbd">' + ch.key + '</span>' +
        '</button>';
    }
    tfHtml += "</div>";
    return tfHtml;
  }

  function renderFeedbackHtml(q, answerRecord) {
    if (!answerRecord || answerRecord.isCorrect) return "";
    var html = '<div class="feedback feedback--wrong">';
    html += '<div class="feedback__line"><strong>الصحيح:</strong> ' + escapeHtml(buildCorrectText(q)) + "</div>";
    if (q.type === "tf" && q.answer === false && q.correction) {
      html += '<div class="feedback__line"><strong>الصواب:</strong> ' + escapeHtml(q.correction) + "</div>";
    }
    html += "</div>";
    return html;
  }

  function renderBankStage() {
    if (!state.queue.length) {
      els.bankStage.innerHTML =
        '<div class="state-card">' +
          '<h2 class="state-card__title">لا توجد أسئلة</h2>' +
          '<div class="state-card__actions">' +
            '<button type="button" class="nav-btn nav-btn--primary" id="clearFiltersBtn">عرض الكل</button>' +
          '</div>' +
        '</div>';
      var btn = document.getElementById("clearFiltersBtn");
      if (btn) {
        btn.addEventListener("click", function () {
          state.source = "all";
          state.type = "all";
          syncFilterButtons();
          rebuildBankSession();
        });
      }
      return;
    }

    if (state.finished) {
      var scores = getSessionScores();
      var mistakesCount = Object.keys(state.mistakes).length;
      els.bankStage.innerHTML =
        '<div class="state-card">' +
          '<div class="state-card__icon" aria-hidden="true">' +
            '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>' +
          '</div>' +
          '<h2 class="state-card__title">انتهت الجولة</h2>' +
          '<div class="state-card__score">' +
            '<span class="stat-ok">صح: ' + scores.correct + '</span>' +
            '<span class="stat-err">خطأ: ' + scores.wrong + '</span>' +
          '</div>' +
          '<div class="state-card__actions">' +
            '<button type="button" class="nav-btn nav-btn--primary" id="restartRoundBtn">إعادة</button>' +
            (mistakesCount > 0
              ? '<button type="button" class="nav-btn" id="goMistakesBtn">مراجعة أخطائي (' + mistakesCount + ')</button>'
              : "") +
          '</div>' +
        '</div>';

      var restartBtn = document.getElementById("restartRoundBtn");
      if (restartBtn) restartBtn.addEventListener("click", rebuildBankSession);
      var goMistakesBtn = document.getElementById("goMistakesBtn");
      if (goMistakesBtn) {
        goMistakesBtn.addEventListener("click", function () {
          switchTab("mistakes");
        });
      }
      return;
    }

    var q = state.queue[state.index];
    var answerRecord = state.answers[q.id] || null;
    var scoresNow = getSessionScores();
    var isLast = state.index === state.queue.length - 1;

    var html =
      '<article class="card">' +
        '<div class="card__meta">' +
          '<div class="card__badges">' +
            '<span class="card__counter">' + (state.index + 1) + ' / ' + state.queue.length + '</span>' +
            (q.isThisYear ? '<span class="badge badge--this-year">السنة دي</span>' : "") +
          '</div>' +
        '</div>' +
        '<h2 class="question-text">' + formatQuestionHtml(q.question) + '</h2>' +
        renderOptionsHtml(q, answerRecord) +
        renderFeedbackHtml(q, answerRecord) +
        '<div class="card__footer">' +
          '<button type="button" class="nav-btn" id="prevBtn"' + (state.index === 0 ? " disabled" : "") + '>' +
            '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>' +
            '<span>السابق</span>' +
          '</button>' +
          '<div class="session-stats">' +
            '<span class="stat-ok">' + scoresNow.correct + '</span>' +
            '<span class="stat-err">' + scoresNow.wrong + '</span>' +
          '</div>' +
          '<button type="button" class="nav-btn' + (answerRecord ? " nav-btn--primary" : "") + '" id="nextBtn">' +
            '<span>' + (isLast ? "إنهاء" : (answerRecord ? "التالي" : "تخطي")) + '</span>' +
            '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"></polyline></svg>' +
          '</button>' +
        '</div>' +
        renderCountdownHtml("bank:" + q.id) +
      '</article>';

    els.bankStage.innerHTML = html;
  }

  function handleBankAnswer(rawChoice) {
    if (state.finished || !state.queue.length) return;
    var q = state.queue[state.index];
    if (state.answers[q.id]) return;

    var selected = q.type === "mcq" ? Number(rawChoice) : rawChoice === "true";
    var isCorrect = selected === q.answer;

    state.answers[q.id] = { selected: selected, isCorrect: isCorrect };

    if (!isCorrect) {
      recordMistakeSilently(q.id);
    } else {
      startAutoAdvance("bank:" + q.id, function () {
        if (state.activeTab === "bank" && !state.finished) {
          goBankNext();
        }
      });
    }

    renderBankStage();
  }

  function goBankNext() {
    cancelAutoAdvance();
    if (!state.queue.length || state.finished) return;
    if (state.index < state.queue.length - 1) {
      state.index++;
    } else {
      state.finished = true;
    }
    renderBankStage();
    updateProgressBar();
  }

  function goBankPrev() {
    cancelAutoAdvance();
    if (!state.queue.length) return;
    if (state.finished) {
      state.finished = false;
      state.index = state.queue.length - 1;
    } else if (state.index > 0) {
      state.index--;
    } else {
      return;
    }
    renderBankStage();
    updateProgressBar();
  }

  // =========================================================
  // نظام أخطائي المتكيف (Adaptive Spaced Repetition)
  // =========================================================
  function pickNextMistakeId(excludeId) {
    var ids = Object.keys(state.mistakes);
    if (!ids.length) return null;
    if (ids.length === 1) return ids[0];

    var candidates = [];
    for (var k = 0; k < ids.length; k++) {
      if (ids[k] !== excludeId) candidates.push(ids[k]);
    }

    // الترتيب الذكي: الأكثر خطأ أولاً، ثم الأقل إتقاناً، ثم الأقدم مراجعة (لتباعد التكرار)
    candidates.sort(function (a, b) {
      var ma = state.mistakes[a];
      var mb = state.mistakes[b];
      if (mb.wrongCount !== ma.wrongCount) return mb.wrongCount - ma.wrongCount;
      if (ma.streak !== mb.streak) return ma.streak - mb.streak;
      return ma.lastSeenAt - mb.lastSeenAt;
    });

    return candidates[0];
  }

  function ensureMistakeCurrent() {
    if (state.mistakeAnswerState && state.mistakeCurrentId && questionById[state.mistakeCurrentId]) {
      return;
    }
    if (state.mistakeCurrentId && state.mistakes[state.mistakeCurrentId]) {
      return;
    }
    state.mistakeCurrentId = pickNextMistakeId(null);
    state.mistakeAnswerState = null;
  }

  function renderMistakesStage() {
    updateMistakesBadge();
    ensureMistakeCurrent();

    var ids = Object.keys(state.mistakes);
    if (!ids.length && !state.mistakeAnswerState) {
      els.mistakesStage.innerHTML =
        '<div class="state-card">' +
          '<div class="state-card__icon" aria-hidden="true">' +
            '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>' +
          '</div>' +
          '<h2 class="state-card__title">لا توجد أخطاء</h2>' +
          '<div class="state-card__actions">' +
            '<button type="button" class="nav-btn nav-btn--primary" id="backToBankBtn">بنك الأسئلة</button>' +
          '</div>' +
        '</div>';
      var backBtn = document.getElementById("backToBankBtn");
      if (backBtn) {
        backBtn.addEventListener("click", function () {
          switchTab("bank");
        });
      }
      updateProgressBar();
      return;
    }

    var currentId = state.mistakeCurrentId;
    var q = questionById[currentId];
    if (!q) return;

    var rec = state.mistakes[currentId];
    var streak = rec ? rec.streak : (state.mistakeAnswerState && state.mistakeAnswerState.masteredNow ? 2 : 0);
    var wrongCount = rec ? rec.wrongCount : (state.mistakeAnswerState ? state.mistakeAnswerState.wrongCount : 1);
    var canGoBack = state.mistakeHistory.length > 0;

    var dotsHtml =
      '<div class="mastery-dots" aria-label="الإتقان ' + streak + ' من 2">' +
        '<span class="mastery-dot' + (streak >= 1 ? " is-filled" : "") + '"></span>' +
        '<span class="mastery-dot' + (streak >= 2 ? " is-filled" : "") + '"></span>' +
      '</div>';

    var html =
      '<article class="card">' +
        '<div class="card__meta">' +
          '<div class="card__badges">' +
            '<span class="badge badge--mistake-count">×' + wrongCount + '</span>' +
            (q.isThisYear ? '<span class="badge badge--this-year">السنة دي</span>' : "") +
          '</div>' +
          dotsHtml +
        '</div>' +
        '<h2 class="question-text">' + formatQuestionHtml(q.question) + '</h2>' +
        renderOptionsHtml(q, state.mistakeAnswerState) +
        renderFeedbackHtml(q, state.mistakeAnswerState) +
        '<div class="card__footer">' +
          '<button type="button" class="nav-btn" id="mPrevBtn"' + (!canGoBack ? " disabled" : "") + '>' +
            '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>' +
            '<span>السابق</span>' +
          '</button>' +
          '<button type="button" class="nav-btn' + (state.mistakeAnswerState ? " nav-btn--primary" : "") + '" id="mNextBtn">' +
            '<span>' + (state.mistakeAnswerState ? "التالي" : "تخطي") + '</span>' +
            '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"></polyline></svg>' +
          '</button>' +
        '</div>' +
        renderCountdownHtml("mistakes:" + q.id) +
      '</article>';

    els.mistakesStage.innerHTML = html;
    updateProgressBar();
  }

  function handleMistakeAnswer(rawChoice) {
    if (!state.mistakeCurrentId || state.mistakeAnswerState) return;
    var q = questionById[state.mistakeCurrentId];
    var rec = state.mistakes[state.mistakeCurrentId];
    if (!q || !rec) return;

    var selected = q.type === "mcq" ? Number(rawChoice) : rawChoice === "true";
    var isCorrect = selected === q.answer;
    var now = Date.now();
    var masteredNow = false;

    var prevWrongCount = rec.wrongCount;

    if (isCorrect) {
      rec.streak += 1;
      rec.lastSeenAt = now;
      if (rec.streak >= 2) {
        masteredNow = true;
        delete state.mistakes[q.id];
      }
    } else {
      rec.wrongCount += 1;
      prevWrongCount = rec.wrongCount;
      rec.streak = 0;
      rec.lastWrongAt = now;
      rec.lastSeenAt = now;
    }

    saveMistakes();
    state.mistakeAnswerState = {
      selected: selected,
      isCorrect: isCorrect,
      masteredNow: masteredNow,
      wrongCount: prevWrongCount
    };

    if (isCorrect) {
      startAutoAdvance("mistakes:" + q.id, function () {
        if (state.activeTab === "mistakes") {
          goMistakeNext();
        }
      });
    }

    renderMistakesStage();
  }

  function goMistakeNext() {
    cancelAutoAdvance();
    var prevId = state.mistakeCurrentId;
    if (prevId && state.mistakes[prevId]) {
      state.mistakes[prevId].lastSeenAt = Date.now();
      saveMistakes();
      if (state.mistakeHistory[state.mistakeHistory.length - 1] !== prevId) {
        state.mistakeHistory.push(prevId);
        if (state.mistakeHistory.length > 30) state.mistakeHistory.shift();
      }
    }

    state.mistakeAnswerState = null;
    state.mistakeCurrentId = pickNextMistakeId(prevId);
    renderMistakesStage();
  }

  function goMistakePrev() {
    cancelAutoAdvance();
    while (state.mistakeHistory.length > 0) {
      var prevId = state.mistakeHistory.pop();
      if (state.mistakes[prevId] && prevId !== state.mistakeCurrentId) {
        state.mistakeCurrentId = prevId;
        state.mistakeAnswerState = null;
        renderMistakesStage();
        return;
      }
    }
  }

  function resetClearConfirm() {
    state.confirmClear = false;
    els.clearMistakesBtn.classList.remove("is-confirming");
    els.clearMistakesLabel.textContent = "مسح السجل";
  }

  // =========================================================
  // التبديل بين التبويبات ومزامنة الفلاتر
  // =========================================================
  function switchTab(tab) {
    if (state.activeTab === tab) return;
    cancelAutoAdvance();
    resetClearConfirm();
    state.activeTab = tab;

    var isBank = tab === "bank";
    els.tabBank.classList.toggle("is-active", isBank);
    els.tabBank.setAttribute("aria-selected", isBank ? "true" : "false");
    els.tabMistakes.classList.toggle("is-active", !isBank);
    els.tabMistakes.setAttribute("aria-selected", !isBank ? "true" : "false");

    els.bankSection.hidden = !isBank;
    els.mistakesSection.hidden = isBank;

    if (isBank) {
      renderBankStage();
    } else {
      state.mistakeAnswerState = null;
      ensureMistakeCurrent();
      renderMistakesStage();
    }
    updateProgressBar();
  }

  function syncFilterButtons() {
    var sourceBtns = document.querySelectorAll("[data-source]");
    for (var s = 0; s < sourceBtns.length; s++) {
      sourceBtns[s].classList.toggle("is-active", sourceBtns[s].getAttribute("data-source") === state.source);
    }
    var typeBtns = document.querySelectorAll("[data-type]");
    for (var t = 0; t < typeBtns.length; t++) {
      typeBtns[t].classList.toggle("is-active", typeBtns[t].getAttribute("data-type") === state.type);
    }
    els.shuffleBtn.classList.toggle("is-active", state.shuffled);
    els.shuffleBtn.setAttribute("aria-pressed", state.shuffled ? "true" : "false");
  }

  // =========================================================
  // ربط الأحداث
  // =========================================================
  els.themeToggle.addEventListener("click", toggleTheme);

  els.tabBank.addEventListener("click", function () {
    switchTab("bank");
  });
  els.tabMistakes.addEventListener("click", function () {
    switchTab("mistakes");
  });

  document.addEventListener("click", function (e) {
    var sourceBtn = e.target.closest("[data-source]");
    if (sourceBtn) {
      var nextSource = sourceBtn.getAttribute("data-source");
      if (nextSource !== state.source) {
        state.source = nextSource;
        syncFilterButtons();
        rebuildBankSession();
      }
      return;
    }

    var typeBtn = e.target.closest("[data-type]");
    if (typeBtn) {
      var nextType = typeBtn.getAttribute("data-type");
      if (nextType !== state.type) {
        state.type = nextType;
        syncFilterButtons();
        rebuildBankSession();
      }
      return;
    }
  });

  els.shuffleBtn.addEventListener("click", function () {
    state.shuffled = !state.shuffled;
    syncFilterButtons();
    rebuildBankSession();
  });

  els.resetBtn.addEventListener("click", function () {
    rebuildBankSession();
  });

  els.algoToggle.addEventListener("click", function () {
    state.algoOpen = !state.algoOpen;
    els.algoToggle.setAttribute("aria-expanded", state.algoOpen ? "true" : "false");
    els.algoBody.hidden = !state.algoOpen;
    if (state.algoOpen) renderAlgoWidget();
  });

  els.bankStage.addEventListener("click", function (e) {
    var choiceBtn = e.target.closest("[data-choice]");
    if (choiceBtn && !choiceBtn.disabled) {
      handleBankAnswer(choiceBtn.getAttribute("data-choice"));
      return;
    }
    if (e.target.closest("#nextBtn")) {
      goBankNext();
      return;
    }
    if (e.target.closest("#prevBtn")) {
      goBankPrev();
      return;
    }
  });

  els.mistakesStage.addEventListener("click", function (e) {
    var choiceBtn = e.target.closest("[data-choice]");
    if (choiceBtn && !choiceBtn.disabled) {
      handleMistakeAnswer(choiceBtn.getAttribute("data-choice"));
      return;
    }
    if (e.target.closest("#mNextBtn")) {
      goMistakeNext();
      return;
    }
    if (e.target.closest("#mPrevBtn")) {
      goMistakePrev();
      return;
    }
  });

  els.clearMistakesBtn.addEventListener("click", function () {
    if (!state.confirmClear) {
      state.confirmClear = true;
      els.clearMistakesBtn.classList.add("is-confirming");
      els.clearMistakesLabel.textContent = "تأكيد المسح";
      return;
    }
    cancelAutoAdvance();
    state.mistakes = {};
    state.mistakeHistory = [];
    state.mistakeCurrentId = null;
    state.mistakeAnswerState = null;
    saveMistakes();
    resetClearConfirm();
    renderMistakesStage();
  });

  // اختصارات الكيبورد (تدعم تخطيط لوحة المفاتيح العربي والإنجليزي)
  document.addEventListener("keydown", function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var tag = e.target && e.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

    // T لتبديل المظهر
    if (e.code === "KeyT" || e.key === "t" || e.key === "T") {
      e.preventDefault();
      toggleTheme();
      return;
    }

    // Space أو Enter أو ArrowLeft: التالي / تخطي
    if (
      e.code === "Space" || e.key === " " ||
      e.code === "Enter" || e.key === "Enter" ||
      e.code === "ArrowLeft" || e.key === "ArrowLeft"
    ) {
      if (e.code === "Space" || e.key === " " || e.code === "ArrowLeft" || e.key === "ArrowLeft") {
        e.preventDefault();
      } else if (
        tag === "BUTTON" &&
        !e.target.disabled &&
        e.target.closest(".controls, .tabs, .header, .algo-widget, .mistakes-bar")
      ) {
        return;
      } else {
        e.preventDefault();
      }

      if (state.activeTab === "bank") {
        if (state.finished) rebuildBankSession();
        else goBankNext();
      } else {
        if (state.mistakeCurrentId) goMistakeNext();
      }
      return;
    }

    // ArrowRight أو Backspace: السابق
    if (e.code === "ArrowRight" || e.key === "ArrowRight" || e.code === "Backspace" || e.key === "Backspace") {
      e.preventDefault();
      if (state.activeTab === "bank") goBankPrev();
      else goMistakePrev();
      return;
    }

    // 1..4 لاختيار الإجابة
    var digit = null;
    if (e.code === "Digit1" || e.code === "Numpad1" || e.key === "1" || e.key === "١") digit = 1;
    else if (e.code === "Digit2" || e.code === "Numpad2" || e.key === "2" || e.key === "٢") digit = 2;
    else if (e.code === "Digit3" || e.code === "Numpad3" || e.key === "3" || e.key === "٣") digit = 3;
    else if (e.code === "Digit4" || e.code === "Numpad4" || e.key === "4" || e.key === "٤") digit = 4;

    if (digit !== null) {
      var activeQ = null;
      if (state.activeTab === "bank") {
        if (!state.finished && state.queue.length) activeQ = state.queue[state.index];
      } else if (state.mistakeCurrentId) {
        activeQ = questionById[state.mistakeCurrentId];
      }

      if (!activeQ) return;

      if (activeQ.type === "mcq") {
        e.preventDefault();
        var idx = String(digit - 1);
        if (state.activeTab === "bank") handleBankAnswer(idx);
        else handleMistakeAnswer(idx);
      } else if (activeQ.type === "tf" && (digit === 1 || digit === 2)) {
        e.preventDefault();
        var tfVal = digit === 1 ? "true" : "false";
        if (state.activeTab === "bank") handleBankAnswer(tfVal);
        else handleMistakeAnswer(tfVal);
      }
    }
  });

  // =========================================================
  // التشغيل الفوري
  // =========================================================
  updateSourceCounts();
  updateMistakesBadge();
  syncFilterButtons();
  rebuildBankSession();
})();
