# Phase 4 Career Guidance Quality Fixes

## Changes
- Added high-priority response handling for final-year CSE career options.
- Added skill-aware job suggestions for HTML, CSS and JavaScript profiles.
- Added a prerequisite learning sequence for users who are new to Spring Boot.
- Added fresher guidance for users seeking their first job without prior work experience.
- Added an explicit no-guarantee employment clarification for PGRKAM/CareerBridge.
- Kept the existing PGRKAM navigation rules and existing Phase 2 conversation-intelligence behaviour.
- Avoided adding navigation buttons for guidance-only responses where no implemented destination exists.

## Regression verification
Run from the project root:

```powershell
if (Test-Path out) { Remove-Item out -Recurse -Force }
New-Item -ItemType Directory out | Out-Null
$files = Get-ChildItem src,tests -Recurse -Filter *.java | ForEach-Object { $_.FullName }
javac --add-modules jdk.httpserver -d out $files
java --add-modules jdk.httpserver -cp out CopilotPhase2RegressionTest
```

The regression test covers the previous Phase 2 cases plus all five Phase 4 prompts. The local compile and regression run passed in the build environment. Browser retesting is still required before marking Phase 4 complete.
