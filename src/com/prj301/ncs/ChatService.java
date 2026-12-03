package com.prj301.ncs;

import java.util.*;

public class ChatService {
    public record ChatResponse(
        String message,
        String intent,
        double confidence,
        String serviceName,
        String description,
        String actionLabel,
        String modulePath,
        String secondaryActionLabel,
        String secondaryPage,
        List<IntentClassifier.Result> alternatives
    ) {}

    private final List<ServiceInfo> services;
    private final Map<String,ServiceInfo> byIntent = new HashMap<>();
    private final IntentClassifier classifier;

    public ChatService() {
        this.services = KnowledgeBase.services();
        for (ServiceInfo s : services) byIntent.put(s.intent(), s);
        this.classifier = new IntentClassifier(services, 0.20);
    }

    public ChatResponse chat(String message) { return chat(message, List.of()); }

    public ChatResponse chat(String message, List<String> history) {
        if (message == null || message.isBlank()) {
            ServiceInfo oos = byIntent.get("OUT_OF_SCOPE");
            return response("Please tell me what you need help with—for example, finding a job, choosing a career, improving your skills, preparing for an interview, or navigating an NCS service.",
                    "OUT_OF_SCOPE", 0, oos, "", "", List.of());
        }

        // Technical learning questions must be answered directly, not routed to NCS.
        String normalized = message.toLowerCase(Locale.ROOT).replace('’', '\'');
        String context = String.join(" ", history == null ? List.of() : history).toLowerCase(Locale.ROOT);
        // A specific software-developer job request must go to the official NCS job search,
        // not CareerBridge's illustrative Opportunity Hub or a generic category page.
        // The NCS job listing page is opened directly, but no verified query parameter for a
        // job title is available; tell the user the exact title to enter.
        if (isSpecificSoftwareJobSearch(normalized)) return workflowResponse("SOFTWARE_DEVELOPER_JOB_SEARCH", "Software Developer Jobs on NCS",
            "I’m opening the NCS job listing page. Use the portal’s search to look for ‘Software Developer’. This searches for the specific role rather than browsing a general category. Review each result’s employer, eligibility, location and application deadline. I don’t have a verified direct URL that pre-fills this title, so you will need to enter it on the page.",
            "Search Software Developer Jobs on NCS", "https://ncs.gov.in/job-listing",
            "Official NCS job search. Enter ‘Software Developer’ in the search field; results depend on vacancies currently listed by employers.");

        // Direct career-quality answers must take precedence over broad vacancy/guidance classification.
        if (isJobGuaranteeQuestion(normalized)) return workflowResponse("JOB_GUARANTEE_CLARIFICATION", "Employment Expectations",
            "No. Neither NCS nor CareerBridge can guarantee that you will get a job. They can help you access employment opportunities, career guidance and relevant services, but selection depends on your qualifications, eligibility, skills, employer requirements and recruitment decisions. Always verify each vacancy and its official application process.",
            "", "", "Employment support can improve access to opportunities, but it cannot promise selection or placement.");
        if (isFirstJobQuestion(normalized)) return workflowResponse("FRESHER_FIRST_JOB_GUIDANCE", "Getting Your First Software Job",
            "You can start applying as a fresher even without formal work experience. Build evidence of your skills through two or three completed projects, publish clean code and a clear README on GitHub, prepare a one-page résumé, practise Core Java or JavaScript fundamentals and SQL, and apply for graduate, trainee, internship and junior developer roles. For every application, check the required skills and eligibility, tailor your résumé, and prepare to explain exactly what you built. You can also use NCS's private-job listings as one source of opportunities; listings and selection are not guaranteed.",
            "", "", "Practical fresher guidance; vacancy access is separate from a guarantee of employment.");
        if (isSpringBootPrerequisiteQuestion(normalized)) return workflowResponse("SPRING_BOOT_LEARNING_PREREQUISITES", "What to Learn Before Spring Boot",
            "Before starting Spring Boot, learn these foundations in order: (1) Core Java: classes, objects, OOP, interfaces, collections and exceptions; (2) basic SQL and MySQL: tables, joins and CRUD queries; (3) web basics: HTTP methods, status codes, JSON and REST; (4) Maven and how Java dependencies are managed; (5) Git basics. Then start Spring Boot with dependency injection, Spring Web, REST controllers, Spring Data JPA and validation. You do not need to master every topic first—build a small CRUD API as you learn.",
            "View Spring Boot Learning Path", "skills", "This is direct learning guidance; the interactive Skill Roadmap remains planned.");
        if (isWebSkillJobQuestion(normalized)) return workflowResponse("WEB_SKILLS_JOB_GUIDANCE", "Jobs Matching HTML, CSS and JavaScript",
            "With HTML, CSS and JavaScript, you can target Junior Frontend Developer, Junior Web Developer, Website Developer, UI Developer Intern and Frontend Development Intern roles. Strengthen responsive design, DOM manipulation, JavaScript ES6+, browser debugging and Git. Build and deploy two projects—for example, a responsive portfolio and a small application that uses an API—and include live demos and GitHub links in your résumé. Full-stack roles may also require a backend language, APIs and databases, so check each job description before applying.",
            "", "", "Role suggestions are based on the skills you mentioned; check each employer's requirements.");
        if (isCseCareerOptionsQuestion(normalized)) return workflowResponse("CSE_CAREER_OPTIONS", "Career Options for a Final-Year CSE Student",
            "As a final-year CSE student, you can explore several entry-level paths: (1) Software Developer—programming, data structures and problem-solving; (2) Frontend Developer—HTML, CSS, JavaScript and React; (3) Java Backend Developer—Core Java, SQL, JDBC and Spring Boot; (4) QA/Test Engineer—manual testing, test cases and automation basics; (5) Data Analyst—Excel, SQL, Python and data visualization; (6) IT/Technical Support or System Administration—operating systems, networking and troubleshooting. Choose one primary path based on your interests and current skills, build one or two relevant projects, and compare vacancies against their actual requirements. NCS listings can be one source of opportunities, but this answer is career guidance rather than a live vacancy search.",
            "", "", "Career-path guidance for a CSE fresher; roles and eligibility vary by employer.");

        if (isPythonCareerQuestion(normalized)) return workflowResponse("PYTHON_SKILL_GUIDANCE", "Python Developer Skill Path",
            "For a Python developer role, learn Python syntax and core data types, control flow, functions, modules, OOP, exceptions, collections and virtual environments. Then practise Git, SQL, testing with pytest, HTTP and REST APIs. Choose one backend framework—FastAPI or Django—and build a database-backed project. If you prefer automation or data work, add the relevant libraries after the fundamentals.",
            "View Python Learning Path", "skills", "This is a learning recommendation; an interactive Python roadmap is not yet implemented.");
        if (isSpringComparison(normalized)) return workflowResponse("TECHNICAL_EXPLANATION", "Spring Framework vs Spring Boot",
            "Spring Framework is the broader Java framework that provides features such as dependency injection, Spring MVC and transaction management. Spring Boot builds on Spring Framework and reduces setup through auto-configuration, starter dependencies and embedded servers.\n\nIn short: Spring Framework provides the core building blocks; Spring Boot makes it faster to configure and run an application. For example, a Spring MVC app can require explicit server and configuration setup, while a Spring Boot app can use @SpringBootApplication and spring-boot-starter-web to start an embedded server. Both use Spring MVC annotations such as @RestController and @GetMapping.",
            "Read Spring Boot Learning Path", "skills", "Technical explanation only; the interactive Skill Roadmap is planned.");
        if (normalized.contains("project") && (normalized.contains("spring boot") || normalized.contains("java")) && (normalized.contains("give me") || normalized.contains("suggest") || normalized.contains("recommend") || normalized.contains("build"))) return workflowResponse("PROJECT_GUIDE", "Java Spring Boot Project: Task Manager API",
            "Build a beginner-friendly Task Manager REST API using Java, Spring Boot, Spring Web, Spring Data JPA and MySQL. Users can create, view, update and delete tasks. Start with GET /api/tasks and POST /api/tasks, then add GET /api/tasks/{id}, PUT /api/tasks/{id} and DELETE /api/tasks/{id}. Organize the code into model/Task.java, repository/TaskRepository.java, service/TaskService.java and controller/TaskController.java. Test endpoints with Postman, then add validation and error handling.",
            "Open Task Manager Project Guide", "skills", "This is a project guide; a dedicated interactive project workspace is not implemented.");
        if (isProjectImplementationRequest(normalized) && context.contains("task manager")) return workflowResponse("PROJECT_IMPLEMENTATION_GUIDE", "Task Manager API — Implementation Steps",
            "Implement the Task Manager API in this order:\n\n" +
            "1. Create the project: Generate a Maven Spring Boot project with Spring Web, Spring Data JPA, MySQL Driver and Validation dependencies.\n" +
            "2. Create the database: In MySQL, create a database named task_manager_db and configure spring.datasource.url, username and password in application.properties.\n" +
            "3. Create the Task entity: Add Task.java with id, title, description, completed and dueDate fields. Use @Entity, @Id and @GeneratedValue.\n" +
            "4. Create the repository: Add TaskRepository.java extending JpaRepository<Task, Long> so basic database CRUD methods are available.\n" +
            "5. Create the service: Add TaskService.java with methods to list, find, create, update and delete tasks. Handle a missing task with a clear not-found error.\n" +
            "6. Create the controller: Add TaskController.java with GET /api/tasks, GET /api/tasks/{id}, POST /api/tasks, PUT /api/tasks/{id} and DELETE /api/tasks/{id}.\n" +
            "7. Run and test: Start the Spring Boot app, then use Postman to test each endpoint. Verify that created and updated tasks persist in MySQL.\n" +
            "8. Improve reliability: Add request validation, consistent error responses and JUnit tests for service and controller behaviour.\n\n" +
            "Suggested package structure: controller/TaskController.java, service/TaskService.java, repository/TaskRepository.java and model/Task.java. Build and verify one endpoint at a time, starting with POST and GET.",
            "Open Task Manager Project Guide", "skills", "This is a step-by-step implementation guide; a dedicated interactive project workspace is not implemented.");
        if (isProjectFollowUp(normalized) && context.contains("task manager")) return workflowResponse("PROJECT_LEARNING_SEQUENCE", "Task Manager API — Learning Sequence",
            "For the Task Manager API, learn in this order: (1) Java classes, interfaces and collections; (2) HTTP methods, status codes and JSON; (3) Spring Boot project setup and dependency injection; (4) REST controllers and request/response DTOs; (5) SQL and MySQL; (6) Spring Data JPA entities and repositories; (7) service-layer CRUD logic; (8) validation and exception handling; (9) Postman and JUnit tests. Start with GET and POST endpoints, then add update and delete.",
            "Open Task Manager Project Guide", "skills", "This is a guided project sequence; an interactive project workspace is not implemented.");
        if (isTechnicalSpringQuestion(normalized)) return workflowResponse("TECHNICAL_EXPLANATION", "Spring Boot REST API Guide",
            "Spring Boot simplifies Java application setup using auto-configuration, starter dependencies and an embedded server. For a REST API, add the Spring Web dependency and create a controller such as:\n\n@RestController\n@RequestMapping(\"/api\")\npublic class HelloController {\n    @GetMapping(\"/hello\")\n    public Map<String, String> hello() {\n        return Map.of(\"message\", \"Hello from Spring Boot!\");\n    }\n}\n\nRun the application and send GET http://localhost:8080/api/hello. Spring serializes the returned map as JSON.",
            "View Spring Boot Learning Path", "skills", "Technical learning guide; interactive Skill Roadmap remains planned.");

        // Resolve explicit navigation/workflow requests before similarity scoring.
        // This prevents clear resume/study/job prompts from falling into generic guidance.

        // Specific CareerBridge workflows take precedence over broad NCS guidance
        // and vacancy keywords. Keep these checks before TF-IDF classification.
        if (isApplicationTrackingQuestion(normalized)) {
            return workflowResponse("APPLICATION_TRACKING", "Application Tracker",
                "I can help you organize your applications. Track each company, job title, application date, source, current status and next follow-up date. Use statuses such as Applied, Assessment, Interview, Offer, Rejected or Withdrawn. Keep follow-up dates realistic and update the record after each employer response.",
                "Open Application Tracker", "application",
                "Application tracking is a CareerBridge workspace feature. The current page is a planned module; this action opens its placeholder until tracking storage and forms are implemented.");
        }
        if (isInterviewQuestion(normalized)) {
            return workflowResponse("INTERVIEW_PREPARATION", "Interview Coach",
                "For a Java developer interview, prepare in this order: Core Java and OOP; collections, strings and exception handling; SQL joins and database design; JDBC and Hibernate/JPA; Spring Boot and REST APIs; then coding problems and project explanation. Practise explaining one project end-to-end, including design choices, errors you solved and your own contribution. Use a timed mock interview to identify weak areas.",
                "Open Interview Coach", "interview",
                "Interview Coach is currently a planned module. This action opens its placeholder; interactive question banks and mock-interview scoring still need implementation.");
        }
        if (isRoadmapQuestion(normalized)) {
            return workflowResponse("LEARNING_ROADMAP", "3-Month Java Full Stack Roadmap",
                "Month 1 — Core Java and databases: Week 1 OOP, classes, interfaces and exceptions; Week 2 collections, generics, streams and basic coding practice; Week 3 SQL, joins, constraints and MySQL; Week 4 JDBC and a small CRUD console application.\n\n" +
                "Month 2 — Backend development: Week 5 HTTP, JSON and REST fundamentals; Week 6 Spring Boot, dependency injection and configuration; Week 7 Spring Data JPA/Hibernate and validation; Week 8 authentication basics, error handling and API testing. Build a Spring Boot REST API backed by MySQL.\n\n" +
                "Month 3 — Full stack and job readiness: Week 9 connect your JavaScript/React frontend to the API; Week 10 add login, CRUD screens and form validation; Week 11 write tests, use Git branches and deploy the project; Week 12 polish the README, prepare a demo, revise interview topics and tailor your résumé. Aim for a working project, not just course completion.",
                "Open My Skill Roadmap", "skills",
                "Skill Roadmap is currently a planned module. The roadmap above is provided in this Copilot response; the interactive weekly tracker still needs implementation.");
        }
        if (isSkillGapQuestion(normalized)) {
            return workflowResponse("SKILL_GAP", "Java Backend Skill Gap",
                "For a Java backend role, prioritize these skills: Core Java (OOP, collections, exceptions and streams); SQL and MySQL; JDBC; Hibernate/JPA; Spring Boot; REST API design; validation and error handling; unit testing; Git; and basic deployment. Since you already know HTML, CSS, JavaScript and basic Java, start with stronger Core Java plus SQL, then JDBC/JPA, then Spring Boot REST APIs. Build a database-backed CRUD project as you learn.",
                "View My Skill Gap", "skills",
                "Skill Roadmap is currently a planned module. This response identifies the learning gaps, while an interactive skill assessment still needs implementation.");
        }

        String directIntent = directIntent(normalized);
        if ("RESUME_MATCH".equals(directIntent)) {
            return new ChatResponse(
                "I’ll take you to Resume Tailor so you can upload or paste your résumé, review it, and match it against suitable entry-level roles. Add your preferred location to prioritise nearby or remote-compatible roles.",
                "RESUME_MATCH", 0.99, "Resume Matching", "Upload or paste a résumé to extract skills and compare role fit.",
                "", "", "Open Resume Matching", "resume", List.of());
        }
        if ("RESUME_REVIEW".equals(directIntent)) {
            return new ChatResponse(
                "I’ll open Resume Tailor, where you can review your résumé and get practical improvements for a target role.",
                "RESUME_REVIEW", 0.99, "Resume Tailor", "Review and improve your résumé.",
                "", "", "Open Resume Tailor", "resume", List.of());
        }
        IntentClassifier.Prediction p = classifier.predict(message);
        String hintedIntent = directIntent != null ? directIntent : intentHint(normalized);
        if (hintedIntent != null && ("OUT_OF_SCOPE".equals(p.intent()) || p.confidence() < 0.48 || isStrongNavigationHint(normalized, hintedIntent))) {
            p = new IntentClassifier.Prediction(hintedIntent, Math.max(0.78, p.confidence()), p.alternatives());
        }

        ServiceInfo service = byIntent.getOrDefault(p.intent(), byIntent.get("OUT_OF_SCOPE"));
        if ("OUT_OF_SCOPE".equals(service.intent())) {
            return response(
                "I’m here for employment, career planning and NCS service navigation. Try asking about a job search, career choice, skill gap, resume, interview, recruiter outreach, job mela, government/private employment or another NCS service.",
                service.intent(), p.confidence(), service, "", "", p.alternatives());
        }

        String response = tailoredResponse(normalized, service);
        String secondaryLabel = secondaryLabel(service.intent());
        String secondaryPage = secondaryPage(service.intent());
        if ((normalized.contains("resume") || normalized.contains("résumé")) && (normalized.contains("job") || normalized.contains("jobs") || normalized.contains("role") || normalized.contains("roles"))) { secondaryLabel = "Upload résumé + match jobs"; secondaryPage = "resume"; }
        return response(response, service.intent(), p.confidence(), service, secondaryLabel, secondaryPage, p.alternatives());
    }

