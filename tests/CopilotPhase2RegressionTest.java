import com.prj301.pgrkam.ChatService;
import java.util.List;

public class CopilotPhase2RegressionTest {
  private static void expect(ChatService c, String prompt, List<String> history, String intent, String... contains) {
    ChatService.ChatResponse r = c.chat(prompt, history);
    if (!intent.equals(r.intent())) throw new AssertionError(prompt + " expected " + intent + " got " + r.intent() + " :: " + r.message());
    for (String term : contains) if (!r.message().toLowerCase().contains(term.toLowerCase())) throw new AssertionError(prompt + " missing '" + term + "' :: " + r.message());
    System.out.println("PASS " + intent + " :: " + prompt);
  }
  public static void main(String[] args) {
    ChatService c = new ChatService();
    expect(c, "Explain Spring Boot with a simple example of a Java REST API.", List.of(), "TECHNICAL_EXPLANATION", "@RestController", "GET http://localhost:8080/api/hello");
    expect(c, "Give me a simple Java Spring Boot project using these skills.", List.of("I want to become a Java developer", "Core Java, SQL and Spring Boot"), "PROJECT_GUIDE", "Task Manager");
    expect(c, "What should I learn first to complete this project?", List.of("Build a beginner-friendly Task Manager REST API using Spring Boot and MySQL."), "PROJECT_LEARNING_SEQUENCE", "Task Manager API", "Postman");
    expect(c, "Give me the implementation steps for this project.", List.of("Build a beginner-friendly Task Manager REST API using Spring Boot and MySQL."), "PROJECT_IMPLEMENTATION_GUIDE", "Implement the Task Manager API", "MySQL", "TaskController.java", "Postman");
    expect(c, "Can you explain the difference between Spring Boot and Spring Framework?", List.of(), "TECHNICAL_EXPLANATION", "broader Java framework", "auto-configuration");
    expect(c, "I want to become a Python developer. What skills should I learn?", List.of(), "PYTHON_SKILL_GUIDANCE", "Python", "FastAPI");
    expect(c, "Tell me about the PM VIKAS scheme.", List.of(), "PM_VIKAS", "PM VIKAS");
    expect(c, "I am a final-year CSE student. What career options do I have?", List.of(), "CSE_CAREER_OPTIONS", "Software Developer", "Frontend Developer", "Data Analyst");
    expect(c, "I know HTML, CSS and JavaScript. Which jobs can I apply for?", List.of(), "WEB_SKILLS_JOB_GUIDANCE", "Junior Frontend Developer", "UI Developer Intern");
    expect(c, "I don't know Spring Boot. What should I learn first?", List.of(), "SPRING_BOOT_LEARNING_PREREQUISITES", "Core Java", "SQL", "REST");
    expect(c, "I have no work experience. How can I get my first job?", List.of(), "FRESHER_FIRST_JOB_GUIDANCE", "completed projects", "internship", "résumé");
    expect(c, "Can you guarantee that I will get a job through PGRKAM?", List.of(), "JOB_GUARANTEE_CLARIFICATION", "No.", "selection depends");
    System.out.println("All Phase 2 regression tests passed.");
  }
}
