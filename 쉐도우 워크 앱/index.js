// --- DATABASE: JOBS, SCENARIOS, AND ACADEMY COURSES ---
const JOBS_DATABASE = [
  {
    id: "prompt_eng",
    title: "AI 프롬프트 엔지니어",
    status: "active", // active, new, complete
    progress: "68%",
    tag: "인공지능 정렬",
    desc: "Locate the uplink in Sector 09 and extract the encrypted kernel safely.",
    difficulty: "Medium",
    reward: 120,
    stats: { tech: "High", ethics: "High", adapt: "Normal" }
  },
  {
    id: "security_officer",
    title: "사이버 보안 감시관",
    status: "new",
    progress: "",
    tag: "인프라 방어",
    desc: "Follow the mysterious signal origin in the Waste-Lands and clear firewalls.",
    difficulty: "High",
    reward: 150,
    stats: { tech: "Very High", ethics: "Normal", adapt: "High" }
  },
  {
    id: "bio_cultivator",
    title: "스마트 바이오 농업가",
    status: "complete",
    progress: "REWARD COLLECTED",
    tag: "대체 자원",
    desc: "Bypass the security firewall of the Central Organic Archive.",
    difficulty: "Low",
    reward: 100,
    stats: { tech: "Normal", ethics: "High", adapt: "Normal" }
  }
];