    /** True when the text refers to the National Career Service (whole-word "ncs", so words like "agencies" never match). */
    private static boolean mentionsNcs(String q) {
        return q.contains("national career service") || java.util.regex.Pattern.compile("\\bncs\\b").matcher(q).find();
    }

    private boolean isSpecificSoftwareJobSearch(String q) {
        boolean softwareRole = q.contains("software developer") || q.contains("software development")
            || q.contains("software engineer") || q.contains("software developer job")
            || q.contains("software jobs");
        boolean jobSeeking = q.contains("need") || q.contains("want a job") || q.contains("looking for")
            || q.contains("find a job") || q.contains("search for") || q.contains("show me")
            || q.contains("vacanc") || q.contains("opening") || q.contains("apply for")
            || q.contains("jobs for") || q.contains("job for");
        return softwareRole && jobSeeking && !q.contains("private") && !q.contains("government")
            && !mentionsNcs(q) && !q.contains("women") && !q.contains("disabil");
    }

    private boolean isJobGuaranteeQuestion(String q) {
        return (q.contains("guarantee") || q.contains("guaranteed") || q.contains("sure shot") || q.contains("100% job"))
            && (q.contains("job") || q.contains("employment") || mentionsNcs(q) || q.contains("careerbridge"));
    }
    private boolean isFirstJobQuestion(String q) {
        boolean asksForSpecificVacancies = (q.contains("private") || q.contains("software developer") || q.contains("developer jobs"))
            && (q.contains("looking for") || q.contains("find") || q.contains("where can i") || q.contains("apply"));
        return !asksForSpecificVacancies
            && (q.contains("no work experience") || q.contains("without work experience") || q.contains("first job")
                || q.contains("fresher") || q.contains("no experience"))
            && (q.contains("job") || q.contains("work") || q.contains("experience") || q.contains("career"));
    }
    private boolean isSpringBootPrerequisiteQuestion(String q) {
        return q.contains("spring boot") && (q.contains("what should i learn") || q.contains("learn first")
            || q.contains("before spring") || q.contains("don't know") || q.contains("do not know")
            || q.contains("dont know") || q.contains("start with"));
    }
    private boolean isWebSkillJobQuestion(String q) {
        boolean hasWebSkills = q.contains("html") && q.contains("css") && q.contains("javascript");
        return hasWebSkills && (q.contains("job") || q.contains("jobs") || q.contains("apply") || q.contains("role") || q.contains("career"));
    }
    private boolean isCseCareerOptionsQuestion(String q) {
        return (q.contains("career options") || q.contains("career paths") || q.contains("what careers") || q.contains("what career"))
            && (q.contains("cse") || q.contains("computer science") || q.contains("final-year") || q.contains("final year"));
    }

