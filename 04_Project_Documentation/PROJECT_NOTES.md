# CareerBridge AI — Updated Project Notes

## New product direction — September 2026

The prototype now uses the student's résumé as a primary starting point:

**Upload résumé → extract profile signals → match role types → prioritise preferred location → verify current PGRKAM vacancy → apply / prepare**

A second path strengthens the study-abroad module:

**Career Passport → university profile matching → eligibility guidance → documents → application steps → official university/government links**

## Resume-to-job matching

`ResumeMatchService` performs lightweight local extraction from résumé text. It detects common degree terms, technical skills, experience signals and common locations. It then calls `JobMatchService` to produce explainable role matches.

The matcher reports:
- resume / role fit score
- matched skills
- missing skills
- preferred-location match
- remote availability
- work mode
- preparation roadmap
- official PGRKAM vacancy hub link

The location ordering is intentionally transparent: an exact preferred-city match gets the highest location priority, a remote-compatible role gets a secondary priority, and other locations remain available without claiming physical distance or guaranteed availability.

## PGRKAM boundary

The prototype does **not** claim to ingest the live PGRKAM vacancy database. The PGRKAM vacancies page itself tells candidates to check the employer/advertisement for current eligibility, deadline and other details. Therefore the UI labels the internal role catalogue as a prototype match and sends the user to the official PGRKAM vacancy hub for verification.

## Study Abroad matching

`StudyAbroadService` now returns detailed university profile records containing:
- university, city, country and institution type
- representative programme areas
- duration/intake guidance
- profile-match heuristic
- academic eligibility guidance
- language requirement guidance
- test requirement guidance
- work-experience guidance
- document checklist
- step-by-step application guidance
- official university/application URL
- official country-level study/visa guidance URL

The university data is deliberately phrased as guidance rather than a promise of admission. Exact requirements must be checked on the selected programme's official page.

## AI Career Copilot

The Copilot still provides official PGRKAM navigation, and it now also points supported queries toward the new workflows:
- resume + job/role questions → Resume + Job Match
- study abroad / university questions → Study Abroad Match
- private/government/job-mela questions → Opportunities + PGRKAM
- career-choice questions → PGRKAM vocational guidance

## Existing modules retained

Career Passport, manual Opportunities, Apply Smart, Applications, Recruiter Connect, Resume Review, Skill Plan, Interview Coach, PGRKAM Resources and Job Safety Check remain part of the project.

## Validation completed

- Java compilation succeeds with the JDK HTTP server stack.
- Built-in Copilot intent suite remains 6/6 (100% demo accuracy).
- `/api/resume-match` returns extracted profile signals and role matches.
- `/api/study-abroad` returns detailed university records and application guidance.
- Browser-side JavaScript passes `node --check`.
- The application keeps the existing light UI.

## Resume + Job Match upgrade (2026-10-23)
- Expanded deterministic skill extraction with common aliases and additional modern skills (TypeScript, Node.js, Express, MongoDB, DevOps, AI/ML, data engineering, CI/CD, LLMs, and more).
- Added a résumé-signal guard so short/irrelevant text returns a clear validation response instead of misleading role matches.
- Added DevOps Engineer, AI/ML Engineer, and Data Engineer prototype role profiles.
- Capped heuristic role-fit scores at 95 to avoid implying certainty or a hiring probability.
- Added explicit API error responses for invalid résumé input and unexpected analysis errors.
- PDF page text extraction now runs concurrently and reports when a PDF has no selectable text.
- Frontend validates the analysis response before rendering results.
- Validation: Java sources compile; built-in Copilot routing evaluation passes 21/21 cases. The 5-second résumé-analysis target still needs to be measured on the user's machine and is not guaranteed by these code changes alone.


## Resume + Job Match update (professional résumé test)
- Expanded local skill extraction for project evidence such as sentiment analysis, intent scoring, authentication, analytics dashboards, CRM integrations, meeting scheduling, NLP intent classification, and embedded/IoT projects.
- Improved target-role detection to use multiple independent technical signals from the whole résumé rather than requiring an exact role title.
- Added role profiles for Full Stack Developer, Node.js Backend Developer, Software Development Engineer, and AI Application Developer, with requirements aligned to the relevant stack.
- Adjusted fit scoring so exact target-role alignment is distinguished from related role families; scores remain heuristic fit indices, not hiring probabilities.
- Smoke-tested against the supplied professional résumé: target role detected as Full Stack Developer; React, Node.js, Express, MongoDB, REST and Git matched to the Full Stack role; missing skills are role-specific.
- Java source compilation passed. Full interactive browser testing and real-device timing are still required.

## Interview Simulator upgrade (Phase 1)

The existing Interview Coach has been upgraded in the React frontend. It now supports HR, Technical, Project, Resume and Full mock sessions; Beginner, Intermediate and Advanced difficulty; role-specific question sets; a transparent 100-point practice rubric; per-question feedback; and saved session history (including answers and rubric breakdowns) in the existing `cb-interview-history` browser key. The existing account-isolation mechanism scopes this key when users switch accounts.

Scoring is deterministic local practice guidance based on answer relevance, explanation, practical evidence, structure and completeness. It does not verify technical correctness, call an external AI model, predict hiring outcomes or guarantee readiness. The Java `/api/interview` recruiter scheduling endpoint is unchanged.

Automated pure-logic tests: `node --test tests/interviewRubric.test.mjs`.
