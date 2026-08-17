const titles = {
    dashboard: "Student Dashboard",
    report: "Report a Cyber Incident",
    awareness: "Awareness Hub",
    reports: "My Incident Reports",
    admin: "Babcock Security Dashboard",
    notifications: "Notifications & Security Alerts"
};

function login() {
    const role = document.getElementById("loginRole").value;
    const loginScreen = document.getElementById("login");
    const app = document.getElementById("app");
    const roleLabel = document.getElementById("roleLabel");
    const adminNav = document.getElementById("adminNav");

    loginScreen.classList.add("hidden");
    app.classList.remove("hidden");

    if (role === "admin") {
        roleLabel.textContent = "Babcock Security Administrator";
        adminNav.style.display = "block";
    } else {
        roleLabel.textContent = "Student / Staff";
        adminNav.style.display = "none";
    }
}

function showPage(id, button) {
    const pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.classList.remove("active");
    });

    document.getElementById(id).classList.add("active");
    document.getElementById("pageTitle").textContent = titles[id];

    const navButtons = document.querySelectorAll(".nav button");
    navButtons.forEach(function(navButton) {
        navButton.classList.remove("active");
    });

    if (button) {
        button.classList.add("active");
    } else {
        const selectedButton = document.querySelector('.nav button[data-page="' + id + '"]');
        if (selectedButton) {
            selectedButton.classList.add("active");
        }
    }

    window.scrollTo(0, 0);
}

function toast(message) {
    const toastBox = document.getElementById("toast");
    toastBox.textContent = message;
    toastBox.style.display = "block";

    setTimeout(function() {
        toastBox.style.display = "none";
    }, 2800);
}

function submitReport(event) {
    event.preventDefault();

    toast("Report submitted successfully. Case ID: BCR-1043");
    event.target.reset();

    setTimeout(function() {
        showPage("reports");
    }, 800);
}

function openModal(title, body) {
    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalBody").innerHTML = body;
    document.getElementById("modal").classList.add("open");
}

function closeModal() {
    document.getElementById("modal").classList.remove("open");
}

function lesson() {
    openModal(
        "How to Spot a Phishing Email",
        "<p><b>1. Check the sender.</b> Look carefully at the domain and spelling.</p>" +
        "<p><b>2. Be suspicious of urgency.</b> Attackers often pressure users to act immediately.</p>" +
        "<p><b>3. Inspect links.</b> Hover over links before clicking.</p>" +
        "<p><b>4. Never share passwords.</b> Babcock administrators should not ask for your password by email.</p>" +
        "<button class=\"btn\" onclick=\"quiz()\">Take the quiz</button>"
    );
}

function quiz() {
    openModal(
        "Quick Phishing Quiz",
        "<p><b>You receive an urgent message saying your Babcock student account will be disabled unless you click a link immediately. What should you do?</b></p>" +
        "<div class=\"actions\"><button class=\"btn secondary\" onclick=\"toast('Correct! Verify through an official Babcock channel instead.');closeModal()\">Verify through an official Babcock channel</button>" +
        "<button class=\"btn danger\" onclick=\"toast('Not quite. Do not click the suspicious link.')\">Click the link</button></div>"
    );
}

function caseTimeline() {
    openModal(
        "BCR-1042 - Case Timeline",
        "<div class=\"timeline\"><div class=\"event\"><b>Report submitted</b><p>15 Aug 2026 • Student</p></div>" +
        "<div class=\"event\"><b>Case created</b><p>15 Aug 2026 • System</p></div>" +
        "<div class=\"event\"><b>Assigned for review</b><p>16 Aug 2026 • Babcock Security Team</p></div>" +
        "<div class=\"event\"><b>Current status: Under Review</b><p>Evidence is being assessed.</p></div></div>"
    );
}