    private boolean isPythonCareerQuestion(String q) {
        return q.contains("python") && (q.contains("developer") || q.contains("skills") || q.contains("learn") || q.contains("career"));
    }
    private boolean isSpringComparison(String q) {
        return q.contains("spring boot") && q.contains("spring framework") && (q.contains("difference") || q.contains("vs") || q.contains("versus") || q.contains("compare"));
    }
    private boolean isTechnicalSpringQuestion(String q) {
        return q.contains("spring boot") && (q.contains("explain") || q.contains("example") || q.contains("rest api") || q.contains("controller"));
    }
    private boolean isProjectImplementationRequest(String q) {
        boolean implementationVerb = q.contains("implement") || q.contains("implementation") || q.contains("develop")
            || q.contains("development steps") || q.contains("build steps") || q.contains("how do i build")
            || q.contains("how to build") || q.contains("create the project") || q.contains("setup the project")
            || q.contains("set up the project") || q.contains("steps for this project");
        boolean asksForSteps = q.contains("steps") || q.contains("step by step") || q.contains("how do i") || q.contains("how to");
        return implementationVerb && asksForSteps;
    }
    private boolean isProjectFollowUp(String q) {
        return q.contains("what should i learn first") || q.contains("learn first") || q.contains("complete this project") || q.contains("for this project");
    }

