# Phase 2 browser retest

Run `.run.bat` on Windows after extracting this ZIP. Open http://localhost:8080 and use AI Career Copilot.

In one conversation, test:
1. I want to become a Java developer. I am a final-year CSE student and I know basic Java, HTML, CSS and JavaScript.
2. What skills do I need to become a good Java developer?
3. Explain Spring Boot with a simple example of a Java REST API.
4. Give me a simple Java Spring Boot project using these skills.
5. What should I learn first to complete this project?
6. Give me the implementation steps for this project.
7. Can you explain the difference between Spring Boot and Spring Framework?

Then click New conversation and test:
8. I want to become a Python developer. What skills should I learn?

Finally, verify explicit PGRKAM routing:
9. Tell me about the PM VIKAS scheme.

Expected for test 6: a concrete implementation sequence including Spring Initializr dependencies, MySQL database configuration, Task entity, repository, service, controller CRUD endpoints, Postman tests, validation and JUnit tests. It should not repeat the learning sequence from test 5.

Expected for test 8: Python-specific guidance, not Java guidance.
Expected for test 9: the explicit PM VIKAS route still works.
