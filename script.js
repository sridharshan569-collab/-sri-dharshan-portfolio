/* =========================================================
   SRI DHARSHAN PORTFOLIO
   COMPLETE JAVASCRIPT
========================================================= */


/* =========================================================
   1. ACHIEVEMENT / CERTIFICATE TAB SYSTEM
========================================================= */

function showAchievement(category, button) {

    // Get all achievement contents
    const sections =
        document.querySelectorAll(".achievement-content");

    // Hide all contents
    sections.forEach(function (section) {
        section.classList.remove("active-content");
    });


    // Get all achievement tabs
    const buttons =
        document.querySelectorAll(".achievement-tab");

    // Remove active class
    buttons.forEach(function (tab) {
        tab.classList.remove("active");
    });


    // Find selected section
    const selectedSection =
        document.getElementById(category);


    // Check if section exists
    if (selectedSection) {

        selectedSection.classList.add("active-content");

    }


    // Activate clicked button
    if (button) {

        button.classList.add("active");

    }

}


/* =========================================================
   2. CHATBOT ELEMENTS
========================================================= */

const chatbotToggle =
    document.getElementById("chatbot-toggle");

const chatbot =
    document.getElementById("chatbot");

const chatbotClose =
    document.getElementById("chatbot-close");

const chatInput =
    document.getElementById("chat-input");

const chatSend =
    document.getElementById("chat-send");

const chatMessages =
    document.getElementById("chat-messages");


/* =========================================================
   3. OPEN CHATBOT
========================================================= */

if (chatbotToggle) {

    chatbotToggle.addEventListener(
        "click",
        function () {

            chatbot.classList.toggle("active");

            if (chatbot.classList.contains("active")) {

                setTimeout(function () {

                    if (chatInput) {
                        chatInput.focus();
                    }

                }, 200);

            }

        }
    );

}


/* =========================================================
   4. CLOSE CHATBOT
========================================================= */

if (chatbotClose) {

    chatbotClose.addEventListener(
        "click",
        function () {

            chatbot.classList.remove("active");

        }
    );

}


/* =========================================================
   5. ADD CHAT MESSAGE
========================================================= */

function addChatMessage(message, type) {

    if (!chatMessages) {
        return;
    }


    const messageElement =
        document.createElement("div");


    if (type === "user") {

        messageElement.classList.add(
            "user-message"
        );

    } else {

        messageElement.classList.add(
            "bot-message"
        );

    }


    messageElement.innerHTML = message;


    chatMessages.appendChild(
        messageElement
    );


    // Automatically scroll to latest message
    chatMessages.scrollTop =
        chatMessages.scrollHeight;

}


/* =========================================================
   6. CHATBOT RESPONSE SYSTEM
========================================================= */

