import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Activity, ArrowUpRight, Award, BookOpen, BriefcaseBusiness, Building2, CalendarDays, CheckCircle2, ChevronRight, Compass, GraduationCap, LayoutDashboard, MapPin, Menu, Search, ShieldCheck, Sparkles, Target, Users, X, LogOut, UserRound, Bell, Code2, Trophy, Laptop, BookMarked, ChevronDown } from 'lucide-react';
import './styles.css';

const ncsServices = [
  { title: 'Search Vacancies', detail: 'Browse current NCS job listings and verify eligibility, employer details and deadlines on the official portal.', url: 'https://ncs.gov.in/job-listing', icon: BriefcaseBusiness },
  { title: 'Government Jobs', detail: 'See NCS listings marked as government jobs. Check each notification and deadline at the source.', url: 'https://ncs.gov.in/job-listing?isGovernmentJob=true', icon: ShieldCheck },
  { title: 'Healthcare Jobs', detail: 'Browse healthcare and medical roles listed on NCS.', url: 'https://ncs.gov.in/job-listing?functionalAreas=Healthcare,Healthcare%20%26%20Medical', icon: Activity },
  { title: 'Jobs for Differently Abled', detail: 'See listings where candidates with disabilities are welcome.', url: 'https://ncs.gov.in/job-listing?pwdCandidateWelcome=true', icon: Users },
  { title: 'Ex-Servicemen Jobs', detail: 'See listings where ex-servicemen are preferred.', url: 'https://ncs.gov.in/job-listing?exServicemanPreferred=true', icon: Award },
  { title: 'International Jobs', detail: 'Explore overseas job opportunities through NCS e-Migrate.', url: 'https://ncs.gov.in/e-migrate', icon: Compass },
  { title: 'e-Migrate Official Portal', detail: 'Government of India’s emigration portal. Use it to verify recruiting agents and overseas employers.', url: 'https://emigrate.gov.in/#/emigrate', icon: Building2 },
  { title: 'Career Counsellors', detail: 'Find a career counsellor for personal guidance on your education and job choices.', url: 'https://ncs.gov.in/career-counsellors', icon: GraduationCap },
  { title: 'Career Centres', detail: 'Locate a Model Career Centre near you for in-person support.', url: 'https://ncs.gov.in/career-center', icon: MapPin },
  { title: 'Jobseeker Registration', detail: 'Create your NCS jobseeker account using the Sign Up option on the official home page.', url: 'https://ncs.gov.in/', icon: CheckCircle2 },
  { title: 'Job Fairs & Events', detail: 'Check upcoming online and offline job fairs and how to register for them.', url: 'https://ncs.gov.in/', icon: CalendarDays },
  { title: 'NCS Home', detail: 'Official National Career Service portal of the Ministry of Labour & Employment.', url: 'https://ncs.gov.in/', icon: Building2 }
];
const categories = ['All opportunities', 'Jobs', 'Internships', 'Graduate programmes'];

const practiceQuestionBank = [
  {id:'apt1',category:'Quantitative Aptitude',question:'A train travels 120 km in 2 hours. What is its average speed?',options:['40 km/h','50 km/h','60 km/h','80 km/h'],answer:2,explanation:'Average speed = distance ÷ time = 120 ÷ 2 = 60 km/h.'},
  {id:'apt2',category:'Quantitative Aptitude',question:'What is 25% of 200?',options:['25','40','50','75'],answer:2,explanation:'25% = 1/4, and 1/4 of 200 is 50.'},
  {id:'apt3',category:'Logical Reasoning',question:'Find the next number: 2, 6, 12, 20, 30, ?',options:['36','40','42','44'],answer:2,explanation:'The differences are 4, 6, 8, 10; the next difference is 12, so 30 + 12 = 42.'},
  {id:'apt4',category:'Logical Reasoning',question:'If all roses are flowers and some flowers fade quickly, which statement must be true?',options:['All roses fade quickly','Some roses fade quickly','All roses are flowers','No flowers are roses'],answer:2,explanation:'Only “All roses are flowers” follows directly from the given statement.'},
  {id:'ver1',category:'Verbal Ability',question:'Choose the grammatically correct sentence.',options:['She do not like coffee.','She does not likes coffee.','She does not like coffee.','She not like coffee.'],answer:2,explanation:'With “does not”, use the base verb “like”.'},
  {id:'java1',category:'Java',question:'Which keyword is used to inherit a class in Java?',options:['implements','extends','inherits','super'],answer:1,explanation:'A Java class inherits another class using the extends keyword.'},
  {id:'java2',category:'Java',question:'Which collection does not allow duplicate elements?',options:['ArrayList','LinkedList','HashSet','Vector'],answer:2,explanation:'HashSet stores unique elements and does not allow duplicates.'},
  {id:'py1',category:'Python',question:'What is the output of len([10, 20, 30])?',options:['2','3','4','10'],answer:1,explanation:'The list contains three elements, so len() returns 3.'},
  {id:'sql1',category:'SQL',question:'Which SQL clause filters grouped records?',options:['WHERE','ORDER BY','HAVING','LIMIT'],answer:2,explanation:'HAVING filters groups after GROUP BY; WHERE filters rows before grouping.'},
  {id:'web1',category:'Web Development',question:'Which HTML element is used to create a hyperlink?',options:['<link>','<a>','<href>','<url>'],answer:1,explanation:'The anchor element <a> creates hyperlinks using its href attribute.'},
  {id:'js1',category:'JavaScript',question:'Which keyword declares a block-scoped variable that can be reassigned?',options:['const','let','static','final'],answer:1,explanation:'let declares a block-scoped variable that can be reassigned.'},
  {id:'prog1',category:'Programming Logic',question:'What is the time complexity of binary search on a sorted array?',options:['O(1)','O(log n)','O(n)','O(n²)'],answer:1,explanation:'Binary search halves the remaining search space at each step, giving O(log n).'}
,
  {id:"quant3",category:"Quantitative Aptitude",question:"A shop gives a 10% discount on an item marked ₹800. What is the selling price?",options:["₹700", "₹720", "₹740", "₹780"],answer:1,explanation:"Discount = 10% of 800 = ₹80. Selling price = 800 − 80 = ₹720."},
  {id:"quant4",category:"Quantitative Aptitude",question:"The ratio of boys to girls in a class is 3:2. If there are 30 students, how many are girls?",options:["10", "12", "15", "18"],answer:1,explanation:"Total parts = 3 + 2 = 5. Each part is 30 ÷ 5 = 6, so girls = 2 × 6 = 12."},
  {id:"apt5",category:"Quantitative Aptitude",question:"A person completes a task in 6 days. What fraction of the task is completed in one day at a constant rate?",options:["1/3", "1/5", "1/6", "1/8"],answer:2,explanation:"At a constant rate, one day of work is 1/6 of the total task."},
  {id:"apt6",category:"Quantitative Aptitude",question:"Find the simple interest on ₹2,000 at 5% per annum for 2 years.",options:["₹100", "₹150", "₹200", "₹250"],answer:2,explanation:"Simple interest = P × R × T / 100 = 2000 × 5 × 2 / 100 = ₹200."},
  {id:"apt7",category:"Quantitative Aptitude",question:"The average of 12, 18, 20 and 10 is:",options:["12", "14", "15", "16"],answer:2,explanation:"Average = (12 + 18 + 20 + 10) ÷ 4 = 60 ÷ 4 = 15."},
  {id:"log1",category:"Logical Reasoning",question:"Find the next letter: A, C, F, J, O, ?",options:["S", "T", "U", "V"],answer:2,explanation:"The letter positions increase by 2, 3, 4 and 5. Add 6 to O to get U."},
  {id:"log2",category:"Logical Reasoning",question:"If CAT is coded as DBU by shifting each letter one step forward, how is DOG coded?",options:["EPH", "EOG", "FPH", "DPH"],answer:0,explanation:"D→E, O→P and G→H. Therefore DOG becomes EPH."},
  {id:"log3",category:"Logical Reasoning",question:"Ravi is taller than Amit. Amit is taller than Kiran. Who is the shortest?",options:["Ravi", "Amit", "Kiran", "Cannot determine"],answer:2,explanation:"The order is Ravi > Amit > Kiran, so Kiran is the shortest."},
  {id:"log4",category:"Logical Reasoning",question:"Which number does not belong: 4, 9, 16, 20, 25?",options:["4", "9", "20", "25"],answer:2,explanation:"4, 9, 16 and 25 are perfect squares; 20 is not."},
  {id:"log5",category:"Logical Reasoning",question:"A clock shows 3:00. What is the angle between its hour and minute hands?",options:["45°", "60°", "90°", "180°"],answer:2,explanation:"At 3:00, the minute hand is at 12 and the hour hand at 3: the angle is 90°."},
  {id:"ver2",category:"Verbal Ability",question:"Choose the synonym of “brief”.",options:["Lengthy", "Concise", "Unclear", "Distant"],answer:1,explanation:"“Concise” means short and expressing the main point, so it is a synonym of “brief”."},
  {id:"ver3",category:"Verbal Ability",question:"Choose the correct word: “Neither of the answers ___ correct.”",options:["are", "were", "is", "have"],answer:2,explanation:"“Neither” is treated as singular in this sentence, so use “is”."},
  {id:"ver4",category:"Verbal Ability",question:"Choose the antonym of “expand”.",options:["Enlarge", "Extend", "Contract", "Increase"],answer:2,explanation:"“Contract” means to become smaller, the opposite of “expand”."},
  {id:"ver5",category:"Verbal Ability",question:"Select the correctly punctuated sentence.",options:["Lets eat, Grandma.", "Let’s eat, Grandma.", "Lets eat Grandma.", "Let’s eat Grandma"],answer:1,explanation:"The apostrophe in “Let’s” represents “let us”; the comma addresses Grandma directly."},
  {id:"ver6",category:"Verbal Ability",question:"Fill in the blank: “She has been working here ___ 2022.”",options:["for", "since", "from", "during"],answer:1,explanation:"Use “since” with a specific starting point in time."},
  {id:"java3",category:"Java",question:"Which method is the entry point of a standard Java application?",options:["start()", "run()", "main()", "init()"],answer:2,explanation:"The JVM starts a standard Java application by invoking public static void main(String[] args)."},
  {id:"java4",category:"Java",question:"Which keyword prevents a class from being subclassed?",options:["static", "final", "private", "abstract"],answer:1,explanation:"A class declared final cannot be extended."},
  {id:"java5",category:"Java",question:"Which interface is the root of the Java collection hierarchy?",options:["List", "Set", "Collection", "Map"],answer:2,explanation:"List and Set extend Collection. Map is a separate hierarchy."},
  {id:"java6",category:"Java",question:"What is the result of 7 / 2 when both operands are integers in Java?",options:["3", "3.5", "4", "2"],answer:0,explanation:"Integer division discards the fractional part, producing 3."},
  {id:"java7",category:"Java",question:"Which block is used to execute code whether an exception occurs or not?",options:["try", "catch", "throw", "finally"],answer:3,explanation:"The finally block normally executes after try/catch, whether or not an exception is thrown."},
  {id:"py2",category:"Python",question:"Which Python data type is immutable?",options:["list", "dict", "set", "tuple"],answer:3,explanation:"A tuple is immutable: its elements cannot be reassigned after creation."},
  {id:"py3",category:"Python",question:"What does range(1, 5) generate?",options:["1, 2, 3, 4, 5", "1, 2, 3, 4", "0, 1, 2, 3, 4", "2, 3, 4, 5"],answer:1,explanation:"The stop value 5 is excluded, so the sequence is 1, 2, 3, 4."},
  {id:"py4",category:"Python",question:"Which keyword is used to define a function?",options:["func", "function", "def", "lambda"],answer:2,explanation:"The def keyword defines a named function in Python."},
  {id:"py5",category:"Python",question:"What is the output of 2 ** 3?",options:["5", "6", "8", "9"],answer:2,explanation:"The ** operator performs exponentiation: 2 × 2 × 2 = 8."},
  {id:"py6",category:"Python",question:"Which statement handles an exception in Python?",options:["except", "error", "handle", "rescue"],answer:0,explanation:"An except clause catches and handles exceptions raised in the associated try block."},
  {id:"sql2",category:"SQL",question:"Which command retrieves data from a table?",options:["GET", "OPEN", "SELECT", "FETCH TABLE"],answer:2,explanation:"SELECT is the SQL statement used to retrieve rows from tables or views."},
  {id:"sql3",category:"SQL",question:"Which key uniquely identifies each row in a table?",options:["Foreign key", "Primary key", "Candidate value", "Index only"],answer:1,explanation:"A primary key uniquely identifies each row and cannot contain NULL values."},
  {id:"sql4",category:"SQL",question:"Which clause sorts query results?",options:["GROUP BY", "ORDER BY", "SORT", "ARRANGE"],answer:1,explanation:"ORDER BY sorts the result set in ascending or descending order."},
  {id:"sql5",category:"SQL",question:"Which join returns only rows with matching values in both tables?",options:["LEFT JOIN", "RIGHT JOIN", "FULL OUTER JOIN", "INNER JOIN"],answer:3,explanation:"INNER JOIN returns rows where the join condition matches in both tables."},
  {id:"sql6",category:"SQL",question:"Which aggregate function counts rows?",options:["SUM()", "COUNT()", "TOTAL()", "NUMBER()"],answer:1,explanation:"COUNT() returns the number of rows or non-NULL values, depending on its argument."},
  {id:"web2",category:"Web Development",question:"Which HTML attribute provides alternative text for an image?",options:["title", "src", "alt", "href"],answer:2,explanation:"The alt attribute supplies alternative text for an image, supporting accessibility and fallback display."},
  {id:"web3",category:"Web Development",question:"Which CSS property controls the space inside an element’s border?",options:["margin", "padding", "outline", "gap"],answer:1,explanation:"Padding is the space between an element’s content and its border."},
  {id:"web4",category:"Web Development",question:"Which CSS layout system is designed for arranging items in one dimension?",options:["Grid", "Flexbox", "Float", "Position"],answer:1,explanation:"Flexbox is primarily a one-dimensional layout system for rows or columns."},
  {id:"web5",category:"Web Development",question:"What does HTTP status code 404 indicate?",options:["Success", "Unauthorized", "Not Found", "Server Error"],answer:2,explanation:"HTTP 404 means the requested resource could not be found."},
  {id:"web6",category:"Web Development",question:"Which HTML element is used for the main navigation section?",options:["<section>", "<nav>", "<aside>", "<footer>"],answer:1,explanation:"The semantic nav element represents a section containing navigation links."},
  {id:"js2",category:"JavaScript",question:"What does === compare in JavaScript?",options:["Only values after conversion", "Value and type", "Only data types", "Object keys"],answer:1,explanation:"Strict equality compares both value and type without coercing operands."},
  {id:"js3",category:"JavaScript",question:"Which array method creates a new array by transforming each element?",options:["filter()", "map()", "push()", "pop()"],answer:1,explanation:"map() calls a callback for each element and returns a new array of the results."},
  {id:"js4",category:"JavaScript",question:"What does JSON.parse() do?",options:["Converts an object to JSON text", "Parses JSON text into a JavaScript value", "Validates HTML", "Sends an HTTP request"],answer:1,explanation:"JSON.parse() parses a JSON string and returns the corresponding JavaScript value."},
  {id:"js5",category:"JavaScript",question:"Which keyword declares a variable that cannot be reassigned?",options:["var", "let", "const", "static"],answer:2,explanation:"const prevents reassignment of the binding, although referenced objects may still be mutated."},
  {id:"js6",category:"JavaScript",question:"What is the result of typeof null in JavaScript?",options:["null", "undefined", "object", "boolean"],answer:2,explanation:"For historical compatibility, typeof null returns the string “object”."},
  {id:"prog2",category:"Programming Logic",question:"What is the time complexity of a loop that visits each of n elements once?",options:["O(1)", "O(log n)", "O(n)", "O(n²)"],answer:2,explanation:"The loop performs work proportional to n, so its time complexity is O(n)."},
  {id:"prog3",category:"Programming Logic",question:"Which data structure follows Last In, First Out (LIFO)?",options:["Queue", "Stack", "Tree", "Graph"],answer:1,explanation:"A stack removes the most recently added item first, following LIFO."},
  {id:"prog4",category:"Programming Logic",question:"What is the output of the pseudocode: x = 5; x = x + 2; print(x)?",options:["5", "6", "7", "10"],answer:2,explanation:"The assignment increases x from 5 to 7, so the printed value is 7."},
  {id:"prog5",category:"Programming Logic",question:"Which algorithmic technique solves a problem by repeatedly dividing it into smaller subproblems?",options:["Brute force", "Divide and conquer", "Linear scan", "Backtracking only"],answer:1,explanation:"Divide and conquer splits a problem into smaller subproblems, solves them and combines their results."},
  {id:"prog6",category:"Programming Logic",question:"Which data structure is commonly used for breadth-first search (BFS)?",options:["Stack", "Queue", "Heap", "Hash map"],answer:1,explanation:"BFS explores nodes level by level and uses a queue to manage the frontier."},
];
const practiceCategories = ['All Topics','Quantitative Aptitude','Logical Reasoning','Verbal Ability','Java','Python','SQL','Web Development','JavaScript','Programming Logic'];