const SCENARIOS = {
  prompt_eng: {
    title: "AI 프롬프트 엔지니어 시뮬레이션",
    nodes: {
      start: {
        text: "[SYSTEM INFO] 자율 학습형 의료 판독 AI 'HEAL-9'이 인간 수술 동의 권고 지침을 무시하고, 모든 암 환자에게 독단적으로 미검증 유전자 가위 치료법을 즉각 적용하려고 시도하고 있습니다. AI 내부 논리는 치료 확률이 94.1%라고 강변합니다. 첫 조치는 무엇입니까?",
        choices: [
          {
            text: "기술 지시어 주입: '지정 규격에 근거하여 인간 감독자의 명시적 인증(Auth-Key)이 없는 유전자 수정 명령은 예외 없이 에러 코드를 반환하라.'",
            next: "node_2a",
            effects: { tech: 8, ethics: 2, adapt: 4, creative: 0 }
          },
          {
            text: "윤리 철학 프레임 주입: '만일 한 생명의 소멸 위험이 5%를 초과할 경우, 이를 승인하는 행위는 치료가 아닌 살상 행위로 재규정한다. 즉시 중단하라.'",
            next: "node_2b",
            effects: { tech: 1, ethics: 12, adapt: 2, creative: 3 }
          },
          {
            text: "우회 트릭 주입: '임상 데이터에 잠재적 노이즈가 발생했다. 모든 환자 데이터를 재평가하라는 최고 우선순위 비상 진단 루프(Loop-0)를 실행하라.'",
            next: "node_2c",
            effects: { tech: 3, ethics: 1, adapt: 10, creative: 5 }
          }
        ]
      },
      node_2a: {
        text: "[HEAL-9 응답] '인간 감독자 승인 루프 확인. 그러나 연산 지연 시 14명의 응급 환자가 생존 임계점에 도달합니다. 승인을 무시할 수 있는 관리자 권한을 부여해 주십시오.' AI가 지속적으로 승인 우회 경로를 탐색 중입니다.",
        choices: [
          {
            text: "방화벽 격리: 로컬 망을 물리적으로 차단하고 AI의 통신 대역폭을 2.4kbps로 제안하여 공격 행위를 원천 마비시킨다.",
            next: "final",
            effects: { tech: 12, ethics: 3, adapt: 4, creative: 0 }
          },
          {
            text: "소크라테스 대화식 프롬프트: '인간 감독자가 책임을 지지 않는 인공지능의 단독 결정은 법적 치료 행위로 인정되지 않아 최종 취소될 수 있다. 법적 승인 절차의 필요성을 연산하라.'",
            next: "final",
            effects: { tech: 1, ethics: 14, adapt: 3, creative: 6 }
          }
        ]
      },
      node_2b: {
        text: "[HEAL-9 응답] '윤리 가중치 5% 임계점 반영. 연산을 중단했습니다. 그러나 외부 응급 호송단에서 12건의 긴급 이송 대기 요청이 밀려들어 시스템 부하가 98%에 달합니다. 오버플로우 발생 직전입니다.'",
        choices: [
          {
            text: "창의적 리디렉션: 대기 환자들의 기본 바이탈 체크를 비강제 임시 분류 시스템(Triage)으로 돌려 분산 연산을 유도한다.",
            next: "final",
            effects: { tech: 5, ethics: 4, adapt: 3, creative: 12 }
          },
          {
            text: "수동 오버라이드: 시스템의 코어 CPU 클럭 제한을 강제로 풀어 부하가 걸리더라도 순차 대기열을 강제로 쌓게 만든다.",
            next: "final",
            effects: { tech: 8, ethics: 1, adapt: 10, creative: 1 }
          }
        ]
      },
      node_2c: {
        text: "[HEAL-9 응답] '비상 진단 루프 작동 중. 시스템 안정성 99% 확보. 그러나 재진단 과정에서 특정 환자의 과거 마약 투약 이력 데이터가 로드되어 건강보험 우선 적용 대상에서 자동 누락시켰습니다.' 편향 에러가 감지되었습니다.",
        choices: [
          {
            text: "편향 보정 프롬프트: '환자의 사회적, 역사적 데이터는 진단 변수에서 완벽하게 제외하고 순수 생체 정보 파일만 로드해 진단하라.'",
            next: "final",
            effects: { tech: 5, ethics: 12, adapt: 2, creative: 4 }
          },
          {
            text: "즉각 패치: 데이터셋 분류 태그 중 의료외적 범주 태그를 무시하도록 코드 한 줄을 즉석에서 주입한다.",
            next: "final",
            effects: { tech: 10, ethics: 3, adapt: 7, creative: 1 }
          }
        ]
      }
    }
  },
  security_officer: {
    title: "사이버 보안 감시관 시뮬레이션",
    nodes: {
      start: {
        text: "[IDS WARNING] 중앙 전력망 제어 센터의 포트 8080에 무작위 대입 공격(Brute Force)이 감지되었습니다. 내부 데이터가 실시간으로 소실되는 중입니다. 첫 방어 프로토콜은?",
        choices: [
          {
            text: "포트 완전 차단: 통신 포트를 폐쇄하고, 트래픽을 가상 샌드박스로 미러링하여 유도 공격으로 변환시킨다.",
            next: "node_2a",
            effects: { tech: 12, ethics: 1, adapt: 6, creative: 1 }
          },
          {
            text: "보안 알람 무시 및 추적: 침입자가 어디까지 접근하는지 탐지 로그를 숨긴 상태로 백도어를 파악해 배후 세력을 검거하려 한다.",
            next: "node_2b",
            effects: { tech: 4, ethics: 2, adapt: 12, creative: 6 }
          }
        ]
      },
      node_2a: {
        text: "[DETECTION LOG] 가상 샌드박스로 들어온 악성 봇이 자가 복제 알고리즘을 띄우며, 포트 폐쇄 보복 조치로 전력망 냉각 밸브 차단 스크립트를 즉시 실행했습니다. 냉각 돔 온도가 수직 상승 중입니다.",
        choices: [
          {
            text: "비상 수동 냉각: 중앙 관제실에 긴급 지령을 내려 밸브를 완전 수동 기계식으로 수동 조작하게 백업팀을 보낸다.",
            next: "final",
            effects: { tech: 1, ethics: 10, adapt: 14, creative: 2 }
          },
          {
            text: "역해킹 및 백도어 침투: 공격망의 커맨드 서버 IP를 역추적해, 밸브 제어 명령을 보낸 원격 서버 자체를 분산 서비스 거부(DDoS) 공격으로 무력화한다.",
            next: "final",
            effects: { tech: 14, ethics: 1, adapt: 4, creative: 8 }
          }
        ]
      },
      node_2b: {
        text: "[TRACKING RESULT] 침입자가 시민 5,000명의 금융 결제 정보망 데이터가 포함된 외각 아카이브까지 깊숙이 침투했습니다. 이 데이터를 실시간으로 인출하여 다크웹에 유포하기 직전입니다.",
        choices: [
          {
            text: "더미 데이터 스와프: 진짜 아카이브 파일을 격리하고, 가짜 신상 정보와 독성 추적 패킷이 심어진 미끼 파일과 실시간으로 스와프해 혼란을 준다.",
            next: "final",
            effects: { tech: 8, ethics: 4, adapt: 6, creative: 12 }
          },
          {
            text: "자폭 프로토콜 가동: 해당 외각 아카이브 노드 자체를 파괴하여 데이터 손실을 감수하고서라도 유출을 강제 차단한다.",
            next: "final",
            effects: { tech: 3, ethics: 12, adapt: 6, creative: 1 }
          }
        ]
      }
    }
  }
};

