package com.prj301.ncs;

import com.sun.net.httpserver.*;
import java.io.*;
import java.net.InetSocketAddress;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.util.*;
import java.util.concurrent.Executors;

public class Main {
    private static final int PORT=Integer.parseInt(System.getProperty("port","8080"));
    private static final ChatService CHAT=new ChatService();
    private static final JobMatchService JOBS=new JobMatchService();
    private static final ResumeMatchService RESUME_MATCH=new ResumeMatchService();
    private static final StudyAbroadService STUDY=new StudyAbroadService();
    private static final ResumeReviewService RESUMES=new ResumeReviewService();
    private static final RecruitmentService RECRUITMENT=new RecruitmentService();
    private static final CareerPortalService PORTAL=new CareerPortalService();
    private static final EmployerDirectoryService EMPLOYERS=new EmployerDirectoryService();
    private static final EmailAuthService AUTH=new EmailAuthService();
    private static Path webRoot;

    public static void main(String[] args)throws Exception{
        if(args.length>0&&"--evaluate".equalsIgnoreCase(args[0])){evaluate();return;}
        webRoot=locateWebRoot();
        HttpServer server=HttpServer.create(new InetSocketAddress(PORT),0);
        server.createContext("/api/health",ex->sendJson(ex,200,"{\"status\":\"ok\",\"project\":\"PRJ_301\"}"));
        server.createContext("/api/auth/me",Main::handleAuthMe);
        server.createContext("/auth/email",Main::handleEmailLogin);
        server.createContext("/auth/register",Main::handleRegister);
        server.createContext("/auth/logout",Main::handleLogout);
        server.createContext("/api/intents",ex->{if(!"GET".equals(ex.getRequestMethod())){sendJson(ex,405,"{\"error\":\"Method not allowed\"}");return;}sendJson(ex,200,JsonUtil.services(CHAT.services()));});
        server.createContext("/api/chat",Main::handleChat);
        server.createContext("/api/job-match",Main::handleJobMatch);
        server.createContext("/api/study-abroad",Main::handleStudyAbroad);
        server.createContext("/api/resume-review",Main::handleResumeReview);
        server.createContext("/api/resume-match",Main::handleResumeMatch);
        server.createContext("/api/hr-contact",Main::handleHrContact);
        server.createContext("/api/interview",Main::handleInterview);
        server.createContext("/api/application",Main::handleApplication);
        server.createContext("/api/hr-directory",Main::handleHrDirectory);
        server.createContext("/api/public-contact",Main::handlePublicContact);
        server.createContext("/",Main::serveStatic);
        server.setExecutor(Executors.newCachedThreadPool());
        server.start();
        System.out.println("CareerBridge AI — NCS Career Copilot is running.");
        System.out.println("Open the unified CareerBridge AI website: http://localhost:"+PORT);
        System.out.println("Modules: My Career | AI Copilot | Opportunities | Passport | Applications | Recruiter | Resume | Skill Plan | Interview | NCS Resources");
    }

