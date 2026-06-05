# Mini-PRD: ShadowWork (쉐도우 워크)
> **AI 시대를 대비하는 사이버펑크풍 직업 체험 & 행동 분석 시뮬레이션 웹앱**

---

## 1. Objective (목적과 타깃)

### 1.1 배경 및 문제 의식
* **AI의 일자리 잠식**: 인공지능 기술의 급격한 발달로 기존 일자리가 축소 및 재편되고 있어, 구직자들이 어떤 기술을 익히고 어떤 분야로 나아가야 할지 극도의 혼란을 겪고 있습니다.
* **낮은 직무 이해도**: 20대 초반 구직자 및 전직 희망자들이 비용과 시간 낭비 없이 실제 직무 현장을 안전하게 체험하고, 본인에게 적합한지 판단할 수 있는 가상 플랫폼이 부족합니다.

### 1.2 제품 목적
* **리스크 없는 커리어 시뮬레이션**: 다양한 미래형 직업을 게임처럼 플레이하며 직무를 선체험하고 본인의 적성을 파악하게 돕습니다.
* **선택 분석 기반의 커리어 디자인**: 시뮬레이션 수행 과정에서의 '행동 데이터'와 '의사결정 성향'을 분석하여, 인공지능 시대에 생존 가능한 맞춤형 미래 직무를 과학적으로 설계해 줍니다.

### 1.3 핵심 타깃 (Target Audience)
* **Primary Target (20대 초반 구직자/대학생)**: 적성을 찾지 못해 커리어 탐색에 방황하는 청년층. 게임 친화적이며 사이버펑크, 네온 등 힙한 디자인 감성에 즉각 반응하는 세대.
* **Secondary Target (직무 재교육 및 전직 희망자)**: 기술 변화로 직업 전환이 시급하나, 새로운 직업에 대한 지식과 자신감이 부족한 퇴직자 및 실직자.

---

## 2. Scope (개발 범위)

### 2.1 이번에 구현할 핵심 기능 3가지 (MVP Scope)
1. **사이버펑크 대화형 직무 시뮬레이터 (Cyber-Job Simulator)**
   * SF 스타일의 가상 미래 직업(예: AI 프롬프트 엔지니어, 사이버 보안 요원, 스마트 바이오 재배자 등)을 테마로 한 대화형/시나리오 기반 미션 수행.
   * 위기 대처상황, 윤리적 선택, 기술적 해결 중 사용자의 선택지를 기반으로 스토리가 분기되는 시뮬레이션 엔진.
2. **행동 성향 분석 시스템 (Decision Analysis Dashboard)**
   * 시뮬레이션 중 선택한 행동(속도, 성향, 기술 선호도, 윤리성 등)을 정량적 수치로 가공.
   * 결과를 직관적인 5각형/6각형 레이더 차트(Radar Chart) 및 성향 스키마(예: "논리적 해결사", "직관적 설계자")로 시각화하여 최적의 직무 매칭률 제공.
3. **가상 크레딧 보상 및 성적표 시스템 (Credit & Spec Terminal)**
   * 미션 클리어 시 '가상 크레딧(Neon Credit)'과 스킬 포인트(Spec) 획득.
   * 사용자의 시뮬레이션 통계와 강약점 분석 리포트를 제공하며, 부족한 스탯을 강화할 수 있는 추천 커리어 루트 제안.

### 2.2 당장 구현하지 않을 기능 (Out of Scope)
* **실시간 멀티플레이어 협동 시뮬레이션**: 다른 사용자들과 함께 프로젝트를 진행하는 길드/멀티 모드.
* **실세계 채용 플랫폼 API 연동**: 사람인, 원티드 등 실제 채용 사이트의 구인 공고를 실시간으로 가져와 매칭하는 외부 API 연동 (초기에는 가상의 채용 가이드라인만 제공).
* **3D 가상 공간 구현**: 브라우저 부하를 주는 3D 공간 제어 대신, 높은 퀄리티의 2D 그래픽, 풍부한 애니메이션, 네온 광원 효과를 활용한 2D 모던 웹 아트를 타깃으로 함.

