# Critically Evaluating Scientific Papers for Bias, Power, and Validity (Đọc phản biện bài báo khoa học về thiên kiến, độ mạnh và độ tin cậy)

> **Category / Danh mục:** Research, Learning & Critical Thinking | **Repository:** `vbc-official/res-scientific-paper-critical-reader` | **License:** MIT

- **EN:** Audits scientific papers, preprints, and technical studies for statistical power, confounding, p-hacking, internal/external validity, and overclaimed conclusions.
- **VI:** **Đọc phản biện bài báo khoa học về thiên kiến, độ mạnh và độ tin cậy** - Kiểm định bài báo khoa học, bản tiền ấn và nghiên cứu kỹ thuật về sức mạnh thống kê, biến nhiễu, p-hacking, giá trị nội-ngoại và các kết luận suy diễn quá mức.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Critically Evaluating Scientific Papers for Bias, Power, and Validity** (**Đọc phản biện bài báo khoa học về thiên kiến, độ mạnh và độ tin cậy**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Evaluating whether a striking new study or preprint is robust enough to guide product, clinical, or research decisions.
- Preparing for journal club discussions, peer review, or literature synthesis.
- Checking whether a paper's abstract and press coverage match what the data actually supports.

**Sample Prompts (EN / VI):**
- *"Use `res-scientific-paper-critical-reader` to execute Critically Evaluating Scientific Papers for Bias, Power, and Validity for my current project."*
- *"Áp dụng skill `res-scientific-paper-critical-reader` (Đọc phản biện bài báo khoa học về thiên kiến, độ mạnh và độ tin cậy) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Critically Evaluating Scientific Papers for Bias, Power, and Validity."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Methods Before Abstract: Judge a paper by its study design, sample, controls, and statistical plan before trusting its narrative.
- Effect Size Over P-Values: Separate statistical significance (which scales with sample size) from practical/clinical significance and confidence intervals.
- Bias & Incentive Awareness: Check pre-registration, attrition, selective reporting, and funding conflicts.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Paper Text or Key Sections** | Full text, methods, results tables/figures, or structured summary of the paper. |
| **Study Domain & Design** | Field (biomed, ML, economics, psych) and study type (RCT, observational, benchmark). |
| **Decision Context** | How the paper's claims might be used (academic citation, product bet, policy change). |
| **Supplementary Info** | Any available preregistration, code/data links, or conflict-of-interest disclosures. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Paper Text or Key Sections": "<Full text, methods, results tables/figures, or s>",
  "Study Domain & Design": "<Field (biomed, ML, economics, psych) and study t>",
  "Decision Context": "<How the paper's claims might be used (academic c>",
  "Supplementary Info": "<Any available preregistration, code/data links, >"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Verify Claim-to-Design Alignment
  - Compare the title/abstract claims against the actual study design (e.g., observational data claiming causal proof).
  - Check if the research question and primary outcome were preregistered or post-hoc.

### Step 2: Audit Sample, Controls, and Confounding
  - Inspect sample size, recruitment bias, control group validity, and dropout/attrition rates.
  - Identify unmeasured confounders, selection effects, or data leakage (in ML studies).

### Step 3: Inspect Statistical Rigor and Power
  - Check reported effect sizes, confidence intervals, multiple-comparison corrections, and baseline balance.
  - Look for warning signs of p-hacking (convenient subgroup splits, outcome switching, p = 0.048 clusters).

### Step 4: Evaluate Reproducibility and External Validity
  - Check data/code availability, protocol detail, and whether results generalize beyond the narrow test sample.
  - Compare findings against prior meta-analyses or theoretical expectations.

### Step 5: Deliver Calibrated Appraisal Verdict
  - Summarize top strengths, fatal or moderate flaws, and what the study genuinely proves.
  - Assign an overall Evidence Confidence Rating (High, Moderate, Low, Very Low) with conditions for use.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Causal Claim Gate: Observational or cross-sectional designs cannot support unqualified causal claims without rigorous quasi-experimental identification.
- Small-N Volatility Rule: Underpowered studies with large reported effect sizes often suffer from the 'winner's curse' (inflated magnitude).
- Abstract-Results Parity Check: Any claim in the abstract not backed by a primary table or figure in Results must be flagged as unsupported.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Accepting peer-reviewed publication or high journal impact factor as automatic proof of correctness.
- [!] Equating p < 0.05 with large real-world importance while ignoring wide confidence intervals.
- [!] Overlooking data leakage, non-representative benchmarks, or missing ablation baselines in ML papers.

### Verification Checklist
- [ ] Structured critical appraisal scorecard (Design, Sample, Statistics, Validity, Reproducibility).
- [ ] List of specific methodological flaws, confounders, or overclaims.
- [ ] Calibrated summary of what the evidence actually supports.
- [ ] Overall confidence rating and recommended follow-up checks.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/res-scientific-paper-critical-reader.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\res-scientific-paper-critical-reader` (Windows) or `~/.gemini/config/plugins/res-scientific-paper-critical-reader` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/res-scientific-paper-critical-reader/` into `.agents/skills/res-scientific-paper-critical-reader` or `.claude/skills/res-scientific-paper-critical-reader`.

### Repository Layout / Cấu trúc tệp
```text
res-scientific-paper-critical-reader/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/res-scientific-paper-critical-reader/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
