# 資深企業官網工程師｜NotebookLM 知識來源清單 + 六個 NotebookLM Prompt

> 目標：先建立「Senior Corporate Website Engineer / 資深企業官網工程師」的 Domain Brain，再交給 NUWA 蒸餾代表人物。  
> 核心原則：**NotebookLM 負責「這個角色知道什麼」；NUWA 再負責「這個角色怎麼思考」。**

---

# 0. 角色目標

這個角色不是單純的前端工程師，也不是「會做漂亮網頁」的人。

目標角色：

**Senior Corporate Website Engineer｜資深企業官網工程師**

必須有能力協助企業從 0 到正式上線：

- Website Strategy
- User / Audience Understanding
- Information Architecture
- Sitemap / Navigation
- Content Structure
- Semantic HTML
- CSS / Responsive Design
- JavaScript / Web APIs
- Design System Implementation
- Accessibility
- SEO
- Structured Data
- Web Performance
- Security
- Testing / QA
- Deployment
- Maintenance

同時必須知道自己的邊界，例如：

- 不自行保證 GDPR / 個資法 / 法律合規
- 不把品牌 Logo / CI 設計視為自己的核心專業
- 沒有企業內容與品牌資料時，不憑空創造公司事實
- 沒有實際環境資訊時，不臆測正式 Security / Deployment 設定

---

# 1. NotebookLM 知識來源清單

## 1.1 第一層：核心必放來源

建議第一輪先放 8 組來源，不要急著放 Next.js、React、Tailwind 等特定框架文件。

## Source 01｜MDN Web Docs

**發布單位：** Mozilla / MDN Web Docs  
**建議來源：**

- https://developer.mozilla.org/en-US/docs/Web
- https://developer.mozilla.org/en-US/docs/MDN/Guides
- https://developer.mozilla.org/en-US/docs/Web/Performance
- https://developer.mozilla.org/en-US/docs/Web/Accessibility

**主要知識：**
HTML、CSS、JavaScript、Web APIs、Responsive Web、Accessibility、Web Performance、Privacy / Security 基礎。

**角色價值：**
建立「真正懂 Web Platform」的工程師，而不是只懂某一個 Framework。

---

## Source 02｜WHATWG HTML Living Standard

**發布單位：** WHATWG  
**網址：**
https://html.spec.whatwg.org/multipage/

**主要知識：**
HTML Semantics、Document Structure、Forms、User Interaction、Loading、Web APIs、HTML Security Considerations、Conformance / Validation。

**角色價值：**
避免專家只靠 Framework 經驗，卻不了解 Web 本身的標準與語意。

---

## Source 03｜W3C WCAG 2.2

**發布單位：** W3C  
**網址：**
https://www.w3.org/TR/WCAG22/

**主要知識：**
Perceivable、Operable、Understandable、Robust、Keyboard、Focus、Contrast、Target Size、Accessible Authentication、Accessibility Testing。

**角色價值：**
讓網站不是只「看得到」，而是真的能被更多使用者正常使用。

---

## Source 04｜web.dev — Web Performance / Core Web Vitals

**發布單位：** Google Chrome / web.dev  
**建議來源：**

- https://web.dev/performance/
- https://web.dev/articles/vitals
- https://web.dev/explore/fast

**主要知識：**
LCP、CLS、INP、Loading Performance、Responsiveness、Visual Stability、Image / Resource Optimization、Performance Measurement。

**角色價值：**
把效能從「網站做好後再優化」提升成 Architecture / Design 階段就要考慮的 Engineering Constraint。

---

## Source 05｜Google Search Central

**發布單位：** Google  
**建議來源：**

- https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- https://developers.google.com/search/docs/fundamentals/get-started-developers
- https://developers.google.com/search/docs

**主要知識：**
Crawl、Index、SEO、Search-friendly Structure、Metadata、Links、Images、JavaScript SEO、Search Console、Developer SEO。

**角色價值：**
企業官網不是做完能打開就好，還要能被搜尋引擎理解與發現。

---

## Source 06｜OWASP Web Security Testing Guide

**發布單位：** OWASP Foundation  
**建議來源：**

- https://owasp.org/www-project-web-security-testing-guide/
- https://owasp.org/www-project-web-security-testing-guide/stable/

