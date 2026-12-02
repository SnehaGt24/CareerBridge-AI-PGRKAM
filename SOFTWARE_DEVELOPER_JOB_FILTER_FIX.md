# Software Developer Job Search Routing Fix

## Behavior
- Prompts such as `I need a software developer job` and `Show me software engineer openings` route to CareerBridge Opportunity Hub.
- The hub opens with category `Jobs` and search query `software developer` prefilled.
- Explicit private-sector requests continue to use the existing PGRKAM private-jobs navigation.

## Transparency
Opportunity Hub currently contains illustrative role profiles, not verified live vacancies. The filtered result must not be described as a live job listing. For current vacancies, users must verify on the official PGRKAM portal and employer pages.

## Verification
- Java source compilation passed as part of `evaluate.sh`.
- `CopilotRoutingSmokeTest` passed, including the two new software-developer-specific routing cases.
- The broader evaluation script currently reports 19/21; two unrelated existing cases remain failing: the fresher HTML/CSS/JavaScript role-targeting prompt and the Python-versus-Java developer-role prompt.
