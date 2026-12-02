package com.prj301.pgrkam;

import java.util.*;
import java.util.regex.*;

/**
 * Lightweight, explainable résumé-to-opportunity analyzer for the prototype.
 * It extracts common profile signals locally; it does not claim hiring probability.
 */
public class ResumeMatchService {
    public record Profile(String degree, String targetRole, String location, List<String> skills,
                          String experienceLevel, List<String> educationSignals) {}
    public record Result(Profile profile, List<JobMatchService.Match> matches,
                         String sourceNote, String nextStep) {}

    // Canonical skill names and common résumé wording variants. Keep this deterministic and local.
    private static final Map<String, List<String>> SKILL_ALIASES = createSkillAliases();
    private static final List<String> SKILLS = List.copyOf(SKILL_ALIASES.keySet());
    private static final Map<String, Pattern> SKILL_PATTERNS = createSkillPatterns();

    private static Map<String, List<String>> createSkillAliases() {
        Map<String, List<String>> m = new LinkedHashMap<>();
        add(m,"java","java programming","core java"); add(m,"spring","spring framework");
        add(m,"spring boot","springboot"); add(m,"sql","structured query language");
        add(m,"mysql","my sql"); add(m,"postgresql","postgres","postgre sql");
        add(m,"rest","restful","rest api","rest apis"); add(m,"api","apis","application programming interface");
        add(m,"git","version control"); add(m,"github"); add(m,"javascript","js");
        add(m,"typescript","ts"); add(m,"html","html5"); add(m,"css","css3");
        add(m,"react","react.js","reactjs"); add(m,"node.js","nodejs","node");
        add(m,"express","express.js","expressjs"); add(m,"bootstrap"); add(m,"python","python3");
        add(m,"pandas"); add(m,"numpy"); add(m,"statistics","statistical analysis");
        add(m,"power bi","powerbi"); add(m,"excel","ms excel","microsoft excel");
        add(m,"machine learning","ml","predictive modelling","predictive modeling");
        add(m,"deep learning"); add(m,"scikit-learn","sklearn"); add(m,"tensorflow"); add(m,"pytorch");
        add(m,"docker","containerization"); add(m,"kubernetes","k8s"); add(m,"linux");
        add(m,"networking","computer networks","network administration"); add(m,"aws","amazon web services");
        add(m,"azure","microsoft azure"); add(m,"testing","software testing","test automation");
        add(m,"selenium"); add(m,"siem"); add(m,"security","information security");
        add(m,"cybersecurity","cyber security"); add(m,"incident response"); add(m,"hibernate");
        add(m,"jdbc","java database connectivity"); add(m,"jsp","java server pages");
        add(m,"servlet","servlets","java servlet"); add(m,"android","android development");
        add(m,"c++","cpp"); add(m,"c"); add(m,"communication","communication skills");
        add(m,"mongodb","mongo db"); add(m,"redis"); add(m,"firebase"); add(m,"graphql");
        add(m,"json"); add(m,"xml"); add(m,"microservices","microservice architecture");
        add(m,"agile","scrum"); add(m,"problem solving","problem-solving");
        add(m,"data analysis","data analytics"); add(m,"data visualization","data visualisation");
        add(m,"tableau"); add(m,"etl"); add(m,"nlp","natural language processing");
        add(m,"generative ai","genai"); add(m,"large language models","llm","llms");
        add(m,"prompt engineering"); add(m,"pytorch"); add(m,"junit"); add(m,"maven");
        add(m,"jenkins"); add(m,"ci/cd","continuous integration","continuous delivery");
        add(m,"oauth","oauth2"); add(m,"jwt","json web token"); add(m,"spring security");
        add(m,"requirements","requirements analysis"); add(m,"leadership"); add(m,"teamwork");
        add(m,"sentiment analysis","sentiment analytics"); add(m,"intent scoring","intent score");
        add(m,"authentication","user authentication"); add(m,"analytics dashboard","analytics dashboards","dashboard analytics");
        add(m,"hubspot","hubspot crm"); add(m,"crm integration","crm synchronization","crm sync");
        add(m,"scheduling integration","meeting scheduling","cal.com");
        add(m,"data processing"); add(m,"business intelligence"); add(m,"raspberry pi pico","raspberry pi");
        add(m,"embedded systems"); add(m,"sensor integration","sensors"); add(m,"iot","internet of things");
        add(m,"environmental monitoring"); add(m,"low-power design","low power consumption");
        add(m,"responsive design","responsive interfaces"); add(m,"full-stack development","full stack development","full-stack");
        add(m,"web development"); add(m,"nlp-based intent classification","intent classification");
        add(m,"career guidance"); add(m,"skill gap analysis"); add(m,"study abroad guidance");
        return Collections.unmodifiableMap(m);
    }
    private static void add(Map<String,List<String>> m, String canonical, String... aliases) {
        List<String> all = new ArrayList<>(); all.add(canonical); all.addAll(Arrays.asList(aliases)); m.put(canonical, List.copyOf(all));
    }
    private static Map<String,Pattern> createSkillPatterns() {
        Map<String,Pattern> out = new LinkedHashMap<>();
        for (var e : SKILL_ALIASES.entrySet()) {
            String alternatives = e.getValue().stream().sorted(Comparator.comparingInt(String::length).reversed())
                .map(Pattern::quote).reduce((a,b)->a+"|"+b).orElse(Pattern.quote(e.getKey()));
            out.put(e.getKey(), Pattern.compile("(?<![a-z0-9])(?:"+alternatives+")(?![a-z0-9])", Pattern.CASE_INSENSITIVE));
        }
        return Collections.unmodifiableMap(out);
    }
    private static final List<String> LOCATIONS = List.of(
        "Bengaluru","Bangalore","Mysuru","Mangalore","Mangaluru","Hubballi","Chandigarh","Ludhiana",
        "Amritsar","Delhi","Hyderabad","Pune","Mumbai","Chennai","Kolkata","Noida","Gurugram","Remote"
    );