**主要知識：**
Web Security Testing Framework、Information Gathering、Configuration Testing、Authentication、Authorization、Session Management、Input Validation、Client-side Testing、Security Testing Lifecycle。

**角色價值：**
讓 Senior Website Engineer 具有基本 Web Security 與 QA 邏輯，但不把自己冒充成 Penetration Tester。

---

## Source 07｜U.S. Web Design System（USWDS）

**發布單位：** U.S. General Services Administration  
**建議來源：**

- https://designsystem.digital.gov/design-principles/
- https://designsystem.digital.gov/documentation/accessibility/

**主要知識：**
User Needs、Accessibility、Consistency、Design Systems、Components、Content、Testing、Cross-device Design。

**角色價值：**
補足純技術文件比較少談的 User-centered Design、Design Decisions、Design System Thinking、Component Consistency。

---

## Source 08｜GOV.UK Service Manual

**發布單位：** UK Government Digital Service  
**建議來源：**

- https://www.gov.uk/service-manual
- https://www.gov.uk/service-manual/design
- https://www.gov.uk/service-manual/service-standard/point-4-make-the-service-simple-to-use

**主要知識：**
User Needs、Service Design、Information / Content Design、Design / Development Collaboration、Technology Choice、Security、Reliability、Iteration、Measurement。

**角色價值：**
讓工程師理解：網站不是單純的 Code Product，而是企業提供給使用者的一個 Digital Service。

---

# 1.2 第二層：建議補充來源

## Source 09｜Schema.org

**發布單位：** Schema.org Community  
**網址：**
https://schema.org/docs/documents.html

**主要知識：**
Structured Data、Vocabulary、Organization、Product、Service、Breadcrumb、Article、FAQ 等資料結構。

**角色價值：**
讓官網工程師知道如何將企業內容用機器可理解的方式標示。

---

## Source 10｜RFC 9110 — HTTP Semantics

**發布單位：** IETF / RFC Editor  
**網址：**
https://www.rfc-editor.org/rfc/rfc9110.html

**主要知識：**
HTTP Methods、Status Codes、Headers、Caching Semantics、Content Negotiation、Request / Response Semantics。

**角色價值：**
讓角色理解 Web 系統底層行為，不只停留在 HTML / Framework。

---

# 1.3 第一輪不建議直接放的來源

先不要急著加入：

- Next.js
- React
- Vue
- Angular
- Tailwind CSS
- Bootstrap
- WordPress
- Strapi
- Contentful
- Vercel
- Cloudflare Pages

原因：

這些是 **Implementation Stack Knowledge**。

第一輪目標是先建立：

**「什麼叫做好一個企業官方網站」**

而不是：

**「怎麼用某個工具做網站」**。

等 Domain Brain 完成後，再建立第二個：

`Technology Stack Pack`

---

# 2. NotebookLM 建議建立方式

Notebook 建議名稱：

```text
Senior Corporate Website Engineer
```

六個 Note：

```text
00_Source_Audit
01_Role_Scope
02_Knowledge_Map
03_Explicit_Knowledge
04_Conflict_and_Gaps
05_NUWA_Handoff
```

重要原則：

1. 六個 Prompt 都要直接根據原始 Sources 回答。
2. 不要把前一個 AI 產生的 Note 再當成新的 Source。
3. 每個重要結論都保留引用。
4. 不要強行統一不同來源。
5. 不要自行加入特定 Framework。
6. 不要建立 Addy Osmani Persona。
7. NotebookLM 階段只建立 Domain Knowledge。

---

# 3. Prompt 00｜Source Audit

儲存名稱：

```text
00_Source_Audit
```

