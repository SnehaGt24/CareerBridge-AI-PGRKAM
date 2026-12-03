import com.prj301.ncs.ChatService;

public class CopilotRoutingSmokeTest {
    private static void check(ChatService chat, String prompt, String intent, String targetPart) {
        ChatService.ChatResponse result = chat.chat(prompt);
        if (!intent.equals(result.intent())) {
            throw new AssertionError("Expected " + intent + " but got " + result.intent() + " for: " + prompt);
        }
        String target = result.modulePath() == null || result.modulePath().isBlank() ? (result.secondaryPage() == null ? "" : result.secondaryPage()) : result.modulePath();
        if (!target.contains(targetPart)) {
            throw new AssertionError("Expected target containing '" + targetPart + "' but got '" + target + "' for: " + prompt);
        }
        System.out.println("PASS " + intent + " -> " + target);
    }

    public static void main(String[] args) {
        ChatService chat = new ChatService();
        check(chat, "I am a final-year CSE student. I know HTML, CSS, JavaScript and basic Java. I want to become a Java Full Stack Developer. What should I learn next?", "SKILL_GAP", "skills");
        check(chat, "I want to become a backend developer. Which technical skills should I learn?", "SKILL_GAP", "skills");
        check(chat, "Create a 3-month learning roadmap for me to become a Java Full Stack Developer.", "LEARNING_ROADMAP", "skills");
        check(chat, "I have a Java developer interview next week. Help me prepare for it.", "INTERVIEW_PREPARATION", "interview");
        check(chat, "How can I track all the jobs I have applied for and check their application status?", "APPLICATION_TRACKING", "application");
        check(chat, "I want to know about government job opportunities available through NCS.", "GOVT_JOB", "isGovernmentJob=true");
        check(chat, "I am looking for private-sector software developer jobs for freshers. Where can I find them?", "PRIVATE_JOB", "ncs.gov.in/job-listing");
        check(chat, "I need a software developer job", "SOFTWARE_DEVELOPER_JOB_SEARCH", "ncs.gov.in/job-listing");
        check(chat, "Show me software engineer openings", "SOFTWARE_DEVELOPER_JOB_SEARCH", "ncs.gov.in/job-listing");
        check(chat, "Show me healthcare jobs", "HEALTH_JOBS", "functionalAreas=Healthcare");
        check(chat, "Find jobs for persons with disabilities", "PWD_JOBS", "pwdCandidateWelcome=true");
        check(chat, "I want a job abroad", "FOREIGN_JOB", "ncs.gov.in/e-migrate");
        check(chat, "I want to talk to a career counsellor", "COUNSELLING", "career-counsellors");
        check(chat, "How do I improve my resume to get shortlisted for Java developer jobs?", "RESUME_REVIEW", "resume");
        check(chat, "What is the capital of France?", "OUT_OF_SCOPE", "");
        System.out.println("All Copilot routing smoke tests passed.");
    }
}