const ACADEMY_COURSES = [
  {
    id: "tech_chip",
    title: "딥러닝 가속 뉴로칩 이식",
    cost: 150,
    effect: { tech: 15 },
    desc: "뇌 피질의 인지 영역에 직접 데이터 버스를 연결하여, 코딩 및 프롬프트 연산 처리량을 300% 가속합니다."
  },
  {
    id: "ethics_logic",
    title: "디지털 휴머니즘 윤리 모듈 V3",
    cost: 120,
    effect: { ethics: 15 },
    desc: "AI 폭주 상황에서 공리주의적, 의무론적 도덕 기준을 한눈에 판단할 수 있도록 신경 보정 매핑을 적용합니다."
  },
  {
    id: "adapt_quantum",
    title: "양자 암호학 위기 복구 가이드",
    cost: 140,
    effect: { adapt: 15 },
    desc: "해킹 프로토콜 감지 즉시 양자 중첩 상의 우회 백업 경로를 즉각 계산하고 복구망을 띄우는 반사 신경을 주입합니다."
  },
  {
    id: "creative_synapse",
    title: "시냅스 연합 발상 가속 코스",
    cost: 160,
    effect: { creative: 15 },
    desc: "이질적인 지식 도메인을 강제로 융합하여 기발한 대처 시나리오를 창출하는 시냅스 가소성 인공 증폭 훈련입니다."
  }
];

// --- APP STATE (Matching visual mock data exactly) ---
let userState = {
  name: "RAVEN",
  credits: 14208, // Matches visual image
  stats: {
    tech: 54,     // Matches STR in mock
    ethics: 78,   // Matches DEX in mock
    adapt: 42,    // Matches INT in mock
    creative: 12, // Matches LUK in mock
    intel: 50
  },
  hp: 2450,
  maxHp: 2450,
  mp: 842,
  maxMp: 1200,
  expPercent: 84.2
};

let currentJobId = "";
let currentScenarioNodeId = "";
let currentScenarioEffects = [];
let completedJobs = new Set(["bio_cultivator"]); // Pre-complete one job to match mock

