import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "462",
  "slug": "res-scientific-paper-critical-reader",
  "title": "Critically Evaluating Scientific Papers for Bias, Power, and Validity",
  "description": "Audits scientific papers, preprints, and technical studies for statistical power, confounding, p-hacking, internal/external validity, and overclaimed conclusions.",
  "category": "Research, Learning & Critical Thinking",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Paper Text or Key Sections",
      "detail": "Full text, methods, results tables/figures, or structured summary of the paper."
    },
    {
      "field": "Study Domain & Design",
      "detail": "Field (biomed, ML, economics, psych) and study type (RCT, observational, benchmark)."
    },
    {
      "field": "Decision Context",
      "detail": "How the paper's claims might be used (academic citation, product bet, policy change)."
    },
    {
      "field": "Supplementary Info",
      "detail": "Any available preregistration, code/data links, or conflict-of-interest disclosures."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Verify Claim-to-Design Alignment",
      "actions": [
        "Compare the title/abstract claims against the actual study design (e.g., observational data claiming causal proof).",
        "Check if the research question and primary outcome were preregistered or post-hoc."
      ]
    },
    {
      "stepTitle": "Audit Sample, Controls, and Confounding",
      "actions": [
        "Inspect sample size, recruitment bias, control group validity, and dropout/attrition rates.",
        "Identify unmeasured confounders, selection effects, or data leakage (in ML studies)."
      ]
    },
    {
      "stepTitle": "Inspect Statistical Rigor and Power",
      "actions": [
        "Check reported effect sizes, confidence intervals, multiple-comparison corrections, and baseline balance.",
        "Look for warning signs of p-hacking (convenient subgroup splits, outcome switching, p = 0.048 clusters)."
      ]
    },
    {
      "stepTitle": "Evaluate Reproducibility and External Validity",
      "actions": [
        "Check data/code availability, protocol detail, and whether results generalize beyond the narrow test sample.",
        "Compare findings against prior meta-analyses or theoretical expectations."
      ]
    },
    {
      "stepTitle": "Deliver Calibrated Appraisal Verdict",
      "actions": [
        "Summarize top strengths, fatal or moderate flaws, and what the study genuinely proves.",
        "Assign an overall Evidence Confidence Rating (High, Moderate, Low, Very Low) with conditions for use."
      ]
    }
  ],
  "rules": [
    "Causal Claim Gate: Observational or cross-sectional designs cannot support unqualified causal claims without rigorous quasi-experimental identification.",
    "Small-N Volatility Rule: Underpowered studies with large reported effect sizes often suffer from the 'winner's curse' (inflated magnitude).",
    "Abstract-Results Parity Check: Any claim in the abstract not backed by a primary table or figure in Results must be flagged as unsupported."
  ],
  "pitfalls": [
    "Accepting peer-reviewed publication or high journal impact factor as automatic proof of correctness.",
    "Equating p < 0.05 with large real-world importance while ignoring wide confidence intervals.",
    "Overlooking data leakage, non-representative benchmarks, or missing ablation baselines in ML papers."
  ],
  "checklist": [
    "Structured critical appraisal scorecard (Design, Sample, Statistics, Validity, Reproducibility).",
    "List of specific methodological flaws, confounders, or overclaims.",
    "Calibrated summary of what the evidence actually supports.",
    "Overall confidence rating and recommended follow-up checks."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