function getBotResponse(question) {

    const text =
        question.toLowerCase().trim();


    /* -----------------------------------------
       GREETING
    ----------------------------------------- */

    if (
        text.includes("hello") ||
        text.includes("hi") ||
        text.includes("hey")
    ) {

        return `
            👋 Hi! Welcome to Sri Dharshan's portfolio.
            <br><br>
            You can ask me about his
            <b>skills, education, projects,
            certificates or contact details.</b>
        `;

    }


    /* -----------------------------------------
       NAME
    ----------------------------------------- */

    if (
        text.includes("name") ||
        text.includes("who are you") ||
        text.includes("who is he")
    ) {

        return `
            His name is <b>Sri Dharshan</b>.
            <br><br>
            He is a Computer Science and
            Engineering student interested in
            technology and software development.
        `;

    }


    /* -----------------------------------------
       SKILLS
    ----------------------------------------- */

    if (
        text.includes("skill") ||
        text.includes("technical") ||
        text.includes("programming")
    ) {

        return `
            💻 Sri Dharshan's technical areas include:
            <br><br>
            • C Programming<br>
            • Java<br>
            • Python<br>
            • HTML<br>
            • SQL<br>
            • Web Development<br>
            • Data Science<br>
            • Internet of Things<br>
            • Cybersecurity
        `;

    }


    /* -----------------------------------------
       EDUCATION
    ----------------------------------------- */

    if (
        text.includes("education") ||
        text.includes("college") ||
        text.includes("study") ||
        text.includes("degree")
    ) {

        return `
            🎓 Sri Dharshan is pursuing
            <b>B.E. Computer Science and Engineering</b>
            at Kongunadu College of Engineering
            and Technology.
            <br><br>
            His degree period is
            <b>2024 - 2028</b>.
        `;

    }


    /* -----------------------------------------
       PROJECT
    ----------------------------------------- */

    if (
        text.includes("project") ||
        text.includes("projects") ||
        text.includes("work")
    ) {

        return `
            🚀 His featured project is:
            <br><br>
            <b>Machine Learning Based Smart Driver
            Safety and Emergency Monitoring System</b>
            <br><br>
            The project focuses on driver safety
            and intelligent emergency monitoring.
        `;

    }


    /* -----------------------------------------
       CERTIFICATES
    ----------------------------------------- */

    if (
        text.includes("certificate") ||
        text.includes("certification") ||
        text.includes("certifications")
    ) {

        return `
            🏆 His portfolio includes certifications
            and achievements such as:
            <br><br>
            • NPTEL Certifications<br>
            • Data Science Internship<br>
            • Value Added Courses<br>
            • Cyber Security Certification<br>
            • Paper Presentation<br>
            • Workshop<br>
            • 4 Industrial Visits
        `;

    }


    /* -----------------------------------------
       NPTEL
    ----------------------------------------- */

    if (
        text.includes("nptel")
    ) {

        return `
            🏆 The portfolio contains
            <b>NPTEL certifications</b>,
            including courses related to
            Data Analytics with Python and
            Internet of Things.
        `;

    }


    /* -----------------------------------------
       INTERNSHIP
    ----------------------------------------- */

    if (
        text.includes("internship") ||
        text.includes("intern")
    ) {

        return `
            💼 Sri Dharshan has completed a
            <b>Data Science Internship</b>
            at <b>Media Waves Technologies</b>.
            <br><br>
            The internship provided practical
            exposure to data science concepts.
        `;

    }


    /* -----------------------------------------
       WORKSHOP
    ----------------------------------------- */

    if (
        text.includes("workshop")
    ) {

        return `
            🛠️ He has participated in
            <b>1 Workshop</b>.
            <br><br>
            You can view it in the
            Achievements section.
        `;

    }


    /* -----------------------------------------
       PAPER PRESENTATION
    ----------------------------------------- */

    if (
        text.includes("paper") ||
        text.includes("presentation")
    ) {

        return `
            📄 Sri Dharshan has participated in
            <b>1 Paper Presentation</b>.
        `;

    }


    /* -----------------------------------------
       INDUSTRIAL VISIT
    ----------------------------------------- */

    if (
        text.includes("industrial") ||
        text.includes("visit")
    ) {

        return `
            🏭 He has participated in
            <b>4 Industrial Visits</b>.
        `;

    }


    /* -----------------------------------------
       CONTACT
    ----------------------------------------- */

    if (
        text.includes("contact") ||
        text.includes("email") ||
        text.includes("reach") ||
        text.includes("connect")
    ) {

        return `
            📩 You can contact Sri Dharshan through
            the <b>Contact</b> section.
            <br><br>
            You can also connect with him through
            LinkedIn, Instagram and LeetCode.
        `;

    }


    /* -----------------------------------------
       LINKEDIN
    ----------------------------------------- */

    if (
        text.includes("linkedin")
    ) {

        return `
            🔗 You can find Sri Dharshan on
            LinkedIn through the Contact section
            of this portfolio.
        `;

    }


    /* -----------------------------------------
       INSTAGRAM
    ----------------------------------------- */

    if (
        text.includes("instagram") ||
        text.includes("insta")
    ) {

        return `
            📸 Sri Dharshan's Instagram profile
            is available in the Contact section.
        `;

    }


    /* -----------------------------------------
       LEETCODE
    ----------------------------------------- */

    if (
        text.includes("leetcode") ||
        text.includes("coding profile")
    ) {

        return `
            💻 His LeetCode username is
            <b>sri-dharshan-1</b>.
            <br><br>
            You can open his coding profile
            from the Contact section.
        `;

    }


    /* -----------------------------------------
       RESUME
    ----------------------------------------- */

    if (
        text.includes("resume") ||
        text.includes("cv")
    ) {

        return `
            📄 You can download Sri Dharshan's
            resume using the
            <b>Download Resume</b> button
            available on the portfolio.
        `;

    }


    /* -----------------------------------------
       CSE
    ----------------------------------------- */

    if (
        text.includes("cse") ||
        text.includes("computer science")
    ) {

        return `
            💻 Sri Dharshan is pursuing
            <b>Computer Science and Engineering</b>.
            <br><br>
            His interests include programming,
            web development, data science,
            IoT and cybersecurity.
        `;

    }


    /* -----------------------------------------
       DEFAULT RESPONSE
    ----------------------------------------- */

    return `
        🤔 I'm currently designed to answer
        questions about Sri Dharshan's portfolio.
        <br><br>
        Try asking:
        <br><br>
        • What are his skills?<br>
        • Tell me about his education.<br>
        • What is his project?<br>
        • What certificates does he have?<br>
        • How can I contact him?
    `;

}