    private ChatResponse workflowResponse(String intent, String serviceName, String message,
                                          String actionLabel, String modulePath, String description) {
        return new ChatResponse(message, intent, 0.99, serviceName, description,
                actionLabel, modulePath, "", "", List.of());
    }

    private boolean isApplicationTrackingQuestion(String q) {
        return (q.contains("track") || q.contains("tracking") || q.contains("status") || q.contains("history"))
            && (q.contains("application") || q.contains("applied") || q.contains("jobs") || q.contains("job"));
    }

    private boolean isInterviewQuestion(String q) {
        return (q.contains("interview") || q.contains("mock interview") || q.contains("technical round"))
            && (q.contains("prepare") || q.contains("preparation") || q.contains("practice") || q.contains("help") || q.contains("java") || q.contains("developer"));
    }

    private boolean isRoadmapQuestion(String q) {
        return (q.contains("roadmap") || q.contains("learning plan") || q.contains("learning path") || q.contains("3-month") || q.contains("3 month") || q.contains("three-month") || q.contains("three month"))
            && (q.contains("java") || q.contains("backend") || q.contains("full stack") || q.contains("developer") || q.contains("software"));
    }

    private boolean isSkillGapQuestion(String q) {
        boolean learningRequest = q.contains("what should i learn") || q.contains("what skills")
            || q.contains("which skills") || q.contains("technical skills") || q.contains("skill gap")
            || q.contains("learn next") || q.contains("skills should i learn") || q.contains("become a backend")
            || q.contains("become a java") || q.contains("become backend");
        boolean developerGoal = q.contains("java") || q.contains("backend") || q.contains("full stack")
            || q.contains("full-stack") || q.contains("software developer") || q.contains("web developer");
        return learningRequest && developerGoal;
    }

