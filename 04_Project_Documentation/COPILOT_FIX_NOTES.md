# CareerBridge Copilot routing fix

## What changed
- Added deterministic workflow routing before TF-IDF similarity classification for skill-gap questions, backend/full-stack learning requests, 3-month roadmaps, interview preparation, and application tracking.
- Prevents broad `CAREER_GUIDANCE` and vacancy keywords from stealing these specific CareerBridge requests.
- Keeps previously passing routes for PGRKAM government jobs, private-sector jobs, resume assistance, and out-of-scope questions.
- Internal destinations use the existing React navigation keys: `skills`, `interview`, and `application`.
- Responses disclose that Skill Roadmap, Interview Coach, and Application Tracker are currently planned placeholders; navigation does not imply those modules are fully implemented.

## Verification
Java source compilation and the routing smoke test were run successfully in the build environment.

To run the smoke test locally from the project root (JDK 17+):

```powershell
$files = Get-ChildItem -Recurse -Filter *.java -Path src,tests | ForEach-Object { $_.FullName }
New-Item -ItemType Directory -Force build\test-classes | Out-Null
javac -encoding UTF-8 -d build\test-classes $files
java -cp build\test-classes CopilotRoutingSmokeTest
```

Then run the website normally from PowerShell with:

```powershell
.\run.bat
```

## Phase 2 conversation-intelligence regression fixes
- React sends recent conversation messages to `/api/chat`; the New conversation control clears that context.
- Added explicit Python developer skill guidance, Spring Framework vs Spring Boot comparison, Java Spring Boot Task Manager project guide and project-specific follow-up learning sequence.
- Narrowed the broad Spring Boot to PGRKAM Career Guidance fallback.
- Added `tests/CopilotPhase2RegressionTest.java`.
- Java compilation succeeded; all 6 new Phase 2 regression tests and all 9 existing routing smoke tests passed. React production build was not run because frontend dependencies are absent in this environment.