    private static void handleChat(HttpExchange ex)throws IOException{
        // Career guidance and public NCS navigation are available without a session.
        // Personal workspace APIs remain protected by requireAuth().
        if(!"POST".equals(ex.getRequestMethod())){sendJson(ex,405,"{\"error\":\"Use POST\"}");return;}
        String body=readBody(ex);
        sendJson(ex,200,JsonUtil.chatResponse(CHAT.chat(JsonUtil.extractMessage(body), JsonUtil.extractStringArray(body,"history"))));
    }
    private static void handleJobMatch(HttpExchange ex)throws IOException{
        if(!requireAuth(ex))return;
        if(!"POST".equals(ex.getRequestMethod())){sendJson(ex,405,"{\"error\":\"Use POST\"}");return;}
        String b=readBody(ex);
        sendJson(ex,200,JsonUtil.jobMatches(JOBS.match(JsonUtil.extractString(b,"degree"),JsonUtil.extractString(b,"skills"),JsonUtil.extractString(b,"interests"),JsonUtil.extractString(b,"preferredRole"),JsonUtil.extractString(b,"location"),JsonUtil.extractString(b,"workMode"))));
    }
    private static void handleResumeReview(HttpExchange ex)throws IOException{
        if(!requireAuth(ex))return;
        if(!"POST".equals(ex.getRequestMethod())){sendJson(ex,405,"{\"error\":\"Use POST\"}");return;}String b=readBody(ex);
        sendJson(ex,200,JsonUtil.resumeReview(RESUMES.review(JsonUtil.extractString(b,"resumeText"),JsonUtil.extractString(b,"targetRole"))));
    }
    private static void handleResumeMatch(HttpExchange ex)throws IOException{
        if(!requireAuth(ex))return;
        if(!"POST".equals(ex.getRequestMethod())){sendJson(ex,405,"{\"error\":\"Use POST\"}");return;}
        String b=readBody(ex);
        String resume=JsonUtil.extractString(b,"resumeText");
        if(resume.isBlank()){sendJson(ex,400,"{\"error\":\"Upload or paste a résumé before matching.\"}");return;}
        try {
            var result=RESUME_MATCH.analyze(resume,JsonUtil.extractString(b,"preferredLocation"),JsonUtil.extractString(b,"workMode"),JOBS);
            sendJson(ex,200,JsonUtil.resumeMatch(result));
        } catch (IllegalArgumentException invalidResume) {
            sendJson(ex,422,"{\"error\":\""+invalidResume.getMessage().replace("\\","\\\\").replace("\"","\\\"")+"\"}");
        } catch (RuntimeException analysisFailure) {
            System.err.println("[resume-match] Analysis failed: " + analysisFailure);
            analysisFailure.printStackTrace(System.err);
            sendJson(ex,500,"{\"error\":\"Résumé analysis failed. Please retry with a text-based PDF, DOCX, TXT or pasted résumé.\"}");
        }
    }
    private static void handleHrContact(HttpExchange ex)throws IOException{
        if(!requireAuth(ex))return;
        if(!"POST".equals(ex.getRequestMethod())){sendJson(ex,405,"{\"error\":\"Use POST\"}");return;}String b=readBody(ex);
        String email=JsonUtil.extractString(b,"email");if(!email.contains("@")){sendJson(ex,400,"{\"error\":\"Enter a valid email address\"}");return;}
        sendJson(ex,201,JsonUtil.contact(RECRUITMENT.contact(JsonUtil.extractString(b,"candidateName"),email,JsonUtil.extractString(b,"role"),JsonUtil.extractString(b,"message"))));
    }
    private static void handleInterview(HttpExchange ex)throws IOException{
        if(!requireAuth(ex))return;
        if(!"POST".equals(ex.getRequestMethod())){sendJson(ex,405,"{\"error\":\"Use POST\"}");return;}String b=readBody(ex);
        sendJson(ex,201,JsonUtil.interview(RECRUITMENT.schedule(JsonUtil.extractString(b,"candidateName"),JsonUtil.extractString(b,"candidateEmail"),JsonUtil.extractString(b,"hrName"),JsonUtil.extractString(b,"scheduledAt"),JsonUtil.extractString(b,"meetUrl"),JsonUtil.extractString(b,"notes"))));
    }
    private static void handleApplication(HttpExchange ex)throws IOException{
        if(!requireAuth(ex))return;
        if(!"POST".equals(ex.getRequestMethod())){sendJson(ex,405,"{\"error\":\"Use POST\"}");return;}String b=readBody(ex);
        String email=JsonUtil.extractString(b,"email");if(!email.contains("@")){sendJson(ex,400,"{\"error\":\"Enter a valid candidate email\"}");return;}
        sendJson(ex,201,JsonUtil.application(PORTAL.add(JsonUtil.extractString(b,"candidateName"),email,JsonUtil.extractString(b,"role"),JsonUtil.extractString(b,"company"),JsonUtil.extractString(b,"location"),JsonUtil.extractString(b,"status"),JsonUtil.extractString(b,"notes"))));
    }
    private static void handleHrDirectory(HttpExchange ex)throws IOException{
        if(!requireAuth(ex))return;
        if(!"GET".equals(ex.getRequestMethod())){sendJson(ex,405,"{\"error\":\"Use GET\"}");return;}
        sendJson(ex,200,JsonUtil.employerContacts(EMPLOYERS.contacts()));
    }
    private static void handlePublicContact(HttpExchange ex)throws IOException{
        if(!requireAuth(ex))return;
        if(!"POST".equals(ex.getRequestMethod())){sendJson(ex,405,"{\"error\":\"Use POST\"}");return;}
        String domain=JsonUtil.extractString(readBody(ex),"domain").trim().toLowerCase(Locale.ROOT).replaceFirst("^https?://","").replaceFirst("^www\\.","").split("/",2)[0];
        if(!domain.matches("(?=.{4,253}$)[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+")){
            sendJson(ex,400,"{\"error\":\"Enter a valid company domain, such as example.com.\"}");return;
        }
        String apiKey=System.getenv("HUNTER_API_KEY");
        if(apiKey==null||apiKey.isBlank()){
            sendJson(ex,503,"{\"contacts\":[],\"message\":\"Public email lookup is not configured yet. Set HUNTER_API_KEY on the server to enable it.\"}");return;
        }
        try{
            String encodedDomain=java.net.URLEncoder.encode(domain,StandardCharsets.UTF_8);
            URI uri=URI.create("https://api.hunter.io/v2/domain-search?domain="+encodedDomain+"&api_key="+java.net.URLEncoder.encode(apiKey,StandardCharsets.UTF_8)+"&limit=10");
            HttpClient client=HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(8)).build();
            HttpRequest req=HttpRequest.newBuilder(uri).timeout(Duration.ofSeconds(15)).GET().build();
            HttpResponse<String> response=client.send(req,HttpResponse.BodyHandlers.ofString());
            if(response.statusCode()<200||response.statusCode()>=300){sendJson(ex,502,"{\"contacts\":[],\"message\":\"The public contact provider could not complete the lookup. Check the API key, quota and domain.\"}");return;}
            String body=response.body();
            Matcher matcher=Pattern.compile("\"value\"\\s*:\\s*\"([^\"]+@[^\"]+)\"").matcher(body);
            StringBuilder out=new StringBuilder("{\"contacts\":[");int count=0;
            while(matcher.find()&&count<10){String email=matcher.group(1);if(count++>0)out.append(',');out.append("{\"email\":\"").append(jsonEscape(email)).append("\",\"name\":\"\",\"position\":\"\"}");}
            out.append("],\"source\":\"https://hunter.io/search/").append(jsonEscape(domain)).append("\"}");
            sendJson(ex,200,out.toString());
        }catch(InterruptedException e){Thread.currentThread().interrupt();sendJson(ex,502,"{\"error\":\"Contact lookup was interrupted.\"}");}
        catch(Exception e){sendJson(ex,502,"{\"error\":\"Could not query the public contact provider. Please try again.\"}");}
    }
    private static String jsonField(String json,String key){Matcher m=Pattern.compile("\\\""+Pattern.quote(key)+"\\\"\\s*:\\s*\\\"((?:\\\\.|[^\\\"])*)\\\"").matcher(json);return m.find()?m.group(1).replace("\\\\\\\"","\\\"").replace("\\\\n"," "):"";}
    private static String jsonEscape(String v){return v==null?"":v.replace("\\\\","\\\\\\\\").replace("\"","\\\\\"").replace("\r"," ").replace("\n"," ");}
    private static void handleStudyAbroad(HttpExchange ex)throws IOException{
        if(!requireAuth(ex))return;
        if(!"POST".equals(ex.getRequestMethod())){sendJson(ex,405,"{\"error\":\"Use POST\"}");return;}
        String b=readBody(ex);
        sendJson(ex,200,JsonUtil.studyPlan(STUDY.plan(JsonUtil.extractString(b,"country"),JsonUtil.extractString(b,"course"),JsonUtil.extractDouble(b,"cgpa",0),JsonUtil.extractString(b,"budget"),JsonUtil.extractString(b,"intake"))));
    }

    private static boolean requireAuth(HttpExchange ex)throws IOException{
        if(AUTH.current(ex)!=null)return true;
        sendJson(ex,401,"{\"error\":\"Authentication required.\"}");
        return false;
    }
    private static void handleAuthMe(HttpExchange ex)throws IOException{
        if(!"GET".equals(ex.getRequestMethod())){sendJson(ex,405,"{\"error\":\"Use GET\"}");return;}
        EmailAuthService.User u=AUTH.current(ex);
        if(u==null){sendJson(ex,401,"{\"authenticated\":false}");return;}
        StringBuilder b=new StringBuilder("{\"authenticated\":true,");
        field(b,"email",u.email()).append(',');field(b,"name",u.name()).append(',');field(b,"picture","");b.append('}');
        sendJson(ex,200,b.toString());
    }
    private static void handleEmailLogin(HttpExchange ex)throws IOException{
        if(!"POST".equals(ex.getRequestMethod())){sendJson(ex,405,"{\"error\":\"Use POST\"}");return;}
        String body=readBody(ex), email=JsonUtil.extractString(body,"email").trim(), password=JsonUtil.extractString(body,"password");
        if(!AUTH.authenticate(email,password)){sendJson(ex,401,"{\"error\":\"Incorrect email or password. If you are new, create an account first.\"}");return;}
        String sid=AUTH.createSession(email); AUTH.setSessionCookie(ex,sid);
        sendJson(ex,200,"{\"authenticated\":true}");
    }
    private static void handleRegister(HttpExchange ex)throws IOException{
        if(!"POST".equals(ex.getRequestMethod())){sendJson(ex,405,"{\"error\":\"Use POST\"}");return;}
        String body=readBody(ex), email=JsonUtil.extractString(body,"email").trim(), password=JsonUtil.extractString(body,"password");
        if(!AUTH.isValidEmail(email)){sendJson(ex,400,"{\"error\":\"Enter a valid email address.\"}");return;}
        if(password==null||password.length()<8){sendJson(ex,400,"{\"error\":\"Password must contain at least 8 characters.\"}");return;}
        if(!AUTH.register(email,password)){sendJson(ex,409,"{\"error\":\"An account already exists for this email. Please sign in.\"}");return;}
        String sid=AUTH.createSession(email); AUTH.setSessionCookie(ex,sid);
        sendJson(ex,201,"{\"authenticated\":true}");
    }
    private static void handleLogout(HttpExchange ex)throws IOException{AUTH.logout(ex);redirect(ex,"/");}
    private static String query(String q,String key){if(q==null)return "";for(String p:q.split("&")){String[] x=p.split("=",2);if(x.length==2&&java.net.URLDecoder.decode(x[0],StandardCharsets.UTF_8).equals(key))return java.net.URLDecoder.decode(x[1],StandardCharsets.UTF_8);}return "";}
    private static void redirect(HttpExchange ex,String location)throws IOException{ex.getResponseHeaders().set("Location",location);ex.sendResponseHeaders(302,-1);ex.close();}
    private static StringBuilder field(StringBuilder sb,String k,String v){return sb.append('\"').append(k).append("\":\"").append(v==null?"":v.replace("\\","\\\\").replace("\"","\\\"")).append('\"');}
    private static String readBody(HttpExchange ex)throws IOException{return new String(ex.getRequestBody().readAllBytes(),StandardCharsets.UTF_8);}
    private static void serveStatic(HttpExchange ex)throws IOException{
        String path=ex.getRequestURI().getPath();if("/".equals(path))path="/index.html";
        Path requested=webRoot.resolve(path.substring(1)).normalize();
        // React is the single user-facing application. Unknown client-side routes
        // are served by index.html so React can render the selected page.
        if(!requested.startsWith(webRoot)){byte[] b="Not found".getBytes(StandardCharsets.UTF_8);ex.sendResponseHeaders(404,b.length);ex.getResponseBody().write(b);ex.close();return;}
        if(!Files.exists(requested)||Files.isDirectory(requested)) requested=webRoot.resolve("index.html");
        if(!Files.exists(requested)){byte[] b="React frontend is not built. Run .\\run-react.bat first.".getBytes(StandardCharsets.UTF_8);ex.sendResponseHeaders(503,b.length);ex.getResponseBody().write(b);ex.close();return;}
        ex.getResponseHeaders().set("Content-Type",contentType(requested.getFileName().toString()));ex.getResponseHeaders().set("Cache-Control","no-store");
        byte[] b=Files.readAllBytes(requested);ex.sendResponseHeaders(200,b.length);ex.getResponseBody().write(b);ex.close();
    }
    private static Path locateWebRoot(){
        Path cwd=Paths.get(System.getProperty("user.dir"));
        if(Files.isDirectory(cwd.resolve("frontend/dist")))return cwd.resolve("frontend/dist").toAbsolutePath();
        if(Files.isDirectory(cwd.resolve("ncs-smart-assistant/frontend/dist")))return cwd.resolve("ncs-smart-assistant/frontend/dist").toAbsolutePath();
        throw new IllegalStateException("Cannot find frontend/dist. Build the React frontend first using run-react.bat.");
    }
    private static String contentType(String n){if(n.endsWith(".html"))return"text/html; charset=utf-8";if(n.endsWith(".css"))return"text/css; charset=utf-8";if(n.endsWith(".js")||n.endsWith(".mjs"))return"application/javascript; charset=utf-8";if(n.endsWith(".json"))return"application/json; charset=utf-8";if(n.endsWith(".svg"))return"image/svg+xml";if(n.endsWith(".png"))return"image/png";if(n.endsWith(".jpg")||n.endsWith(".jpeg"))return"image/jpeg";if(n.endsWith(".ico"))return"image/x-icon";return"application/octet-stream";}
    private static void sendJson(HttpExchange ex,int status,String json)throws IOException{byte[] b=json.getBytes(StandardCharsets.UTF_8);ex.getResponseHeaders().set("Content-Type","application/json; charset=utf-8");ex.sendResponseHeaders(status,b.length);ex.getResponseBody().write(b);ex.close();}
    private static void evaluate(){
        record T(String q,String intent,String page,String urlPart){}
        List<T> ts=List.of(
            new T("I am looking for a private software developer job","PRIVATE_JOB","opportunities","job-listing"),
            new T("Show me government job vacancies","GOVT_JOB","opportunities","isGovernmentJob"),
            new T("I want to join the Indian Army","ARMED_FORCES","resources","exServicemanPreferred"),
            new T("I want to pursue my master's degree in Germany","FOREIGN_STUDY","study","career-counsellors"),
            new T("What are the admission requirements for a master's in computer science in Germany?","FOREIGN_STUDY","study","career-counsellors"),
            new T("Help me choose a career after my CSE degree","CAREER_GUIDANCE","skills","ncs.gov.in"),
            new T("I need help improving my resume","RESUME_REVIEW","resume",""),
            new T("Take me to resume matching","RESUME_MATCH","resume",""),
            new T("Find entry-level Java developer jobs in Bengaluru","PRIVATE_JOB","opportunities","job-listing"),
            new T("I am a fresher with HTML, CSS, JavaScript and React skills. What jobs should I apply for?","PRIVATE_JOB","opportunities","job-listing"),
            new T("I want an internship in Python development","PRIVATE_JOB","opportunities","job-listing"),
            new T("I know Python but not Java. Which developer roles should I consider?","PRIVATE_JOB","opportunities","job-listing"),
            new T("What projects should I build to strengthen my fresher resume?","CAREER_GUIDANCE","skills","ncs.gov.in"),
            new T("What are the admission requirements for a master's in computer science in Germany?","FOREIGN_STUDY","study","career-counsellors"),
            new T("Show me jobs for women","WOMEN_JOBS","resources","ncs.gov.in"),
            new T("Find jobs for persons with disabilities","PWD_JOBS","resources","pwdCandidateWelcome"),
            new T("I want to start my own business","SELF_EMPLOYMENT","resources","ncs.gov.in"),
            new T("Show me counselling sessions","COUNSELLING","skills","career-counsellors"),
            new T("Tell me about PM VIKAS scheme","PM_VIKAS","resources","ncs.gov.in"),
            new T("Tell me about MBA FPI Girls","MBA_FPI_GIRLS","resources","mbafpigirls.in"),
            new T("Show me healthcare jobs","HEALTH_JOBS","opportunities","functionalAreas=Healthcare"),
            new T("I want a job abroad","FOREIGN_JOB","resources","e-migrate"),
            new T("Recommend a movie for tonight","OUT_OF_SCOPE","","")
        );
        int passed=0;
        for(T t:ts){
            ChatService.ChatResponse r=CHAT.chat(t.q());
            boolean ok=t.intent().equals(r.intent())&&t.page().equals(r.secondaryPage())&&(t.urlPart().isBlank()||r.modulePath().contains(t.urlPart()));
            if(ok)passed++;
            System.out.printf("%-72s expected=%-16s actual=%-16s page=%-14s %s%n",t.q(),t.intent(),r.intent(),r.secondaryPage(),ok?"PASS":"FAIL");
        }
        System.out.printf("Copilot routing: %d/%d passed (%.1f%%)%n",passed,ts.size(),100.0*passed/ts.size());
        if(passed!=ts.size()) System.exit(1);
    }
}