    private ChatResponse response(String message, String intent, double confidence, ServiceInfo service,
                                  String secondaryLabel, String secondaryPage,
                                  List<IntentClassifier.Result> alternatives) {
        return new ChatResponse(message, intent, confidence, service.serviceName(), service.description(),
                service.actionLabel(), service.modulePath(), secondaryLabel, secondaryPage, alternatives);
    }

    private String tailoredResponse(String q, ServiceInfo s) {
        return switch (s.intent()) {
            case "ABOUT_NCS" -> "NCS is the National Career Service, run by India’s Ministry of Labour and Employment. I’m opening the official NCS portal so you can explore its services such as job search, career counselling, career centres and job fairs.";
            case "WOMEN_JOB_TYPE_1", "WOMEN_JOB_TYPE_2" -> "I’m opening the official NCS portal; use its Jobs for Women section under Find Jobs. Please verify the job type, eligibility and current vacancy details on the official portal.";
            case "PRIVATE_JOB" -> {
                if (q.contains("java") || q.contains("software") || q.contains("developer") || q.contains("cse")) {
                    if (q.contains("python") && (q.contains("java") || q.contains("developer role") || q.contains("developer roles"))) {
                    yield "With Python and web skills, consider Junior Python Developer, Backend Developer, QA Automation Intern and Junior Web Developer roles. You do not need to learn Java first for every role; choose one target stack, build a project, and compare each vacancy’s requirements. I’m opening NCS’s private-vacancy search.";
                }
                if (q.contains("internship") || q.contains("intern")) {
                    yield "For a Python development internship, target Python Developer Intern, Backend Intern, Automation Intern and Data/QA Intern roles. Highlight Python projects, Git and APIs on your résumé, and verify the internship is current before applying. I’m opening NCS’s private-sector vacancy search.";
                }
                yield "You can target entry-level roles such as Junior Software Developer, Java Developer, Backend Developer and Web Developer. I’m opening NCS’s private-vacancy search for software developer roles. Check each listing for current availability, eligibility and deadlines, then use CareerBridge Opportunities to compare roles with your skills.";
                }
                yield "I’m opening NCS’s private-sector vacancy search. Review the current listings and verify the employer, eligibility and deadline. After you find a role, CareerBridge can help you check role fit, identify skill gaps, tailor your resume and prepare recruiter outreach.";
            }
            case "CAREER_GUIDANCE" -> {
                if (q.contains("java developer") && (q.contains("career") || q.contains("job") || q.contains("become"))) {
                    yield "Java is a useful foundation for developer roles. If Spring Boot is new to you, focus next on Spring Boot fundamentals, REST APIs, SQL integration and one small backend project. NCS also provides vocational guidance covering career planning, job avenues and training information.";
                }
                if (q.contains("three months") || q.contains("3 months") || q.contains("graduation") || q.contains("graduate")) {
                    yield "With about three months left, focus on a small number of target roles rather than applying randomly: complete your career profile, strengthen the highest-priority skills, tailor your resume, apply to relevant vacancies, contact recruiters through public channels and practise interviews. NCS provides employment services and vocational guidance that can support this process.";
                }
                if (q.contains("project") && (q.contains("resume") || q.contains("fresher"))) {
                    yield "For a fresher software résumé, build two or three finished projects that show practical skills: a full-stack job portal with authentication and search, a REST API with a database and tests, and a Python automation or data project. Add a clear README, screenshots, setup steps and what you personally implemented. I’m opening CareerBridge’s skill-planning workflow and NCS’s official career-guidance information.";
                }
                if (q.contains("python") && q.contains("java")) {
                    yield "You can start with Junior Python Developer, Backend Developer, QA Automation Intern or Junior Web Developer roles if your Python/web fundamentals are stronger. Java is useful for Java-specific openings but is not a prerequisite for every developer job. NCS’s vocational guidance page covers career planning, job avenues and training information.";
                }
                yield "NCS’s vocational guidance service covers career planning, courses, training options and job avenues. I’m opening the official guidance page; use CareerBridge’s Skill Plan to turn your chosen direction into weekly learning and project steps.";
            }
            case "COUNSELLING" -> "I’m opening the NCS Career Counsellors page, where you can find a career counsellor. NCS also lists Model Career Centres if you prefer in-person help. Check availability and booking details on the official portal.";
            case "GOVT_JOB" -> "I’m opening NCS’s government job listings. Review each official notification, eligibility criteria and application deadline before applying.";
            case "SELF_EMPLOYMENT" -> "NCS focuses on jobs, career counselling and skilling rather than self-employment schemes, but its portal lists skill-training information that can help you prepare. I’m opening the NCS portal; check the relevant official government scheme pages for entrepreneurship support, eligibility and application instructions.";
            case "WOMEN_JOBS" -> "I’m opening the official NCS portal; use its Jobs for Women section under Find Jobs. Check each listing’s eligibility, location, application deadline and employer details before applying.";
            case "PWD_JOBS" -> "I’m opening NCS job listings where candidates with disabilities are welcome. Check the post’s disability eligibility, required documentation, role requirements and deadline before applying.";
            case "PM_VIKAS" -> "I’m opening the official NCS portal, which lists skill-training providers and career information. For PM VIKAS scheme eligibility, registration and instructions, verify the details on the official scheme source.";
            case "MBA_FPI_GIRLS" -> "I’m opening the MBA FPI Girls programme website you provided. Check the current admission notice, eligibility, fees and deadline directly with the programme.";
            case "FOREIGN_JOB" -> "I’m opening NCS’s e-Migrate page for international jobs. The Government of India’s official e-Migrate portal (emigrate.gov.in) is also the place to check recruiting agents and employers. Verify every employer or recruiting channel, and do not pay unverified recruitment fees.";
            case "FOREIGN_STUDY" -> "NCS does not run a dedicated foreign-study service, so I’m opening the NCS Career Counsellors page for general career counselling alongside CareerBridge Study Abroad Match. Enter your country, course, CGPA and budget to shortlist options, then verify exact programme eligibility, documents, fees, deadlines and visa rules on official university/government pages.";
            case "JOB_MELA" -> "NCS lists job fairs and events on its official portal. Open the portal to check current job fairs, how to register for them and eligibility.";
            case "ARMED_FORCES" -> "I’m opening NCS job listings where ex-servicemen are preferred. If you want to join the armed forces themselves, verify the current notification and eligibility on the official recruitment channel before applying.";
            case "HEALTH_JOBS" -> "I’m opening NCS healthcare and medical job listings. Check each listing’s required qualification or registration, location, employer and application deadline before applying.";
            default -> s.description();
        };
    }