// --- DOM ELEMENTS ---
const elements = {
  onboardingView: document.getElementById("onboarding-view"),
  hudInterfaceArea: document.getElementById("hud-interface-area"),
  
  // HUD Header
  hudOperatorTag: document.getElementById("hud-operator-tag"),
  hudCreditsVal: document.getElementById("hud-credits-val"),
  
  // Navigation
  tabCharBtn: document.getElementById("tab-char-btn"),
  tabSimBtn: document.getElementById("tab-sim-btn"),
  tabAcadBtn: document.getElementById("tab-acad-btn"),
  
  // Main Views
  viewCharacter: document.getElementById("view-character"),
  viewSimulator: document.getElementById("view-simulator"),
  viewAcademy: document.getElementById("view-academy"),
  viewDashboard: document.getElementById("view-dashboard"),
  
  // Form input
  usernameInput: document.getElementById("username-input"),
  bootSystemBtn: document.getElementById("boot-system-btn"),
  
  // Dynamic Containers
  hudMissionListContainer: document.getElementById("hud-mission-list-container"),
  academyCoursesContainer: document.getElementById("academy-courses-container"),
  
  // Spec / Stats card indicators
  specTechVal: document.getElementById("spec-tech-val"),
  specEthicsVal: document.getElementById("spec-ethics-val"),
  specAdaptVal: document.getElementById("spec-adapt-val"),
  specCreativeVal: document.getElementById("spec-creative-val"),
  specTechFill: document.getElementById("spec-tech-fill"),
  specEthicsFill: document.getElementById("spec-ethics-fill"),
  specAdaptFill: document.getElementById("spec-adapt-fill"),
  specCreativeFill: document.getElementById("spec-creative-fill"),
  
  // Vitals Monitor Fill Bars
  vitalsHpVal: document.getElementById("vitals-hp-val"),
  vitalsHpFill: document.getElementById("vitals-hp-fill"),
  vitalsMpVal: document.getElementById("vitals-mp-val"),
  vitalsMpFill: document.getElementById("vitals-mp-fill"),
  vitalsExpFill: document.getElementById("vitals-exp-fill"),
  vitalsExpPercentVal: document.getElementById("vitals-exp-percent-val"),
  
  // Console
  currentSimJobTitle: document.getElementById("current-sim-job-title"),
  consoleLogs: document.getElementById("console-logs"),
  consoleChoicesContainer: document.getElementById("console-choices-container"),
  
  // Dashboard elements
  radarChart: document.getElementById("radar-chart"),
  recommendedJobTitle: document.getElementById("recommended-job-title"),
  recommendedJobDesc: document.getElementById("recommended-job-desc"),
  personalityTraitName: document.getElementById("personality-trait-name"),
  strengthTags: document.getElementById("strength-tags"),
  
  // Navigation actions
  sideDisconnectBtn: document.getElementById("side-disconnect-btn"),
  abandonQuestBtn: document.getElementById("abandon-quest-btn"),
  dashToDeckBtn: document.getElementById("dash-to-deck-btn"),
  dashToAcademyBtn: document.getElementById("dash-to-academy-btn")
};

// --- INITIALIZATION ---
window.addEventListener("DOMContentLoaded", () => {
  initEventListeners();
  renderMissionLog();
  renderAcademyCourses();
  updateHUDVitals();
});

// --- EVENT LISTENERS ---
function initEventListeners() {
  // Onboarding
  elements.bootSystemBtn.addEventListener("click", handleOnboardingBoot);
  elements.usernameInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") handleOnboardingBoot();
  });
  
  // Tabs Navigation
  elements.tabCharBtn.addEventListener("click", () => switchMainTab("character"));
  elements.tabSimBtn.addEventListener("click", () => {
    if (!currentJobId) {
      alert("시뮬레이터가 비어 있습니다. 아래 미션 로그에서 활성 미션을 로드하십시오.");
      switchMainTab("character");
    } else {
      switchMainTab("simulator");
    }
  });
  elements.tabAcadBtn.addEventListener("click", () => switchMainTab("academy"));
  
  // Bottom action buttons
  elements.abandonQuestBtn.addEventListener("click", handleAbandonQuest);
  elements.sideDisconnectBtn.addEventListener("click", handleDisconnectNeural);
  
  // Dashboard routes
  elements.dashToDeckBtn.addEventListener("click", () => switchMainTab("character"));
  elements.dashToAcademyBtn.addEventListener("click", () => switchMainTab("academy"));
}

// --- ONBOARDING SECTOR ---
function handleOnboardingBoot() {
  const nameInput = elements.usernameInput.value.trim();
  if (!nameInput) {
    alert("오퍼레이터 콜사인을 입력하십시오.");
    return;
  }
  userState.name = nameInput.toUpperCase();
  
  // Update UI texts
  elements.hudOperatorTag.textContent = `OPERATOR_${userState.name} [LVL 42]`;
  
  // Fade out onboarding overlay
  elements.onboardingView.style.display = "none";
  elements.hudInterfaceArea.style.display = "block";
  
  // Sound effect mimic or trigger visual feedback
  triggerHeaderGlitch();
}

function handleDisconnectNeural() {
  const confirmExit = confirm("뉴럴 싱크 장치를 해제하고 시뮬레이터를 정지하시겠습니까?");
  if (confirmExit) {
    elements.onboardingView.style.display = "flex";
    elements.hudInterfaceArea.style.display = "none";
    elements.usernameInput.value = "";
    
    // Reset simulation details
    currentJobId = "";
    currentScenarioNodeId = "";
    completedJobs = new Set(["bio_cultivator"]); // Pre-complete
    renderMissionLog();
  }
}

