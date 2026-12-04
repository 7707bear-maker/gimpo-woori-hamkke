/* ==========================================================================
   김포우리함께요양원 (우리함께요양원 김포점) - Interactive Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initFacilityTabs();
  initPostFilters();
  initCostCalculator();
  initFaqAccordion();
  initConsultationForm();
  initBackToTop();
});

function initMobileMenu() {
  const toggleBtn = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  if (!toggleBtn || !mobileNav) return;

  toggleBtn.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

function initFacilityTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const panels = document.querySelectorAll('.facility-panel');
  if (!tabBtns.length) return;

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.tab;
      tabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      panels.forEach((panel) => {
        panel.classList.toggle('active', panel.id === targetId);
      });
    });
  });
}

function initPostFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.post-card');
  if (!filterBtns.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      cards.forEach((card) => {
        const show = category === 'all' || card.dataset.category === category;
        card.classList.toggle('hidden', !show);
      });
    });
  });
}

function initCostCalculator() {
  // 장기요양 시설급여(노인요양시설) 30일 기준 참고 수가
  const DAILY_FEE_BY_GRADE = {
    grade1: 91500,
    grade2: 84900,
    grade3: 78500,
  };

  // 우리함께요양원 김포점 공단 공시 비급여 참고치 (30일 기준)
  const MONTHLY_MEAL = 4100 * 3 * 30; // 1식 4,100원 × 3식 × 30일 = 369,000원
  const MONTHLY_SNACK = 1500 * 30;    // 1일 1,500원 × 30일 = 45,000원
  const ROOM_SURCHARGE = {
    standard: 0,           // 일반 다인실 (상급침실료 없음)
    premium: 7000 * 30,    // 상급침실 선택 시 1일 7,000원 × 30일 = 210,000원
  };

  const state = {
    grade: 'grade2',
    copayRate: 0.2,
    room: 'standard',
  };

  const fmt = (n) => `${Math.round(n).toLocaleString('ko-KR')}원`;

  const elTotal = document.getElementById('calcTotal');
  const elBenefitTotal = document.getElementById('calcBenefitTotal');
  const elNhisSupport = document.getElementById('calcNhisSupport');
  const elCopay = document.getElementById('calcCopay');
  const elMeal = document.getElementById('calcMeal');
  const elSnack = document.getElementById('calcSnack');
  const elRoom = document.getElementById('calcRoom');

  if (!elTotal) return;

  function render() {
    const monthlyBenefit = DAILY_FEE_BY_GRADE[state.grade] * 30;
    const copay = monthlyBenefit * state.copayRate;
    const nhisSupport = monthlyBenefit - copay;
    const roomExtra = ROOM_SURCHARGE[state.room];
    const totalPay = copay + MONTHLY_MEAL + MONTHLY_SNACK + roomExtra;

    elBenefitTotal.textContent = fmt(monthlyBenefit);
    elNhisSupport.textContent = `-${fmt(nhisSupport)}`;
    elCopay.textContent = fmt(copay);
    elMeal.textContent = `${fmt(MONTHLY_MEAL)} (1식 4,100원)`;
    if (elSnack) elSnack.textContent = `${fmt(MONTHLY_SNACK)} (1일 1,500원)`;
    elRoom.textContent = roomExtra > 0 ? `${fmt(roomExtra)} (1일 7,000원)` : '0원 (추가비용 없음)';
    elTotal.textContent = fmt(totalPay);
  }

  document.querySelectorAll('[data-calc-group]').forEach((groupEl) => {
    const groupKey = groupEl.dataset.calcGroup;
    const buttons = groupEl.querySelectorAll('.choice-btn');

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        if (groupKey === 'grade') state.grade = btn.dataset.value;
        if (groupKey === 'copayRate') state.copayRate = parseFloat(btn.dataset.value);
        if (groupKey === 'room') state.room = btn.dataset.value;

        render();
      });
    });
  });

  render();
}

function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const wasOpen = item.classList.contains('open');
      items.forEach((other) => {
        other.classList.remove('open');
        const otherBtn = other.querySelector('.faq-trigger');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });

      if (!wasOpen) {
        item.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

function initConsultationForm() {
  const form = document.getElementById('consultForm');
  const feedback = document.getElementById('formFeedback');
  if (!form || !feedback) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.querySelector('#guardianName').value.trim();
    const phone = form.querySelector('#guardianPhone').value.trim();
    const grade = form.querySelector('#careGrade').value;
    const consent = form.querySelector('#privacyConsent').checked;

    if (!name || !phone || !consent) {
      feedback.textContent = '보호자 성함, 연락처 및 개인정보 수집 동의를 확인해 주세요.';
      feedback.classList.add('show');
      return;
    }

    feedback.innerHTML =
      `<strong>${escapeHtml(name)}님, 우리함께요양원 김포점 무료 상담 신청이 접수되었습니다.</strong><br>` +
      `선택 등급: ${escapeHtml(grade)} · 남겨주신 연락처(${escapeHtml(phone)})로 담당 사회복지사가 신속히 연락드리겠습니다. (빠른 문의: 031-985-8878)`;
    feedback.classList.add('show');
    form.reset();
  });
}

function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