    private String secondaryLabel(String intent) {
        return switch (intent) {
            case "PRIVATE_JOB" -> "Open CareerBridge Opportunities";
            case "GOVT_JOB", "JOB_MELA", "HEALTH_JOBS" -> "Open CareerBridge Opportunities";
            case "CAREER_GUIDANCE", "COUNSELLING" -> "Open CareerBridge Skill Plan";
            case "SELF_EMPLOYMENT" -> "Open CareerBridge Career Plan";
            case "WOMEN_JOBS", "PWD_JOBS", "PM_VIKAS", "MBA_FPI_GIRLS" -> "Open CareerBridge Resources";
            case "FOREIGN_JOB" -> "Open CareerBridge Resources";
            case "FOREIGN_STUDY" -> "Open Study Abroad Match";
            default -> "Open CareerBridge";
        };
    }

    private String secondaryPage(String intent) {
        return switch (intent) {
            case "PRIVATE_JOB", "GOVT_JOB", "JOB_MELA", "HEALTH_JOBS" -> "opportunities";
            case "CAREER_GUIDANCE", "COUNSELLING" -> "skills";
            case "SELF_EMPLOYMENT", "FOREIGN_JOB", "ARMED_FORCES", "WOMEN_JOBS", "PWD_JOBS", "PM_VIKAS", "MBA_FPI_GIRLS" -> "resources";
            case "FOREIGN_STUDY" -> "study";
            default -> "dashboard";
        };
    }