// Source-backed vacancy snapshot checked on 04 Nov 2026. These are real employer career pages,
// not an automatically refreshed job feed. Re-open the source before applying to confirm status.
const opportunities = [
  { id:'newstreet-ase', title:'Associate Software Engineer', org:'New Street Technologies', type:'Entry level', location:'Bengaluru, Karnataka', mode:'On-site / team-based', skills:['Software development','Coding','Product engineering','Dashboards','Testing'], level:'Fresher · 0–1 year', posted:'Current career-page listing', deadline:'Not stated on source page', source:'Employer career page', url:'https://newstreettech.com/careers/associate-software-engineer', summary:'Permanent, on-payroll early-career engineering role with senior-engineer pairing and reviewed work.' },
  { id:'hcl-campus', title:'Campus-Beginner', org:'HCLTech', type:'Entry level', location:'Bengaluru, Karnataka', mode:'Not stated', skills:['.NET','Java','Software development','Testing','Debugging'], level:'Fresh graduates', posted:'Current career-page listing', deadline:'Not stated on source page', source:'Employer career page', url:'https://careers.hcltech.com/job/Campus-Beginner/167869-en_US/', summary:'Campus hiring page for fresh graduates. The description mentions .NET development and Java training; verify the exact technology track and eligibility on the employer page.' },
  { id:'cargill-assoc', title:'Associate Professional, Software Engineering', org:'Cargill', type:'Entry level', location:'Bengaluru, India', mode:'Full time', skills:['Software engineering','Application development','Software maintenance'], level:'Associate professional', posted:'16 Oct 2026', deadline:'Not stated on source page', source:'Employer career page', url:'https://careers.cargill.com/en/job/bengaluru/associate-professional-software-engineering/23251/102025562464', summary:'Software applications and systems design, development and maintenance.' },
  { id:'cisco-software', title:'Software Engineer', org:'Cisco', type:'Entry level', location:'Bengaluru, Karnataka', mode:'Hybrid', skills:['Software engineering','IT systems','Supply chain systems','Agile'], level:'Entry Level Talent', posted:'Published late Oct 2026', deadline:'Not stated on source page', source:'Employer career page', url:'https://talentbridge.cisco.com/en/job/software-engineer-57066', summary:'Cisco IT role supporting Source and Finance / Supply Chain IT systems.' },
  { id:'wipro-dev', title:'Developer L3', org:'Wipro', type:'All jobs', location:'Bengaluru, Karnataka', mode:'Not stated', skills:['Software development','Testing','Documentation','Software modules'], level:'Level 3 · experience to verify', posted:'30 Sep 2026', deadline:'Not stated on source page', source:'Employer career page', url:'https://careers.wipro.com/job/DEVELOPER-L3/204921-en_US/', summary:'Develop and test software modules against client requirements and prepare project documentation.' },
  { id:'adapt-java', title:'Java Developer (Fresher / 0–1 Year Exp)', org:'AdaptNXT', type:'Entry level', location:'Bengaluru, Karnataka', mode:'Not stated', skills:['Java','Backend development','APIs','Cloud applications'], level:'Fresher · 0–1 year', posted:'Listed on careers page', deadline:'Not stated on source page', source:'Employer careers page', url:'https://www.adaptnxt.com/jobs/', summary:'Java development role for enterprise backend systems, APIs and cloud-based applications.' },
  { id:'adapt-react', title:'Frontend Developer – React (Fresher / 0–1 Year Exp)', org:'AdaptNXT', type:'Entry level', location:'Bengaluru, Karnataka', mode:'Not stated', skills:['React','JavaScript','HTML','CSS','Frontend development'], level:'Fresher · 0–1 year', posted:'Listed on careers page', deadline:'Not stated on source page', source:'Employer careers page', url:'https://www.adaptnxt.com/jobs/', summary:'Frontend role building responsive web interfaces; freshers with React projects are invited.' },
  { id:'adapt-flutter', title:'Flutter Developer (Fresher / 0–1 Year Exp)', org:'AdaptNXT', type:'Entry level', location:'Bengaluru, Karnataka', mode:'Not stated', skills:['Flutter','Mobile development','Dart'], level:'Fresher · 0–1 year', posted:'Listed on careers page', deadline:'Not stated on source page', source:'Employer careers page', url:'https://www.adaptnxt.com/jobs/', summary:'Cross-platform mobile development role for freshers.' },
  { id:'microsoft-se2', title:'Software Engineer II', org:'Microsoft', type:'All jobs', location:'Hyderabad, Telangana / India', mode:'Hybrid', skills:['Software engineering','Cloud infrastructure','Containers','Distributed systems'], level:'Level II · experience to verify', posted:'03 Nov 2026', deadline:'Not stated on source page', source:'Employer careers page', url:'https://careers.microsoft.com/v2/global/en/locations/india.html', summary:'Software engineering role listed on Microsoft India careers. Open the India jobs page and verify the current role details.' }
];
const NCS_VACANCIES_URL = 'https://ncs.gov.in/job-listing';
const OPPORTUNITY_CHECKED_AT = '04 Nov 2026';
function buildLiveJobSearchUrl(role, location) {
  const params = new URLSearchParams({
    keywords: role || 'Software Developer',
    location: location || 'Bengaluru, Karnataka, India',
    f_TPR: 'r604800'
  });
  return `https://www.linkedin.com/jobs/search/?${params.toString()}`;
}
function normalizeSkillText(value='') { return String(value).toLowerCase().split(/[,;|\n]+/).map(x=>x.trim()).filter(Boolean); }
function scoreOpportunity(job, candidate) {
  const candidateSkills = normalizeSkillText(candidate.skills);
  const haystack = `${job.title} ${job.summary} ${job.skills.join(' ')}`.toLowerCase();
  const matchedSkills = candidateSkills.filter(skill => skill.length > 1 && (haystack.includes(skill) || job.skills.some(required => required.toLowerCase().includes(skill) || skill.includes(required.toLowerCase()))));
  const roleTerms = String(candidate.target || '').toLowerCase().split(/[^a-z0-9+#.]+/).filter(x=>x.length>2);
  const roleHits = roleTerms.filter(term => `${job.title} ${job.summary} ${job.skills.join(' ')}`.toLowerCase().includes(term));
  const locationMatch = !candidate.location || /any|remote/i.test(candidate.location) || job.location.toLowerCase().includes(candidate.location.toLowerCase().split(',')[0]) || /india/i.test(candidate.location);
  const score = Math.min(95, Math.round((matchedSkills.length / Math.max(candidateSkills.length, 1))*65 + (roleHits.length / Math.max(roleTerms.length,1))*25 + (locationMatch?10:0)));
  return { ...job, matchScore:score, matchedSkills, missingSkills:job.skills.filter(skill=>!matchedSkills.some(m=>m.toLowerCase()===skill.toLowerCase())), locationMatch };
}

async function extractResumeFile(file) {
  if (!file) return '';
  if (file.size > 8 * 1024 * 1024) throw new Error('Choose a file smaller than 8 MB.');
  const ext = file.name.split('.').pop().toLowerCase();
  if (ext === 'txt' || ext === 'md') return await file.text();
  if (ext === 'pdf') {
    const pdfjs = await import(/* @vite-ignore */ '/vendor/pdf.min.mjs');
    pdfjs.GlobalWorkerOptions.workerSrc = '/vendor/pdf.worker.min.mjs';
    const pdf = await pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()), isEvalSupported: false }).promise;
    const pages = await Promise.all(Array.from({ length: pdf.numPages }, async (_, index) => {
      const page = await pdf.getPage(index + 1);
      const content = await page.getTextContent();
      return content.items.map(item => item.str || '').join(' ');
    }));
    const text = pages.join('\n').trim();
    if (!text) throw new Error('No selectable text was found in this PDF. Try a text-based PDF or paste the résumé text.');
    return text;
  }
  if (ext === 'docx') {
    if (!window.JSZip) throw new Error('The DOCX reader did not load. Refresh the page and try again.');
    const zip = await window.JSZip.loadAsync(file);
    const entry = zip.file('word/document.xml');
    if (!entry) throw new Error('Could not read the Word document.');
    const xml = new DOMParser().parseFromString(await entry.async('text'), 'application/xml');
    return [...xml.getElementsByTagNameNS('http://schemas.openxmlformats.org/wordprocessingml/2006/main', 'p')]
      .map(paragraph => [...paragraph.getElementsByTagNameNS('http://schemas.openxmlformats.org/wordprocessingml/2006/main', 't')].map(node => node.textContent).join('')).join('\n');
  }
  throw new Error('Supported formats: PDF, DOCX, TXT and MD.');
}