    public Result analyze(String resumeText, String preferredLocation, String workMode, JobMatchService jobs) {
        String text = resumeText == null ? "" : resumeText;
        String lower = text.toLowerCase(Locale.ROOT);
        if (text.trim().length() < 25 || !hasResumeSignals(lower)) {
            throw new IllegalArgumentException("We couldn't identify enough résumé information. Paste the full résumé, including education, skills, projects or work experience, then try again.");
        }
        Profile p = extract(lower, text, preferredLocation);
        String skills = String.join(", ", p.skills());
        List<JobMatchService.Match> matches = jobs.match(p.degree(), skills, p.targetRole(), p.targetRole(),
            preferredLocation == null || preferredLocation.isBlank() ? p.location() : preferredLocation, workMode);
        String next = matches.isEmpty()
            ? "Add more skills or a preferred location, then run the matcher again."
            : "Start with the top role, review its missing skills, and open the official PGRKAM vacancy hub to verify the live vacancy and employer details.";
        return new Result(p, matches, "Résumé signals are extracted locally from the uploaded text. Job cards are prototype role matches linked to the official PGRKAM vacancy hub; they are not live vacancy claims or hiring predictions.", next);
    }

    private Profile extract(String lower, String original, String preferredLocation) {
        List<String> found = new ArrayList<>();
        for (String s : SKILLS) {
            if (SKILL_PATTERNS.get(s).matcher(original).find()) found.add(s);
        }
        String degree = firstMatch(original, "(?i)\\b(B\\.?\\s*Tech(?:nology)?|B\\.?E\\.?|M\\.?Tech(?:nology)?|M\\.?E\\.?|BCA|MCA|B\\.?Sc|M\\.?Sc)\\b");
        if (degree.isBlank()) degree = lower.contains("computer science") || lower.contains("cse") ? "Computer Science / Engineering" : "Not detected";

        String target = detectRole(lower);
        String location = preferredLocation == null ? "" : preferredLocation.trim();
        if (location.isBlank()) {
            for (String city : LOCATIONS) if (lower.contains(city.toLowerCase(Locale.ROOT))) { location = city; break; }
        }
        String exp = lower.contains("internship") || lower.contains("intern ") ? "Internship / Early career"
            : lower.contains("experience") || lower.contains("worked at") ? "Experience mentioned" : "Student / Fresher";
        List<String> education = new ArrayList<>();
        if (lower.contains("computer science") || lower.contains("cse")) education.add("Computer Science");
        if (lower.contains("engineering") || lower.contains("b.tech") || lower.contains("b.e")) education.add("Engineering");
        if (lower.contains("final year")) education.add("Final-year student");
        return new Profile(degree, target, location, found, exp, education);
    }

    private static boolean hasResumeSignals(String text) {
        int signals = 0;
        for (String marker : List.of("education", "experience", "project", "skills", "intern", "degree", "b.tech", "b.e", "resume", "résumé", "developer", "engineer", "university", "college", "certification"))
            if (text.contains(marker)) signals++;
        return signals >= 2 || SKILL_PATTERNS.values().stream().filter(p -> p.matcher(text).find()).count() >= 3;
    }

    private static String detectRole(String text) {
        // Prefer role families supported by multiple independent signals across skills,
        // experience and project descriptions; do not require the exact role title.
        int fullStack = countAny(text, "react", "node.js", "nodejs", "express", "javascript", "rest api", "mongodb");
        int javaBackend = countAny(text, "java", "spring", "spring boot", "jdbc", "hibernate", "java backend");
        int frontend = countAny(text, "react", "javascript", "html", "css", "responsive");
        int data = countAny(text, "power bi", "data analyst", "pandas", "statistics", "data visualization", "excel");
        int ai = countAny(text, "machine learning", "tensorflow", "pytorch", "nlp", "sentiment analysis", "intent scoring", "generative ai");
        int embedded = countAny(text, "raspberry pi", "sensor", "embedded", "physiological", "environmental monitoring");
        int devops = countAny(text, "docker", "kubernetes", "jenkins", "ci/cd", "aws", "azure");
        int backendNode = countAny(text, "node.js", "nodejs", "express", "mongodb", "rest api", "authentication");
        if (fullStack >= 4 && fullStack >= javaBackend) return "Full Stack Developer";
        if (backendNode >= 4 && backendNode > frontend) return "Node.js Backend Developer";
        if (javaBackend >= 3) return "Java Backend Developer";
        if (ai >= 3) return "AI Application Developer";
        if (data >= 3) return "Data Analyst";
        if (devops >= 3) return "DevOps Engineer";
        if (embedded >= 3) return "Embedded / IoT Developer";
        if (frontend >= 3) return "Frontend Developer";
        return "Software Development Engineer";
    }

    private static int countAny(String text, String... terms) {
        int count = 0;
        for (String term : terms) if (text.contains(term)) count++;
        return count;
    }

    private static String firstMatch(String text, String regex) {
        Matcher m = Pattern.compile(regex).matcher(text);
        return m.find() ? m.group().replaceAll("\\s+", " ").trim() : "";
    }
}