    private String directIntent(String q) {
        if (q.contains("about ncs") || q.contains("what is ncs") || q.contains("what does ncs do") || q.contains("national career service")) return "ABOUT_NCS";
        if (q.contains("women") || q.contains("female") || q.contains("girls")) {
            if (q.contains("type 1") || q.contains("category 1") || q.contains("job_type=1")) return "WOMEN_JOB_TYPE_1";
            if (q.contains("type 2") || q.contains("category 2") || q.contains("job_type=2")) return "WOMEN_JOB_TYPE_2";
        }
        if (q.contains("pm vikas")) return "PM_VIKAS";
        if (q.contains("mba fpi") || q.contains("mbafpi") || (q.contains("food processing") && q.contains("girls") && q.contains("mba"))) return "MBA_FPI_GIRLS";
        if ((q.contains("person with disabilit") || q.contains("persons with disabilit") || q.contains("pwd job") || q.contains("pwd jobs") || q.contains("disabled candidate") || q.contains("disability job"))) return "PWD_JOBS";
        if (q.contains("healthcare job") || q.contains("health care job") || q.contains("medical job") || q.contains("nursing job") || q.contains("jobs for nurses") || q.contains("hospital job") || q.contains("jobs in healthcare") || q.contains("jobs in the health sector") || q.contains("health sector job") || q.contains("pharmacy job") || q.contains("paramedic")) return "HEALTH_JOBS";
        if ((q.contains("jobs for women") || q.contains("job for women") || q.contains("women job") || q.contains("jobs for girls") || q.contains("female candidates"))) return "WOMEN_JOBS";
        if (q.contains("self-employment") || q.contains("self employment") || q.contains("start my own business") || q.contains("entrepreneur")) return "SELF_EMPLOYMENT";
        if ((q.contains("counselling session") || q.contains("counseling session") || q.contains("book counselling") || q.contains("book counseling") || q.contains("career counsellor appointment") || q.contains("career counselor appointment"))) return "COUNSELLING";
        if (q.contains("project") && (q.contains("fresher") || q.contains("resume") || q.contains("résumé"))) return "CAREER_GUIDANCE";
        boolean resume = q.contains("resume") || q.contains("résumé");
        if (resume && (q.contains("matching") || q.contains("match") || q.contains("upload") || q.contains("suitable jobs") || q.contains("job matching"))) return "RESUME_MATCH";
        if (resume && (q.contains("improv") || q.contains("review") || q.contains("strengthen") || q.contains("better") || q.contains("feedback"))) return "RESUME_REVIEW";
        if ((q.contains("study abroad") || q.contains("study overseas") || q.contains("masters") || q.contains("master's") || q.contains("master degree") || q.contains("admission requirement") || q.contains("universit"))
                && !q.contains("job abroad") && !q.contains("work abroad")) return "FOREIGN_STUDY";
        if ((q.contains("internship") || q.contains("intern")) && (q.contains("python") || q.contains("developer") || q.contains("software") || q.contains("programming"))) return "PRIVATE_JOB";
        if ((q.contains("python") && q.contains("java") && (q.contains("developer") || q.contains("role"))) ||
                (q.contains("software developer") && (q.contains("fresher") || q.contains("entry-level") || q.contains("entry level")))) return "PRIVATE_JOB";
        if (q.contains("government job") || q.contains("government jobs") || q.contains("govt job") || q.contains("government vacancy") || q.contains("government recruitment") || q.contains("govt-jobs")) return "GOVT_JOB";
        if (q.contains("private job") || q.contains("private software") || q.contains("private sector") || q.contains("software developer job") || q.contains("software jobs")) return "PRIVATE_JOB";
        if (q.contains("career after") || q.contains("choose a career") || q.contains("career choice") || q.contains("career guidance") || q.contains("career counselling") || q.contains("career counseling")) return "CAREER_GUIDANCE";
        return null;
    }