const roadmapCatalog = {
  'Java Developer': [
    { phase:'Foundation', duration:'Weeks 1–2', skills:[['Java fundamentals','Variables, data types, operators, loops and methods'],['Object-oriented programming','Classes, objects, inheritance, polymorphism, abstraction and encapsulation'],['Arrays and strings','Solve beginner coding problems using arrays and strings']] },
    { phase:'Core development', duration:'Weeks 3–4', skills:[['Collections and generics','List, Set, Map, iterators and generics'],['Exception handling','Custom exceptions, try/catch and resource handling'],['SQL and JDBC','Write joins, CRUD queries and connect Java to MySQL']] },
    { phase:'Job-ready tools', duration:'Weeks 5–7', skills:[['Spring Boot and REST APIs','Build controllers, services, repositories and REST endpoints'],['Hibernate / JPA','Map Java entities and persist data with a relational database'],['Git and testing','Use Git branches and write unit tests with JUnit']] },
    { phase:'Portfolio project', duration:'Week 8', skills:[['Build a full-stack backend project','Create and document a Spring Boot + MySQL application with validation and error handling']] }
  ],
  'Frontend Developer': [
    { phase:'Foundation', duration:'Weeks 1–2', skills:[['HTML and semantic structure','Create accessible pages with forms, semantic elements and metadata'],['CSS and responsive design','Use Flexbox, Grid, media queries and reusable styles'],['JavaScript fundamentals','Practice arrays, objects, functions, DOM and async JavaScript']] },
    { phase:'React development', duration:'Weeks 3–5', skills:[['React components and props','Build reusable components and pass data with props'],['State and hooks','Use useState, useEffect and controlled forms'],['Routing and API integration','Add page routing and fetch data from REST APIs']] },
    { phase:'Professional workflow', duration:'Weeks 6–7', skills:[['Git and debugging','Use branches, commits, browser devtools and error handling'],['Performance and accessibility','Improve loading, keyboard navigation and semantic accessibility']] },
    { phase:'Portfolio project', duration:'Week 8', skills:[['Deploy a responsive React application','Build, test and deploy a polished project with a clear README']] }
  ],
  'Full Stack Developer': [
    { phase:'Frontend foundation', duration:'Weeks 1–2', skills:[['HTML, CSS and JavaScript','Build responsive pages and understand modern JavaScript'],['React fundamentals','Create components, manage state and handle forms']] },
    { phase:'Backend foundation', duration:'Weeks 3–4', skills:[['Node.js and Express','Build REST endpoints, middleware and validation'],['Databases and SQL','Design tables, relationships, joins and CRUD operations'],['Authentication and security','Understand sessions or tokens, password hashing and input validation']] },
    { phase:'Integration', duration:'Weeks 5–6', skills:[['Connect frontend and backend','Integrate React with APIs and handle loading/error states'],['Git, testing and deployment','Use Git, test APIs and deploy frontend and backend']] },
    { phase:'Portfolio project', duration:'Weeks 7–8', skills:[['Build and deploy a complete application','Deliver a full-stack project with database, authentication and documentation']] }
  ],
  'Python Developer': [
    { phase:'Foundation', duration:'Weeks 1–2', skills:[['Python fundamentals','Data types, conditions, loops, functions and modules'],['Object-oriented Python','Classes, inheritance, exceptions and file handling']] },
    { phase:'Practical development', duration:'Weeks 3–4', skills:[['Data structures and algorithms','Practice lists, dictionaries, sets, sorting and searching'],['APIs and databases','Use requests, build basic APIs and connect to SQL'],['Git and virtual environments','Manage dependencies, environments and source control']] },
    { phase:'Specialization', duration:'Weeks 5–7', skills:[['Choose a practical framework','Learn Flask or FastAPI and build REST endpoints'],['Testing and code quality','Write tests and organize maintainable Python code']] },
    { phase:'Portfolio project', duration:'Week 8', skills:[['Build a Python application','Create, test and document an end-to-end project']] }
  ],
  'Data Analyst': [
    { phase:'Foundation', duration:'Weeks 1–2', skills:[['Excel and data cleaning','Use formulas, lookups, pivot tables and clean datasets'],['SQL fundamentals','Write filtering, grouping, joins and subqueries']] },
    { phase:'Analysis', duration:'Weeks 3–4', skills:[['Python for analysis','Use Python, pandas and NumPy to inspect and transform data'],['Statistics fundamentals','Understand distributions, averages, variance and correlation']] },
    { phase:'Visualization', duration:'Weeks 5–6', skills:[['Data visualization','Create clear charts and dashboards with Power BI or Tableau'],['Communicate insights','Turn analysis into concise findings and recommendations']] },
    { phase:'Portfolio project', duration:'Weeks 7–8', skills:[['Complete an analytics case study','Analyze a real dataset and publish a dashboard with documented insights']] }
  ],
  'Backend Developer': [
    { phase:'Programming foundation', duration:'Weeks 1–2', skills:[['Choose Java, Python or Node.js','Learn syntax, OOP, collections, error handling and package management'],['Data structures and algorithms','Practice arrays, strings, maps, stacks, queues and complexity']] },
    { phase:'Backend engineering', duration:'Weeks 3–4', skills:[['REST API design','Build endpoints, validation, pagination and consistent error responses'],['SQL and database design','Model relational tables, indexes, joins and transactions'],['Authentication and security','Implement secure sessions or tokens, hashing and input validation']] },
    { phase:'Production practices', duration:'Weeks 5–7', skills:[['Testing and API documentation','Write unit/integration tests and document APIs with OpenAPI'],['Caching and background jobs','Learn caching, queues, logging and performance basics'],['Git and deployment','Use CI basics and deploy a backend service']] },
    { phase:'Portfolio project', duration:'Week 8', skills:[['Build a production-style API','Create a documented API with authentication, database, tests and deployment']] }
  ],
  'Software Engineer': [
    { phase:'Core foundations', duration:'Weeks 1–2', skills:[['Programming and OOP','Become confident in one language and object-oriented design'],['Data structures and algorithms','Practice arrays, strings, trees, graphs and complexity']] },
    { phase:'Engineering skills', duration:'Weeks 3–4', skills:[['Databases and operating systems','Learn SQL, transactions, processes, threads and memory basics'],['Networking and web fundamentals','Understand HTTP, DNS, APIs and client-server architecture']] },
    { phase:'Professional development', duration:'Weeks 5–7', skills:[['Clean code and design','Apply SOLID basics, modular design and code reviews'],['Testing and Git','Write automated tests and collaborate using branches and pull requests'],['System design basics','Understand scalability, caching and service boundaries']] },
    { phase:'Portfolio project', duration:'Week 8', skills:[['Build and explain a complete project','Publish source code, tests, architecture notes and a clear README']] }
  ],
  'Android Developer': [
    { phase:'Mobile foundations', duration:'Weeks 1–2', skills:[['Kotlin fundamentals','Learn Kotlin syntax, null safety, classes and collections'],['Android Studio and UI','Build screens, layouts and navigation']] },
    { phase:'App development', duration:'Weeks 3–4', skills:[['Activity lifecycle and architecture','Understand lifecycle, ViewModel and state'],['Data persistence and APIs','Use Room or local storage and consume REST APIs'],['Jetpack Compose','Build modern declarative Android interfaces']] },
    { phase:'Quality and release', duration:'Weeks 5–7', skills:[['Testing and debugging','Use emulator, Logcat and UI/unit tests'],['Permissions and app security','Handle permissions, secure storage and network requests'],['Play Store preparation','Create release builds and app listings']] },
    { phase:'Portfolio project', duration:'Week 8', skills:[['Publish a complete Android app','Build an app with API integration, persistence and a documented release build']] }
  ],
  'DevOps Engineer': [
    { phase:'Systems foundation', duration:'Weeks 1–2', skills:[['Linux and shell scripting','Use files, permissions, processes, networking and Bash'],['Git and networking','Learn branching, DNS, HTTP, SSH and troubleshooting']] },
    { phase:'Automation and containers', duration:'Weeks 3–4', skills:[['CI/CD pipelines','Automate build, test and deployment workflows'],['Docker','Build images, containers, volumes and networks'],['Cloud fundamentals','Learn compute, storage, IAM and networking on one cloud']] },
    { phase:'Orchestration and reliability', duration:'Weeks 5–7', skills:[['Kubernetes fundamentals','Deploy workloads, services, config and secrets'],['Infrastructure as code','Practice Terraform and configuration management'],['Monitoring and security','Use logs, metrics, alerts and least-privilege access']] },
    { phase:'Portfolio project', duration:'Week 8', skills:[['Automate an application deployment','Containerize an app and deploy it with a CI/CD pipeline and monitoring']] }
  ],
  'Cybersecurity Analyst': [
    { phase:'Security foundations', duration:'Weeks 1–2', skills:[['Networking fundamentals','Understand TCP/IP, DNS, ports, routing and common protocols'],['Linux and Windows basics','Use command line, users, permissions and system logs']] },
    { phase:'Security operations', duration:'Weeks 3–4', skills:[['Threats and vulnerabilities','Study phishing, malware, web risks and vulnerability management'],['SIEM and log analysis','Search events, correlate logs and build basic detections'],['Incident response','Practice triage, containment, evidence handling and reporting']] },
    { phase:'Hands-on security', duration:'Weeks 5–7', skills:[['Network and endpoint monitoring','Analyze packet captures and endpoint alerts in a lab'],['Security frameworks','Understand NIST CSF, MITRE ATT&CK and risk concepts'],['Scripting for security','Use Python or PowerShell to automate simple analysis']] },
    { phase:'Portfolio project', duration:'Week 8', skills:[['Create a SOC lab investigation','Document a safe lab alert investigation with timeline and recommendations']] }
  ],
  'Machine Learning Engineer': [
    { phase:'Programming and math', duration:'Weeks 1–2', skills:[['Python for ML','Use functions, classes, NumPy, pandas and notebooks'],['Math and statistics','Review linear algebra, probability, distributions and gradients']] },
    { phase:'Machine learning', duration:'Weeks 3–4', skills:[['Supervised learning','Train regression, classification and tree-based models'],['Model evaluation','Use splits, cross-validation, precision, recall and F1'],['Feature engineering','Clean data, encode variables and prevent leakage']] },
    { phase:'ML engineering', duration:'Weeks 5–7', skills:[['Deep learning basics','Understand neural networks and a framework such as PyTorch'],['Model serving and APIs','Package a model and expose predictions through an API'],['Experiment tracking','Track datasets, parameters, metrics and model versions']] },
    { phase:'Portfolio project', duration:'Week 8', skills:[['Build an end-to-end ML application','Train, evaluate, serve and document a reproducible model']] }
  ],
  'UI/UX Designer': [
    { phase:'Design foundations', duration:'Weeks 1–2', skills:[['Visual design principles','Learn hierarchy, spacing, typography, color and layout'],['User research','Create personas, interview questions and user journeys']] },
    { phase:'Interaction design', duration:'Weeks 3–4', skills:[['Wireframing and prototyping','Create low- and high-fidelity flows in Figma'],['Usability and accessibility','Run usability checks and apply accessibility basics']] },
    { phase:'Design systems', duration:'Weeks 5–7', skills:[['Components and design systems','Build reusable components, tokens and variants'],['Developer handoff','Prepare responsive specs, assets and interaction notes']] },
    { phase:'Portfolio project', duration:'Week 8', skills:[['Present a complete case study','Show problem, research, iterations, prototype and usability findings']] }
  ],
  'Cloud Engineer': [
    { phase:'Cloud foundations', duration:'Weeks 1–2', skills:[['Cloud concepts','Understand regions, availability zones, compute, storage and networking'],['Linux and networking','Practice shell, IP addressing, DNS, HTTP and SSH']] },
    { phase:'Cloud services', duration:'Weeks 3–4', skills:[['Core cloud platform','Use compute, object storage, managed databases and IAM'],['Cloud networking','Configure virtual networks, subnets, routing and security groups']] },
    { phase:'Operations and security', duration:'Weeks 5–7', skills:[['Infrastructure as code','Provision resources using Terraform'],['Monitoring and resilience','Configure logs, metrics, backups and scaling'],['Cloud security','Apply least privilege, secrets management and cost controls']] },
    { phase:'Portfolio project', duration:'Week 8', skills:[['Deploy a secure cloud application','Deploy a small app with database, monitoring, access controls and architecture notes']] }
  ],
  'QA Automation Engineer': [
    { phase:'Testing foundations', duration:'Weeks 1–2', skills:[['Software testing concepts','Learn test cases, test plans, defects and SDLC/STLC'],['Programming basics','Use JavaScript, Java or Python for test scripts']] },
    { phase:'Automation tools', duration:'Weeks 3–4', skills:[['Web UI automation','Practice Playwright or Selenium locators, waits and assertions'],['API testing','Test REST APIs with Postman and automated scripts'],['Test data and SQL','Prepare test data and validate database results']] },
    { phase:'Quality engineering', duration:'Weeks 5–7', skills:[['Framework design','Build reusable page objects, fixtures and reports'],['CI integration','Run automated tests in a CI pipeline'],['Bug reporting and collaboration','Write reproducible defect reports and work with Git']] },
    { phase:'Portfolio project', duration:'Week 8', skills:[['Create an automated test suite','Automate a sample web app and publish test reports and setup instructions']] }
  ],
  'Data Scientist': [
    { phase:'Data foundations', duration:'Weeks 1–2', skills:[['Python and SQL','Use pandas, NumPy, joins, aggregation and data cleaning'],['Statistics and probability','Study distributions, sampling, hypothesis tests and correlation']] },
    { phase:'Modeling', duration:'Weeks 3–4', skills:[['Exploratory data analysis','Visualize patterns, outliers and relationships'],['Machine learning','Train classification, regression and clustering models'],['Evaluation and validation','Use cross-validation, metrics and leakage-safe splits']] },
    { phase:'Communication and deployment', duration:'Weeks 5–7', skills:[['Visualization and storytelling','Present findings with clear charts and dashboards'],['Model interpretation','Explain feature importance, limitations and uncertainty'],['Reproducible workflows','Use notebooks, Git and experiment tracking']] },
    { phase:'Portfolio project', duration:'Week 8', skills:[['Complete a data science case study','Publish reproducible analysis, model evaluation and actionable insights']] }
  ],
  'Business Analyst': [
    { phase:'Business foundations', duration:'Weeks 1–2', skills:[['Business process analysis','Map workflows, stakeholders, pain points and outcomes'],['Requirements gathering','Practice interviews, workshops and requirement documentation']] },
    { phase:'Analysis methods', duration:'Weeks 3–4', skills:[['User stories and acceptance criteria','Write clear functional requirements and acceptance tests'],['Excel and SQL','Analyze business data and validate assumptions'],['Process modeling','Use flowcharts, BPMN basics and use-case diagrams']] },
    { phase:'Delivery skills', duration:'Weeks 5–7', skills:[['Agile and Jira','Work with backlogs, sprints and issue tracking'],['Dashboards and communication','Present KPIs and communicate trade-offs'],['UAT and change management','Plan user acceptance testing and capture feedback']] },
    { phase:'Portfolio project', duration:'Week 8', skills:[['Create a BA case study','Deliver a problem statement, process map, requirements and UAT plan']] }
  ],
  'Database Administrator': [
    { phase:'Database foundations', duration:'Weeks 1–2', skills:[['SQL and relational design','Practice joins, constraints, normalization and transactions'],['Database architecture','Understand indexes, query plans, storage and concurrency']] },
    { phase:'Administration', duration:'Weeks 3–4', skills:[['Installation and configuration','Set up PostgreSQL or MySQL and manage users'],['Backup and recovery','Create backups and test restore procedures'],['Performance tuning','Analyze slow queries and optimize indexes']] },
    { phase:'Security and reliability', duration:'Weeks 5–7', skills:[['Database security','Apply roles, least privilege, encryption and auditing'],['Replication and availability','Understand replication, failover and monitoring'],['Automation','Script routine checks and maintenance tasks']] },
    { phase:'Portfolio project', duration:'Week 8', skills:[['Build a database operations lab','Document schema, backup/restore, tuning and monitoring evidence']] }
  ]
};
const roadmapRoles = Object.keys(roadmapCatalog);
function getRoadmapRole(target='') {
  const value=String(target || '').toLowerCase().replace(/[^a-z0-9+#. ]/g,' ').replace(/\s+/g,' ').trim();
  if(!value) return 'Software Engineer';
  if(/cyber|security|soc|penetration|security analyst/.test(value)) return 'Cybersecurity Analyst';
  if(/machine learning|\bml\b|ai engineer|artificial intelligence/.test(value)) return 'Machine Learning Engineer';
  if(/data scientist|\bscientist\b/.test(value)) return 'Data Scientist';
  if(/data analyst|business intelligence|\bbi analyst\b/.test(value)) return 'Data Analyst';
  if(/business analyst|\bba\b/.test(value)) return 'Business Analyst';
  if(/devops|site reliability|\bsre\b/.test(value)) return 'DevOps Engineer';
  if(/cloud/.test(value)) return 'Cloud Engineer';
  if(/android|mobile app|kotlin/.test(value)) return 'Android Developer';
  if(/ui.?ux|ux designer|product designer/.test(value)) return 'UI/UX Designer';
  if(/qa|quality assurance|test automation|automation tester/.test(value)) return 'QA Automation Engineer';
  if(/database administrator|\bdba\b/.test(value)) return 'Database Administrator';
  if(/frontend|front end|react developer|web designer/.test(value)) return 'Frontend Developer';
  if(/full.?stack/.test(value)) return 'Full Stack Developer';
  if(/backend|back end|server.?side/.test(value)) return 'Backend Developer';
  if(/python/.test(value)) return 'Python Developer';
  if(/java/.test(value)) return 'Java Developer';
  if(/software developer|software engineer|\bdeveloper\b|\bengineer\b/.test(value)) return 'Software Engineer';
  return 'Software Engineer';
}

function BridgeLogo(){return <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M7 28V17L20 7l13 10v11M7 28h26M12 28v-7h16v7M16 21v7m8-7v7M4 32h32" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>}
function StudyAbroadPage(){
  const [country,setCountry]=useState(''); const [course,setCourse]=useState('Computer Science');
  const [cgpa,setCgpa]=useState(''); const [budget,setBudget]=useState(''); const [intake,setIntake]=useState('');
  const [busy,setBusy]=useState(false); const [error,setError]=useState(''); const [plan,setPlan]=useState(null);
  const [expanded,setExpanded]=useState(-1);
  const submit=async e=>{e.preventDefault();setBusy(true);setError('');setPlan(null);try{
    const r=await fetch('/api/study-abroad',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({country,course,cgpa:cgpa?Number(cgpa):0,budget,intake})});
    const data=await r.json(); if(!r.ok)throw new Error(data.error||`Study-abroad search failed (HTTP ${r.status}).`); setPlan(data);
  }catch(err){setError(err.message||'Unable to load study-abroad recommendations.');}finally{setBusy(false);}};
  return <div className="study-abroad-page">
    <section className="study-hero panel"><div><span className="eyebrow">GLOBAL EDUCATION • STUDY ABROAD</span><h1>Plan your next chapter abroad.</h1><p>Explore university options, compare programme fit, prepare your application documents and follow a country-specific application checklist.</p><div className="study-hero-tags"><span><GraduationCap size={15}/> University discovery</span><span><Target size={15}/> Profile-based matching</span><span><CheckCircle2 size={15}/> Application checklist</span></div></div><div className="study-hero-icon"><GraduationCap size={58}/></div></section>
    <section className="panel study-search-panel"><div className="section-heading"><div><span className="eyebrow">PERSONALIZED UNIVERSITY FINDER</span><h2>Tell us what you want to study</h2><p>Recommendations use the university catalogue and profile-fit rules currently available in CareerBridge.</p></div></div>
      <form className="study-form" onSubmit={submit}>
        <label>Preferred country<select value={country} onChange={e=>setCountry(e.target.value)}><option value="">All supported countries</option><option>UK</option><option>Canada</option><option>Germany</option><option>Australia</option><option>USA</option></select></label>
        <label>Course / study area<input value={course} onChange={e=>setCourse(e.target.value)} placeholder="e.g. Computer Science, Data Science" required/></label>
        <label>Current CGPA (optional)<input type="number" min="0" max="10" step="0.01" value={cgpa} onChange={e=>setCgpa(e.target.value)} placeholder="e.g. 8.2"/></label>
        <label>Annual budget preference<select value={budget} onChange={e=>setBudget(e.target.value)}><option value="">Any budget</option><option>Low</option><option>Medium</option><option>High</option></select></label>
        <label>Preferred intake<input value={intake} onChange={e=>setIntake(e.target.value)} placeholder="e.g. Fall 2027"/></label>
        <button className="btn primary study-submit" disabled={busy}>{busy?'Finding universities…':'Find universities'} <ArrowUpRight size={16}/></button>
      </form>{error&&<div className="study-error">{error}</div>}
    </section>
    {plan&&<>
      <section className="study-results-head"><div><span className="eyebrow">YOUR SHORTLIST</span><h2>{plan.summary}</h2><p>{plan.universities?.length||0} university options from the current CareerBridge catalogue</p></div><span className="study-result-count">{plan.universities?.length||0} matches</span></section>
      <div className="study-university-grid">{(plan.universities||[]).map((u,i)=><article className="panel study-university-card" key={u.university}><div className="study-card-top"><span className="study-country">{u.country} · {u.city}</span><span className="study-fit">{u.fitScore}% profile fit*</span></div><h3>{u.university}</h3><p className="study-program">{u.program}</p><div className="study-facts"><div><small>Institution</small><b>{u.institutionType}</b></div><div><small>Duration</small><b>{u.duration}</b></div><div><small>Intakes</small><b>{u.intakes}</b></div><div><small>Budget band</small><b>{u.budgetBand}</b></div></div><p className="study-match-reason">{u.matchReason}</p><button className="study-expand" onClick={()=>setExpanded(expanded===i?-1:i)}>{expanded===i?'Hide admission details':'View admission details'} <ChevronDown size={15}/></button>{expanded===i&&<div className="study-details"><h4>Eligibility & requirements</h4><p><b>Academic:</b> {u.academicEligibility}</p><p><b>English:</b> {u.languageRequirement}</p><p><b>Other tests:</b> {u.testRequirement}</p><p><b>Experience:</b> {u.experienceRequirement}</p><h4>Documents to prepare</h4><ul>{(u.documents||[]).map(x=><li key={x}>{x}</li>)}</ul><h4>Application steps</h4><ol>{(u.applicationSteps||[]).map(x=><li key={x}>{x}</li>)}</ol></div>}<div className="study-card-actions"><a className="btn primary" href={u.officialUrl} target="_blank" rel="noreferrer">University website <ArrowUpRight size={14}/></a><a className="study-text-link" href={u.guidanceUrl} target="_blank" rel="noreferrer">Official country guidance</a></div></article>)}</div>
      <section className="panel study-checklist"><span className="eyebrow">APPLICATION PREPARATION</span><h2>Your application checklist</h2><p>Use this general checklist as a starting point. The exact requirements depend on the selected programme and country.</p><div className="study-checklist-grid">{(plan.documents||[]).map((x,i)=><label key={x}><input type="checkbox"/> {x}</label>)}</div><h3>Next steps</h3><ol>{(plan.steps||[]).map(x=><li key={x}>{x}</li>)}</ol><a className="btn secondary" href={plan.officialGuidanceUrl} target="_blank" rel="noreferrer">{plan.officialGuidanceLabel||'Official study guidance'} <ArrowUpRight size={14}/></a></section>
      <p className="study-disclaimer">* {plan.disclaimer} Profile-fit scores are prototype heuristics, not admission probabilities or guarantees of eligibility. Verify all current fees, course availability, entry requirements, deadlines, scholarships and visa rules with official university and government sources.</p>
    </>}
    {!plan&&<section className="panel study-start"><BookOpen size={24}/><h3>Start with your study preferences</h3><p>Choose a country, course and optional profile details to generate a university shortlist and application plan.</p></section>}
  </div>;
}

const ACCOUNT_STORAGE_MARKER = 'cb-active-account';
const LEGACY_PROFILE_KEYS = ['careerBridgeProfile', 'careerPassport'];
function listGlobalUserKeys() {
  const keys = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && ((key.startsWith('cb-') && !key.startsWith('cb-account:') && key !== ACCOUNT_STORAGE_MARKER) || LEGACY_PROFILE_KEYS.includes(key))) keys.push(key);
  }
  return keys;
}
function accountStorageKey(email, key) {
  return `cb-account:${encodeURIComponent(String(email || '').trim().toLowerCase())}:${key}`;
}
function activateAccountStorage(email, { initial = false } = {}) {
  const normalized = String(email || '').trim().toLowerCase();
  if (!normalized) return false;
  const active = localStorage.getItem(ACCOUNT_STORAGE_MARKER);
  if (active === normalized) return false;
  const globalKeys = listGlobalUserKeys();
  // Snapshot current workspace data before mutating localStorage.
  const currentEntries = globalKeys.map(key => [key, localStorage.getItem(key)]).filter(([, value]) => value !== null);
  // Preserve the previous account before changing the active account.
  if (active) {
    currentEntries.forEach(([key, value]) => localStorage.setItem(accountStorageKey(active, key), value));
  }
  const hasSavedAccount = localStorage.getItem(accountStorageKey(normalized, '__account_exists')) === '1';
  // Migrate legacy, unscoped browser data only for the first authenticated account on this browser.
  if (!active && !hasSavedAccount && initial && currentEntries.length) {
    currentEntries.forEach(([key, value]) => localStorage.setItem(accountStorageKey(normalized, key), value));
    localStorage.setItem(accountStorageKey(normalized, '__account_exists'), '1');
    localStorage.setItem(ACCOUNT_STORAGE_MARKER, normalized);
    return false; // React's first render already loaded this account's legacy data.
  }
  globalKeys.forEach(key => localStorage.removeItem(key));
  // Collect the complete account snapshot first. Do not add keys while iterating
  // localStorage: browsers may reorder keys as entries are inserted.
  const prefix = `cb-account:${encodeURIComponent(normalized)}:`;
  const accountEntries = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith(prefix) && key !== accountStorageKey(normalized, '__account_exists')) {
      const value = localStorage.getItem(key);
      if (value !== null) accountEntries.push([key.slice(prefix.length), value]);
    }
  }
  accountEntries.forEach(([originalKey, value]) => localStorage.setItem(originalKey, value));
  localStorage.setItem(accountStorageKey(normalized, '__account_exists'), '1');
  localStorage.setItem(ACCOUNT_STORAGE_MARKER, normalized);
  return true;
}
function persistAndClearActiveAccount() {
  const active = localStorage.getItem(ACCOUNT_STORAGE_MARKER);
  if (active) {
    const entries = listGlobalUserKeys().map(key => [key, localStorage.getItem(key)]).filter(([, value]) => value !== null);
    entries.forEach(([key, value]) => localStorage.setItem(accountStorageKey(active, key), value));
    entries.forEach(([key]) => localStorage.removeItem(key));
    localStorage.setItem(accountStorageKey(active, '__account_exists'), '1');
  } else {
    listGlobalUserKeys().forEach(key => localStorage.removeItem(key));
  }
  localStorage.removeItem(ACCOUNT_STORAGE_MARKER);
}