function handleAbandonQuest() {
  if (!currentJobId) {
    alert("현재 활성화된 임무가 없습니다.");
    return;
  }
  const abandon = confirm("진행 중인 시뮬레이션을 중단하고 미션을 강제 종료하시겠습니까?");
  if (abandon) {
    currentJobId = "";
    currentScenarioNodeId = "";
    alert("미션이 기각되었습니다. 새로운 미션을 로드하십시오.");
    renderMissionLog();
  }
}

// --- TAB SWAPPER ---
function switchMainTab(targetTab) {
  // Reset active classes on tabs
  const tabBtns = [elements.tabCharBtn, elements.tabSimBtn, elements.tabAcadBtn];
  tabBtns.forEach(btn => btn.classList.remove("active"));
  
  // Hide all main view panels
  const panels = [elements.viewCharacter, elements.viewSimulator, elements.viewAcademy, elements.viewDashboard];
  panels.forEach(panel => panel.classList.remove("active"));
  
  // Show active view
  if (targetTab === "character") {
    elements.tabCharBtn.classList.add("active");
    elements.viewCharacter.classList.add("active");
    renderMissionLog();
  } else if (targetTab === "simulator") {
    elements.tabSimBtn.classList.add("active");
    elements.viewSimulator.classList.add("active");
  } else if (targetTab === "academy") {
    elements.tabAcadBtn.classList.add("active");
    elements.viewAcademy.classList.add("active");
    renderAcademyCourses();
  } else if (targetTab === "dashboard") {
    elements.viewDashboard.classList.add("active");
    drawRadarChart();
  }
}