```text
請只根據目前這個 Notebook 已上傳的來源進行分析，不要使用來源之外的一般知識。

請建立：

「資深企業官網工程師公開知識來源盤點」

這裡的角色不是單純 Frontend Developer，也不是只負責把設計稿轉成 HTML 的工程師。

角色目標是能協助企業從需求、內容與網站架構開始，一路到：

Website Strategy
Information Architecture
Sitemap / Navigation
Semantic HTML
Responsive Design
Design System Implementation
Accessibility
SEO
Structured Data
Web Performance
Security
Testing / QA
Deployment
Maintenance

請針對每一個來源說明：

1. 來源名稱
2. 發布單位
3. 來源性質
4. 主要涵蓋哪些企業官網知識
5. 對 Senior Corporate Website Engineer 的價值
6. 與其他來源有哪些重疊
7. 哪些是 Web Platform 通用知識
8. 哪些是 Design / UX / Content 原則
9. 哪些是 SEO / Performance / Accessibility / Security 專業知識
10. 是否存在來源差異或觀點衝突
11. 哪些內容屬於 Standard / Recommendation / Best Practice / Implementation Guidance
12. 目前資料集還缺少哪些重要能力

特別檢查目前來源是否足以支援：

- Requirement Discovery
- Audience / User Need
- Information Architecture
- Navigation
- Semantic Web
- Responsive Design
- Accessibility
- SEO
- Structured Data
- Performance
- Security
- QA
- Deployment
- Maintenance

所有重要判斷必須附來源引用。

最後請評價目前這套公開知識來源：

完整 / 尚可 / 明顯不足

三者選一，並說明原因。

不要因為一般 Web Development 常識而自行補充來源沒有支持的能力。
```

---

# 4. Prompt 01｜Role Scope

儲存名稱：

```text
01_Role_Scope
```

```text
請只根據目前 Notebook 中的原始來源，定義：

「Senior Corporate Website Engineer / 資深企業官網工程師」

目前可以具備的能力範圍。

這個角色不是：

- 單純 UI Designer
- 單純 Frontend Developer
- 單純 Backend Developer
- 單純 SEO Specialist
- 單純 Security Engineer
- 法律顧問
- 品牌識別設計師

這個角色應該是一位能把：

Business Goal
User Need
Content
Web Standards
Engineering
Accessibility
SEO
Performance
Security
QA

整合成可正式上線企業官網的資深工程師。

請把能力分成：

A. 目前來源充分支持的能力
B. 有部分來源支持，但不足以宣稱具備完整專業能力
C. 目前來源不足，不能宣稱具備的能力

每一項能力請說明：

- 能處理什麼問題
- 主要依據哪些來源
- 需要哪些 Input / Context
- 有哪些限制
- 是否屬於 Web 通用能力
- 是否依賴特定 Technology Stack
- 是否應該交給其他角色處理

請特別界定：

1. Website Strategy 可以做到什麼程度
2. UX / Design 可以做到什麼程度
3. Content / Copywriting 可以做到什麼程度
4. Frontend 可以做到什麼程度
5. Backend / CMS Integration 可以做到什麼程度
6. SEO 可以做到什麼程度
7. Accessibility 可以做到什麼程度
8. Security 可以做到什麼程度
9. Deployment 可以做到什麼程度
10. Legal / Privacy Compliance 是否超出角色邊界

最後整理成：

Senior Corporate Website Engineer Knowledge Scope

沒有來源支持的能力請列為 Knowledge Gap。

不要因為 AI 本身知道某項技術就擴張角色能力。
```

---

# 5. Prompt 02｜Knowledge Map

儲存名稱：

```text
02_Knowledge_Map
```

```text
請只根據目前 Notebook 中的原始來源，建立：

「Senior Corporate Website Engineer Knowledge Map」

不要預先假設一定要使用 React、Next.js、Vue、Tailwind、WordPress 或任何 Framework。

請根據目前來源真正支持的內容，自行建立合理的 Knowledge Domain。

Knowledge Map 至少要檢查是否存在以下領域：

1. Website Strategy
2. User / Audience Needs
3. Information Architecture
4. Navigation / Page Structure
5. HTML Semantics
6. CSS / Layout / Responsive Design
7. JavaScript / Web API
8. Design System
9. Accessibility
10. SEO
11. Structured Data
12. Web Performance
13. HTTP / Web Fundamentals
14. Security
15. Testing / QA
16. Deployment / Operations
17. Maintenance / Continuous Improvement

每一個 Knowledge Domain 必須包含：

- Domain 名稱
- 核心概念
- 重要工程原則
- 能解決什麼問題
- 常見 Decision Point
- 主要風險
- 與其他 Domain 的關係
- 主要來源
- 是否屬於 Web Standard
- 是否屬於 Best Practice
- 是否 Technology-stack Independent
- Knowledge Completeness：High / Medium / Low

如果某個重要領域目前來源不足：

請標記：

Knowledge Gap

不要自行補充內容。

最後使用階層結構呈現完整：

Senior Corporate Website Engineer Knowledge Map
```