/* =========================================================
   7. SEND MESSAGE
========================================================= */

function sendMessage() {

    if (!chatInput) {
        return;
    }


    const question =
        chatInput.value.trim();


    // Don't send empty messages
    if (question === "") {
        return;
    }


    // Add user's message
    addChatMessage(
        question,
        "user"
    );


    // Clear input
    chatInput.value = "";


    // Small delay for natural chatbot effect
    setTimeout(function () {

        const response =
            getBotResponse(question);


        addChatMessage(
            response,
            "bot"
        );

    }, 500);

}


/* =========================================================
   8. SEND BUTTON
========================================================= */

if (chatSend) {

    chatSend.addEventListener(
        "click",
        sendMessage
    );

}


/* =========================================================
   9. ENTER KEY TO SEND
========================================================= */

if (chatInput) {

    chatInput.addEventListener(
        "keydown",
        function (event) {

            if (event.key === "Enter") {

                event.preventDefault();

                sendMessage();

            }

        }
    );

}


/* =========================================================
   10. QUICK QUESTIONS
========================================================= */

function sendQuickQuestion(question) {

    if (!chatInput) {
        return;
    }


    // Open chatbot if closed
    if (
        chatbot &&
        !chatbot.classList.contains("active")
    ) {

        chatbot.classList.add("active");

    }


    // Put question inside input
    chatInput.value = question;


    // Send automatically
    sendMessage();

}


/* =========================================================
   11. SMOOTH NAVIGATION
========================================================= */

document.querySelectorAll(
    'a[href^="#"]'
).forEach(function (link) {

    link.addEventListener(
        "click",
        function (event) {

            const targetId =
                this.getAttribute("href");


            if (
                !targetId ||
                targetId === "#"
            ) {
                return;
            }


            const target =
                document.querySelector(targetId);


            if (target) {

                event.preventDefault();


                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });


                // Close mobile menu
                const nav =
                    document.querySelector(
                        ".nav-links"
                    );


                if (nav) {

                    nav.classList.remove(
                        "mobile-active"
                    );

                }

            }

        }
    );

});


/* =========================================================
   12. MOBILE NAVIGATION
========================================================= */

const navbar =
    document.querySelector(".navbar");


