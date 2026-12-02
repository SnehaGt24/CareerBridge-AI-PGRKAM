# Opportunity Hub rebuild — 04 November 2026

## What changed
- Removed the six illustrative/demo cards from the React Opportunity Hub.
- Added a Career Passport-based `Analyze My Opportunities` action.
- The analysis reads the same `cb-career-profile` localStorage record used by the Career Passport form (and has a compatibility fallback for `careerBridgeProfile`).
- Added a transparent heuristic relevance score using target-role text, saved skills, and preferred location. It is not a hiring probability or eligibility decision.
- Added employer career-page vacancy cards with direct source links, source-reported role/location/level/date details where available, and a warning to re-check current status before applying.
- Added an official PGRKAM vacancies-directory link. The public PGRKAM page directs users to “View Vacancies” and instructs them to verify eligibility, deadlines and details with the employer advertisement. This build does NOT claim a live PGRKAM API/feed and does not invent individual PGRKAM vacancy cards.
- Saved opportunity IDs continue to use `cb-saved-opportunities` in browser localStorage.

## Employer source pages included
- New Street Technologies — Associate Software Engineer: https://newstreettech.com/careers/associate-software-engineer
- HCLTech — Campus-Beginner: https://careers.hcltech.com/job/Campus-Beginner/167869-en_US/
- Cargill — Associate Professional, Software Engineering: https://careers.cargill.com/en/job/bengaluru/associate-professional-software-engineering/23251/102025562464
- Cisco — Software Engineer: https://talentbridge.cisco.com/en/job/software-engineer-57066
- Wipro — Developer L3: https://careers.wipro.com/job/DEVELOPER-L3/204921-en_US/
- AdaptNXT — Java Developer (Fresher / 0–1 Year Exp), React Frontend Developer (Fresher / 0–1 Year Exp), Flutter Developer (Fresher / 0–1 Year Exp): https://www.adaptnxt.com/jobs/
- Microsoft India careers: https://careers.microsoft.com/v2/global/en/locations/india.html

## Official PGRKAM source
- Vacancies directory: https://pgrkam.com/search-results/?job_type=2
- PGRKAM explicitly advises candidates to check the employer/advertisement for eligibility, last date and other details.

## Important limitations
- Employer openings are a source-backed snapshot checked on 04 Nov 2026, not a continuously refreshed aggregator feed. Employers may close or change roles after this date.
- PGRKAM is linked as an official vacancy directory; there is no authorized API integration in this project version.
- Job cards are not guaranteed suitable for every candidate. The relevance score is an explainable keyword heuristic, not an ML model, ATS score, selection chance, or eligibility confirmation.
- Users must verify the vacancy status, eligibility, work mode and deadline on the linked employer/PGRKAM page before applying.

## Manual validation checklist
1. Save Career Passport with a target role, preferred location and skills.
2. Open Opportunity Hub; verify the target role and location are read from the saved profile.
3. Click Analyze My Opportunities; verify a completion message and per-card relevance score appear.
4. Change Career Passport skills and save; return to Opportunity Hub and analyze again; verify scores/order update.
5. Search by company/title/skill and filter by location.
6. Open employer links and verify they lead to the named employer's career page.
7. Open PGRKAM vacancies and verify the official directory opens.
8. Save an opportunity and refresh; verify saved state persists.

## Build status
Java backend compilation was successful in the build environment. A Vite production build could not be run here because frontend dependencies were not installed and npm installation timed out. Run `run-react.bat` on the user's Windows machine to install dependencies, build, and launch; browser validation is still required.


## Follow-up UI/link update — 04 Nov 2026
- Updated all PGRKAM vacancy destinations across React PGRKAM Services, Opportunity Hub, legacy web resources, and Java role-match action URLs to `https://pgrkam.com/search-results/?job_type=2`.
- Moved the PGRKAM vacancy-source panel to the bottom of Opportunity Hub, after employer vacancy cards and the disclaimer.
- This is the user-specified PGRKAM private-jobs search URL (`job_type=2`); individual PGRKAM listings are still opened on the official portal and are not copied into CareerBridge without a verified feed.
