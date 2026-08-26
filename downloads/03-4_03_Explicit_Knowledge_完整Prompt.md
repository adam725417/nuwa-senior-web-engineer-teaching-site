# 03_Explicit_Knowledge｜完整 NotebookLM Prompt

建議 Note 名稱：`03_Explicit_Knowledge`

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
