/**
 * 发疯版NBTI — 应用逻辑
 * 4+1选项答题、确认后跳转、加权计分、结果渲染（含维度明细）
 */
(function() {
  'use strict';

  // ========== DOM 引用 ==========
  const $ = (sel) => document.querySelector(sel);

  const views = {
    welcome:   $('#welcome'),
    typesView: $('#types-view'),
    quiz:      $('#quiz'),
    loading:   $('#loading'),
    result:    $('#result')
  };

  const btnStart     = $('#btn-start');
  const btnViewTypes = $('#btn-view-types');
  const btnTypesBack = $('#btn-types-back');
  const typesGrid    = $('#types-grid');
  const fakeCount    = $('#fake-count');

  const progressFill  = $('#progress-fill');
  const progressText  = $('#progress-text');
  const quizCard      = $('#quiz-card');
  const cardDimension = $('#card-dimension');
  const cardNumber    = $('#card-number');
  const cardQuestion  = $('#card-question');
  const cardOptions   = $('#card-options');
  const confirmWrap   = $('#confirm-wrap');
  const btnConfirm    = $('#btn-confirm');
  const btnPrev       = $('#btn-prev');
  const btnSkip       = $('#btn-skip');

  const loadingText = $('#loading-text');

  const resultEmoji    = $('#result-emoji');
  const resultCode     = $('#result-code');
  const resultName     = $('#result-name');
  const resultSubtitle = $('#result-subtitle');
  const resultDesc     = $('#result-desc');
  const resultTraits   = $('#result-traits');
  const chartBars      = $('#chart-bars');
  const resultDetail   = $('#result-detail');
  const detailList     = $('#detail-list');
  const resultAdvice   = $('#result-advice');
  const btnRetry       = $('#btn-retry');
  const btnShare       = $('#btn-share');

  // ========== 状态 ==========
  const state = {
    currentView: 'welcome',
    currentQ: 0,
    pendingOption: null,  // 当前选中但未确认的选项 { type, weight }
    answers: {}           // { questionId: { type: 'W', weight: 2 } }
  };

  // E选项常量
  const OPTION_E = { text: '以上都不太像我 / 我觉得都不对', type: 'none', emoji: '🤷', weight: 0 };

  // ========== 视图切换 ==========
  function showView(viewName) {
    Object.keys(views).forEach(key => views[key].classList.remove('active'));
    views[viewName].classList.add('active');
    state.currentView = viewName;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ========== 欢迎页 ==========
  function initWelcome() {
    animateFakeCount();
    btnStart.addEventListener('click', startQuiz);
    btnViewTypes.addEventListener('click', showTypesView);
    btnTypesBack.addEventListener('click', () => showView('welcome'));
  }

  // ========== 16型总览页 ==========
  function showTypesView() {
    showView('typesView');
    renderTypes();
  }

  function renderTypes() {
    typesGrid.innerHTML = '';

    // 按四字母顺序排列（先按W/N，再按S/A，再按C/H，再按J/R）
    const order = ['WSCJ','WSCH','WSRJ','WSRH','WACJ','WACH','WARJ','WARH',
                   'NSCJ','NSCH','NSRJ','NSRH','NACJ','NACH','NARJ','NARH'];

    order.forEach(code => {
      const t = NBTI_DATA.types[code];
      if (!t) return;

      const card = document.createElement('div');
      card.className = 'type-card';

      card.innerHTML = `
        <div class="type-card-header">
          <span class="type-card-emoji">${t.emoji}</span>
          <div class="type-card-info">
            <div class="type-card-code">${t.code}</div>
            <div class="type-card-name">${t.name}</div>
            <div class="type-card-subtitle">${t.subtitle}</div>
          </div>
        </div>
        <p class="type-card-desc">${t.description}</p>
        <div class="type-card-traits">
          ${t.traits.map(tr => `<span class="trait-tag">${tr}</span>`).join('')}
        </div>
      `;

      typesGrid.appendChild(card);
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function animateFakeCount() {
    const target = 13847291;
    let current = 13840000;
    const step = Math.ceil((target - current) / 50);
    const timer = setInterval(() => {
      current += step + Math.floor(Math.random() * 100);
      if (current >= target) { current = target; clearInterval(timer); }
      fakeCount.textContent = current.toLocaleString('en-US');
    }, 40);
    setInterval(() => {
      const base = parseInt(fakeCount.textContent.replace(/,/g, ''), 10);
      if (base > target) {
        fakeCount.textContent = (base + Math.floor(Math.random() * 50)).toLocaleString('en-US');
      }
    }, 3000);
  }

  // ========== 开始测试 ==========
  function startQuiz() {
    state.currentQ = 0;
    state.pendingOption = null;
    state.answers = {};
    sessionStorage.removeItem('nbti_state');
    showView('quiz');
    renderQuestion(0);
  }

  // ========== 渲染题目 ==========
  function renderQuestion(index) {
    const q = NBTI_DATA.questions[index];
    if (!q) return;

    state.currentQ = index;
    state.pendingOption = null;
    hideConfirm();

    quizCard.classList.remove('slide-out', 'slide-in');
    void quizCard.offsetWidth;
    quizCard.classList.add('slide-in');

    const dim = NBTI_DATA.dimensions.find(d => d.id === q.dimension);
    cardDimension.textContent = dim ? dim.name : '';
    cardDimension.style.color = getDimensionColor(q.dimension);

    cardNumber.textContent = `第 ${index + 1} 题 / 共 ${NBTI_DATA.questions.length} 题`;
    cardQuestion.textContent = q.text;

    // 渲染4个选项 + E选项
    cardOptions.innerHTML = '';
    const labels = ['A', 'B', 'C', 'D'];
    const allOptions = [...q.options, OPTION_E];

    allOptions.forEach((opt, i) => {
      const btn = document.createElement('button');
      const isE = i === 4;
      btn.className = 'option-btn' + (isE ? ' option-e' : '');
      btn.innerHTML = `
        <span class="option-emoji">${opt.emoji}</span>
        <span class="option-body">
          <span class="option-letter">${isE ? 'E' : labels[i]}</span>
          ${opt.text}
        </span>
      `;

      // 恢复之前选过的答案
      if (state.answers[q.id]) {
        const a = state.answers[q.id];
        if (a.type === opt.type && a.weight === opt.weight) {
          btn.classList.add('selected');
          state.pendingOption = { type: opt.type, weight: opt.weight };
          showConfirm();
        }
      }

      btn.addEventListener('click', () => {
        selectOption(opt, btn);
      });

      cardOptions.appendChild(btn);
    });

    updateProgress(index);
    btnPrev.disabled = index === 0;
    btnSkip.textContent = index >= NBTI_DATA.questions.length - 1 ? '完成 →' : '跳过 →';
    saveState();
  }

  function getDimensionColor(dimensionId) {
    return { 'WN': 'var(--pink)', 'SA': 'var(--cyan)', 'CH': 'var(--purple)', 'JR': 'var(--yellow)' }[dimensionId] || 'var(--pink)';
  }

  function updateProgress(index) {
    const pct = ((index + 1) / NBTI_DATA.questions.length) * 100;
    progressFill.style.width = pct + '%';
    progressText.textContent = `${index + 1} / ${NBTI_DATA.questions.length}`;
  }

  // ========== 确认按钮 ==========
  function showConfirm() {
    confirmWrap.style.display = 'flex';
  }

  function hideConfirm() {
    confirmWrap.style.display = 'none';
  }

  btnConfirm.addEventListener('click', confirmAnswer);

  function confirmAnswer() {
    if (!state.pendingOption) return;

    const q = NBTI_DATA.questions[state.currentQ];
    state.answers[q.id] = { type: state.pendingOption.type, weight: state.pendingOption.weight };
    saveState();

    goNext();
  }

  // ========== 选择选项（不自动跳转） ==========
  function selectOption(opt, btnElement) {
    const allBtns = cardOptions.querySelectorAll('.option-btn');
    allBtns.forEach(b => b.classList.remove('selected'));

    btnElement.classList.add('selected');
    state.pendingOption = { type: opt.type, weight: opt.weight };

    showConfirm();
  }

  // ========== 导航 ==========
  function goNext() {
    if (state.currentQ >= NBTI_DATA.questions.length - 1) {
      if (Object.keys(state.answers).length < 4) {
        showToast('请至少回答4道题目再查看结果哦～');
        return;
      }
      finishQuiz();
      return;
    }
    renderQuestion(state.currentQ + 1);
  }

  function goPrev() {
    if (state.currentQ > 0) renderQuestion(state.currentQ - 1);
  }

  function goSkip() {
    // 如果当前题已选但未确认，清除
    if (state.pendingOption) {
      const q = NBTI_DATA.questions[state.currentQ];
      if (!state.answers[q.id]) {
        state.pendingOption = null;
      }
    }
    if (state.currentQ >= NBTI_DATA.questions.length - 1) {
      if (Object.keys(state.answers).length < 4) {
        showToast('请至少回答4道题目再查看结果哦～');
        return;
      }
      finishQuiz();
      return;
    }
    renderQuestion(state.currentQ + 1);
  }

  btnPrev.addEventListener('click', goPrev);
  btnSkip.addEventListener('click', goSkip);

  // ========== 完成 + 加权计分 ==========
  function finishQuiz() {
    showView('loading');

    const loadingTexts = [
      '正在分析你的疯格...',
      '扫描你的互联网发言记录...',
      '检测你的深夜emo频率...',
      '评估你的社交发疯指数...',
      '计算你的内耗强度等级...',
      '确诊中，请勿关闭页面...'
    ];
    let textIdx = 0;
    const textInterval = setInterval(() => {
      textIdx = (textIdx + 1) % loadingTexts.length;
      loadingText.textContent = loadingTexts[textIdx];
    }, 600);

    setTimeout(() => {
      clearInterval(textInterval);

      const scores = {};
      NBTI_DATA.dimensions.forEach(dim => {
        scores[dim.id] = { sideA: 0, sideB: 0 };
      });

      let answeredCount = 0;

      Object.entries(state.answers).forEach(([qId, answer]) => {
        const q = NBTI_DATA.questions.find(q => q.id === parseInt(qId));
        if (!q) return;

        const dim = NBTI_DATA.dimensions.find(d => d.id === q.dimension);
        if (!dim) return;

        if (answer.type === 'none') {
          answeredCount++; // E选项：不计分但算已答
          return;
        }

        if (answer.type === dim.sideA.code) {
          scores[q.dimension].sideA += answer.weight;
        } else if (answer.type === dim.sideB.code) {
          scores[q.dimension].sideB += answer.weight;
        }
        answeredCount++;
      });

      const resultDimensions = {};
      NBTI_DATA.dimensions.forEach(dim => {
        const s = scores[dim.id];
        if (s.sideA > s.sideB) resultDimensions[dim.id] = dim.sideA.code;
        else if (s.sideB > s.sideA) resultDimensions[dim.id] = dim.sideB.code;
        else resultDimensions[dim.id] = Math.random() < 0.5 ? dim.sideA.code : dim.sideB.code;
      });

      const typeCode = [
        resultDimensions['WN'], resultDimensions['SA'],
        resultDimensions['CH'], resultDimensions['JR']
      ].join('');

      const typeData = NBTI_DATA.types[typeCode] || NBTI_DATA.types['WSCJ'];

      setTimeout(() => {
        showResult(typeData, scores, resultDimensions);
      }, 600);
    }, 2000);
  }

  // ========== 显示结果 ==========
  function showResult(typeData, scores, resultDimensions) {
    showView('result');

    resultEmoji.textContent = typeData.emoji;
    resultCode.textContent = typeData.code;
    resultName.textContent = typeData.name;
    resultSubtitle.textContent = typeData.subtitle;
    resultDesc.textContent = typeData.description;

    resultTraits.innerHTML = '';
    typeData.traits.forEach(t => {
      const span = document.createElement('span');
      span.className = 'trait-tag';
      span.textContent = t;
      resultTraits.appendChild(span);
    });

    // 维度得分明细
    renderDetail(scores, resultDimensions);

    resultAdvice.textContent = typeData.advice;
    renderChart(scores, resultDimensions);

    views.result.style.animation = 'none';
    void views.result.offsetWidth;
    views.result.style.animation = 'fadeSlideIn 0.5s ease-out';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ========== 维度得分明细 ==========
  function renderDetail(scores, resultDimensions) {
    detailList.innerHTML = '';

    const letterMeanings = {
      'W': '外放疯 — 情绪外显，随时随地大小疯，疯是社交名片',
      'N': '内敛疯 — 表面正常内心弹幕刷屏，互联网才是发疯主战场',
      'S': '现实疯 — 被具体事物触发：甲方改需求、外卖超时、工资条',
      'A': '抽象疯 — 被抽象概念触发：存在主义、后现代荒诞、文明归宿',
      'C': '冷脸疯 — 用最平静的语气说最疯的话，面无表情讲地狱笑话',
      'H': '热脸疯 — 感叹号和表情包轰炸，每句话配三个emoji',
      'J': '即时疯 — 当场发作绝不内耗，疯得快去得也快像夏天雷阵雨',
      'R': '蓄力疯 — 默默记账攒到爆炸，怨气像高压锅'
    };

    NBTI_DATA.dimensions.forEach(dim => {
      const s = scores[dim.id];
      const userSide = resultDimensions[dim.id];
      const isA = userSide === dim.sideA.code;
      const winner = isA ? dim.sideA : dim.sideB;
      const loser = isA ? dim.sideB : dim.sideA;
      const winScore = isA ? s.sideA : s.sideB;
      const loseScore = isA ? s.sideB : s.sideA;

      const item = document.createElement('div');
      item.className = 'detail-item';
      item.innerHTML = `
        <div class="detail-item-header">
          <span class="detail-item-dim">${dim.name}</span>
          <span class="detail-item-result" style="color:${isA ? 'var(--pink)' : 'var(--cyan)'}">
            → ${winner.code}型「${winner.name}」
          </span>
        </div>
        <div class="detail-item-scores">
          <span class="score-a">${dim.sideA.emoji} ${dim.sideA.name}：${s.sideA} 分</span>
          <span class="score-b">${dim.sideB.emoji} ${dim.sideB.name}：${s.sideB} 分</span>
        </div>
        <div class="detail-item-desc">💡 ${letterMeanings[winner.code]}</div>
      `;
      detailList.appendChild(item);
    });
  }

  function renderChart(scores, resultDimensions) {
    chartBars.innerHTML = '';

    NBTI_DATA.dimensions.forEach((dim, i) => {
      const s = scores[dim.id];
      const total = s.sideA + s.sideB || 1;
      const pctA = Math.round((s.sideA / total) * 100);

      const item = document.createElement('div');
      item.className = 'chart-bar-item';

      item.innerHTML = `
        <span class="chart-label">${dim.sideA.emoji} ${dim.sideA.name}</span>
        <div class="chart-bar-track chart-bar-dual">
          <div class="chart-bar-fill ${dim.sideA.code.toLowerCase()}" style="width: 0%"></div>
          <div class="chart-bar-fill ${dim.sideB.code.toLowerCase()}" style="width: 0%"></div>
        </div>
        <span class="chart-label">${dim.sideB.emoji} ${dim.sideB.name}</span>
      `;

      chartBars.appendChild(item);

      setTimeout(() => {
        const fills = item.querySelectorAll('.chart-bar-fill');
        if (fills[0]) fills[0].style.width = pctA + '%';
        if (fills[1]) fills[1].style.width = (100 - pctA) + '%';
      }, i * 200 + 300);
    });
  }

  // ========== 按钮事件 ==========
  btnRetry.addEventListener('click', () => {
    state.answers = {};
    state.pendingOption = null;
    state.currentQ = 0;
    sessionStorage.removeItem('nbti_state');
    showView('welcome');
  });

  btnShare.addEventListener('click', () => {
    const typeData = getCurrentTypeData();
    if (!typeData) return;
    const shareText = [
      `🤪 我的发疯版NBTI人格类型：${typeData.code}「${typeData.name}」`,
      `——${typeData.subtitle}`,
      '',
      `📝 ${typeData.description}`,
      '',
      `💡 ${typeData.advice}`,
      '',
      `你也来测测你的疯格 👉`,
      `#发疯版NBTI #精神状态遥遥领先`
    ].join('\n');

    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareText).then(() => {
        showToast('✅ 结果已复制！快去发给你的疯批朋友');
      }).catch(() => { fallbackCopy(shareText); });
    } else {
      fallbackCopy(shareText);
    }
  });

  function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed'; textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try { document.execCommand('copy'); showToast('✅ 结果已复制！'); }
    catch (e) { showToast('复制失败，请尝试截图分享 📸'); }
    document.body.removeChild(textarea);
  }

  function getCurrentTypeData() {
    return NBTI_DATA.types[resultCode.textContent] || null;
  }

  function showToast(message) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => { if (toast.parentNode) toast.remove(); }, 2200);
  }

  // ========== SessionStorage ==========
  function saveState() {
    try {
      sessionStorage.setItem('nbti_state', JSON.stringify({
        currentQ: state.currentQ,
        answers: state.answers
      }));
    } catch (e) { /* ignore */ }
  }

  function restoreState() {
    try {
      const raw = sessionStorage.getItem('nbti_state');
      if (!raw) return false;
      const data = JSON.parse(raw);
      if (data.currentQ !== undefined && data.answers) {
        state.currentQ = data.currentQ;
        state.answers = data.answers;
        return true;
      }
    } catch (e) { /* ignore */ }
    return false;
  }

  // ========== 键盘导航 ==========
  document.addEventListener('keydown', (e) => {
    if (state.currentView !== 'quiz') return;
    switch (e.key) {
      case 'ArrowLeft': e.preventDefault(); goPrev(); break;
      case 'ArrowRight': e.preventDefault(); goSkip(); break;
      case 'Enter':
        if (state.pendingOption) {
          e.preventDefault();
          confirmAnswer();
        }
        break;
      case '1': case '2': case '3': case '4': case '5': {
        e.preventDefault();
        const idx = parseInt(e.key) - 1;
        const btns = cardOptions.querySelectorAll('.option-btn');
        if (btns[idx]) btns[idx].click();
        break;
      }
    }
  });

  // ========== 初始化 ==========
  function init() {
    initWelcome();
    if (restoreState() && state.currentQ > 0) {
      showView('quiz');
      renderQuestion(state.currentQ);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
