# 옵시디언 플러그인 개발 설계안
## (가칭) Insight Weaver / Note Insight Engine

---

## 1. 개요

### 목적
- 기존 노트를 AI로 다각도 분석한다.
- 분석 결과를 새로운 **인사이트 노트**로 생성한다.
- 생성된 노트는 시스템의 **Inbox 폴더**로 자동 저장한다.
- NotebookLM과 유사하게 **여러 종류의 브리핑 문서**를 제공한다.

---

## 2. 전체 처리 흐름 (Pipeline)

[기존 노트 선택]  
→ 노트 전처리  
- 메타데이터  
- 본문  
- 링크 구조  
- 태그  

→ AI 분석 엔진 선택  
(OpenAI / Anthropic / Gemini / Local LLM)  

→ 분석 스타일 선택 (브리핑 타입)  

→ AI 분석 실행  

→ 새 인사이트 노트 생성  

→ /Inbox 폴더에 저장

---

## 3. AI 분석 엔진 설계

### 엔진 설정 구조 (개념)

interface AIEngineConfig  
- engineId: openai | anthropic | gemini | local  
- model: string  
- apiKey?: string  

### 엔진별 특징

- OpenAI (GPT-4.x / 4o)  
  - 강점: 구조화, 논리 정리  
  - 용도: 브리핑, 설교, 연구  

- Anthropic Claude  
  - 강점: 긴 문서, 섬세한 뉘앙스  
  - 용도: 신학, 성경 주석  

- Gemini  
  - 강점: 멀티 노트 종합  
  - 용도: 자료 비교, 통합  

- Local LLM (Ollama)  
  - 강점: 보안, 오프라인  
  - 용도: 민감 노트  

※ 엔진은 플러그인 설정에서 선택하며, 노트별로 개별 지정 가능

---

## 4. 분석 스타일 시스템 (NotebookLM 방식)

### 분석 스타일 개념

AnalysisStyle  
- id  
- name  
- description  
- promptTemplate  

- 분석 스타일 = 프롬프트 템플릿
- 사용자가 선택하거나 직접 추가 가능

---

## 5. 기본 제공 분석 스타일

### ① Executive Briefing
- 핵심 요약  
- 주요 인사이트 (3–5개)  
- 중요한 질문  
- 적용 가능성  

### ② Concept Map Brief
- 주요 개념  
  - 개념 A  
  - 개념 B  
- 개념 간 관계  
- 핵심 주장  

### ③ 설교·강의 브리핑 (목회자 특화)
- 본문 핵심 메시지  
- 청중에게 던질 질문  
- 적용 포인트  
- 예화 아이디어  

### ④ Critical Review
- 주장 요약  
- 강점  
- 한계  
- 반론 가능성  

### ⑤ 후속 연구 질문 생성
- 아직 풀리지 않은 질문  
- 확장 가능한 연구 주제  
- 연결 가능한 기존 노트  

---

## 6. UI / UX 설계

### 노트 우클릭 메뉴
- AI 인사이트 생성

### 실행 모달 구성
- AI 엔진 선택 (드롭다운)
- 분석 스타일 선택 (드롭다운)
- 출력 깊이: 짧게 / 보통 / 깊게
- 생성하기 버튼

---

## 7. 새 인사이트 노트 생성 규칙

### 저장 위치
/Inbox/AI_Insight_YYYYMMDD_HHMM.md

### 노트 헤더 자동 생성

---
source: [[원본 노트]]  
engine: 선택된 AI 엔진  
style: 선택된 분석 스타일  
created: 생성 날짜  
---

# AI 인사이트 브리핑

- 원본 노트와 자동 역링크
- Inbox 워크플로우와 자연스럽게 연결

---

## 8. Inbox 시스템 연동

- 플러그인 설정에서 Inbox 경로 지정
- 기본값: /Inbox
- 이후 처리 흐름
  - 검토
  - 태그 지정
  - 기존 노트와 연결
  - 적절한 폴더로 이동

---

## 9. 기술 스택 제안

- 언어: TypeScript  
- 플러그인 API: Obsidian Plugin API  
- UI: Obsidian Modal (React 또는 Svelte)  
- 프롬프트 관리: Handlebars / Mustache  
- 설정 관리: JSON + Settings Tab  

---

## 10. 확장 아이디어 (Roadmap)

- 다중 노트 묶음 분석
- 인포그래픽 생성 (Nano Banana 연동)
- 브리핑 오디오 생성 (ElevenLabs)
- Google Drive 자동 업로드
- “이 인사이트로 설교문 작성” 버튼

---

## 한 줄 요약

이 플러그인은  
**노트를 요약하는 도구가 아니라,  
생각을 확장하고 다음 질문을 만들어 주는  
AI 인사이트 생성기이다.**