function App() {
  const [page, setPage] = useState('Overview');
  const [category, setCategory] = useState('All jobs');
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('');
  const [workModeFilter, setWorkModeFilter] = useState('Any work mode');
  const [profile, setProfile] = useState(() => { const defaults = { name:'', email:'', degree:'', graduationYear:'', cgpa:'', target:'', location:'', workMode:'Hybrid', experience:'Student / Fresher', englishTest:'', skills:'', projects:'', goal:'' }; try { return { ...defaults, ...JSON.parse(localStorage.getItem('cb-career-profile') || '{}') }; } catch { return defaults; } });
  const [profileSaved, setProfileSaved] = useState(() => { try { return Boolean(localStorage.getItem('cb-career-profile')); } catch { return false; } });
  const [saved, setSaved] = useState(() => { try { return JSON.parse(localStorage.getItem('cb-saved-opportunities') || '[]'); } catch { return []; } });
  const [tracker, setTracker] = useState(() => { try { return JSON.parse(localStorage.getItem('cb-application-tracker') || '{}'); } catch { return {}; } });
  const [practiceCategory, setPracticeCategory] = useState('All Topics');
  const [practiceIndex, setPracticeIndex] = useState(0);
  const [practiceAnswers, setPracticeAnswers] = useState({});
  const [practiceFinished, setPracticeFinished] = useState(false);
  const [practiceSecondsLeft, setPracticeSecondsLeft] = useState(15 * 60);
  const [practiceHistory, setPracticeHistory] = useState(() => { try { return JSON.parse(localStorage.getItem('cb-practice-history') || '[]'); } catch { return []; } });
  const interviewBank = [
    {id:'hr1',type:'HR',role:'All roles',q:'Tell me about yourself.',hint:'Give a 60–90 second introduction covering your education, relevant skills, one project or achievement, and the role you are seeking.',sample:'I am a final-year Computer Science student with a foundation in programming, databases and web development. I have worked on academic projects where I built features, solved implementation issues and collaborated with teammates. I am now looking for an entry-level role where I can contribute, learn from experienced engineers and strengthen my software development skills.'},
    {id:'hr2',type:'HR',role:'All roles',q:'Why should we hire you?',hint:'Connect two or three job-relevant strengths to evidence from projects, internships or coursework. Avoid claiming skills you cannot demonstrate.',sample:'You should consider me because I have a good foundation in the technologies required for this role, I learn quickly and I can explain the work I have completed. In my projects, I have practised breaking requirements into tasks, debugging and improving the implementation. I am ready to learn your team’s tools and contribute consistently.'},
    {id:'hr3',type:'HR',role:'All roles',q:'Describe a challenge you faced in a project and how you handled it.',hint:'Use STAR: Situation, Task, Action and Result. Explain your own contribution and what you learned.',sample:'During a team project, an integration issue prevented the frontend from displaying backend data. I isolated the issue by checking the API response, route and database query separately. After correcting the mismatch, I tested the complete flow and documented the steps for the team. I learned to debug systematically and verify integrations end to end.'},
    {id:'hr4',type:'HR',role:'All roles',q:'What are your strengths and one area you are improving?',hint:'Choose strengths relevant to the role and a genuine improvement area. Explain the steps you are taking to improve it.',sample:'My strengths are persistence, willingness to learn and structured problem-solving. One area I am improving is explaining technical decisions concisely. I practise by documenting project decisions and presenting my work in short summaries.'},
    {id:'tech1',type:'Technical',role:'Java Developer',q:'Explain the four pillars of object-oriented programming in Java.',hint:'Cover encapsulation, inheritance, polymorphism and abstraction, with a short example of each.',sample:'Encapsulation bundles data and methods and controls access using modifiers. Inheritance lets a class reuse or extend another class. Polymorphism allows the same interface or method call to behave differently, such as method overriding. Abstraction exposes essential behaviour while hiding implementation details, using abstract classes and interfaces.'},
    {id:'tech2',type:'Technical',role:'Java Developer',q:'What is the difference between an interface and an abstract class?',hint:'Compare multiple inheritance of type, constructors, fields, method types and when you would choose each.',sample:'A class can implement multiple interfaces but extend only one class. An interface defines a contract and can contain abstract, default, static and private methods. An abstract class can hold instance state, constructors and both abstract and concrete methods. I use an interface for capabilities shared across unrelated classes and an abstract class when related classes share state or implementation.'},
    {id:'tech3',type:'Technical',role:'Backend Developer',q:'What happens when a client sends an HTTP request to a REST API?',hint:'Describe routing, validation, business logic, database interaction, status code and response serialization.',sample:'The server receives the request and routes it to a handler based on the method and path. The handler validates input, invokes the relevant service or business logic, accesses the database if needed, and returns an appropriate HTTP status code with a JSON response. Errors should be handled consistently and sensitive details should not be exposed.'},
    {id:'tech4',type:'Technical',role:'Backend Developer',q:'How would you prevent SQL injection?',hint:'Mention parameterized queries or prepared statements, input validation and least-privilege database accounts.',sample:'I would use parameterized queries or prepared statements so user input is treated as data rather than executable SQL. I would validate inputs, avoid building SQL by concatenating strings, use a database account with only required permissions and avoid exposing detailed database errors.'},
    {id:'tech5',type:'Technical',role:'Frontend Developer',q:'What is the difference between state and props in React?',hint:'Explain ownership, mutability, data flow and a simple use case.',sample:'Props are inputs passed from a parent component to a child and should be treated as read-only by the child. State is data managed by a component, usually with useState, and updates trigger a re-render. Props help configure reusable components, while state stores changing UI data such as a selected tab or form input.'},
    {id:'tech6',type:'Technical',role:'Frontend Developer',q:'How do you improve the performance of a React application?',hint:'Discuss profiling first, avoiding unnecessary renders, memoization where appropriate, code splitting and efficient data fetching.',sample:'I would first profile the application to identify the actual bottleneck. Then I would reduce unnecessary re-renders, keep component state local where possible, use memoization only when it helps, lazy-load larger routes or components, optimize images and avoid redundant network requests.'},
    {id:'tech7',type:'Technical',role:'Python Developer',q:'What is the difference between a list and a tuple in Python?',hint:'Compare mutability, syntax, typical use and implications for dictionary keys.',sample:'A list is mutable and is commonly used for collections that need items added, removed or updated. A tuple is immutable after creation and is useful for fixed groups of values. A tuple containing only hashable values can be used as a dictionary key, whereas a list cannot.'},
    {id:'tech8',type:'Technical',role:'Data Analyst',q:'What is the difference between WHERE and HAVING in SQL?',hint:'Explain when each clause is applied and give a grouped aggregation example.',sample:'WHERE filters individual rows before grouping and aggregation. HAVING filters groups after GROUP BY and can use aggregate results such as COUNT or SUM. For example, WHERE can restrict orders to this year, while HAVING COUNT(*) > 5 can keep customers with more than five orders.'},
    {id:'tech9',type:'Technical',role:'All roles',q:'Explain time complexity and compare linear search with binary search.',hint:'Define Big-O, state the requirement for binary search and compare O(n) with O(log n).',sample:'Time complexity describes how an algorithm’s running time grows as input size increases. Linear search checks elements one by one and takes O(n) time. Binary search repeatedly halves the search range and takes O(log n), but it requires the data to be sorted and efficiently indexable.'}
  ];
  const [interviewRole,setInterviewRole]=useState(profile.target || 'Java Developer');
  const [interviewStarted,setInterviewStarted]=useState(false);
  const [interviewStep,setInterviewStep]=useState(0);
  const [interviewPrompt,setInterviewPrompt]=useState('Tell me about yourself.');
  const [interviewCurrentAnswer,setInterviewCurrentAnswer]=useState('');
  const [interviewTranscript,setInterviewTranscript]=useState([]);
  const [interviewFinished,setInterviewFinished]=useState(false);
  const [interviewReport,setInterviewReport]=useState({score:0,summary:'',strengths:[],improvements:[]});
  const [interviewHistory,setInterviewHistory]=useState(()=>{try{return JSON.parse(localStorage.getItem('cb-interview-history')||'[]')}catch{return[]}});
  const [recruiterContacts, setRecruiterContacts] = useState(() => { try { return JSON.parse(localStorage.getItem('cb-recruiter-contacts') || '[]'); } catch { return []; } });
  const [recruiterDraft, setRecruiterDraft] = useState({ name:'', company:'', role:'', profileUrl:'', status:'To contact', notes:'' });
  const [recruiterSearchRole, setRecruiterSearchRole] = useState('');
  const [recruiterSearchCompany, setRecruiterSearchCompany] = useState('');
  const [recruiterNotice, setRecruiterNotice] = useState('');
  const [roadmapRole, setRoadmapRole] = useState(() => { try { return localStorage.getItem('cb-roadmap-role') || getRoadmapRole(profile.target); } catch { return getRoadmapRole(profile.target); } });
  const [roadmapProgress, setRoadmapProgress] = useState(() => { try { return JSON.parse(localStorage.getItem('cb-roadmap-progress') || '{}'); } catch { return {}; } });
  const [roadmapNotice, setRoadmapNotice] = useState('');
  const [opportunitiesAnalyzed, setOpportunitiesAnalyzed] = useState(false);
  const [analysisMessage, setAnalysisMessage] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([{ role: 'assistant', text: 'Hi! I’m your CareerBridge AI Copilot. Ask me about career choices, jobs, internships, skills, résumés, interviews or NCS services.' }]);
  const [chatBusy, setChatBusy] = useState(false);
  const [chatError, setChatError] = useState('');
  const [resumeText, setResumeText] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [atsAnalysis, setAtsAnalysis] = useState(null);
  const [resumeFileName, setResumeFileName] = useState('');
  const [resumePreferredLocation, setResumePreferredLocation] = useState(() => profile.location || '');
  const [resumeWorkMode, setResumeWorkMode] = useState(() => profile.workMode === 'Any' ? '' : (profile.workMode || ''));
  const [resumeFileBusy, setResumeFileBusy] = useState(false);
  const [resumeBusy, setResumeBusy] = useState(false);
  const [resumeError, setResumeError] = useState('');
  const [resumeResult, setResumeResult] = useState(null);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [reviewRole, setReviewRole] = useState(profile.target || '');
  const [reviewResult, setReviewResult] = useState(null);
  const [reviewBusy, setReviewBusy] = useState(false);

  const [authState,setAuthState]=useState('checking'), [authMode,setAuthMode]=useState('login'), [authEmail,setAuthEmail]=useState(''), [authPassword,setAuthPassword]=useState(''), [authError,setAuthError]=useState(''), [authBusy,setAuthBusy]=useState(false);
  useEffect(()=>{fetch('/api/auth/me', { credentials: 'same-origin' }).then(async r=>{if(!r.ok){setAuthState('signed-out');return;}const user=await r.json();const shouldReload=activateAccountStorage(user.email,{initial:true});if(shouldReload){window.location.reload();return;}setAuthState('ready');}).catch(()=>setAuthState('signed-out'));},[]);
  const submitAuth=async e=>{e.preventDefault();setAuthError('');setAuthBusy(true);try{const r=await fetch(authMode==='login'?'/auth/email':'/auth/register',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:authEmail,password:authPassword})});const d=await r.json();if(!r.ok)throw new Error(d.error||'Authentication failed');const me=await fetch('/api/auth/me',{credentials:'same-origin'});if(!me.ok)throw new Error('Signed in, but could not load the account profile. Please try again.');const user=await me.json();activateAccountStorage(user.email);window.location.reload();}catch(err){setAuthError(err.message);}finally{setAuthBusy(false);}};

  const analyzedOpportunities = useMemo(() => opportunities.map(o=>scoreOpportunity(o,profile)).sort((a,b)=>b.matchScore-a.matchScore), [profile]);
  const filtered = useMemo(() => (opportunitiesAnalyzed ? analyzedOpportunities : opportunities).filter(o => (category === 'All opportunities' || category === 'Jobs' || (category === 'Graduate programmes' && /graduate|campus|trainee/i.test(`${o.title} ${o.level}`)) || o.type === category) && (workModeFilter === 'Any work mode' || /not stated/i.test(o.mode) || o.mode.toLowerCase().includes(workModeFilter.toLowerCase())) && `${o.title} ${o.org} ${o.skills.join(' ')} ${o.summary}`.toLowerCase().includes(query.toLowerCase()) && (!location || `${o.location} ${o.mode}`.toLowerCase().includes(location.toLowerCase()))), [analyzedOpportunities, opportunitiesAnalyzed, category, query, location, workModeFilter]);
  const analyzeOpportunities = () => {
    let stored = profile;
    try { const raw = localStorage.getItem('cb-career-profile') || localStorage.getItem('careerBridgeProfile'); if (raw) stored = { ...profile, ...JSON.parse(raw) }; } catch {}
    const normalized = { ...stored, target: stored.target || stored.preferredRole || '', location: stored.location || stored.preferredLocation || '', skills: stored.skills || '' };
    if (!normalized.target && !normalized.skills) { setAnalysisMessage('Your Career Passport is not available yet. Save your target role and skills in Career Passport, then return here.'); setOpportunitiesAnalyzed(false); return; }
    setProfile(normalized); setOpportunitiesAnalyzed(true); setAnalysisMessage(`Analysis complete using your saved Career Passport: ${normalized.target || 'target role not set'} · ${normalized.location || 'location not set'}. Scores are heuristic relevance indicators, not hiring probabilities.`);
  };
  const practiceQuestions = useMemo(() => practiceQuestionBank.filter(q => practiceCategory === 'All Topics' || q.category === practiceCategory), [practiceCategory]);
  const currentPracticeQuestion = practiceQuestions[practiceIndex];
  const practiceScore = practiceQuestions.filter(q => practiceAnswers[q.id] === q.answer).length;
  const startPractice = nextCategory => { const selectedCategory = nextCategory !== undefined ? nextCategory : practiceCategory; if (nextCategory !== undefined) setPracticeCategory(nextCategory); const questionCount = practiceQuestionBank.filter(q => selectedCategory === 'All Topics' || q.category === selectedCategory).length; setPracticeIndex(0); setPracticeAnswers({}); setPracticeFinished(false); setPracticeSecondsLeft(Math.max(15 * 60, questionCount * 60)); };
  const finishPractice = () => { const total = practiceQuestions.length; const score = practiceScore; const attempt = { date: new Date().toLocaleString(), category: practiceCategory, score, total, percent: total ? Math.round(score/total*100) : 0 }; const next = [attempt, ...practiceHistory].slice(0,10); setPracticeHistory(next); try { localStorage.setItem('cb-practice-history', JSON.stringify(next)); } catch {} setPracticeFinished(true); };
  const interviewRoleQuestions = [
    {role:'Java Developer',aliases:['java'],question:'In Java, explain the difference between == and .equals(). How does this affect comparing String objects?'},
    {role:'Python Developer',aliases:['python'],question:'What is the difference between a list, tuple and dictionary in Python? When would you choose each?'},
    {role:'Frontend Developer',aliases:['frontend','react','web developer','ui developer'],question:'In React, explain props, state and how a state update causes a component to render again.'},
    {role:'Backend Developer',aliases:['backend','node','express','server developer'],question:'Walk me through what happens when a client sends a request to a REST API, from routing to database response.'},
    {role:'Full Stack Developer',aliases:['full stack','fullstack','mern'],question:'How would you design and implement a feature that saves a form from a React frontend into a database through an API?'},
    {role:'Software Engineer',aliases:['software engineer','sde','developer'],question:'How would you choose a suitable data structure for a feature that needs fast lookups? Explain the trade-offs.'},
    {role:'Data Analyst',aliases:['data analyst','business analyst','analytics'],question:'You receive a dataset with missing values, duplicates and outliers. How would you clean and validate it before analysis?'},
    {role:'Data Scientist',aliases:['data scientist','machine learning','ml engineer'],question:'How would you split a dataset and evaluate a classification model while avoiding data leakage?'},
    {role:'AI/ML Engineer',aliases:['ai/ml','ai engineer','ml engineer','machine learning engineer'],question:'Explain the steps you would follow to take a machine-learning model from training to a reliable production prediction API.'},
    {role:'Cybersecurity Analyst',aliases:['cybersecurity','security analyst','soc analyst','information security'],question:'You notice an unusual spike in failed logins and network traffic. How would you investigate and respond to a possible security incident?'},
    {role:'Cloud Engineer',aliases:['cloud engineer','aws','azure','gcp'],question:'How would you deploy a web application in the cloud while considering availability, security, monitoring and cost?'},
    {role:'DevOps Engineer',aliases:['devops','site reliability','sre'],question:'Describe a CI/CD pipeline you would create to test, build and deploy an application safely.'},
    {role:'Android Developer',aliases:['android','mobile developer','kotlin'],question:'Explain the Android activity lifecycle and how you would handle state when the device configuration changes.'},
    {role:'Database Developer',aliases:['database','sql developer','db developer'],question:'Explain the difference between INNER JOIN and LEFT JOIN, and describe how you would investigate a slow SQL query.'},
    {role:'QA/Test Engineer',aliases:['qa','test engineer','software tester','quality assurance'],question:'How would you design test cases for a login feature, including positive, negative and boundary scenarios?'},
    {role:'UI/UX Designer',aliases:['ui/ux','ux designer','ui designer'],question:'How would you understand user needs and validate that a proposed interface is usable and accessible?'}
  ];
  const technicalPromptForRole = (role) => {
    const r=role.toLowerCase();
    const match=interviewRoleQuestions.find(item=>item.aliases.some(alias=>r.includes(alias)));
    return match?.question || 'Describe the most important technical skill for this role. Explain how you have applied it in a project or practical task.';
  };
  const startInterview = () => {
    setInterviewStep(0); setInterviewPrompt('Tell me about yourself.'); setInterviewCurrentAnswer('');
    setInterviewTranscript([]); setInterviewFinished(false); setInterviewStarted(true);
    setInterviewReport({score:0,summary:'',strengths:[],improvements:[]});
  };
  const assessInterviewAnswer = (item,index) => {
    const answer=item.answer.trim();
    const lower=answer.toLowerCase();
    const words=answer.split(/\\s+/).filter(Boolean).length;
    const hasExample=/for example|for instance|such as|in my project|i built|i developed|i implemented|i tested/i.test(lower);
    const hasReason=/because|therefore|so that|this helps|the reason|which means/i.test(lower);
    const hasOutcome=/result|improved|reduced|increased|successfully|finally|learned|achieved/i.test(lower);
    const hasPersonal=/i was responsible|my role|i worked|i designed|i developed|i implemented|i handled|i contributed/i.test(lower);
    let feedback='';
    if(index===0) {
      const points=[];
      if(/student|graduate|degree|university|college|education/i.test(lower)) points.push('You introduced your education.');
      if(/java|python|react|sql|javascript|programming|developer|database/i.test(lower)) points.push('You mentioned relevant technical skills.');
      if(/project|internship|experience|built|developed/i.test(lower)) points.push('You connected your introduction to practical experience.');
      feedback=points.length?points.join(' '):'Your introduction needs a clearer structure: start with your education, mention two role-relevant skills, then add one project or internship example.';
      if(words<25) feedback+=' Try to develop this into a focused 45–60 second introduction.';
      else feedback+=' Keep it concise and finish by connecting your background to the role.';
    } else if(index===1) {
      const concepts=[];
      if(/==|equals|comparison|reference|value/i.test(lower)) concepts.push('You addressed the comparison concept.');
      if(/list|tuple|dictionary|props|state|api|request|response|dataset|missing|outlier|model|pipeline|security|incident|cloud|deploy|sql|join|test|lifecycle|activity|data structure|lookup|interface|class|object/i.test(lower)) concepts.push('You used role-relevant technical terminology.');
      feedback=concepts.length?concepts.join(' '):'Your answer does not yet show the key technical idea clearly. Define the main terms in your own words before describing how they work.';
      if(hasExample) feedback+=' The practical example makes the explanation easier to verify.';
      else feedback+=' Add a small code, workflow or real-world example to demonstrate the concept.';
      if(!hasReason) feedback+=' Explain why the distinction or approach matters in a real application.';
    } else if(index===2) {
      feedback='This follow-up tests whether you can defend and apply your previous explanation. ';
      if(hasReason) feedback+='You gave reasoning for your response. ';
      else feedback+='State the reason behind your choice, not just the action you would take. ';
      if(hasExample) feedback+='Your example helps demonstrate application. ';
      else feedback+='Use a concrete scenario and walk through the steps you would take. ';
      if(words<25) feedback+='Expand the answer with the situation, your decision and the expected result.';
    } else {
      const parts=[];
      if(/problem|issue|challenge|requirement/i.test(lower)) parts.push('You identified the project problem or challenge.');
      if(hasPersonal) parts.push('You described your personal contribution.');
      if(/react|java|python|sql|mysql|node|api|model|database|frontend|backend|arduino|raspberry|streamlit|random forest/i.test(lower)) parts.push('You named relevant tools or technologies.');
      if(hasOutcome) parts.push('You described an outcome or learning.');
      feedback=parts.length?parts.join(' '):'Your project explanation needs more concrete detail. Describe the problem first, then explain what you personally implemented.';
      if(!hasPersonal) feedback+=' Clearly separate your own work from what the team completed.';
      if(!hasOutcome) feedback+=' Finish with the result, how you tested it, or what you learned.';
    }
    if(words<18) feedback+=' The response is very brief; add enough detail for the interviewer to understand your thinking.';
    else if(words>180) feedback+=' Consider shortening this answer and leading with the most important point.';
    return feedback;
  };
  const submitInterviewAnswer = () => {
    const answer=interviewCurrentAnswer.trim();
    if(!answer) return;
    const entry={question:interviewPrompt,answer,feedback:''};
    const updated=[...interviewTranscript,entry];
    setInterviewTranscript(updated); setInterviewCurrentAnswer('');
    if(interviewStep===0) {
      setInterviewStep(1); setInterviewPrompt(technicalPromptForRole(interviewRole));
    } else if(interviewStep===1) {
      const lower=answer.toLowerCase();
      let follow="Can you walk me through a small example to demonstrate that concept?";
      if(lower.includes('null')||lower.includes('nullpointer')) follow="What could go wrong in this situation, and how would you handle a null value safely?";
      else if(lower.includes('hashcode')||lower.includes('hash map')) follow="Why is the equals() and hashCode() contract important when objects are used as keys in a HashMap?";
      else if(lower.includes('example')||lower.includes('for example')) follow="What would change in your solution if the input were much larger or contained unexpected values?";
      else if(lower.includes('database')||lower.includes('sql')) follow="How would you validate and test this when the data comes from a real database?";
      setInterviewStep(2); setInterviewPrompt(follow);
    } else if(interviewStep===2) {
      setInterviewStep(3); setInterviewPrompt("Tell me about a project you have worked on that is relevant to this role. What was the problem, what did you personally build, what challenge did you face, and what was the result?");
    } else {
      const all=updated;
      const words=all.map(x=>x.answer.split(/\\s+/).filter(Boolean).length);
      const detailed=words.filter(n=>n>=35).length;
      const examples=all.filter(x=>/example|for instance|built|implemented|developed|project|because|tested|debugged/i.test(x.answer)).length;
      const score=Math.min(100,Math.round((detailed/4)*60+(examples/4)*25+(all.length/4)*15));
      const strengths=[];
      if(all.length===4) strengths.push('Completed all four interview stages.');
      if(examples>=2) strengths.push('Included practical examples or project evidence.');
      if(words[0]>=25) strengths.push('Provided a reasonably developed personal introduction.');
      if(words[3]>=35) strengths.push('Gave a detailed project explanation.');
      const improvements=[];
      if(detailed<4) improvements.push('Expand short answers with reasoning, steps and outcomes.');
      if(examples<2) improvements.push('Use concrete examples instead of only defining concepts.');
      if(words[3]<35) improvements.push('Explain your personal contribution, technical choices and measurable project result.');
      if(!improvements.length) improvements.push('Practise delivering these answers naturally without memorising them.');
      const feedback=all.map((x,i)=>({ ...x, feedback: assessInterviewAnswer(x,i) }));

      setInterviewTranscript(feedback);
      const report={score,summary:score>=80?'You gave detailed responses across the interview. Keep practising concise, structured delivery.':score>=55?'You completed the interview. Build stronger answers with specific examples and clearer explanations.':'Use this attempt as a baseline. Practise structuring each answer and explaining your work with examples.',strengths:strengths.length?strengths:['You completed a full mock interview and have a baseline to improve from.'],improvements};
      setInterviewReport(report); setInterviewFinished(true); setInterviewStarted(false);
      const historyItem={date:new Date().toLocaleString(),role:interviewRole,answered:4,score};
      const next=[historyItem,...interviewHistory].slice(0,10); setInterviewHistory(next);
      try{localStorage.setItem('cb-interview-history',JSON.stringify(next));}catch{}
    }
  };
  useEffect(() => { if (page !== 'Practice Arena' || practiceFinished) return; const timer = window.setInterval(() => setPracticeSecondsLeft(value => { if (value <= 1) { window.clearInterval(timer); return 0; } return value - 1; }), 1000); return () => window.clearInterval(timer); }, [page, practiceFinished]);
  useEffect(() => { if (page === 'Practice Arena' && !practiceFinished && practiceSecondsLeft === 0) finishPractice(); }, [practiceSecondsLeft, page, practiceFinished]);
  const navigate = name => { setPage(name); setMobileOpen(false); setProfileMenuOpen(false); window.scrollTo(0,0); };
  const logout = async () => { try { persistAndClearActiveAccount(); await fetch('/auth/logout', { method: 'POST', credentials: 'same-origin' }); } finally { window.location.reload(); } };
  const enterWorkspace = () => { sessionStorage.removeItem('cb-workspace-exited'); setWorkspaceActive(true); navigate('Overview'); };
  const addRecruiterContact = e => {
    e.preventDefault();
    if (!recruiterDraft.name.trim() || !recruiterDraft.profileUrl.trim()) { setRecruiterNotice('Enter a contact name and LinkedIn/profile URL.'); return; }
    let normalizedUrl = recruiterDraft.profileUrl.trim();
    if (!/^https?:\/\//i.test(normalizedUrl)) normalizedUrl = `https://${normalizedUrl}`;
    const record = { ...recruiterDraft, profileUrl: normalizedUrl, id: `contact-${Date.now()}`, createdAt: new Date().toISOString() };
    const next = [record, ...recruiterContacts];
    setRecruiterContacts(next);
    try { localStorage.setItem('cb-recruiter-contacts', JSON.stringify(next)); } catch { setRecruiterNotice('Could not save this contact. Check browser storage settings.'); return; }
    setRecruiterDraft({ name:'', company:'', role:'', profileUrl:'', status:'To contact', notes:'' });
    setRecruiterNotice('Recruiter contact saved.');
  };
  const updateRecruiterContact = (id, field, value) => {
    const next = recruiterContacts.map(item => item.id === id ? { ...item, [field]: value } : item);
    setRecruiterContacts(next);
    try { localStorage.setItem('cb-recruiter-contacts', JSON.stringify(next)); } catch {}
  };
  const removeRecruiterContact = id => {
    const next = recruiterContacts.filter(item => item.id !== id);
    setRecruiterContacts(next);
    try { localStorage.setItem('cb-recruiter-contacts', JSON.stringify(next)); } catch {}
  };
  const recruiterDirectory = [
    {id:'mmk-prasad',name:'Prasad D S',company:'Morgan McKinley',designation:'Senior Manager - HRBP, India',email:'pds@morganmckinley.com',profile:'https://www.linkedin.com/search/results/people/?keywords=Prasad%20D%20S%20Morgan%20McKinley',profileLabel:'Search public LinkedIn profile',vacancies:'See current vacancies on the official careers page; openings vary by role.',location:'India · Mahe office',roles:'Recruitment, HR, multiple client sectors',careers:'https://www.careers.morganmckinley.com/location/india',source:'https://www.careers.morganmckinley.com/location/india'},
    {id:'mmk-anusha',name:'Anusha R S',company:'Morgan McKinley',designation:'Talent Acquisition Specialist',email:'anushars@morganmckinley.com',profile:'https://www.linkedin.com/search/results/people/?keywords=Anusha%20R%20S%20Morgan%20McKinley',profileLabel:'Search public LinkedIn profile',vacancies:'Browse current India openings; no role-specific vacancy is attributed to this contact.',location:'India · Mahe office',roles:'Talent acquisition, cross-industry hiring',careers:'https://www.careers.morganmckinley.com/location/india',source:'https://www.careers.morganmckinley.com/location/india'},
    {id:'rw-gian',name:'Gian Aldover',company:'Robert Walters',designation:'Senior Talent Acquisition Business Partner',email:'Not publicly listed on source page',profile:'https://www.linkedin.com/search/results/people/?keywords=Gian%20Aldover%20Robert%20Walters',profileLabel:'Search public LinkedIn profile',vacancies:'Recruitment team profiles are for hiring at Robert Walters; check the careers page for live internal roles.',location:'India',roles:'Talent acquisition, recruitment, outsourcing',careers:'https://www.robertwalters.in/about-us/careers.html',source:'https://www.robertwalters.in/about-us/careers.html'},
    {id:'rw-maniza',name:'Maniza Siraj',company:'Robert Walters',designation:'Sourcing Specialist',email:'Not publicly listed on source page',profile:'https://www.linkedin.com/search/results/people/?keywords=Maniza%20Siraj%20Robert%20Walters',profileLabel:'Search public LinkedIn profile',vacancies:'Check official careers page for current openings; individual requisitions are not listed against this contact.',location:'Hyderabad, India',roles:'Sourcing, recruitment, talent research',careers:'https://www.robertwalters.in/about-us/careers.html',source:'https://www.robertwalters.in/about-us/careers.html'},
    {id:'rw-varun',name:'Varun Chadha',company:'Robert Walters',designation:'Talent Acquisition Business Partner',email:'Not publicly listed on source page',profile:'https://www.linkedin.com/search/results/people/?keywords=Varun%20Chadha%20Robert%20Walters',profileLabel:'Search public LinkedIn profile',vacancies:'Check official careers page for current openings; no specific vacancy is assigned to this contact.',location:'Hyderabad, India',roles:'Talent acquisition, outsourcing, recruitment',careers:'https://www.robertwalters.in/about-us/careers.html',source:'https://www.robertwalters.in/about-us/careers.html'},
    {id:'procain-hr',name:'Procain Talent Team',company:'Procain Consulting',designation:'HR / Careers Contact (named recruiter not published)',email:'careers@procainconsulting.com',profile:'https://www.linkedin.com/company/procain-consulting/',profileLabel:'Company LinkedIn page',vacancies:'SOC L2 Analyst; Trainee Technical Support Engineer; Trainee Desktop Support Engineer; Business Development Manager; HR Manager.',location:'Bengaluru, India',roles:'Cybersecurity, IT support, business development, HR',careers:'https://procainconsulting.com/careers/',source:'https://procainconsulting.com/careers/'},
    {id:'renaissance-hr',name:'Renaissance Careers Team',company:'Renaissance Holdings & Developers',designation:'Recruitment Contact (named recruiter not published)',email:'careers@renaissanceholdings.com',profile:'https://www.linkedin.com/search/results/companies/?keywords=Renaissance%20Holdings%20Bangalore',profileLabel:'Company LinkedIn search',vacancies:'Sales Executive/Manager; Guest Relation Executive; Project Engineer/Manager; Digital Marketing Executive; Business Development Executive; Content Writer; Planning Engineer.',location:'Malleshwaram, Bengaluru, India',roles:'Sales, hospitality, engineering, marketing, content, business development',careers:'https://renaissanceholdings.com/careers/',source:'https://renaissanceholdings.com/careers/'},
    {id:'indostra-ta',name:'Indostra Talent Team',company:'Indostra',designation:'Talent Acquisition Team (named recruiter not published)',email:'hello@indostra.com',profile:'https://www.linkedin.com/company/indostra/',profileLabel:'Company LinkedIn page',vacancies:'Careers page invites applications; confirm specific open positions directly with the talent team.',location:'Koramangala, Bengaluru + Remote',roles:'Technology and hospitality software roles',careers:'https://www.indostra.com/careers',source:'https://www.indostra.com/careers'},
    {id:'tasktel-ta',name:'TaskTel Talent Team',company:'TaskTel Technologies',designation:'Recruitment Contact (named recruiter not published)',email:'taskee@taskteltechnologees.com',profile:'https://www.linkedin.com/search/results/companies/?keywords=TaskTel%20Technologies',profileLabel:'Company LinkedIn search',vacancies:'Open applications accepted for enterprise AV and collaboration technology roles; confirm active vacancies with the company.',location:'Bengaluru, Chennai, Hyderabad, Mumbai',roles:'Enterprise technology, AV, collaboration solutions',careers:'https://www.taskteltechnologees.com/careers',source:'https://www.taskteltechnologees.com/careers'},
    {id:'emphore-recruit',name:'EmphoreSoft Recruitment Team',company:'EmphoreSoft Technologies',designation:'Recruitment Contact (named recruiter not published)',email:'recruitment@emphoresoft.com',profile:'https://www.linkedin.com/company/emphoresoft-technologies/',profileLabel:'Company LinkedIn page',vacancies:'Talent Acquisition / Recruiter; Business Development Executive; HR / Recruitment Intern; IT Recruitment Specialist; Technology Professional.',location:'Hyderabad / Hybrid / Pan-India',roles:'Recruitment, HR, business development, software and IT',careers:'https://www.emphoresoft.com/',source:'https://www.emphoresoft.com/'},
    {id:'ynot-ta',name:'Y-Not Hiring Team',company:'Y-Not',designation:'Talent Acquisition Contact (named recruiter not published)',email:'Use official careers page contact form',profile:'https://www.linkedin.com/search/results/companies/?keywords=Y-Not',profileLabel:'Company LinkedIn search',vacancies:'HR Manager — Talent Acquisition; Emerging Talent Program (6-month graduate development). Verify availability on careers page.',location:'Bengaluru, India',roles:'HR, talent acquisition, graduate development',careers:'https://y-not.com/careers',source:'https://y-not.com/careers'},
    {id:'deshaw-ta',name:'D. E. Shaw India Recruiting Team',company:'D. E. Shaw India',designation:'Talent Acquisition / Recruiting Team',email:'recruiting.india@deshaw.com',profile:'https://www.linkedin.com/company/d-e-shaw-india/',profileLabel:'Company LinkedIn page',vacancies:'Software engineering, systems/network engineering, human capital, talent acquisition and other roles; check live listings.',location:'Hyderabad, Bengaluru, Gurugram',roles:'Software engineering, systems, HR, analytics, legal and operations',careers:'https://www.deshawindia.com/careers',source:'https://www.deshawindia.com/careers'}
  ];
  const [recruiterDirectoryFilter, setRecruiterDirectoryFilter] = useState('All');
  const [recruiterDirectoryQuery, setRecruiterDirectoryQuery] = useState('');
  const recruiterDirectoryCategories = ['All','Technology','Data / AI','Cybersecurity','Business / Sales','Marketing / Content','HR / Recruitment','Engineering / Operations'];
  const visibleRecruiterDirectory = recruiterDirectory.filter(item => {
    const q = recruiterDirectoryQuery.trim().toLowerCase();
    const haystack = `${item.name} ${item.company} ${item.designation} ${item.vacancies} ${item.location} ${item.roles}`.toLowerCase();
    const categoryMatch = recruiterDirectoryFilter === 'All' || (recruiterDirectoryFilter === 'Technology' && /technology|software|it support|engineering/i.test(item.roles)) || (recruiterDirectoryFilter === 'Data / AI' && /data|analytics|ai/i.test(item.roles)) || (recruiterDirectoryFilter === 'Cybersecurity' && /cybersecurity|soc/i.test(item.roles)) || (recruiterDirectoryFilter === 'Business / Sales' && /business|sales/i.test(item.roles)) || (recruiterDirectoryFilter === 'Marketing / Content' && /marketing|content/i.test(item.roles)) || (recruiterDirectoryFilter === 'HR / Recruitment' && /hr|recruit|talent|sourcing/i.test(item.roles)) || (recruiterDirectoryFilter === 'Engineering / Operations' && /engineering|operations|support/i.test(item.roles));
    return categoryMatch && (!q || haystack.includes(q));
  });
  const recruiterSearchUrl = `https://www.linkedin.com/search/results/people/?keywords=${encodeURIComponent([recruiterSearchRole || profile.target || 'Recruiter', recruiterSearchCompany].filter(Boolean).join(' '))}`;
  const recruiterMessage = `Hi, I am ${profile.name || 'a student'}${profile.degree ? `, pursuing ${profile.degree}` : ''}${profile.target ? ` and interested in ${profile.target} opportunities` : ' and exploring entry-level opportunities'}. I would be grateful to connect and learn about relevant opportunities at your organisation. Thank you!`;
  const saveProfile = e => { e.preventDefault(); try { localStorage.setItem('cb-career-profile', JSON.stringify(profile)); setProfileSaved(true); } catch { window.alert('Could not save your Career Passport. Check browser storage settings and try again.'); } };
  const toggleSave = id => { const next = saved.includes(id) ? saved.filter(x => x !== id) : [...saved, id]; setSaved(next); localStorage.setItem('cb-saved-opportunities', JSON.stringify(next)); };
  const updateTracker = (id, field, value) => {
    setTracker(current => {
      const next = { ...current, [id]: { status: 'Interested', appliedDate: '', notes: '', ...(current[id] || {}), [field]: value } };
      try { localStorage.setItem('cb-application-tracker', JSON.stringify(next)); } catch { window.alert('Could not save tracker changes. Check browser storage settings.'); }
      return next;
    });
  };
  const trackedOpportunities = saved.map(id => opportunities.find(item => item.id === id)).filter(Boolean);
  const toggleRoadmapSkill = key => { const next = { ...roadmapProgress, [key]: !roadmapProgress[key] }; setRoadmapProgress(next); localStorage.setItem('cb-roadmap-progress', JSON.stringify(next)); };
  const changeRoadmapRole = role => { setRoadmapRole(role); setRoadmapNotice(''); try { localStorage.setItem('cb-roadmap-role', role); } catch {} };
  const useProfileRoadmapTarget = () => {
    // Read the saved Career Passport first so the button never uses a stale React state value.
    let latest = { ...profile };
    for (const storageKey of ['cb-career-profile', 'careerBridgeProfile', 'careerPassport']) {
      try {
        const raw = localStorage.getItem(storageKey);
        if (raw) { latest = { ...latest, ...JSON.parse(raw) }; break; }
      } catch {}
    }
    const target = String(latest.target || latest.preferredRole || latest.targetRole || latest.desiredRole || '').trim();
    if (!target) {
      setRoadmapNotice('No saved target role found. Open Career Passport, enter your target role, save it, and try again.');
      return;
    }
    const selected = getRoadmapRole(target);
    setProfile(current => ({ ...current, ...latest, target }));
    setRoadmapRole(selected);
    try { localStorage.setItem('cb-roadmap-role', selected); } catch {}
    setRoadmapNotice(`Your saved target “${target}” is now applied. Showing the ${selected} learning roadmap.`);
  };
  const removeTrackedOpportunity = id => {
    const nextSaved = saved.filter(item => item !== id);
    setSaved(nextSaved);
    try { localStorage.setItem('cb-saved-opportunities', JSON.stringify(nextSaved)); } catch {}
  };

  const sendCopilotMessage = async (event) => {
    event?.preventDefault();
    const message = chatInput.trim();
    if (!message || chatBusy) return;
    setChatMessages(items => [...items, { role: 'user', text: message }]);
    setChatInput('');
    setChatError('');
    setChatBusy(true);
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, history: chatMessages.slice(-12).map(item => item.text) })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'The Copilot could not process your message.');
      setChatMessages(items => [...items, {
        role: 'assistant',
        text: data.message || 'I could not find a recommendation for that request.',
        serviceName: data.serviceName,
        description: data.description,
        actionLabel: data.actionLabel || data.secondaryActionLabel,
        modulePath: data.modulePath || data.secondaryPage,
        intent: data.intent,
        confidence: data.confidence
      }]);
    } catch (error) {
      setChatError(error.message || 'Unable to connect to CareerBridge AI. Please try again.');
    } finally {
      setChatBusy(false);
    }
  };
  const runCopilotAction = (item) => {
    const target = item.modulePath || item.secondaryPage || '';
    if (/^https?:\/\//i.test(target)) {
      window.open(target, '_blank', 'noopener,noreferrer');
      return;
    }
    const path = target.toLowerCase();
    if (path.startsWith('opportunities?search=')) {
      const searchTerm = new URLSearchParams(target.split('?')[1] || '').get('search') || '';
      setCategory('Jobs');
      setQuery(searchTerm);
      setLocation('');
      navigate('Opportunity Hub');
      return;
    }
    if (path.includes('resume')) navigate('Resume + Job Match');
    else if (path.includes('interview')) navigate('Interview Coach');
    else if (path.includes('skill')) navigate('Skill Growth Plan');
    else if (path.includes('application')) navigate('Application Tracker');
    else if (path.includes('study')) navigate('Study Abroad');
    else if (item.intent === 'PRIVATE_JOB' || item.intent === 'GOVT_JOB') navigate('Opportunity Hub');
    else navigate('NCS Services');
  };
  const handleResumeFile = async event => {
    const file = event.target.files?.[0];
    if (!file) return;
    setResumeFileBusy(true); setResumeError(''); setResumeFileName(file.name);
    try { setResumeText(await extractResumeFile(file)); }
    catch (error) { setResumeError(error.message || 'Could not read this résumé file.'); setResumeFileName(''); }
    finally { setResumeFileBusy(false); }
  };
  const analyzeResume = async event => {
    event.preventDefault();
    if (resumeBusy || resumeFileBusy) return;
    if (resumeText.trim().length < 25) { setResumeError('Upload a résumé or paste at least a few lines of résumé text first.'); return; }
    setResumeBusy(true); setResumeError(''); setResumeResult(null); setReviewResult(null); setAtsAnalysis(null);
    try {
      const response = await fetch('/api/resume-match', { method:'POST', credentials:'same-origin', headers:{'Content-Type':'application/json'}, body:JSON.stringify({ resumeText, preferredLocation:resumePreferredLocation, workMode:resumeWorkMode }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || `Résumé analysis failed (HTTP ${response.status}).`);
      if (!data.profile || !Array.isArray(data.matches)) throw new Error('The Java analyzer returned an incomplete response.');
      setResumeResult(data);
    } catch (error) { setResumeError(error.message || 'Could not connect to the résumé matching service.'); }
    finally { setResumeBusy(false); }
  };
  const runAtsAnalysis = () => {
    if (resumeText.trim().length < 25) { setResumeError('Upload or paste your résumé before running the ATS keyword check.'); return; }
    if (jobDescription.trim().length < 30) { setResumeError('Paste a job description (at least 30 characters) to compare keywords.'); return; }
    const stop = new Set('the and for with from that this your you are our will can have has was were job role work team ability skills experience required preferred using use build develop strong good plus into across including such'.split(' '));
    const terms = [...new Set((jobDescription.toLowerCase().match(/[a-z][a-z0-9+#.]{2,}/g)||[]).filter(word=>!stop.has(word)))].slice(0,80);
    const normalized = resumeText.toLowerCase().replace(/[^a-z0-9+#.]+/g,' ');
    const matched = terms.filter(term=>normalized.includes(term));
    const missing = terms.filter(term=>!normalized.includes(term));
    const sectionChecks = [{label:'Contact details',hit:/@|\bphone\b|\+?\d[\d -]{7,}/i.test(resumeText)},{label:'Education',hit:/education|university|college|degree|bachelor|b\.tech|b\.e\./i.test(resumeText)},{label:'Skills',hit:/skills|technologies|technical/i.test(resumeText)},{label:'Projects or experience',hit:/projects?|experience|internship|employment/i.test(resumeText)},{label:'Achievements',hit:/achievement|award|certification|publication/i.test(resumeText)}];
    const keywordScore = terms.length ? Math.round(matched.length/terms.length*100) : 0;
    const structureScore = Math.round(sectionChecks.filter(x=>x.hit).length/sectionChecks.length*100);
    const score = Math.round(keywordScore*.75 + structureScore*.25);
    setAtsAnalysis({score,keywordScore,structureScore,matched,missing,sectionChecks,termCount:terms.length});
    setResumeError('');
  };
  const sendMatchToSkillPlan = match => {
    const payload = { role: match.role, missingSkills: match.missingSkills || [], matchedSkills: match.matchedSkills || [], source: 'Resume + Job Match', savedAt: new Date().toISOString() };
    try { localStorage.setItem('cb-resume-job-gap', JSON.stringify(payload)); } catch {}
    changeRoadmapRole(match.role);
    navigate('Skill Growth Plan');
  };
  const reviewResume = async event => {
    event.preventDefault();
    if (!resumeText.trim()) { setResumeError('Upload or paste your résumé before requesting a review.'); return; }
    setReviewBusy(true); setResumeError('');
    try {
      const response = await fetch('/api/resume-review', { method:'POST', credentials:'same-origin', headers:{'Content-Type':'application/json'}, body:JSON.stringify({ resumeText, targetRole:reviewRole }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Résumé review failed.');
      setReviewResult(data);
    } catch (error) { setResumeError(error.message || 'Could not complete résumé review.'); }
    finally { setReviewBusy(false); }
  };
  const nav = [
    { group: 'WORKSPACE', items: [{name:'Overview',icon:LayoutDashboard},{name:'AI Career Copilot',icon:Sparkles},{name:'Career Passport',icon:GraduationCap},{name:'Opportunity Hub',icon:Compass}] },
    { group: 'CAREER GROWTH', items: [{name:'Practice Arena',icon:Target},{name:'Skill Growth Plan',icon:Activity},{name:'Application Tracker',icon:CalendarDays},{name:'Resume + Job Match',icon:BookOpen},{name:'Recruiter Connect',icon:Users},{name:'Interview Coach',icon:Award},{name:'Study Abroad',icon:GraduationCap}] },
    { group: 'OFFICIAL SERVICES', items: [{name:'NCS Services',icon:ShieldCheck}] }
  ];
  const title = page === 'Overview' ? 'Your career, connected.' : page;
  if(authState==='checking') return <div className="auth-screen"><div className="auth-card">Loading CareerBridge…</div></div>;
  if(authState!=='ready') return <div className="auth-screen"><form className="auth-card" onSubmit={submitAuth}>
    <div className="auth-brand"><div className="brand-mark"><BridgeLogo/></div><div><b>CareerBridge <span>AI</span></b><small>YOUR CAREER, CONNECTED</small></div></div>
    <span className="eyebrow">WELCOME TO CAREERBRIDGE</span><h1>{authMode==='login'?'Welcome back':'Create your account'}</h1>
    <p>{authMode==='login'?'Sign in using your registered email and password.':'Register with your email and create a password of at least 8 characters.'}</p>
    <label>Email address<input type="email" required value={authEmail} onChange={e=>setAuthEmail(e.target.value)} placeholder="you@example.com" autoComplete="email"/></label>
    <label>Password<input type="password" required minLength="8" value={authPassword} onChange={e=>setAuthPassword(e.target.value)} placeholder="At least 8 characters" autoComplete={authMode==='login'?'current-password':'new-password'}/></label>
    {authError&&<div className="auth-error">{authError}</div>}
    <button className="btn primary auth-submit" disabled={authBusy}>{authBusy?'Please wait…':authMode==='login'?'Sign in':'Create account'}</button>
    <button type="button" className="auth-switch" onClick={()=>{setAuthMode(v=>v==='login'?'register':'login');setAuthError('');}}>{authMode==='login'?'New here? Create an account':'Already registered? Sign in'}</button>
    <small className="auth-note">Passwords are stored as salted hashes on this computer. Use the same credentials next time.</small>
  </form></div>;
  return <div className="app-shell">
    <aside className={`sidebar ${mobileOpen?'open':''}`}>
      <div className="brand"><div className="brand-mark"><BridgeLogo/></div><div><b>CareerBridge <span>AI</span></b><small>CAREER COPILOT</small></div><button className="close-mobile" onClick={()=>setMobileOpen(false)}><X size={18}/></button></div>
      <div className="profile-mini"><div className="avatar">{profile.name?.trim()?.[0]?.toUpperCase() || 'S'}</div><div><b>{profile.name || 'Student workspace'}</b><small>{profile.target || 'Build your career profile'}</small></div></div>
      {nav.map(group=><div className="nav-group" key={group.group}><p>{group.group}</p>{group.items.map(item=><button key={item.name} className={`nav-item ${page===item.name?'active':''}`} onClick={()=>navigate(item.name)}><item.icon size={17}/>{item.name}{item.name==='NCS Services'&&<span className="official-dot"/>}</button>)}</div>)}
      <div className="sidebar-bottom"><div className="ncs-mini"><ShieldCheck size={18}/><div><b>Powered by career guidance</b><small>Connected to NCS services</small></div></div><a href="https://ncs.gov.in/" target="_blank" rel="noreferrer">Official NCS portal <ArrowUpRight size={14}/></a></div>
    </aside>
    {mobileOpen&&<button className="scrim" onClick={()=>setMobileOpen(false)} aria-label="Close menu"/>}
    <main className="main-area">
      <header className="topbar"><button className="menu-btn" onClick={()=>setMobileOpen(true)}><Menu/></button><div className="top-actions"><form className="global-search" onSubmit={e=>{e.preventDefault();navigate('Opportunity Hub');}}><Search size={16}/><input aria-label="Search opportunities and skills" placeholder="Search jobs, skills, companies..." value={query} onChange={e=>setQuery(e.target.value)}/><button type="submit">Search</button></form><button type="button" className="top-utility notification-button" title="Application tracker" aria-label="Notifications and application updates" onClick={()=>navigate('Application Tracker')}><Bell size={18}/><i/></button><button type="button" className="top-copilot-btn" onClick={()=>navigate('AI Career Copilot')}><Sparkles size={15}/> AI Copilot</button><div className="profile-menu-wrap"><button type="button" className="profile-trigger" aria-label="Open profile menu" aria-expanded={profileMenuOpen} onClick={()=>setProfileMenuOpen(v=>!v)}><span className="avatar small">{profile.name?.trim()?.[0]?.toUpperCase() || 'S'}</span><ChevronDown size={14}/></button>{profileMenuOpen&&<div className="profile-dropdown"><div className="profile-dropdown-head"><b>{profile.name || 'Student workspace'}</b><small>{profile.target || 'CareerBridge AI'}</small></div><button onClick={()=>navigate('Career Passport')}><UserRound size={16}/> Career Passport</button><button onClick={logout}><LogOut size={16}/> Logout</button></div>}</div></div></header>
      <div className="content">
        {page==='Overview'&&<>
          <section className="hero"><div className="hero-copy"><span className="eyebrow"><Sparkles size={14}/> YOUR PERSONAL CAREER WORKSPACE</span><h1>Build your future.<br/><em>One step at a time.</em></h1><p>Discover opportunities, understand your skill gaps and connect with career services—all in one place.</p><div className="hero-actions"><button className="btn primary" onClick={()=>navigate('Opportunity Hub')}>Explore opportunities <ArrowUpRight size={16}/></button><button className="btn secondary" onClick={()=>navigate('Career Passport')}>Complete Career Passport</button></div></div><div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="hero-icon"><GraduationCap size={54}/></div><div className="float-card float-top"><Sparkles size={16}/><span><b>Career guidance</b><small>Personalized next steps</small></span></div><div className="float-card float-bottom"><Target size={17}/><span><b>Keep progressing</b><small>Track your preparation</small></span></div></div></section>
          <section className="career-categories"><div className="category-intro"><span className="eyebrow">EXPLORE CAREER PATHS</span><h2>Unlock your next opportunity</h2><p>Choose a path and start moving forward.</p></div><div className="category-tiles">{[{label:'Jobs',icon:BriefcaseBusiness,tone:'jobs'},{label:'Internships',icon:Laptop,tone:'internships'},{label:'Competitions',icon:Trophy,tone:'competitions'},{label:'Practice tests',icon:BookMarked,tone:'tests'},{label:'Hackathons',icon:Code2,tone:'hackathons'},{label:'Mentorship',icon:Users,tone:'mentorship'}].map(item=><button type="button" className={`category-tile ${item.tone}`} key={item.label} onClick={()=>{setCategory(item.label==='Practice tests'?'All opportunities':item.label);navigate('Opportunity Hub');}}><span className="tile-art"><item.icon size={34}/><i/><b/></span><strong>{item.label}</strong><small>Explore now <ArrowUpRight size={12}/></small></button>)}</div></section>
          <div className="section-heading"><div><span className="eyebrow">YOUR WORKSPACE</span><h2>Where would you like to start?</h2></div><button className="text-link" onClick={()=>navigate('Opportunity Hub')}>View all opportunities <ArrowUpRight size={15}/></button></div>
          <div className="quick-grid">{[{name:'Find opportunities',desc:'Jobs, internships, hackathons and more',icon:BriefcaseBusiness,color:'blue',page:'Opportunity Hub'},{name:'Build your profile',desc:'Showcase skills, education and interests',icon:GraduationCap,color:'violet',page:'Career Passport'},{name:'Prepare for success',desc:'Practice and strengthen your skills',icon:Target,color:'orange',page:'Practice Arena'},{name:'Official NCS services',desc:'Access national employment resources',icon:ShieldCheck,color:'green',page:'NCS Services'}].map(c=><button className="quick-card" key={c.name} onClick={()=>navigate(c.page)}><div className={`quick-icon ${c.color}`}><c.icon size={21}/></div><b>{c.name}</b><p>{c.desc}</p><ArrowUpRight className="quick-arrow" size={17}/></button>)}</div>
          <div className="lower-grid"><section className="panel"><div className="panel-head"><div><span className="eyebrow">GET STARTED</span><h3>Your next steps</h3></div><span className="pill">3 suggested actions</span></div><div className="todo"><span className="todo-number">01</span><div><b>Complete your Career Passport</b><small>Add your target role and skills to get more relevant guidance.</small></div><button onClick={()=>navigate('Career Passport')}>Start <ChevronRight size={15}/></button></div><div className="todo"><span className="todo-number">02</span><div><b>Explore relevant opportunities</b><small>Browse categories and save options to review later.</small></div><button onClick={()=>navigate('Opportunity Hub')}>Explore <ChevronRight size={15}/></button></div><div className="todo"><span className="todo-number">03</span><div><b>Review official NCS services</b><small>Verify current vacancies and candidate services at the source.</small></div><button onClick={()=>navigate('NCS Services')}>Open <ChevronRight size={15}/></button></div></section><section className="ncs-feature"><div className="ncs-feature-top"><div className="seal"><ShieldCheck size={25}/></div><span className="official-label">OFFICIAL SERVICE CONNECTION</span></div><h3>National employment services, within reach.</h3><p>CareerBridge connects your career preparation journey with official NCS resources. Verify vacancies, registration and vocational guidance directly at the source.</p><button className="btn light" onClick={()=>navigate('NCS Services')}>Explore NCS services <ArrowUpRight size={15}/></button><small>CareerBridge is an independent student-support prototype, not the NCS portal.</small></section></div>
        </>}
        {page==='Opportunity Hub'&&<><div className="page-title"><span className="eyebrow">SOURCE-BACKED JOB DISCOVERY</span><h1>Opportunity Hub</h1><p>Use your saved Career Passport to rank genuine employer openings and reach official NCS vacancies.</p></div><section className="opportunity-analysis panel"><div><span className="eyebrow">PERSONALIZED MATCHING</span><h2>Find opportunities for your profile</h2><p>{profile.name ? `Career Passport found for ${profile.name}.` : 'Your saved Career Passport will be used to analyze role and skill relevance.'} Target role: <b>{profile.target || profile.preferredRole || 'Not set'}</b> · Location: <b>{profile.location || profile.preferredLocation || 'Not set'}</b></p></div><button className="btn primary" type="button" onClick={analyzeOpportunities}><Target size={16}/> Analyze My Opportunities</button></section>{analysisMessage&&<div className={opportunitiesAnalyzed?'notice':'notice warning'}><ShieldCheck size={18}/><div><b>{opportunitiesAnalyzed?'Profile-based analysis complete':'Career Passport needed'}</b><p>{analysisMessage}</p></div></div>}<div className="filters"><div className="searchbox"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search job title, company or skill"/></div><div className="searchbox locationbox"><MapPin size={17}/><input value={location} onChange={e=>setLocation(e.target.value)} placeholder="Filter by location"/></div><select className="opportunity-mode-filter" aria-label="Filter by work mode" value={workModeFilter} onChange={e=>setWorkModeFilter(e.target.value)}><option>Any work mode</option><option>Remote</option><option>Hybrid</option><option>On-site</option></select></div><div className="category-row">{categories.map(c=><button key={c} className={category===c?'selected':''} onClick={()=>setCategory(c)}>{c}</button>)}</div><div className="results-count">{filtered.length} source-backed employer openings <span>• Source snapshot checked {OPPORTUNITY_CHECKED_AT}; confirm availability on employer page</span></div>{!opportunitiesAnalyzed&&<div className="notice"><ShieldCheck size={18}/><div><b>Run your profile analysis</b><p>Select “Analyze My Opportunities” to rank these openings using the target role, skills and location saved in your Career Passport.</p></div></div>}<div className="opportunity-grid">{filtered.map(o=><article className="op-card real-op-card" key={o.id}><div className="op-top"><span className="op-type">{o.type==='Entry level'?'Early career':'Employer opening'}</span><button className={`save-btn ${saved.includes(o.id)?'saved':''}`} onClick={()=>toggleSave(o.id)}>{saved.includes(o.id)?'Tracked':'Track job'}</button></div><h3>{o.title}</h3><p className="org">{o.org}</p><div className="op-meta"><span><MapPin size={14}/>{o.location}</span><span><Activity size={14}/>{o.mode}</span></div>{opportunitiesAnalyzed&&<div className="match-score"><b>{o.matchScore}%</b><span>profile relevance · heuristic</span></div>}<p className="op-summary">{o.summary}</p><div className="skill-tags">{o.skills.map(s=><span key={s}>{s}</span>)}</div>{opportunitiesAnalyzed&&<><p className="match-explain"><b>Matched profile skills:</b> {o.matchedSkills.length?o.matchedSkills.join(', '):'No direct skill overlap detected'}</p><p className="match-explain"><b>Location:</b> {o.locationMatch?'Matches or is compatible with your preference':'Different from your saved preferred location'}</p></>}<div className="op-footer"><span>{o.level}</span><span>{o.posted}</span></div><div className="op-footer"><span>Deadline: {o.deadline}</span><span className="demo-tag">{o.source}</span></div><a className="btn primary source-apply" href={o.url} target="_blank" rel="noreferrer">Open employer vacancy <ArrowUpRight size={15}/></a><button type="button" className="btn secondary source-apply" onClick={()=>{try{localStorage.setItem('cb-resume-job-gap',JSON.stringify({role:profile.target || o.title,missingSkills:o.missingSkills || o.skills,source:`Opportunity Hub · ${o.org} · ${o.title}`}));}catch{}navigate('Skill Growth Plan');}}>Use required skills in Skill Growth Plan <ArrowUpRight size={14}/></button></article>)}</div>{filtered.length===0&&<div className="empty-state">No source-backed openings match these filters. Try a broader title or location.</div>}<section className="panel opportunity-live-discovery"><div><span className="eyebrow">MORE OPPORTUNITIES · EXTERNAL LIVE SEARCH</span><h2>Explore internships and fresh vacancies</h2><p>These searches open external job boards with your target role and location. Listings and application status must be verified on the destination site; they are not imported into CareerBridge automatically.</p></div><div className="opportunity-search-links"><a className="btn secondary" href={buildLiveJobSearchUrl(profile.target || 'Software Developer internship', profile.location || 'India')} target="_blank" rel="noreferrer">Search internships on LinkedIn <ArrowUpRight size={14}/></a><a className="btn secondary" href={`https://www.google.com/search?q=${encodeURIComponent((profile.target || 'software developer')+' internship fresher '+(profile.location || 'India')+' apply')}`} target="_blank" rel="noreferrer">Find fresher internships <ArrowUpRight size={14}/></a><a className="btn secondary" href={`https://www.google.com/search?q=${encodeURIComponent((profile.target || 'software developer')+' graduate trainee jobs '+(profile.location || 'India'))}`} target="_blank" rel="noreferrer">Graduate programmes <ArrowUpRight size={14}/></a></div></section><p className="opportunity-disclaimer">Important: These cards are sourced from employer career pages and represent a checked snapshot, not a guaranteed live feed. Employers can close or change vacancies at any time. Always verify the role, eligibility and application deadline on the linked official page. Match scores are guidance only, not selection or hiring probabilities.</p><section className="ncs-live-source"><div><span className="eyebrow">GOVERNMENT EMPLOYMENT SOURCE</span><h2>National Career Service (NCS)</h2><p>Open the official NCS portal to search current government and private vacancies posted by employers and government departments. CareerBridge does not currently receive a live NCS vacancy API feed, so individual NCS listings are not fabricated here.</p><small>Official portal · Check eligibility, last date and employer notice at source.</small></div><a className="btn primary" href={NCS_VACANCIES_URL} target="_blank" rel="noreferrer">View NCS vacancies <ArrowUpRight size={15}/></a></section></>}
        {page==='Career Passport'&&<><div className="page-title"><span className="eyebrow">YOUR PROFESSIONAL IDENTITY</span><h1>Career Passport</h1><p>Build one reusable student profile for career guidance, opportunity matching and application preparation.</p></div><form className="panel passport-form passport-form-full" onSubmit={saveProfile}><div className="form-heading"><div className="quick-icon violet"><GraduationCap/></div><div><h3>Build your student profile</h3><p>Complete these details to make your recommendations more relevant.</p></div></div><div className="passport-fields"><label>Full name<input required value={profile.name} onChange={e=>setProfile({...profile,name:e.target.value})} placeholder="Your full name"/></label><label>Email address<input type="email" value={profile.email} onChange={e=>setProfile({...profile,email:e.target.value})} placeholder="you@example.com"/></label><label>Degree<input value={profile.degree} onChange={e=>setProfile({...profile,degree:e.target.value})} placeholder="e.g. B.Tech Computer Science"/></label><label>Graduation year<input inputMode="numeric" value={profile.graduationYear} onChange={e=>setProfile({...profile,graduationYear:e.target.value})} placeholder="e.g. 2027"/></label><label>CGPA / Percentage<input value={profile.cgpa} onChange={e=>setProfile({...profile,cgpa:e.target.value})} placeholder="e.g. 8.2 CGPA or 82%"/></label><label>Target role<input required value={profile.target} onChange={e=>setProfile({...profile,target:e.target.value})} placeholder="e.g. Java Developer"/></label><label>Preferred location<input value={profile.location} onChange={e=>setProfile({...profile,location:e.target.value})} placeholder="e.g. Bengaluru, Remote"/></label><label>Work preference<select value={profile.workMode} onChange={e=>setProfile({...profile,workMode:e.target.value})}><option>Hybrid</option><option>Remote</option><option>On-site</option><option>Any</option></select></label><label>Experience level<select value={profile.experience} onChange={e=>setProfile({...profile,experience:e.target.value})}><option>Student / Fresher</option><option>Internship experience</option><option>0–2 years</option><option>2+ years</option></select></label><label>English test<input value={profile.englishTest} onChange={e=>setProfile({...profile,englishTest:e.target.value})} placeholder="e.g. IELTS 7.0 / Not taken"/></label><label className="passport-wide">Skills<textarea rows="3" value={profile.skills} onChange={e=>setProfile({...profile,skills:e.target.value})} placeholder="Java, SQL, HTML, CSS, React"/></label><label className="passport-wide">Projects<textarea rows="3" value={profile.projects} onChange={e=>setProfile({...profile,projects:e.target.value})} placeholder="Project name and a short description"/></label><label className="passport-wide">Career goal<textarea rows="3" value={profile.goal} onChange={e=>setProfile({...profile,goal:e.target.value})} placeholder="What kind of career are you working towards?"/></label></div><button className="btn primary" type="submit">Save Career Passport <CheckCircle2 size={16}/></button></form>{profileSaved&&<section className="panel passport-saved"><div className="passport-saved-head"><div><span className="eyebrow">SAVED PROFILE</span><h2>Your Career Passport</h2></div><span className="saved-pill"><CheckCircle2 size={14}/> Saved</span></div><div className="passport-summary-grid">{[['Full name',profile.name],['Email',profile.email],['Degree',profile.degree],['Graduation year',profile.graduationYear],['CGPA / Percentage',profile.cgpa],['Target role',profile.target],['Preferred location',profile.location],['Work preference',profile.workMode],['Experience level',profile.experience],['English test',profile.englishTest],['Skills',profile.skills],['Projects',profile.projects],['Career goal',profile.goal]].filter(([,value])=>String(value||'').trim()).map(([label,value])=><div className="passport-summary-item" key={label}><span>{label}</span><b>{value}</b></div>)}</div><p className="passport-storage-note">Your profile is saved in this browser. It remains available after refreshing this page, but is not synced to a cloud account or database.</p><button type="button" className="btn secondary" onClick={()=>document.querySelector('.passport-form-full')?.scrollIntoView({behavior:'smooth',block:'start'})}>Edit saved profile</button></section>}</>}
        {page==='NCS Services'&&<><div className="page-title"><span className="eyebrow"><ShieldCheck size={14}/> OFFICIAL SERVICE CONNECTION</span><h1>NCS Services</h1><p>Reach India's official employment and career-service resources. Always verify the latest details on the official portal.</p></div><div className="ncs-banner"><div className="seal large"><ShieldCheck size={30}/></div><div><span>OFFICIAL PORTAL</span><h2>National Career Service (NCS)</h2><p>CareerBridge provides navigation and preparation support. Official registration, vacancy details and service decisions remain with NCS.</p></div><a href="https://ncs.gov.in/" target="_blank" rel="noreferrer" className="btn light">Visit official portal <ArrowUpRight size={15}/></a></div><div className="service-grid">{ncsServices.map(s=><article className="service-card" key={s.title}><div className="service-icon"><s.icon size={21}/></div><h3>{s.title}</h3><p>{s.detail}</p><a href={s.url} target="_blank" rel="noreferrer">Open official service <ArrowUpRight size={15}/></a></article>)}</div><div className="notice"><ShieldCheck size={18}/><div><b>Integration status: official-link navigation</b><p>This version links to NCS's public-facing pages. No live API, account synchronization or vacancy feed has been assumed. Any deeper integration requires an authorized API or data-sharing arrangement.</p></div></div></>}
        {page==='AI Career Copilot'&&<section className="copilot-panel panel">
          <div className="copilot-heading"><div className="quick-icon violet"><Sparkles/></div><div><span className="eyebrow">CAREER GUIDANCE</span><h1>AI Career Copilot</h1><p>Ask a career question and get guidance from CareerBridge's Java-powered intent and service engine.</p></div><button type="button" className="btn secondary" onClick={()=>{setChatMessages([{role:'assistant',text:'New conversation started. What career or technical topic can I help with?'}]);setChatInput('');setChatError('');}}>New conversation</button></div>
          <div className="copilot-suggestions"><span>Try asking:</span>{['How can I become a Java developer?','Find software jobs for freshers','How do I improve my resume?','What NCS services are available?'].map(q=><button type="button" key={q} onClick={()=>setChatInput(q)}>{q}</button>)}</div>
          <div className="copilot-messages" aria-live="polite">{chatMessages.map((item,index)=><div className={`chat-message ${item.role}`} key={index}><div className="chat-avatar">{item.role==='assistant'?<Sparkles size={16}/>:<UserRound size={16}/>}</div><div className="chat-bubble"><p>{item.text}</p>{item.serviceName&&<div className="chat-service"><b>{item.serviceName}</b>{item.description&&<small>{item.description}</small>}{item.actionLabel&&<button type="button" className="btn secondary" onClick={()=>runCopilotAction(item)}>{item.actionLabel} <ArrowUpRight size={14}/></button>}</div>}</div></div>)}{chatBusy&&<div className="chat-message assistant"><div className="chat-avatar"><Sparkles size={16}/></div><div className="chat-bubble typing">Thinking through your question…</div></div>}</div>
          {chatError&&<div className="auth-error">{chatError}</div>}
          <form className="copilot-composer" onSubmit={sendCopilotMessage}><input value={chatInput} onChange={e=>setChatInput(e.target.value)} placeholder="Ask about careers, jobs, skills or NCS…" aria-label="Message CareerBridge Copilot"/><button className="btn primary" type="submit" disabled={chatBusy||!chatInput.trim()}><Sparkles size={16}/> Send</button></form>
          <small className="copilot-disclaimer">CareerBridge provides guidance and navigation. Verify vacancies, eligibility and deadlines with the official source.</small>
        </section>}
        {page==='Resume + Job Match'&&<>
          <div className="page-title"><span className="eyebrow">RESUME → OPPORTUNITY INTELLIGENCE</span><h1>Resume + Job Match</h1><p>Upload your résumé or paste its text. CareerBridge's existing Java services extract profile signals, identify skills and compare your résumé with supported role profiles.</p></div>
          <form className="panel resume-workspace" onSubmit={analyzeResume}>
            <div className="form-heading"><div className="quick-icon violet"><BookOpen/></div><div><h3>Analyze your résumé</h3><p>PDF, DOCX, TXT and Markdown are supported. Files are read in your browser; résumé text is sent to the Java analyzer when you submit.</p></div></div>
            <div className="resume-form-grid">
              <label>Preferred job location<input value={resumePreferredLocation} onChange={e=>setResumePreferredLocation(e.target.value)} placeholder={profile.location || 'Bengaluru / Mysuru / Remote'}/></label>
              <label>Work preference<select value={resumeWorkMode} onChange={e=>setResumeWorkMode(e.target.value)}><option value="">Any</option><option value="Remote">Remote</option><option value="Hybrid">Hybrid</option><option value="On-site">On-site</option></select></label>
              <label className="resume-file-field">Upload résumé<input type="file" accept=".pdf,.docx,.txt,.md,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain" onChange={handleResumeFile} disabled={resumeFileBusy || resumeBusy}/><small>{resumeFileBusy ? 'Reading file…' : resumeFileName ? `Ready: ${resumeFileName}` : 'Maximum file size: 8 MB'}</small></label>
              <label className="resume-text-field">Résumé text<textarea rows="12" required value={resumeText} onChange={e=>setResumeText(e.target.value)} placeholder="Upload a résumé above or paste the full résumé here, including education, skills, projects and experience…"/></label>
              <label className="resume-text-field">Target job description (optional, for ATS keyword comparison)<textarea rows="7" value={jobDescription} onChange={e=>{setJobDescription(e.target.value);setAtsAnalysis(null);}} placeholder="Paste the job description here to identify matched and missing keywords…"/></label>
            </div>
            {resumeError&&<div className="resume-error" role="alert">{resumeError}</div>}
            <div className="resume-actions"><button className="btn primary" type="submit" disabled={resumeBusy||resumeFileBusy}>{resumeBusy?'Analyzing résumé…':'Analyze résumé & find matching jobs'}</button><button type="button" className="btn secondary" onClick={runAtsAnalysis}>Run ATS keyword check</button><button type="button" className="btn secondary" onClick={()=>navigate('Career Passport')}>Update Career Passport</button></div>
          </form>
          {atsAnalysis&&<section className="panel ats-analysis-panel"><div className="resume-result-heading"><div><span className="eyebrow">ATS-STYLE KEYWORD & STRUCTURE CHECK</span><h2>Estimated résumé alignment</h2><p>Heuristic estimate based on words in the job description and common résumé sections. This is not a score from an employer's ATS.</p></div><div className="resume-fit-score">{atsAnalysis.score}%<small>estimated</small></div></div><div className="ats-score-grid"><div><span>Keyword coverage</span><b>{atsAnalysis.keywordScore}%</b></div><div><span>Section coverage</span><b>{atsAnalysis.structureScore}%</b></div><div><span>Terms compared</span><b>{atsAnalysis.termCount}</b></div></div><div className="resume-skill-list"><b>Keywords found ({atsAnalysis.matched.length})</b><div>{atsAnalysis.matched.map(x=><span className="resume-tag good" key={x}>{x}</span>)}</div></div><div className="resume-skill-list"><b>Keywords to consider adding only when accurate ({atsAnalysis.missing.length})</b><div>{atsAnalysis.missing.slice(0,35).map(x=><span className="resume-tag gap" key={x}>{x}</span>)}</div></div><div className="ats-section-checks">{atsAnalysis.sectionChecks.map(x=><span className={x.hit?'good':'gap'} key={x.label}>{x.hit?'✓':'•'} {x.label}</span>)}</div></section>}
          {resumeResult&&<section className="resume-results">
            <div className="panel resume-profile-result"><div className="resume-result-heading"><div><span className="eyebrow">RESUME PROFILE EXTRACTED</span><h2>{resumeResult.profile.targetRole}</h2><p>{resumeResult.sourceNote}</p></div><span className="saved-pill">Analysis complete</span></div>
              <div className="resume-profile-grid"><div><span>Degree</span><b>{resumeResult.profile.degree || 'Not detected'}</b></div><div><span>Detected location</span><b>{resumeResult.profile.location || 'Not detected'}</b></div><div><span>Experience</span><b>{resumeResult.profile.experienceLevel || 'Not detected'}</b></div><div><span>Skills found</span><b>{resumeResult.profile.skills?.length || 0}</b></div></div>
              <div className="resume-skill-list"><b>Detected skills</b><div>{(resumeResult.profile.skills||[]).length ? resumeResult.profile.skills.map(skill=><span className="resume-tag good" key={skill}>{skill}</span>) : <span>No common skills detected.</span>}</div></div>
            </div>
            <div className="resume-match-header"><div><span className="eyebrow">ROLE-FIT ANALYSIS</span><h2>{resumeResult.matches.length} matching role profiles</h2></div><span className="pill">Heuristic fit scores · Not hiring probabilities</span></div>
            {resumeResult.matches.length ? <div className="resume-match-grid">{resumeResult.matches.map((match,index)=><article className="panel resume-match-card" key={`${match.role}-${index}`}>
              <div className="resume-match-card-head"><div><span className="eyebrow">{match.locationPriority===2?'LOCATION PRIORITY':`ROLE MATCH ${index+1}`}</span><h3>{match.role}</h3><p>{match.description}</p></div><div className="resume-fit-score">{match.score}%<small>role fit</small></div></div>
              <div className="resume-match-meta"><span>Location: {match.locationFit}</span><span>Work mode: {match.workMode}</span><span>Type: {match.employmentType}</span></div>
              <div className="resume-skill-list"><b>Matched skills</b><div>{(match.matchedSkills||[]).length?match.matchedSkills.map(skill=><span className="resume-tag good" key={skill}>{skill}</span>):<span>None detected yet</span>}</div></div>
              <div className="resume-skill-list"><b>Skills to develop</b><div>{(match.missingSkills||[]).length?match.missingSkills.map(skill=><span className="resume-tag gap" key={skill}>{skill}</span>):<span>No major gaps identified</span>}</div></div>
              <p className="resume-roadmap">{match.roadmap}</p><small className="resume-source-note">{match.sourceLabel}</small>
              <div className="resume-match-actions"><a className="btn secondary resume-source-link" href={buildLiveJobSearchUrl(match.role, profile.location || profile.preferredLocation)} target="_blank" rel="noreferrer">Find live vacancies on LinkedIn <ArrowUpRight size={14}/></a><button type="button" className="btn primary" onClick={()=>sendMatchToSkillPlan(match)}>Use gaps in Skill Growth Plan <ArrowUpRight size={14}/></button></div>
            </article>)}</div> : <div className="panel">No role matches were generated. Add more résumé skills or provide a preferred location, then try again.</div>}
            <div className="notice"><ShieldCheck size={18}/><div><b>Important distinction</b><p>These are role-fit suggestions generated by the Java matching service, not confirmed job offers. LinkedIn opens a refreshed search for the matched role and your preferred location, filtered to listings from the last 7 days. Check each employer listing for current availability, eligibility and deadlines.</p></div></div>
            <div className="panel resume-review-panel"><div><span className="eyebrow">RESUME QUALITY REVIEW</span><h3>Review your résumé for a target role</h3><p>Run the existing Java résumé-review service for strengths, improvements and missing sections.</p></div><form onSubmit={reviewResume}><label>Target role<input value={reviewRole} onChange={e=>setReviewRole(e.target.value)} placeholder="e.g. Java Developer"/></label><button className="btn secondary" disabled={reviewBusy}>{reviewBusy?'Reviewing…':'Review résumé'}</button></form>{reviewResult&&<div className="resume-review-output"><div className="resume-review-score"><b>{reviewResult.score}%</b><span>{reviewResult.verdict}</span></div><div className="resume-review-columns">{[['Strengths',reviewResult.strengths],['Improvements',reviewResult.improvements],['Missing sections',reviewResult.missingSections]].map(([heading,items])=><div key={heading}><b>{heading}</b><ul>{(items||[]).map(item=><li key={item}>{item}</li>)}</ul></div>)}</div><div className="resume-skill-list"><b>Keywords to demonstrate</b><div>{(reviewResult.keywordTips||[]).map(item=><span className="resume-tag gap" key={item}>{item}</span>)}</div></div></div>}</div>
          </section>}
        </>}
        {page==='Application Tracker'&&<><div className="page-title"><span className="eyebrow">APPLICATION MANAGEMENT</span><h1>Application Tracker</h1><p>Keep your saved opportunities, application progress, dates and interview notes in one place.</p></div><div className="tracker-summary"><div className="panel"><span>Total tracked</span><b>{trackedOpportunities.length}</b></div><div className="panel"><span>Applied</span><b>{trackedOpportunities.filter(job=>(tracker[job.id]?.status||'Interested')==='Applied').length}</b></div><div className="panel"><span>Interviews</span><b>{trackedOpportunities.filter(job=>(tracker[job.id]?.status||'Interested')==='Interview').length}</b></div><div className="panel"><span>Offers</span><b>{trackedOpportunities.filter(job=>(tracker[job.id]?.status||'Interested')==='Selected').length}</b></div></div>{trackedOpportunities.length ? <div className="tracker-list">{trackedOpportunities.map(job=>{const record=tracker[job.id]||{};return <article className="panel tracker-card" key={job.id}><div className="tracker-card-heading"><div><span className="eyebrow">{job.location}</span><h3>{job.title}</h3><p>{job.org}</p></div><button type="button" className="save-btn" onClick={()=>removeTrackedOpportunity(job.id)}>Remove</button></div><div className="tracker-fields"><label>Application status<select value={record.status||'Interested'} onChange={e=>updateTracker(job.id,'status',e.target.value)}><option>Interested</option><option>Applied</option><option>Interview</option><option>Selected</option><option>Rejected</option></select></label><label>Application date<input type="date" value={record.appliedDate||''} onChange={e=>updateTracker(job.id,'appliedDate',e.target.value)}/></label><label className="tracker-notes">Notes / interview updates<textarea rows="2" value={record.notes||''} onChange={e=>updateTracker(job.id,'notes',e.target.value)} placeholder="Add application details, interview schedule or follow-up notes"/></label></div><a className="btn secondary" href={job.url} target="_blank" rel="noreferrer">Open vacancy <ArrowUpRight size={14}/></a></article>})}</div> : <div className="panel tracker-empty"><div className="quick-icon orange"><BriefcaseBusiness/></div><h2>No jobs tracked yet</h2><p>Visit Opportunity Hub and select Save on a vacancy to add it here.</p><button type="button" className="btn primary" onClick={()=>navigate('Opportunity Hub')}>Browse opportunities <ArrowUpRight size={15}/></button></div>}</>}
        {page==='Skill Growth Plan'&&(()=>{const phases=roadmapCatalog[roadmapRole]||roadmapCatalog['Java Developer'];const resumeGap=(()=>{try{return JSON.parse(localStorage.getItem('cb-resume-job-gap')||'null')}catch{return null}})();const required=phases.flatMap((phase,pi)=>phase.skills.map((item,si)=>({key:`${roadmapRole}-${pi}-${si}`,name:item[0],detail:item[1],phase:phase.phase})));const known=String(profile.skills||'').split(/[,;\n|]+/).map(x=>x.trim()).filter(Boolean);const norm=value=>String(value||'').toLowerCase().replace(/\b(html5)\b/g,'html').replace(/\b(css3)\b/g,'css').replace(/\b(js)\b/g,'javascript').replace(/[^a-z0-9+#]+/g,' ').trim();const aliases={'object oriented programming':['oops','oop'],'database design and sql':['sql','mysql','database'],'html and css':['html','css'],'javascript fundamentals':['javascript','js'],'react fundamentals':['react','reactjs'],'node.js and express':['node','nodejs','express'],'git and debugging':['git','github'],'rest apis and integration':['rest api','api'],'data structures and algorithms':['dsa','data structures','algorithms']};const isKnown=item=>{const target=norm(item.name);const variants=[target,...(aliases[target]||[])].map(norm);return known.some(k=>{const value=norm(k);return variants.some(v=>v&&(value===v||value.includes(v)||v.includes(value)))})};const matched=required.filter(isKnown);const missing=required.filter(item=>!isKnown(item));const done=missing.filter(item=>roadmapProgress[`gap-${item.key}`]).length;const pct=missing.length?Math.round(done/missing.length*100):100;const priority=name=>/fundamental|programming|java|python|javascript|sql|html|css|data structure|algorithm|network|security/i.test(name)?'High':/react|spring|api|git|testing|docker|cloud|database/i.test(name)?'Medium':'Build next';return <><div className="page-title"><span className="eyebrow">CAREER GROWTH · SKILL GAP ANALYSIS + LEARNING ROADMAP</span><h1>Skill Growth Plan</h1><p>Analyze your skill gaps and follow a structured learning roadmap for your target role—all in one place.</p></div><section className="panel roadmap-controls"><div><span className="eyebrow">TARGET JOB ROLE</span><h2>{roadmapRole}</h2><p>Choose a role to compare its required skills against the skills saved in your Career Passport.</p></div><div className="roadmap-role-control"><select aria-label="Choose role for skill gap analysis" value={roadmapRole} onChange={e=>changeRoadmapRole(e.target.value)}>{roadmapRoles.map(role=><option key={role}>{role}</option>)}</select><button type="button" className="btn secondary" onClick={useProfileRoadmapTarget}>Use my profile target</button></div></section><div className="practice-stats"><div className="panel"><span>Skills matched</span><b>{matched.length} / {required.length}</b></div><div className="panel"><span>Skills to develop</span><b>{missing.length}</b></div><div className="panel"><span>Gap-plan progress</span><b>{pct}%</b></div></div>{resumeGap&&resumeGap.role===roadmapRole&&<section className="panel roadmap-phase resume-imported-gaps"><div className="roadmap-phase-heading"><div><span className="eyebrow">IMPORTED FROM RESUME + JOB MATCH</span><h2>Job-specific skills to develop</h2></div><span className="tag gap">{resumeGap.missingSkills.length} gaps</span></div><p className="muted">These gaps came from your selected résumé role match. Use them to guide the roadmap and practise before adding verified skills to your Career Passport.</p><div className="roadmap-skill-items">{resumeGap.missingSkills.map((skill,index)=><div className="roadmap-skill-row" key={`${skill}-${index}`}><Target size={17}/><span className="roadmap-skill-copy"><b>{skill}</b><small>Review the concept, practise it in a small task, and add evidence to a project before claiming proficiency.</small></span><span className="tag gap">Job gap</span></div>)}</div></section>}<section className="panel roadmap-progress-panel"><div className="roadmap-progress-top"><div><span className="eyebrow">YOUR GAP-CLOSING PROGRESS</span><h2>{done} of {missing.length} missing skills completed</h2></div><strong>{pct}%</strong></div><div className="roadmap-progress-track"><span style={{width:`${pct}%`}}/></div><p>Progress is saved in this browser for the selected role. Mark a skill complete after practising it or building evidence.</p></section><section className="panel roadmap-phase"><div className="roadmap-phase-heading"><div><span className="eyebrow">ALREADY IN YOUR PASSPORT</span><h2>Matched skills</h2></div><span className="tag good">{matched.length} matched</span></div>{known.length?<div className="roadmap-skill-items">{matched.map(item=><div className="roadmap-skill-row" key={item.key}><CheckCircle2 size={18}/><span className="roadmap-skill-copy"><b>{item.name}</b><small>{item.detail}</small></span><span className="roadmap-skill-state">In profile</span></div>)}</div>:<p className="muted">No skills found in Career Passport yet. Add your current skills there and return to refresh this analysis.</p>}</section><section className="panel roadmap-phase"><div className="roadmap-phase-heading"><div><span className="eyebrow">PERSONAL ACTION PLAN</span><h2>Skills to develop</h2></div><span className="tag gap">{missing.length} gaps</span></div>{missing.length?<div className="roadmap-skill-items">{missing.map(item=>{const key=`gap-${item.key}`;const complete=Boolean(roadmapProgress[key]);return <label className={`roadmap-skill-row ${complete?'is-complete':''}`} key={item.key}><input type="checkbox" checked={complete} onChange={()=>toggleRoadmapSkill(key)}/><span className="roadmap-skill-copy"><b>{item.name}</b><small>{item.detail}. Action: study the concept, complete two hands-on exercises, then add a working example to a project or GitHub repository.</small></span><span className={`tag ${priority(item.name)==='High'?'gap':'good'}`}>{priority(item.name)}</span></label>})}</div>:<div className="notice"><CheckCircle2 size={18}/><div><b>No gaps found in this role checklist.</b><p>Keep validating your skills against individual job descriptions and build portfolio evidence.</p></div></div>}</section><div className="page-title"><span className="eyebrow">PERSONALIZED LEARNING ROADMAP</span><h2>How to close your skill gaps</h2><p>Follow these phases in order. Tick off each learning milestone as you complete it.</p></div><div className="roadmap-phases">{phases.map((phase,pi)=><section className="panel roadmap-phase" key={phase.phase}><div className="roadmap-phase-heading"><div><span className="eyebrow">PHASE {pi+1}</span><h2>{phase.phase}</h2></div><span className="roadmap-duration">{phase.duration}</span></div><div className="roadmap-skill-items">{phase.skills.map((item,si)=>{const key=`${roadmapRole}-${pi}-${si}`;return <label className={`roadmap-skill-row ${roadmapProgress[key]?'is-complete':''}`} key={key}><input type="checkbox" checked={Boolean(roadmapProgress[key])} onChange={()=>toggleRoadmapSkill(key)}/><span className="roadmap-skill-copy"><b>{item[0]}</b><small>{item[1]}</small></span><span className="roadmap-skill-state">{roadmapProgress[key]?'Completed':'Mark complete'}</span></label>})}</div></section>)}</div><section className="panel roadmap-next"><div className="quick-icon violet"><GraduationCap/></div><div><h3>Keep your profile current</h3><p>After learning a skill, add it to Career Passport with a project or practical example as evidence.</p></div><button type="button" className="btn primary" onClick={()=>navigate('Career Passport')}>Update Career Passport <ArrowUpRight size={15}/></button></section></>})()}
        {page==='Practice Arena'&&<><div className="page-title"><span className="eyebrow">PLACEMENT PREPARATION · KNOWLEDGE CHECK</span><h1>Practice Arena</h1><p>Build confidence with short practice sets across aptitude, reasoning, communication and technical subjects.</p></div><section className="panel practice-controls"><div><span className="eyebrow">CHOOSE YOUR PRACTICE</span><h2>What would you like to practise?</h2><p>Choose a topic. Each set contains multiple-choice questions with explanations after submission.</p></div><div className="practice-picker"><select aria-label="Practice topic" value={practiceCategory} onChange={e=>startPractice(e.target.value)}>{practiceCategories.map(item=><option key={item}>{item}</option>)}</select><button className="btn primary" type="button" onClick={()=>startPractice()}>Restart practice</button></div></section><div className="practice-stats"><div className="panel"><span>Questions in set</span><b>{practiceQuestions.length}</b></div><div className="panel"><span>Answered</span><b>{Object.keys(practiceAnswers).filter(id=>practiceQuestions.some(q=>q.id===id)).length}</b></div><div className="panel"><span>Previous attempts</span><b>{practiceHistory.length}</b></div></div>{!practiceFinished&&currentPracticeQuestion?<section className="panel practice-question-card"><div className="practice-question-top"><span className="eyebrow">QUESTION {practiceIndex+1} OF {practiceQuestions.length}</span><span className="practice-topic-pill">{currentPracticeQuestion.category} · Time left {String(Math.floor(practiceSecondsLeft/60)).padStart(2,'0')}:{String(practiceSecondsLeft%60).padStart(2,'0')}</span></div><div className="practice-progress"><span style={{width:`${((practiceIndex+1)/practiceQuestions.length)*100}%`}}/></div><h2>{currentPracticeQuestion.question}</h2><div className="practice-options">{currentPracticeQuestion.options.map((option,index)=><label className={`practice-option ${practiceAnswers[currentPracticeQuestion.id]===index?'selected':''}`} key={index}><input type="radio" name={`practice-${currentPracticeQuestion.id}`} checked={practiceAnswers[currentPracticeQuestion.id]===index} onChange={()=>setPracticeAnswers(prev=>({...prev,[currentPracticeQuestion.id]:index}))}/><span>{option}</span></label>)}</div><div className="practice-actions"><button className="btn secondary" type="button" disabled={practiceIndex===0} onClick={()=>setPracticeIndex(i=>Math.max(0,i-1))}>Previous</button>{practiceIndex<practiceQuestions.length-1?<button className="btn primary" type="button" onClick={()=>setPracticeIndex(i=>Math.min(practiceQuestions.length-1,i+1))}>Next question <ChevronRight size={15}/></button>:<button className="btn primary" type="button" disabled={Object.keys(practiceAnswers).filter(id=>practiceQuestions.some(q=>q.id===id)).length!==practiceQuestions.length} onClick={finishPractice}>Submit practice</button>}</div><small className="practice-hint">Answer every question to submit your practice set. You can move back to review your answers.</small></section>:practiceFinished&&<section className="panel practice-results"><div className="practice-result-score"><strong>{Math.round(practiceScore/practiceQuestions.length*100)}%</strong><span>{practiceScore} correct out of {practiceQuestions.length}</span></div><h2>{practiceScore===practiceQuestions.length?'Excellent work!':practiceScore>=Math.ceil(practiceQuestions.length*.6)?'Good effort — keep practising.':'Keep learning and try again.'}</h2><div className="practice-review-list">{practiceQuestions.map((q,i)=><article className="practice-review-item" key={q.id}><b>{i+1}. {q.question}</b><p className={practiceAnswers[q.id]===q.answer?'practice-correct':'practice-incorrect'}>{practiceAnswers[q.id]===q.answer?'Correct':'Not quite'} · Correct answer: {q.options[q.answer]}</p><small>{q.explanation}</small></article>)}</div><button className="btn primary" type="button" onClick={()=>startPractice()}>Practise again</button></section>}{practiceHistory.length>0&&<section className="panel practice-history"><div className="panel-head"><div><span className="eyebrow">YOUR ACTIVITY</span><h2>Recent practice attempts</h2></div></div>{practiceHistory.slice(0,5).map((item,index)=><div className="practice-history-row" key={`${item.date}-${index}`}><div><b>{item.category}</b><small>{item.date}</small></div><strong>{item.score}/{item.total} · {item.percent}%</strong></div>)}</section>}</>}
        {page==='Interview Coach'&&<>
          <div className="page-title"><span className="eyebrow">CAREER GROWTH · LIVE INTERVIEW SIMULATION</span><h1>Interview Coach</h1><p>Practise a realistic interview for your target role. The interviewer asks one question at a time, follows up on your response and reviews your performance.</p></div>
          {!interviewStarted&&!interviewFinished&&<section className="panel interview-controls"><div><span className="eyebrow">SET UP YOUR INTERVIEW</span><h2>Choose the role you are interviewing for</h2><p>You will have an HR introduction, a role-specific technical question, an adaptive follow-up and a project discussion.</p></div><div className="interview-control-fields"><label>Target role<input list="career-interview-roles" value={interviewRole} onChange={e=>setInterviewRole(e.target.value)} placeholder="Choose or type a job role"/><datalist id="career-interview-roles">{interviewRoleQuestions.map(item=><option key={item.role} value={item.role}/>)}</datalist></label><button type="button" className="btn primary" onClick={startInterview}>Start interview <ChevronRight size={15}/></button></div><small className="recruiter-helper">Available paths include Java, Python, Frontend, Backend, Full Stack, Software Engineering, Data, AI/ML, Cybersecurity, Cloud, DevOps, Android, Database, QA and UI/UX. You can also type another role.</small></section>}
          {interviewStarted&&!interviewFinished&&<><div className="interview-progress panel"><div><span className="eyebrow">INTERVIEW IN PROGRESS · QUESTION {interviewStep+1} OF 4</span><b>{interviewTranscript.length} answers submitted</b></div><div className="practice-progress"><span style={{width:`${(interviewStep/4)*100}%`}}/></div></div><section className="panel interview-question"><div className="interviewer-heading"><span className="practice-topic-pill">INTERVIEWER · {interviewRole}</span><span className="interview-live-label">● Live simulation</span></div><h2>{interviewPrompt}</h2><p className="interviewer-instruction">{interviewStep===0?'Answer as you would in a real interview. Keep your introduction concise and relevant.':interviewStep===1?'Explain your reasoning clearly. Use a small example if possible.':interviewStep===2?'The interviewer is probing your previous answer. Be specific and justify your reasoning.':'Choose one project you have actually worked on. Explain your contribution honestly.'}</p><label className="interview-answer-label">Your response<textarea rows="7" value={interviewCurrentAnswer} onChange={e=>setInterviewCurrentAnswer(e.target.value)} placeholder="Type the answer you would give to the interviewer..."/></label><div className="practice-actions"><span className="practice-hint">Your answer is saved when you submit it.</span><button className="btn primary" type="button" disabled={!interviewCurrentAnswer.trim()} onClick={submitInterviewAnswer}>{interviewStep===3?'Finish interview':'Submit answer'} <ChevronRight size={15}/></button></div></section><section className="panel interview-transcript"><span className="eyebrow">INTERVIEW NOTES</span><h3>Conversation so far</h3>{interviewTranscript.length===0?<p>Your submitted answers will appear here as the interview progresses.</p>:interviewTranscript.map((item,i)=><article key={i}><b>Q{i+1}. {item.question}</b><p>{item.answer}</p></article>)}</section></>}
          {interviewFinished&&<section className="panel interview-results"><span className="eyebrow">YOUR INTERVIEW PERFORMANCE REPORT</span><h2>Interview completed</h2><div className="interview-score"><strong>{interviewReport.score}/100</strong><span>Practice assessment · {interviewRole}</span></div><p>{interviewReport.summary}</p><div className="interview-report-grid"><article><b>Strengths</b><ul>{interviewReport.strengths.map((x,i)=><li key={i}>{x}</li>)}</ul></article><article><b>Areas to improve</b><ul>{interviewReport.improvements.map((x,i)=><li key={i}>{x}</li>)}</ul></article></div><div className="interview-review-list">{interviewTranscript.map((item,i)=><article key={i}><b>{i+1}. {item.question}</b><p>{item.answer}</p><small>{item.feedback}</small></article>)}</div><p className="practice-hint">This report uses transparent, rule-based checks for answer length, examples and relevant concepts. It is practice guidance, not an AI judgement or a guarantee of interview readiness.</p><button type="button" className="btn primary" onClick={startInterview}>Start another interview</button></section>}
          {interviewHistory.length>0&&<section className="panel interview-history"><span className="eyebrow">YOUR ACTIVITY</span><h2>Previous interviews</h2>{interviewHistory.slice(0,5).map((item,i)=><div className="practice-history-row" key={`${item.date}-${i}`}><div><b>{item.role}</b><small>{item.date} · {item.answered}/4 answers submitted</small></div><strong>{item.score}/100</strong></div>)}</section>}
        </>}
        {page==='Recruiter Connect'&&<>
          <div className="page-title"><span className="eyebrow">NETWORKING · CAREER OPPORTUNITIES</span><h1>Recruiter Connect</h1><p>Find relevant recruiter profiles, prepare a professional introduction and keep track of your networking follow-ups.</p></div>
          <section className="panel recruiter-search-panel"><div className="panel-head"><div><span className="eyebrow">DISCOVER RECRUITERS</span><h2>Search LinkedIn people</h2><p>Search results open on LinkedIn. Review each person's profile and verify their role before contacting them.</p></div></div><div className="recruiter-search-fields"><label>Target role<input value={recruiterSearchRole} onChange={e=>setRecruiterSearchRole(e.target.value)} placeholder={profile.target || 'e.g. Java Developer'}/></label><label>Company (optional)<input value={recruiterSearchCompany} onChange={e=>setRecruiterSearchCompany(e.target.value)} placeholder="e.g. Infosys"/></label><a className="btn primary" href={recruiterSearchUrl} target="_blank" rel="noreferrer">Search recruiters on LinkedIn <ArrowUpRight size={15}/></a></div><small className="recruiter-helper">Tip: use a role such as “Technical Recruiter”, “Talent Acquisition” or your target job title.</small></section>
          <div className="recruiter-grid"><section className="panel recruiter-message-panel"><span className="eyebrow">INTRODUCTION TEMPLATE</span><h2>Your connection message</h2><p>Personalise this short message before sending it. Avoid sending identical bulk messages.</p><textarea readOnly rows="6" value={recruiterMessage}/><button type="button" className="btn secondary" onClick={()=>{navigator.clipboard?.writeText(recruiterMessage);setRecruiterNotice('Introduction message copied.');}}>Copy message</button></section>
          <section className="panel recruiter-add-panel"><span className="eyebrow">YOUR NETWORK</span><h2>Add a recruiter contact</h2><form className="recruiter-form" onSubmit={addRecruiterContact}><label>Contact name<input value={recruiterDraft.name} onChange={e=>setRecruiterDraft(v=>({...v,name:e.target.value}))} placeholder="Recruiter name" required/></label><label>Company<input value={recruiterDraft.company} onChange={e=>setRecruiterDraft(v=>({...v,company:e.target.value}))} placeholder="Company name"/></label><label>Role / designation<input value={recruiterDraft.role} onChange={e=>setRecruiterDraft(v=>({...v,role:e.target.value}))} placeholder="Talent Acquisition Specialist"/></label><label>LinkedIn / profile URL<input type="url" value={recruiterDraft.profileUrl} onChange={e=>setRecruiterDraft(v=>({...v,profileUrl:e.target.value}))} placeholder="https://www.linkedin.com/in/..." required/></label><button type="submit" className="btn primary">Save contact</button></form></section></div>
          {recruiterNotice&&<p className="recruiter-notice" role="status">{recruiterNotice}</p>}
          <section className="panel recruiter-contacts-panel"><div className="panel-head"><div><span className="eyebrow">FOLLOW-UP WORKSPACE</span><h2>My recruiter contacts <span className="recruiter-count">{recruiterContacts.length}</span></h2></div></div>{recruiterContacts.length===0?<div className="recruiter-empty"><Users size={26}/><b>No contacts saved yet</b><p>Find a recruiter on LinkedIn and add their profile here to manage your outreach.</p></div>:<div className="recruiter-contact-list">{recruiterContacts.map(contact=><article className="recruiter-contact-card" key={contact.id}><div className="recruiter-contact-top"><div><h3>{contact.name}</h3><p>{[contact.role,contact.company].filter(Boolean).join(' · ') || 'Recruiter contact'}</p></div><a href={contact.profileUrl} target="_blank" rel="noreferrer">Open profile <ArrowUpRight size={13}/></a></div><div className="recruiter-contact-fields"><label>Connection status<select value={contact.status} onChange={e=>updateRecruiterContact(contact.id,'status',e.target.value)}><option>To contact</option><option>Request sent</option><option>Connected</option><option>Replied</option><option>Follow-up needed</option></select></label><label>Notes<textarea rows="2" value={contact.notes} onChange={e=>updateRecruiterContact(contact.id,'notes',e.target.value)} placeholder="Add conversation notes or follow-up date"/></label></div><button type="button" className="save-btn" onClick={()=>removeRecruiterContact(contact.id)}>Remove contact</button></article>)}</div>}</section>
          <section className="panel recruiter-directory-panel">
            <div className="panel-head"><div><span className="eyebrow">PUBLIC RECRUITER & HIRING CONTACT DIRECTORY</span><h2>Recruiters and company hiring teams</h2><p>Publicly listed professional contacts and official recruitment channels. Individual LinkedIn profile URLs are not always published, so some links open a profile or company search instead.</p></div><span className="recruiter-count">{visibleRecruiterDirectory.length} results</span></div>
            <div className="recruiter-directory-tools"><input aria-label="Search recruiters and vacancies" value={recruiterDirectoryQuery} onChange={e=>setRecruiterDirectoryQuery(e.target.value)} placeholder="Search name, company, role, vacancy or location..."/><select aria-label="Filter recruiter directory" value={recruiterDirectoryFilter} onChange={e=>setRecruiterDirectoryFilter(e.target.value)}>{recruiterDirectoryCategories.map(c=><option key={c}>{c}</option>)}</select></div>
            <div className="recruiter-directory-list">{visibleRecruiterDirectory.map(item=><article className="recruiter-directory-card" key={item.id}><div className="recruiter-directory-card-head"><div><h3>{item.name}</h3><p><b>{item.designation}</b> · {item.company}</p></div><span className="recruiter-public-tag">Public source</span></div><dl><div><dt>Company</dt><dd>{item.company}</dd></div><div><dt>Recruiter designation</dt><dd>{item.designation}</dd></div><div><dt>Public LinkedIn</dt><dd><a href={item.profile} target="_blank" rel="noreferrer">{item.profileLabel} <ArrowUpRight size={12}/></a></dd></div><div><dt>Official recruitment email / contact</dt><dd>{item.email.includes('@')?<a href={`mailto:${item.email}`}>{item.email}</a>:item.email}</dd></div><div><dt>Current vacancies / hiring</dt><dd>{item.vacancies}</dd></div><div><dt>Location</dt><dd>{item.location}</dd></div><div><dt>Job roles / functions</dt><dd>{item.roles}</dd></div></dl><div className="recruiter-directory-actions"><a className="btn secondary" href={item.careers} target="_blank" rel="noreferrer">Official careers / contact page <ArrowUpRight size={13}/></a><a className="recruiter-source-link" href={item.source} target="_blank" rel="noreferrer">Source</a></div></article>)}</div>
            <p className="recruiter-helper">Vacancies change frequently. Confirm that a role is still open on the employer's official page before applying. Never pay a recruiter for a job or share banking credentials.</p>
          </section>
        </>}
        {page==='Study Abroad'&&<StudyAbroadPage/>}
        <footer className="footer">CareerBridge AI · Unified student career workspace <span>Official NCS services open on their official portal.</span></footer>
      </div>
    </main>
  </div>;
}

createRoot(document.getElementById('root')).render(<App/>);
