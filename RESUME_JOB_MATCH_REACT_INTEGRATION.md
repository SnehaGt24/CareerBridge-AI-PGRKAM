# Resume + Job Match — React/Java Integration

## Implemented in this build
- Replaced the React `PLANNED MODULE` placeholder with a working Resume + Job Match page.
- Connected the React form to the existing authenticated Java endpoints:
  - `POST /api/resume-match` → `ResumeMatchService` + `JobMatchService`
  - `POST /api/resume-review` → `ResumeReviewService`
- Added browser-side extraction for selectable-text PDF, DOCX, TXT and Markdown files (8 MB maximum), plus direct résumé text paste.
- Prefills preferred location and work preference from the React Career Passport state when the page loads.
- Displays extracted degree, target role, location, experience and skills; role-fit scores; matched and missing skills; location/work-mode fit; roadmap and official PGRKAM verification links.
- Adds an optional role-specific résumé review showing strengths, improvements, missing sections and keyword tips.
- Résumé text is not saved to localStorage by this page. It is sent to the authenticated Java API only when the user submits the analysis/review form.

## Important boundaries
- The matching engine is deterministic heuristic role matching, not a machine-learning hiring predictor.
- Returned role matches are role profiles, not verified live vacancies. The PGRKAM link is a verification destination; no live PGRKAM API/feed is claimed.
- Existing backend authentication remains required for both endpoints.

## Manual verification still required
1. Sign in to the React workspace.
2. Open Resume + Job Match from the sidebar.
3. Upload a text-based PDF, DOCX, TXT or MD résumé, or paste résumé text.
4. Set a preferred location/work mode if desired and click Analyze résumé & find matching jobs.
5. Confirm extracted profile details and role-match cards appear.
6. Try a short/non-résumé text and confirm the service displays a useful validation error.
7. Run Review résumé and confirm the review output appears.
8. Confirm unauthenticated requests are rejected by the backend.

The Java sources compile with `javac --add-modules jdk.httpserver`. The React production build and browser-level tests must be run on the user's machine by `run-react.bat` after npm dependencies are installed.