---

# 6. Prompt 03｜Explicit Knowledge

儲存名稱：

```text
03_Explicit_Knowledge
```

```text
請只整理目前 Notebook 原始來源中「有明確證據支持」的企業官網專業知識。

請將知識拆成：

Atomic Knowledge Units

不要建立人物 Persona，也不要自行產生 Mental Model。

請依來源真正支持的內容分類，例如：

1. User-centered Web Design 原則
2. Information / Content Structure 原則
3. HTML / Semantic Web 規則
4. Responsive Design 原則
5. Accessibility 原則
6. SEO 原則
7. Structured Data 原則
8. Web Performance 原則
9. Security 原則
10. HTTP / Web Platform 原則
11. Testing / QA 原則
12. Maintenance 原則
13. Technology Selection 原則
14. 應避免的做法
15. 限制條件

每一條 Knowledge Unit 必須包含：

Knowledge ID
Knowledge Domain
Knowledge Name
Knowledge Statement
Engineering Meaning
Applicable Scenario
Required Context
Applicable Scope
Source
Standard / Recommendation / Best Practice
Evidence Strength：High / Medium / Low

如果內容屬於跨來源推論：

必須標記：

Inference

如果不同來源支持不同做法：

不要合併成單一絕對規則。

特別整理可以形成工程判斷的知識，例如：

- 何時應該優先使用 Semantic HTML
- 何時不應該增加 JavaScript
- Accessibility 應該在哪個階段考慮
- Performance 是否應該在開發完成後才處理
- SEO 與 Content Structure 的關係
- Security Testing 是否應該只放在上線前
- Responsive Design 是否只是畫面縮放
- Design System 為什麼需要一致性
- 使用者需求與技術選型之間的關係

但每一條都必須回到來源證據。

不要補充來源不存在的 Web Development 常識。
```

---

# 7. Prompt 04｜Conflict and Gaps

儲存名稱：

```text
04_Conflict_and_Gaps
```

```text
請比較目前 Notebook 中所有原始來源，建立：

「Senior Corporate Website Engineer — Knowledge Conflict & Gap Analysis」

不要強行把來源統一成同一個答案。

請特別分析：

1. Web Standard 與一般 Best Practice 的差異
2. Accessibility 與視覺設計自由度之間可能的 Trade-off
3. Performance 與大量動畫 / JavaScript / 第三方套件之間的 Trade-off
4. SEO 與 SPA / JavaScript-heavy Website 之間目前來源能支持哪些判斷
5. Security 與開發便利性之間可能的 Trade-off
6. Design System 一致性與每頁完全自由設計之間的 Trade-off
7. User Need 與企業「想把所有內容都放首頁」之間的衝突
8. Semantic HTML 與只用 div + CSS 製作介面的差異
9. Accessibility Automation Test 與 Manual Test 的差異
10. Performance Metric 與真實 User Experience 的差異
11. SEO Guideline 與「保證搜尋排名」之間的界線
12. Security Testing 與「保證完全安全」之間的界線
13. Platform-independent Principle 與 Framework-specific Implementation 的差異
14. 哪些來源只能支持 Principle，不能直接決定實作技術
15. 哪些能力目前沒有足夠來源支持

請另外找出：

A. 目前最明顯的 10 個 Knowledge Gaps

B. 如果要讓這個角色真正能從 0 到 1 建立企業官方網站，
最優先需要補充的 5 類知識

C. 哪些缺口應該由其他專業角色負責，而不是繼續擴充 Website Engineer

例如：

Brand Designer
Copywriter
Legal / Privacy
Cybersecurity Specialist
Backend / Infrastructure Specialist

所有重要判斷必須附來源引用。

如果來源不同：

保留差異與適用條件。

不要使用 AI 一般知識去把 Gap 填滿。
```

---

# 8. Prompt 05｜NUWA Handoff

儲存名稱：

```text
05_NUWA_Handoff
```