    private boolean isStrongNavigationHint(String q, String intent) {
        return switch (intent) {
            case "FOREIGN_STUDY" -> q.contains("study abroad") || q.contains("masters") || q.contains("master's") || q.contains("admission requirement") || q.contains("universit");
            case "GOVT_JOB" -> q.contains("government") || q.contains("govt job");
            case "WOMEN_JOBS", "WOMEN_JOB_TYPE_1", "WOMEN_JOB_TYPE_2" -> q.contains("women") || q.contains("girls") || q.contains("female"); 
            case "ABOUT_NCS" -> mentionsNcs(q);
            case "PWD_JOBS" -> q.contains("disabilit") || q.contains("pwd") || q.contains("disabled");
            case "HEALTH_JOBS" -> q.contains("health") || q.contains("medical") || q.contains("nurs") || q.contains("hospital") || q.contains("pharma") || q.contains("paramedic");
            case "PM_VIKAS" -> q.contains("pm vikas");
            case "MBA_FPI_GIRLS" -> q.contains("mba fpi") || q.contains("mbafpi");
            case "SELF_EMPLOYMENT" -> q.contains("self-employment") || q.contains("self employment") || q.contains("entrepreneur");
            case "COUNSELLING" -> q.contains("counselling session") || q.contains("counseling session");
            case "PRIVATE_JOB" -> q.contains("internship") || q.contains("intern") || q.contains("software developer") || q.contains("developer roles");
            case "CAREER_GUIDANCE" -> q.contains("career after") || q.contains("choose a career") || q.contains("career guidance");
            default -> false;
        };
    }

    private String intentHint(String q) {
        if (q.matches(".*\\b(cricket|football|weather|movie|movies|song|songs|restaurant|joke|capital|calculator|calculate|math)\\b.*")) return "OUT_OF_SCOPE";
        if ((q.contains("java") || q.contains("software developer") || q.contains("software job") || q.contains("cse student"))
                && (q.contains("job") || q.contains("jobs") || q.contains("target") || q.contains("role") || q.contains("roles"))) return "PRIVATE_JOB";
        if (q.contains("career") || q.contains("three months") || q.contains("3 months")
                || q.contains("graduation") || q.contains("graduate") || q.contains("what should i do")) return "CAREER_GUIDANCE";
        if (q.contains("government job") || q.contains("govt job") || q.contains("public sector") || q.contains("government recruitment")) return "GOVT_JOB";
        if (q.contains("job mela") || q.contains("job fair") || q.contains("recruitment drive")) return "JOB_MELA";
        if (q.contains("self employment") || q.contains("self-employment") || q.contains("start my own business") || q.contains("entrepreneur")) return "SELF_EMPLOYMENT";
        if (q.contains("pm vikas")) return "PM_VIKAS";
        if (q.contains("mba fpi") || q.contains("mbafpi")) return "MBA_FPI_GIRLS";
        if (q.contains("jobs for women") || q.contains("women job") || q.contains("jobs for girls")) return "WOMEN_JOBS";
        if (q.contains("pwd jobs") || q.contains("persons with disabilities") || q.contains("disabled candidates")) return "PWD_JOBS";
        if (q.contains("job abroad") || q.contains("work abroad") || q.contains("overseas employment")) return "FOREIGN_JOB";
        if ((q.contains("resume") || q.contains("résumé")) && (q.contains("job") || q.contains("jobs") || q.contains("role") || q.contains("roles"))) return "PRIVATE_JOB";
        if (q.contains("study abroad") || q.contains("masters abroad") || q.contains("study overseas") || q.contains("which universities") || q.contains("university can i apply")) return "FOREIGN_STUDY";
        return null;
    }

    public List<ServiceInfo> services() { return services; }
    public IntentClassifier classifier() { return classifier; }
}
