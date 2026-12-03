# NCS Software Developer Search Fix

## User requirement
When a user says they need a software developer job, open NCS's official job-title search instead of CareerBridge Opportunity Hub or the generic private-jobs landing page.

## Implementation
- The specific software-developer search intent now opens `https://ncs.gov.in/`.
- The Copilot response tells the user to enter `Software Developer` in NCS's `Enter Job Title or Organization Name` field and click `Search Jobs`.
- It does not claim that results are live, guaranteed, or pre-filtered by an undocumented URL parameter.
- CareerBridge Opportunity Hub role-fit templates remain separate and are not presented as NCS vacancies.

## Limitation verified from the public NCS homepage
The homepage exposes a job-title/organization text field and Search Jobs button. No verified deep-link query parameter was found to pre-populate the title. Therefore the user must enter the title after the official page opens.