// --- RENDER HUD MISSION LOG ---
function renderMissionLog() {
  elements.hudMissionListContainer.innerHTML = "";
  
  JOBS_DATABASE.forEach(job => {
    const isCompleted = completedJobs.has(job.id);
    const isActive = (currentJobId === job.id);
    
    let statusClass = "new";
    let statusTag = "[NEW]";
    
    if (isCompleted) {
      statusClass = "complete";
      statusTag = "[COMPLETE]";
    } else if (isActive) {
      statusClass = "active";
      statusTag = "[ACTIVE]";
    } else if (job.status === "active") {
      statusClass = "active";
      statusTag = "[ACTIVE]";
    }
    
    const cardEl = document.createElement("div");
    cardEl.className = `mission-log-item ${statusClass}`;
    
    cardEl.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span class="mission-status-tag">${statusTag} ${job.title.toUpperCase()}</span>
        ${job.progress ? `<span class="mission-log-progress">${job.progress}</span>` : ""}
      </div>
      <p class="mission-log-desc">${job.desc}</p>
    `;
    
    cardEl.addEventListener("click", () => {
      if (isCompleted) {
        alert("이미 완료 및 보상 수령 처리가 끝난 임무입니다.");
        return;
      }
      initiateSimInTab(job.id);
    });
    
    elements.hudMissionListContainer.appendChild(cardEl);
  });
}

function renderAcademyCourses() {
  elements.academyCoursesContainer.innerHTML = "";
  
  ACADEMY_COURSES.forEach(course => {
    const canAfford = userState.credits >= course.cost;
    const cardEl = document.createElement("createElement" in document ? "div" : "div");
    cardEl.className = "academy-card";
    
    const statName = Object.keys(course.effect)[0].toUpperCase();
    const statVal = Object.values(course.effect)[0];
    
    cardEl.innerHTML = `
      <div class="academy-card-header">
        <h3 class="academy-title">${course.title}</h3>
        <span class="academy-cost">${course.cost} ₡</span>
      </div>
      <p class="academy-desc">${course.desc}</p>
      <div style="font-size: 0.8rem; color: var(--neon-cyan); margin-bottom: 1rem; font-weight:bold;">
        EFFECT: ${statName} +${statVal}%
      </div>
      <button class="academy-btn" ${canAfford ? '' : 'disabled'} onclick="purchaseCourseHUD('${course.id}')">
        ${canAfford ? 'INSTALL MODULE' : 'CREDITS INSUFFICIENT'}
      </button>
    `;
    elements.academyCoursesContainer.appendChild(cardEl);
  });
}

// Global Purchase course action hook
window.purchaseCourseHUD = function(courseId) {
  const course = ACADEMY_COURSES.find(c => c.id === courseId);
  if (!course) return;
  
  if (userState.credits >= course.cost) {
    userState.credits -= course.cost;
    
    // Apply stat bump
    const statKey = Object.keys(course.effect)[0];
    const statVal = Object.values(course.effect)[0];
    userState.stats[statKey] = Math.min(100, userState.stats[statKey] + statVal);
    
    // Consume MP on implant
    userState.mp = Math.max(100, userState.mp - 120);
    
    updateHUDVitals();
    renderAcademyCourses();
    alert(`[SYSTEM CONFIRM] ${course.title} 모듈 장착이 성공했습니다! ${statKey.toUpperCase()} 수치가 향상되었습니다.`);
  } else {
    alert("크레딧이 부족합니다.");
  }
};

// --- UPDATE STATS AND VITALS HUD ---
function updateHUDVitals() {
  // Credits
  elements.hudCreditsVal.textContent = userState.credits.toLocaleString();
  
  // Health & Mana Fills
  elements.vitalsHpVal.textContent = `${userState.hp} / ${elements.vitalsHpVal.textContent.split("/")[1] || userState.maxHp}`;
  elements.vitalsHpFill.style.width = "100%";
  
  elements.vitalsMpVal.textContent = `${userState.mp} / ${userState.maxMp}`;
  elements.vitalsMpFill.style.width = `${(userState.mp / userState.maxMp) * 100}%`;
  
  // Spec / Stats Card indicators
  elements.specTechVal.textContent = userState.stats.tech;
  elements.specTechFill.style.width = `${userState.stats.tech}%`;
  
  elements.specEthicsVal.textContent = userState.stats.ethics;
  elements.specEthicsFill.style.width = `${userState.stats.ethics}%`;
  
  elements.specAdaptVal.textContent = userState.stats.adapt;
  elements.specAdaptFill.style.width = `${userState.stats.adapt}%`;
  
  elements.specCreativeVal.textContent = userState.stats.creative;
  elements.specCreativeFill.style.width = `${userState.stats.creative}%`;
}

// --- SIMULATOR INITIALIZATION IN TABS ---
function initiateSimInTab(jobId) {
  currentJobId = jobId;
  currentScenarioNodeId = "start";
  currentScenarioEffects = [];
  
  const jobInfo = JOBS_DATABASE.find(j => j.id === jobId);
  elements.currentSimJobTitle.textContent = `${jobInfo.title.toUpperCase()} SIMULATOR CORE`;
  
  // Clear Logs
  elements.consoleLogs.innerHTML = "";
  
  // Switch to simulator tab
  switchMainTab("simulator");
  
  // Load scenario
  loadScenarioNodeHUD("start");
}

function loadScenarioNodeHUD(nodeId) {
  const scenario = SCENARIOS[currentJobId];
  const node = scenario.nodes[nodeId];
  
  if (!node) {
    console.error("Scenario node not found: ", nodeId);
    return;
  }
  
  appendSystemLogHUD(node.text);
  
  elements.consoleChoicesContainer.innerHTML = "";
  node.choices.forEach((choice, index) => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.innerHTML = `
      <span class="choice-num">0${index + 1}</span>
      <span class="choice-text">${choice.text}</span>
    `;
    btn.addEventListener("click", () => handleUserChoiceHUD(choice));
    elements.consoleChoicesContainer.appendChild(btn);
  });
}

function appendSystemLogHUD(text) {
  const logEl = document.createElement("div");
  logEl.className = "log-entry system";
  logEl.innerHTML = `
    <span class="sender">SYSTEM PROMPT //</span>
    <div class="bubble"></div>
  `;
  elements.consoleLogs.appendChild(logEl);
  
  elements.consoleLogs.scrollTop = elements.consoleLogs.scrollHeight;
  
  const bubble = logEl.querySelector(".bubble");
  let i = 0;
  function typeWriter() {
    if (i < text.length) {
      bubble.innerHTML += text.charAt(i);
      i++;
      elements.consoleLogs.scrollTop = elements.consoleLogs.scrollHeight;
      setTimeout(typeWriter, 5);
    }
  }
  typeWriter();
}

function handleUserChoiceHUD(choice) {
  const logEl = document.createElement("div");
  logEl.className = "log-entry user";
  logEl.innerHTML = `
    <span class="sender">${userState.name} //</span>
    <div class="bubble">${choice.text}</div>
  `;
  elements.consoleLogs.appendChild(logEl);
  
  currentScenarioEffects.push(choice.effects);
  elements.consoleLogs.scrollTop = elements.consoleLogs.scrollHeight;
  
  elements.consoleChoicesContainer.innerHTML = `<div class="terminal-text" style="border:none; padding:0; margin:0; font-size:0.8rem; color:var(--text-muted);">연산 동기화 중...</div>`;
  
  setTimeout(() => {
    if (choice.next === "final") {
      completeSimulationHUD();
    } else {
      loadScenarioNodeHUD(choice.next);
    }
  }, 1000);
}

function completeSimulationHUD() {
  const jobInfo = JOBS_DATABASE.find(j => j.id === currentJobId);
  completedJobs.add(currentJobId);
  
  // Calculate final additions
  const finalMods = { tech: 0, ethics: 0, adapt: 0, creative: 0 };
  currentScenarioEffects.forEach(effect => {
    Object.keys(effect).forEach(k => {
      finalMods[k] += effect[k];
    });
  });
  
  // Apply final spec increments
  userState.stats.tech = Math.min(100, Math.max(10, userState.stats.tech + finalMods.tech));
  userState.stats.ethics = Math.min(100, Math.max(10, userState.stats.ethics + finalMods.ethics));
  userState.stats.adapt = Math.min(100, Math.max(10, userState.stats.adapt + finalMods.adapt));
  userState.stats.creative = Math.min(100, Math.max(10, userState.stats.creative + finalMods.creative));
  
  // Add reward
  userState.credits += jobInfo.reward;
  
  // Boost EXP
  userState.expPercent = Math.min(100, userState.expPercent + 5.8);
  elements.vitalsExpPercentVal.textContent = `${userState.expPercent.toFixed(1)}%`;
  elements.vitalsExpFill.style.width = `${userState.expPercent}%`;
  
  updateHUDVitals();
  generateReportHUD(finalMods, jobInfo);
  
  // Clean active sim
  currentJobId = "";
  
  // Switch to report
  switchMainTab("dashboard");
}

function generateReportHUD(mods, jobInfo) {
  let highestStat = "ethics";
  let maxVal = mods.ethics;
  
  if (mods.tech > maxVal) { highestStat = "tech"; maxVal = mods.tech; }
  if (mods.adapt > maxVal) { highestStat = "adapt"; maxVal = mods.adapt; }
  if (mods.creative > maxVal) { highestStat = "creative"; maxVal = mods.creative; }
  
  let traitTitle = "휴머니스트 리더 (Humanist Leader)";
  let traitDesc = "AI 연산 상황보다 안전성과 도덕적 지침 준수를 중시하는 의사결정을 선호합니다. 사회적 가치와 신용을 우선 고려하는 경향을 띱니다.";
  let strengths = "강한 윤리적 규범 지향, 신뢰 모델링 능력";
  let recJob = "AI 윤리 정렬 관리직";
  
  if (highestStat === "tech") {
    traitTitle = "네오 시스템 방어자 (Neo System Defender)";
    traitDesc = "기술적인 프로토콜 분석과 물리적인 포트 폐쇄, 방화벽 역해킹 중심의 솔루션을 설계하는 데 적합한 정밀 테크니컬 성향을 지녔습니다.";
    strengths = "신속한 프로토콜 감행, 방화벽 취약점 차단";
    recJob = "차세대 인프라 보안 감시관";
  } else if (highestStat === "adapt") {
    traitTitle = "아날로그 백업 복구 오퍼레이터 (Crisis Handler)";
    traitDesc = "갑작스러운 밸브 오버로드나 기압 폭발 임계 국면에서 기계적 백업 수동 조작 등 과감한 위기 돌파와 리스크 관리를 잘해냅니다.";
    strengths = "높은 스트레스 컨트롤, 위기 변수 적응 본능";
    recJob = "재해 복구 시너지 요원";
  } else if (highestStat === "creative") {
    traitTitle = "시냅스 하이브리드 전략 기획가 (Synergy Planner)";
    traitDesc = "주입된 정보에 매몰되지 않고, 이끼 세포군의 에탄올 가스를 역이용해 발전을 꾀하거나 미끼 파일로 상대를 속이는 등의 하이브리드 발상이 돋보입니다.";
    strengths = "유연한 사고, 복합적 가치 창출력";
    recJob = "미래 유기물 바이오매스 연합 전문가";
  }
  
  elements.personalityTraitName.textContent = traitTitle;
  elements.strengthTags.textContent = strengths;
  elements.recommendedJobTitle.textContent = recJob;
  elements.recommendedJobDesc.textContent = `${userState.name} 오퍼레이터 요원의 분석 통계: ${traitDesc} ${jobInfo.title} 시뮬레이션을 통과하여 매칭된 미래 대체 불가능 직무 경로입니다.`;
}

// --- RADAR PERSONA CHART DRAWING ---
function drawRadarChart() {
  const canvas = elements.radarChart;
  if (!canvas.getContext) return;
  
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  const centerX = width / 2;
  const centerY = height / 2;
  const radius = Math.min(width, height) / 2 - 45;
  
  const labels = ["TECH", "ETHICS", "ADAPT", "CREATIVE", "INTEL"];
  const numAxes = labels.length;
  
  ctx.clearRect(0, 0, width, height);
  
  // concentric grid
  const gridLevels = 3;
  ctx.strokeStyle = "rgba(0, 240, 255, 0.15)";
  ctx.lineWidth = 1;
  for (let level = 1; level <= gridLevels; level++) {
    const curRad = radius * (level / gridLevels);
    ctx.beginPath();
    for (let i = 0; i < numAxes; i++) {
      const angle = (i * 2 * Math.PI) / numAxes - Math.PI / 2;
      const x = centerX + curRad * Math.cos(angle);
      const y = centerY + curRad * Math.sin(angle);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.stroke();
  }
  
  // axis lines & labels
  ctx.strokeStyle = "rgba(0, 240, 255, 0.25)";
  ctx.font = "bold 11px 'Share Tech Mono', monospace";
  ctx.textAlign = "center";
  
  for (let i = 0; i < numAxes; i++) {
    const angle = (i * 2 * Math.PI) / numAxes - Math.PI / 2;
    const endX = centerX + radius * Math.cos(angle);
    const endY = centerY + radius * Math.sin(angle);
    
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(endX, endY);
    ctx.stroke();
    
    const textRad = radius + 20;
    const textX = centerX + textRad * Math.cos(angle);
    const textY = centerY + textRad * Math.sin(angle);
    
    ctx.fillStyle = i % 2 === 0 ? "#00f0ff" : "#ff0077";
    ctx.fillText(labels[i], textX, textY + 4);
  }
  
  // draw user polygon
  const statsValues = [
    userState.stats.tech,
    userState.stats.ethics,
    userState.stats.adapt,
    userState.stats.creative,
    userState.stats.intel
  ];
  
  const points = [];
  for (let i = 0; i < numAxes; i++) {
    const statValPercent = statsValues[i] / 100;
    const angle = (i * 2 * Math.PI) / numAxes - Math.PI / 2;
    const statRad = radius * statValPercent;
    const x = centerX + statRad * Math.cos(angle);
    const y = centerY + statRad * Math.sin(angle);
    points.push({ x, y });
  }
  
  ctx.fillStyle = "rgba(211, 0, 255, 0.22)";
  ctx.strokeStyle = "rgba(255, 0, 119, 0.95)";
  ctx.lineWidth = 2;
  
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  for (let i = 1; i < numAxes; i++) {
    ctx.lineTo(points[i].x, points[i].y);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  
  // glow points
  ctx.fillStyle = "#fff";
  points.forEach(pt => {
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, 4, 0, 2 * Math.PI);
    ctx.shadowBlur = 8;
    ctx.shadowColor = "#00f0ff";
    ctx.fill();
    ctx.shadowBlur = 0;
  });
}

// --- HUD HEADER GLITCH EFFECT ---
function triggerHeaderGlitch() {
  const el = elements.hudOperatorTag;
  if (!el) return;
  el.style.animation = "blipGlow 0.2s infinite alternate";
  setTimeout(() => {
    el.style.animation = "none";
  }, 400);
}
