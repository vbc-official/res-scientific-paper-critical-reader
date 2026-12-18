<#
.SYNOPSIS
PowerShell runner for standalone skill repository res-scientific-paper-critical-reader.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/res-scientific-paper-critical-reader'
)

$ErrorActionPreference = 'Stop'
$SkillId = '462'
$SkillSlug = 'res-scientific-paper-critical-reader'
$RepoUrl = 'https://github.com/vbc-official/res-scientific-paper-critical-reader.git'

$RequiredInputs = @(
    @{ Field = 'Paper Text or Key Sections'; Detail = 'Full text, methods, results tables/figures, or structured summary of the paper.' },
    @{ Field = 'Study Domain & Design'; Detail = 'Field (biomed, ML, economics, psych) and study type (RCT, observational, benchmark).' },
    @{ Field = 'Decision Context'; Detail = 'How the paper''s claims might be used (academic citation, product bet, policy change).' },
    @{ Field = 'Supplementary Info'; Detail = 'Any available preregistration, code/data links, or conflict-of-interest disclosures.' }
)
$Checklist = @(
    'Structured critical appraisal scorecard (Design, Sample, Statistics, Validity, Reproducibility).',
    'List of specific methodological flaws, confounders, or overclaims.',
    'Calibrated summary of what the evidence actually supports.',
    'Overall confidence rating and recommended follow-up checks.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Critically Evaluating Scientific Papers for Bias, Power, and Validity'
            Category = 'Research, Learning & Critical Thinking'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
