(() => {
  "use strict";

  const data = window.QUIZ_DATA;
  const config = window.QUIZ_CONFIG;
  if (!data || !config) {
    document.body.innerHTML = '<main style="padding:30px">题库数据加载失败，请确认 data/questions.js 存在。</main>';
    return;
  }

  const $ = id => document.getElementById(id);
  const key = name => `${config.storagePrefix}:${name}`;
  const read = (name, fallback) => {
    try {
      const value = localStorage.getItem(key(name));
      return value === null ? fallback : JSON.parse(value);
    } catch (_) { return fallback; }
  };
  const write = (name, value) => localStorage.setItem(key(name), JSON.stringify(value));
  const escapeText = value => String(value || "");
  const questions = data.questions;
  const byId = new Map(questions.map(question => [question.id, question]));
  const documents = new Map(data.documents.map(document => [document.id, document]));

  const state = {
    statuses: read("statuses", {}),
    favorites: read("favorites", {}),
    notes: read("notes", {}),
    settings: read("settings", {fontSize: 18, lineHeight: 1.72, theme: "light"}),
    last: read("last", null),
    current: null,
    selected: new Set(),
    revealed: false,
    filter: "all",
    searchIndex: -1
  };

  const originLabels = {
    supplemental: "补充答案",
    source: "原文答案",
    corrected: "原答案已校正"
  };

  function saveLearning() {
    write("statuses", state.statuses);
    write("favorites", state.favorites);
    write("notes", state.notes);
    updateProgress();
  }

  function applySettings() {
    document.documentElement.style.setProperty("--reader-size", `${state.settings.fontSize}px`);
    document.documentElement.style.setProperty("--reader-line", state.settings.lineHeight);
    document.body.classList.toggle("dark", state.settings.theme === "dark");
    $("fontSize").value = state.settings.fontSize;
    $("lineHeight").value = state.settings.lineHeight;
    $("fontOutput").value = `${state.settings.fontSize}px`;
    $("lineOutput").value = Number(state.settings.lineHeight).toFixed(2);
  }

  function groupsForOutline() {
    const groups = [];
    for (const document of data.documents) {
      const sourceQuestions = questions.filter(question => {
        const same = question.source.file === document.source;
        if (!same) return false;
        if (state.filter === "favorite") return Boolean(state.favorites[question.id]);
        if (state.filter === "review") return state.statuses[question.id] === "review";
        return true;
      });
      if (!sourceQuestions.length) continue;
      const sections = [];
      for (const question of sourceQuestions) {
        let section = sections.find(item => item.name === question.section);
        if (!section) {
          section = {name: question.section, questions: []};
          sections.push(section);
        }
        section.questions.push(question);
      }
      groups.push({document, sections, questions: sourceQuestions});
    }
    return groups;
  }

  function buildOutline() {
    const outline = $("outline");
    outline.replaceChildren();
    const groups = groupsForOutline();
    if (!groups.length) {
      const empty = document.createElement("p");
      empty.className = "muted";
      empty.textContent = state.filter === "favorite" ? "还没有收藏题目。" : "目前没有待复习题目。";
      outline.append(empty);
      return;
    }
    groups.forEach(group => {
      const doc = document.createElement("section");
      doc.className = "doc-group";
      doc.dataset.doc = group.document.id;
      const docButton = document.createElement("button");
      docButton.className = "doc-toggle";
      docButton.innerHTML = '<span class="caret">›</span>';
      const title = document.createElement("span");
      title.textContent = group.document.title;
      const count = document.createElement("span");
      count.className = "count";
      count.textContent = group.questions.length;
      docButton.append(title, count);
      docButton.addEventListener("click", () => doc.classList.toggle("open"));
      const sectionList = document.createElement("div");
      sectionList.className = "section-list";

      group.sections.forEach(groupSection => {
        const section = document.createElement("section");
        section.className = "section-group";
        const sectionButton = document.createElement("button");
        sectionButton.className = "section-toggle";
        sectionButton.innerHTML = '<span class="caret">›</span>';
        const sectionName = document.createElement("span");
        sectionName.textContent = groupSection.name;
        const sectionCount = document.createElement("span");
        sectionCount.className = "count";
        sectionCount.textContent = groupSection.questions.length;
        sectionButton.append(sectionName, sectionCount);
        sectionButton.addEventListener("click", () => section.classList.toggle("open"));
        const questionList = document.createElement("div");
        questionList.className = "question-list";
        groupSection.questions.forEach((question, index) => {
          const link = document.createElement("button");
          link.className = "question-link";
          link.dataset.questionId = question.id;
          link.title = question.title;
          link.textContent = `${index + 1}. ${question.title}`;
          if (state.statuses[question.id]) link.classList.add(state.statuses[question.id]);
          if (state.favorites[question.id]) link.classList.add("favorite");
          if (state.current && state.current.id === question.id) link.classList.add("active");
          link.addEventListener("click", () => navigate(question));
          questionList.append(link);
        });
        section.append(sectionButton, questionList);
        sectionList.append(section);
      });
      doc.append(docButton, sectionList);
      outline.append(doc);
    });
    expandCurrentOutline();
  }

  function expandCurrentOutline() {
    if (!state.current) return;
    const link = document.querySelector(`[data-question-id="${state.current.id}"]`);
    if (!link) return;
    link.classList.add("active");
    const section = link.closest(".section-group");
    const doc = link.closest(".doc-group");
    if (section) section.classList.add("open");
    if (doc) doc.classList.add("open");
    link.scrollIntoView({block: "nearest"});
  }

  function renderTopics() {
    const counts = new Map();
    questions.forEach(question => counts.set(question.topic, (counts.get(question.topic) || 0) + 1));
    const container = $("topicCards");
    container.replaceChildren();
    counts.forEach((count, topic) => {
      const first = questions.find(question => question.topic === topic);
      const button = document.createElement("button");
      button.className = "topic-card";
      const strong = document.createElement("strong");
      strong.textContent = topic;
      const small = document.createElement("small");
      small.textContent = `${count} 道题`;
      button.append(strong, small);
      button.addEventListener("click", () => navigate(first));
      container.append(button);
    });
  }

  function updateProgress() {
    const mastered = Object.values(state.statuses).filter(status => status === "mastered").length;
    $("progressText").textContent = `${mastered} / ${questions.length}`;
    $("progressBar").style.width = `${mastered / questions.length * 100}%`;
    $("headerMeta").textContent = `${questions.length} 题 · 已掌握 ${mastered}`;
  }

  function closeSidebar() {
    $("sidebar").classList.remove("visible");
    $("scrim").hidden = true;
  }

  function openSidebar() {
    $("sidebar").classList.add("visible");
    $("scrim").hidden = false;
  }

  function navigate(question, replace = false) {
    if (!question) return;
    if (replace) history.replaceState(null, "", question.route);
    else location.hash = question.route.slice(1);
    renderQuestion(question);
    closeSidebar();
  }

  function renderQuestion(question) {
    state.current = question;
    state.selected = new Set();
    state.revealed = false;
    $("welcome").hidden = true;
    $("questionView").hidden = false;
    $("answerPanel").hidden = true;
    $("selfCheck").hidden = true;
    $("gradeResult").textContent = "";
    $("gradeResult").className = "grade-result";
    $("breadcrumbs").textContent = `${question.topic} / ${question.section}`;
    const index = questions.indexOf(question);
    $("questionIndex").textContent = `QUESTION ${String(index + 1).padStart(3, "0")} / ${questions.length}`;
    $("questionTitle").textContent = question.title;
    $("questionStem").textContent = question.stem;
    $("favoriteButton").classList.toggle("active", Boolean(state.favorites[question.id]));
    $("favoriteButton").textContent = state.favorites[question.id] ? "★" : "☆";
    $("selfNoteWrap").hidden = question.grading.mode !== "self";
    $("selfNote").value = state.notes[question.id] || "";
    $("submitButton").hidden = question.grading.mode !== "choice";
    $("revealButton").hidden = false;

    const choices = $("choices");
    choices.replaceChildren();
    question.choices.forEach(choice => {
      const button = document.createElement("button");
      button.className = "choice";
      button.dataset.key = choice.key;
      const choiceKey = document.createElement("span");
      choiceKey.className = "choice-key";
      choiceKey.textContent = choice.key;
      const text = document.createElement("span");
      text.textContent = choice.text;
      button.append(choiceKey, text);
      button.addEventListener("click", () => selectChoice(question, choice.key, button));
      choices.append(button);
    });

    $("answerText").textContent = question.answer.display;
    $("originBadge").textContent = originLabels[question.answer.origin] || question.answer.origin;
    $("explanationText").textContent = question.explanation;
    $("explanationBlock").hidden = !question.explanation;
    $("relatedText").textContent = question.related;
    $("relatedBlock").hidden = !question.related;
    $("warningBlock").textContent = question.parseWarnings.length
      ? `题面核对提示：${question.parseWarnings.join("；")}`
      : "";
    $("warningBlock").hidden = !question.parseWarnings.length;
    $("sourceLink").textContent = question.source.file;
    const canOpenLocalSource = location.protocol === "file:" || ["127.0.0.1", "localhost"].includes(location.hostname);
    if (canOpenLocalSource) {
      $("sourceLink").href = `../../笔试知识点自测pdf/${encodeURIComponent(question.source.file)}`;
      $("sourceLink").title = "打开本地来源 PDF";
    } else {
      $("sourceLink").removeAttribute("href");
      $("sourceLink").removeAttribute("target");
      $("sourceLink").title = "原始 PDF 未公开，仅显示来源信息";
    }
    $("pageLabel").textContent = `PDF 第 ${question.source.page} 页`;
    $("prevButton").disabled = index === 0;
    $("nextButton").disabled = index === questions.length - 1;
    updateSelfCheck();
    state.last = {id: question.id, scrollY: 0};
    write("last", state.last);
    buildOutline();
    window.scrollTo({top: 0, behavior: "smooth"});
  }

  function selectChoice(question, choiceKey, button) {
    if (state.revealed) return;
    const multi = question.grading.accepted.length > 1;
    if (!multi) {
      state.selected.clear();
      document.querySelectorAll(".choice").forEach(item => item.classList.remove("selected"));
    }
    if (state.selected.has(choiceKey)) {
      state.selected.delete(choiceKey);
      button.classList.remove("selected");
    } else {
      state.selected.add(choiceKey);
      button.classList.add("selected");
    }
  }

  function revealAnswer(autoGrade = false) {
    const question = state.current;
    if (!question) return;
    state.revealed = true;
    $("answerPanel").hidden = false;
    $("selfCheck").hidden = false;
    $("revealButton").hidden = true;
    if (question.grading.mode === "choice") {
      const accepted = [...question.grading.accepted].sort();
      const selected = [...state.selected].sort();
      const correct = accepted.length === selected.length && accepted.every((value, index) => value === selected[index]);
      document.querySelectorAll(".choice").forEach(item => {
        const keyValue = item.dataset.key;
        if (accepted.includes(keyValue)) item.classList.add("correct");
        else if (state.selected.has(keyValue)) item.classList.add("wrong");
        item.disabled = true;
      });
      if (autoGrade) {
        $("gradeResult").textContent = correct ? "回答正确" : "再看一下关键点";
        $("gradeResult").classList.add(correct ? "correct" : "wrong");
        state.statuses[question.id] = correct ? "mastered" : "review";
        saveLearning();
      }
    }
    updateSelfCheck();
    $("answerPanel").scrollIntoView({block: "nearest", behavior: "smooth"});
  }

  function updateSelfCheck() {
    if (!state.current) return;
    const status = state.statuses[state.current.id];
    document.querySelectorAll("#selfCheck button").forEach(button => {
      button.classList.toggle("active", button.dataset.mark === status);
    });
  }

  function markCurrent(mark) {
    if (!state.current) return;
    state.statuses[state.current.id] = state.statuses[state.current.id] === mark ? "" : mark;
    if (!state.statuses[state.current.id]) delete state.statuses[state.current.id];
    saveLearning();
    updateSelfCheck();
    buildOutline();
  }

  function routeFromHash() {
    const match = location.hash.match(/\/q\/(q-[a-z0-9-]+)$/);
    return match ? byId.get(match[1]) : null;
  }

  function showHome() {
    state.current = null;
    $("questionView").hidden = true;
    $("welcome").hidden = false;
    buildOutline();
  }

  function normalizeSearch(value) {
    return value.toLowerCase().normalize("NFKC").replace(/\s+/g, " ").trim();
  }

  function scoreQuestion(question, query) {
    if (!query) return 0;
    let score = 0;
    const title = normalizeSearch(question.title);
    const stem = normalizeSearch(question.stem);
    if (title === query) score += 120;
    if (title.includes(query)) score += 60;
    if (stem.includes(query)) score += 30;
    if (question.searchText.includes(query)) score += 10;
    query.split(" ").forEach(token => {
      if (token && title.includes(token)) score += 8;
      else if (token && question.searchText.includes(token)) score += 2;
    });
    return score;
  }

  function runSearch() {
    const query = normalizeSearch($("searchInput").value);
    if (!query) {
      $("searchPanel").hidden = true;
      return;
    }
    const results = questions
      .map(question => ({question, score: scoreQuestion(question, query)}))
      .filter(item => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 30);
    $("searchResults").replaceChildren();
    $("searchCount").textContent = `${results.length} 条`;
    state.searchIndex = -1;
    results.forEach(item => {
      const button = document.createElement("button");
      button.className = "search-item";
      button.dataset.questionId = item.question.id;
      const strong = document.createElement("strong");
      strong.textContent = item.question.title;
      const small = document.createElement("small");
      small.textContent = `${item.question.topic} · ${item.question.section} · 第 ${item.question.source.page} 页`;
      button.append(strong, small);
      button.addEventListener("click", () => {
        navigate(item.question);
        $("searchPanel").hidden = true;
        $("searchInput").value = "";
      });
      $("searchResults").append(button);
    });
    if (!results.length) {
      const empty = document.createElement("p");
      empty.className = "muted";
      empty.textContent = "没有找到匹配题目，试试更短的关键词。";
      $("searchResults").append(empty);
    }
    $("searchPanel").hidden = false;
  }

  function moveSearch(delta) {
    const items = [...document.querySelectorAll(".search-item")];
    if (!items.length) return;
    state.searchIndex = (state.searchIndex + delta + items.length) % items.length;
    items.forEach((item, index) => item.classList.toggle("active", index === state.searchIndex));
    items[state.searchIndex].scrollIntoView({block: "nearest"});
  }

  function initEvents() {
    $("menuButton").addEventListener("click", openSidebar);
    $("outlineButton").addEventListener("click", openSidebar);
    $("scrim").addEventListener("click", closeSidebar);
    $("settingsButton").addEventListener("click", () => $("settingsDialog").showModal());
    $("themeToggle").addEventListener("click", () => {
      state.settings.theme = state.settings.theme === "dark" ? "light" : "dark";
      write("settings", state.settings);
      applySettings();
    });
    $("fontSize").addEventListener("input", event => {
      state.settings.fontSize = Number(event.target.value);
      write("settings", state.settings);
      applySettings();
    });
    $("lineHeight").addEventListener("input", event => {
      state.settings.lineHeight = Number(event.target.value);
      write("settings", state.settings);
      applySettings();
    });
    $("logoutButton").addEventListener("click", () => {
      sessionStorage.removeItem(key("authenticated"));
      localStorage.removeItem(key("authenticated"));
      location.reload();
    });
    $("searchInput").addEventListener("input", runSearch);
    $("searchInput").addEventListener("keydown", event => {
      if (event.key === "ArrowDown") { event.preventDefault(); moveSearch(1); }
      if (event.key === "ArrowUp") { event.preventDefault(); moveSearch(-1); }
      if (event.key === "Enter" && state.searchIndex >= 0) {
        document.querySelectorAll(".search-item")[state.searchIndex]?.click();
      }
      if (event.key === "Escape") $("searchPanel").hidden = true;
    });
    document.addEventListener("keydown", event => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        $("searchInput").focus();
      }
      if (event.key === "Escape") {
        $("searchPanel").hidden = true;
        closeSidebar();
      }
    });
    document.addEventListener("click", event => {
      if (!event.target.closest(".search-box") && !event.target.closest(".search-panel")) $("searchPanel").hidden = true;
    });
    $("favoriteButton").addEventListener("click", () => {
      if (!state.current) return;
      if (state.favorites[state.current.id]) delete state.favorites[state.current.id];
      else state.favorites[state.current.id] = true;
      saveLearning();
      renderQuestion(state.current);
    });
    $("submitButton").addEventListener("click", () => {
      if (!state.selected.size) {
        $("gradeResult").textContent = "请先选择答案";
        $("gradeResult").className = "grade-result wrong";
        return;
      }
      revealAnswer(true);
    });
    $("revealButton").addEventListener("click", () => revealAnswer(false));
    $("selfNote").addEventListener("input", event => {
      if (!state.current) return;
      state.notes[state.current.id] = event.target.value;
      write("notes", state.notes);
    });
    document.querySelectorAll("#selfCheck button").forEach(button => button.addEventListener("click", () => markCurrent(button.dataset.mark)));
    $("prevButton").addEventListener("click", () => {
      const index = questions.indexOf(state.current);
      if (index > 0) navigate(questions[index - 1]);
    });
    $("nextButton").addEventListener("click", () => {
      const index = questions.indexOf(state.current);
      if (index < questions.length - 1) navigate(questions[index + 1]);
    });
    $("continueButton").addEventListener("click", () => navigate(byId.get(state.last?.id) || questions[0]));
    $("randomButton").addEventListener("click", () => navigate(questions[Math.floor(Math.random() * questions.length)]));
    document.querySelectorAll(".filter").forEach(button => button.addEventListener("click", () => {
      state.filter = button.dataset.filter;
      document.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item === button));
      buildOutline();
    }));
    window.addEventListener("hashchange", () => {
      const question = routeFromHash();
      if (question && (!state.current || question.id !== state.current.id)) renderQuestion(question);
      else if (!question && location.hash === "#/") showHome();
    });
    window.addEventListener("beforeunload", () => {
      if (state.current) write("last", {id: state.current.id, scrollY: window.scrollY});
    });
  }

  function initLogin() {
    const authenticated = sessionStorage.getItem(key("authenticated")) === "true" || read("authenticated", false);
    if (authenticated) {
      $("loginGate").hidden = true;
      $("app").hidden = false;
      return true;
    }
    $("loginGate").hidden = false;
    $("app").hidden = true;
    $("loginForm").addEventListener("submit", event => {
      event.preventDefault();
      if ($("password").value === config.password) {
        sessionStorage.setItem(key("authenticated"), "true");
        write("authenticated", true);
        $("loginGate").hidden = true;
        $("app").hidden = false;
        startApp();
      } else {
        $("loginError").textContent = "口令不正确，请重新输入。";
        $("password").select();
      }
    });
    $("togglePassword").addEventListener("click", () => {
      const show = $("password").type === "password";
      $("password").type = show ? "text" : "password";
      $("togglePassword").textContent = show ? "隐藏" : "显示";
    });
    return false;
  }

  let started = false;
  function startApp() {
    if (started) return;
    started = true;
    applySettings();
    renderTopics();
    updateProgress();
    initEvents();
    buildOutline();
    const routed = routeFromHash();
    if (routed) renderQuestion(routed);
    else showHome();
    if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
  }

  if (initLogin()) startApp();
})();
