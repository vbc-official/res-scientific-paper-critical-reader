#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="462"
SKILL_SLUG="res-scientific-paper-critical-reader"
REPO_URL="https://github.com/vbc-official/res-scientific-paper-critical-reader.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Paper Text or Key Sections" "Full text, methods, results tables/figures, or structured summary of the paper."
  printf '  - %s: %s\n' "Study Domain & Design" "Field (biomed, ML, economics, psych) and study type (RCT, observational, benchmark)."
  printf '  - %s: %s\n' "Decision Context" "How the paper's claims might be used (academic citation, product bet, policy change)."
  printf '  - %s: %s\n' "Supplementary Info" "Any available preregistration, code/data links, or conflict-of-interest disclosures."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Structured critical appraisal scorecard (Design, Sample, Statistics, Validity, Reproducibility)."
  printf '%s\n' "2. [ ] List of specific methodological flaws, confounders, or overclaims."
  printf '%s\n' "3. [ ] Calibrated summary of what the evidence actually supports."
  printf '%s\n' "4. [ ] Overall confidence rating and recommended follow-up checks."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