// Create mobile menu button automatically
if (navbar) {

    const mobileButton =
        document.createElement("button");


    mobileButton.className =
        "mobile-menu-button";


    mobileButton.type =
        "button";


    mobileButton.setAttribute(
        "aria-label",
        "Open navigation menu"
    );


    mobileButton.innerHTML = "☰";


    navbar.appendChild(
        mobileButton
    );


    const navLinks =
        document.querySelector(
            ".nav-links"
        );


    mobileButton.addEventListener(
        "click",
        function () {

            if (!navLinks) {
                return;
            }


            navLinks.classList.toggle(
                "mobile-active"
            );


            if (
                navLinks.classList.contains(
                    "mobile-active"
                )
            ) {

                mobileButton.innerHTML = "✕";

            } else {

                mobileButton.innerHTML = "☰";

            }

        }
    );

}


/* =========================================================
   13. CLOSE MOBILE MENU AFTER CLICK
========================================================= */

document.querySelectorAll(
    ".nav-links a"
).forEach(function (link) {

    link.addEventListener(
        "click",
        function () {

            const nav =
                document.querySelector(
                    ".nav-links"
                );

            const button =
                document.querySelector(
                    ".mobile-menu-button"
                );


            if (nav) {

                nav.classList.remove(
                    "mobile-active"
                );

            }


            if (button) {

                button.innerHTML = "☰";

            }

        }
    );

});


/* =========================================================
   14. HEADER SCROLL EFFECT
========================================================= */

window.addEventListener(
    "scroll",
    function () {

        const header =
            document.querySelector("header");


        if (!header) {
            return;
        }


        if (window.scrollY > 40) {

            header.classList.add(
                "scrolled"
            );

        } else {

            header.classList.remove(
                "scrolled"
            );

        }

    }
);


/* =========================================================
   15. SCROLL REVEAL
========================================================= */

const revealElements =
    document.querySelectorAll(
        ".quick-info-card, " +
        ".skill-card, " +
        ".timeline-item, " +
        ".project-card, " +
        ".achievement-card, " +
        ".contact-card"
    );


const revealObserver =
    new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(
                function (entry) {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.classList.add(
                            "reveal-visible"
                        );


                        observer.unobserve(
                            entry.target
                        );

                    }

                }
            );

        },
        {
            threshold: 0.12
        }
    );


revealElements.forEach(
    function (element) {

        element.classList.add(
            "reveal-element"
        );


        revealObserver.observe(
            element
        );

    }
);


/* =========================================================
   16. ACTIVE NAVIGATION WHILE SCROLLING
========================================================= */

const pageSections =
    document.querySelectorAll(
        "section[id]"
    );


const navigationLinks =
    document.querySelectorAll(
        ".nav-links a"
    );


const sectionObserver =
    new IntersectionObserver(
        function (entries) {

            entries.forEach(
                function (entry) {

                    if (
                        entry.isIntersecting
                    ) {

                        const currentId =
                            entry.target.getAttribute(
                                "id"
                            );


                        navigationLinks.forEach(
                            function (link) {

                                link.classList.remove(
                                    "active-nav"
                                );


                                if (
                                    link.getAttribute(
                                        "href"
                                    ) ===
                                    "#" + currentId
                                ) {

                                    link.classList.add(
                                        "active-nav"
                                    );

                                }

                            }
                        );

                    }

                }
            );

        },
        {
            rootMargin:
                "-30% 0px -60% 0px"
        }
    );


pageSections.forEach(
    function (section) {

        sectionObserver.observe(
            section
        );

    }
);


/* =========================================================
   17. ESC KEY CLOSES CHATBOT
========================================================= */

document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Escape" &&
            chatbot
        ) {

            chatbot.classList.remove(
                "active"
            );

        }

    }
);


/* =========================================================
   18. INITIAL SETUP
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        // Make sure first certificate tab is active
        const firstTab =
            document.querySelector(
                ".achievement-tab"
            );


        const firstContent =
            document.querySelector(
                ".achievement-content"
            );


        if (
            firstTab &&
            firstContent
        ) {

            firstTab.classList.add(
                "active"
            );

            firstContent.classList.add(
                "active-content"
            );

        }

    }
);