---

## 3. User Flow (사용자 흐름 단계)

```mermaid
graph TD
    A[01. 인트로 & 온보딩 터미널] -->|성향 분석 튜토리얼 진행| B[02. 직무 탐색 덱 - Job Simulation Deck]
    B -->|도전할 미래 직업 미션 선택| C[03. 미션 플레이 - Cyberpunk Simulation Console]
    C -->|멀티 초이스 및 텍스트 선택| D[04. 결과 분석 대시보드 - Spec & Radar Chart]
    D -->|결과에 따른 직무 매칭 리포트 확인| E[05. 미래 로드맵 터미널 - Neo-Academy]
    E -->|스킬 향상 훈련 또는 다음 미션 도전| B
```

### 3.1 단계별 상세 설명
1. **01. 인트로 & 온보딩 터미널**:
   * 사이버펑크 해커 단말기를 연상시키는 글리치 연출과 함께 "시스템 부팅" 시각화.
   * 사용자의 기본 성향 및 성격적 특징을 빠르게 측정하는 간이 튜토리얼 미션(5문항 이내) 진행.
2. **02. 직무 탐색 덱 (Simulation Deck)**:
   * AI 시대를 이끌어갈 가상의 미래 직무 카드들이 홀로그램 스타일로 나열됨.
   * 각 직무 카드에는 시뮬레이션 난이도, 획득 가능한 주요 스탯(지능, 위기대처, 윤리, 기술 등) 정보가 표시됨.
3. **03. 미션 플레이 (Simulation Console)**:
   * 메인 대화창 및 시스템 터미널 형태의 UX.
   * 텍스트와 풍부한 연출(선택지 대기 시의 네온 바 애니메이션, 인공지능 목소리 느낌의 텍스트 렌더링)을 통해 직무별 돌발 미션 수행.
4. **04. 결과 분석 대시보드 (Spec & Radar Chart)**:
   * 미션 완료 후 사용자의 의사결정 성향을 분석하여 분석 차트 생성.
   * "지식 활용력, 윤리 의식, 신속성, 위기 복구력" 등을 시각화하여 개인 맞춤형 성적표 제시.
5. **05. 미래 로드맵 터미널 (Neo-Academy)**:
   * 사용자의 취약점을 극복하기 위해 추천되는 커리어 지침서 및 후속 트레이닝 프로그램 추천.

---

## 4. UI/UX Vibe (Stitch용 영문 디자인 프롬프트 묘사)

### 4.1 Stitch / Design Prompt
```text
A futuristic, premium cyberpunk hacker terminal interface with a sleek dark mode. 
High-contrast neon colors including Cyberpunk Cyan (#00f0ff), Laser Violet (#d300ff), Electric Lime (#39ff14), and Obsidian Deep Black (#0b0c10) background. 
Minimalist monospace typography (such as JetBrains Mono or Orbitron) with sharp borders and clean layouts. 
Interactive cards using rich glassmorphism (semi-transparent blurred backgrounds, glowing thin neon borders, and subtle glossy reflections). 
Interactive micro-animations: smooth hover states that expand with cyan glows, subtle scanline overlay filters, and sci-fi holographic radar charts. 
No generic gradients; instead, highly tailored vector charts, glowing cybernetic meters, and clean, readable UI layouts designed to evoke an advanced AI simulator.
```

### 4.2 디자인 키워드
* **Futuristic Sci-Fi Terminal**: 미래 지향적이고 비밀스러운 사이버 시스템 느낌.
* **Glassmorphic Glow**: 반투명 카드와 네온 광원을 활용한 프리미엄 입체감.
* **High-contrast Cyberpunk**: 어두운 배경에 강렬한 형광 컬러 포인트를 매치해 시선을 사로잡는 화면 구성.