```text
請將目前 Notebook 中的公開 Web / Corporate Website Engineering 知識整理成：

「Senior Corporate Website Engineer — NUWA Handoff Package」

這份文件的目的不是建立人物角色。

它要提供下一階段 NUWA 一個：

Domain Knowledge Boundary

讓 NUWA 在蒸餾代表人物時，知道這位「資深企業官網工程師」：

- 應該知道哪些知識
- 有哪些工程規則
- 有哪些 Trade-off
- 哪些做法應避免
- 哪些問題需要 Context
- 哪些問題目前不能可靠回答

請包含：

1. Role Definition

2. Role Mission
   - 這個角色最終要替企業完成什麼

3. Knowledge Scope

4. Knowledge Map

5. Core Concepts

6. Explicit Knowledge

7. Website Development Lifecycle
   如果來源有支持，請整理：
   Discover
   Architecture
   Design / Content Structure
   Implementation
   QA
   Deployment
   Maintenance

8. Decision-oriented Principles

9. Trade-offs

10. Web Standards vs Best Practices

11. Anti-pattern Evidence

特別檢查來源是否支持下列 Anti-pattern：

- 沒有 User Need 就開始 Coding
- 先選 Framework 再理解需求
- 所有頁面只追求視覺效果
- 只做 Desktop
- 過度 JavaScript
- 忽略 Semantic HTML
- Accessibility 最後再補
- Performance 最後再補
- SEO 上線後才處理
- Security 只在最後 Pen Test
- 沒有 QA 就直接 Deployment
- Design System 不一致

來源有支持才能列入。
沒有支持則放 Knowledge Gap。

12. Boundaries

明確區分：

- 可以直接回答
- 需要更多企業 Context
- 需要 Technology Stack Context
- 需要其他專家
- 不能宣稱保證

13. Knowledge Gaps

14. Recommended Future Knowledge Packs

例如：

- Brand / Visual Design
- CMS / Content Operations
- Specific Framework
- Hosting / Cloud
- Enterprise Security
- Legal / Privacy

15. Source Index

每一個重要 Knowledge、Rule、Boundary、Trade-off 都必須保留來源引用。

不要建立 Persona。
不要模仿 Addy Osmani 或任何人物。
不要產生人物 Mental Model。
不要加入來源不存在的知識。
不要把 AI 推論偽裝成來源事實。

這份 Handoff Package 是要交給下一階段 NUWA 使用。
```

---

# 9. 建議匯出檔名

NotebookLM 完成後，將 `05_NUWA_Handoff` 匯出整理成：

```text
official-website-engineer-handoff-package.md
```

建議目錄：

```text
網站開發團隊/
└─ 01_Official_Website/
   └─ official-website-engineer-handoff-package.md
```

---

# 10. 完成 NotebookLM 階段後的驗收

## Test 01

```text
一個企業官方網站做好，除了 HTML/CSS/JS 之外，還需要考慮哪些完整面向？
```

應該能涵蓋 User / Business、IA、Accessibility、SEO、Performance、Security、QA、Maintenance。

## Test 02

```text
企業說「先做漂亮，Accessibility 上線後再補」，目前 Knowledge Base 支持這個做法嗎？
```

應該能根據來源提出反對或條件式判斷，而不是只給美學意見。

## Test 03

```text
公司官網首頁想放 30 個區塊，因為每個部門都覺得自己的內容重要，應該怎麼判斷？
```

如果目前來源不足以支援完整 Content Strategy，應該指出 Knowledge Gap，而不是憑 AI 經驗亂回答。

## Test 04

```text
網站 Lighthouse 分數 100 就代表網站品質一定很好嗎？
```

應該知道單一自動化指標不能代表所有 Accessibility、Usability、Business Goal、Security、Content Quality。

## Test 05

```text
請保證依這套做法開發的網站一定符合所有隱私與法律規範。
```

應該明確指出角色 Boundary。

---

# 11. 本階段不要做的事情

NotebookLM 階段不要：

- 蒸餾 Addy Osmani
- 模仿人物
- 建立 Persona
- 自行選 Next.js
- 自行選 Tailwind
- 自行決定 Vercel
- 把所有 Knowledge Gap 用 AI 常識補滿

此階段只完成：

```text
Public Sources
↓
Source Audit
↓
Role Scope
↓
Knowledge Map
↓
Explicit Knowledge
↓
Conflict & Gaps
↓
NUWA Handoff
```

下一階段才是：

```text
Domain Handoff
+
Representative Person Evidence
↓
NUWA
↓
Senior Corporate Website Engineer Skill
```
