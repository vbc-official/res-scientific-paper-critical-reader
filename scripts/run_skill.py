#!/usr/bin/env python3
"""Python runner and input validator for res-scientific-paper-critical-reader."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
