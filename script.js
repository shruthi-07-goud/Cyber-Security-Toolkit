// =============================
// ACTIVATING THE REQUESTED PANEL
// =============================
function showTool(tool) {
    document.getElementById("defaultMessage").style.display = "none";

    let sections = document.querySelectorAll(".tool-section");
    sections.forEach(section => {
        section.style.display = "none";
    });

    document.getElementById(tool).style.display = "block";

    // Re-initialize dynamic sidebar hud feed
    document.getElementById("resultPlaceholder").style.display = "block";
    let results = document.querySelectorAll(".result");
    results.forEach(res => {
        res.style.display = "none";
    });
}

// =============================
// PASSWORD ANALYZER
// =============================
function analyzePassword() {
    let password = document.getElementById("passwordInput").value;
    let score = 0;
    let suggestions = [];

    if (password.length >= 8) score += 20;
    else suggestions.push("Use at least 8 characters.");

    if (/[A-Z]/.test(password)) score += 20;
    else suggestions.push("Add an uppercase letter.");

    if (/[a-z]/.test(password)) score += 20;
    else suggestions.push("Add a lowercase letter.");

    if (/[0-9]/.test(password)) score += 20;
    else suggestions.push("Add a number.");

    if (/[!@#$%^&*]/.test(password)) score += 20;
    else suggestions.push("Add a special character.");

    let level = "";
    let txtClr = "";
    let bgClr = "";

    if (score <= 40) {
        level = "❌ Weak Password Alert";
        txtClr = "text-danger";
        bgClr = "bg-danger";
    } else if (score <= 80) {
        level = "⚠️ Moderate Strength Detected";
        txtClr = "text-medium";
        bgClr = "bg-medium";
    } else {
        level = "✅ Strong Secure Password";
        txtClr = "text-safe";
        bgClr = "bg-safe";
    }

    document.getElementById("resultPlaceholder").style.display = "none";
    let result = document.getElementById("passwordResult");
    result.style.display = "block";

    result.innerHTML = `
        <h3 class="${txtClr}">${level}</h3>
        <p><b>Security Score Optimization:</b> ${score}%</p>
        <div class="hud-progress-wrap">
            <div class="hud-progress-fill ${bgClr}" style="width: ${score}%"></div>
        </div>
        <p style="font-weight: 600; font-size: 13px;">🛡️ Recommended Actions:</p>
        <ul>
        ${suggestions.length ?
        suggestions.map(item => `<li>🛑 ${item}</li>`).join("")
        :
        "<li>🌟 Excellent string architecture. Profile checks passed!</li>"}
        </ul>
    `;
}

// =============================
// URL CHECKER
// =============================
function analyzeURL() {
    let url = document.getElementById("urlInput").value.toLowerCase();
    let score = 100;
    let issues = [];

    if (!url.startsWith("https://")) {
        score -= 25;
        issues.push("HTTPS dynamic handshake validation missing.");
    }

    if (url.length > 40) {
        score -= 15;
        issues.push("Abnormal path extension count detected.");
    }

    if (url.includes("login") || url.includes("verify") || url.includes("free") || url.includes("bank")) {
        score -= 25;
        issues.push("High-risk phishing route keyword match.");
    }

    if (/[0-9]+\.[0-9]+\.[0-9]+\.[0-9]+/.test(url)) {
        score -= 20;
        issues.push("Raw server IP used instead of DNS registration.");
    }

    if(score < 0) score = 0;

    let level = "";
    let txtClr = "";
    let bgClr = "";

    if(score >= 80){
        level = "✅ Secure Domain Record";
        txtClr = "text-safe";
        bgClr = "bg-safe";
    }
    else if(score >= 50){
        level = "⚠️ Ambiguous Path Flags";
        txtClr = "text-medium";
        bgClr = "bg-medium";
    }
    else{
        level = "❌ Dangerous Phishing Vector";
        txtClr = "text-danger";
        bgClr = "bg-danger";
    }

    document.getElementById("resultPlaceholder").style.display = "none";
    let result = document.getElementById("urlResult");
    result.style.display = "block";

    result.innerHTML = `
        <h3 class="${txtClr}">${level}</h3>
        <p><b>Integrity Safety Matrix:</b> ${score}%</p>
        <div class="hud-progress-wrap">
            <div class="hud-progress-fill ${bgClr}" style="width: ${score}%"></div>
        </div>
        <p style="font-weight: 600; font-size: 13px;">🔍 Isolated Path Violations:</p>
        <ul>
        ${issues.length ?
        issues.map(item => `<li>🚩 ${item}</li>`).join("")
        :
        "<li>🌟 No threat indicators detected on host registry.</li>"}
        </ul>
    `;
}

// =============================
// EMAIL DETECTOR
// =============================
function analyzeEmail(){
    let email = document.getElementById("emailInput").value.toLowerCase();
    const words = ["urgent", "winner", "lottery", "click here", "verify", "otp", "bank", "account suspended", "prize"];
    let score = 0;
    let found = [];

    words.forEach(word => {
        if(email.includes(word)){
            score += 15;
            found.push(word);
        }
    });
    if(score > 100) score = 100;

    let level = "✅ Valid Message Body";
    let txtClr = "text-safe";
    let bgClr = "bg-safe";

    if(score >= 45){
        level = "❌ Phishing Scam Vector Flagged";
        txtClr = "text-danger";
        bgClr = "bg-danger";
    }
    else if(score >= 15){
        level = "⚠️ Suspicious Intent Markers Found";
        txtClr = "text-medium";
        bgClr = "bg-medium";
    }

    document.getElementById("resultPlaceholder").style.display = "none";
    let result = document.getElementById("emailResult");
    result.style.display = "block";

    result.innerHTML = `
        <h3 class="${txtClr}">${level}</h3>
        <p><b>Socio-Engineering Threat Index:</b> ${score}%</p>
        <div class="hud-progress-wrap">
            <div class="hud-progress-fill ${bgClr}" style="width: ${score}%"></div>
        </div>
        <p style="font-weight: 600; font-size: 13px;">🚨 Match String Triggers:</p>
        <ul>
        ${found.length ?
        found.map(item => `<li>⛔ Blocked text keyword found: "${item}"</li>`).join("")
        :
        "<li>🌟 No deceptive social engineering text formats identified.</li>"}
        </ul>
    `;
}

// =============================
// MESSAGE CHECKER
// =============================
function analyzeMessage(){
    let msg = document.getElementById("messageInput").value.toLowerCase();
    const scamWords = ["winner", "lottery", "otp", "bank", "upi", "offer", "urgent", "money", "claim", "click"];
    let score = 0;
    let found = [];

    scamWords.forEach(word => {
        if(msg.includes(word)){
            score += 15;
            found.push(word);
        }
    });
    if(score > 100) score = 100;

    let level = "✅ Safe Mobile Telemetry";
    let txtClr = "text-safe";
    let bgClr = "bg-safe";

    if(score >= 45){
        level = "❌ High Risk Smishing Triggered";
        txtClr = "text-danger";
        bgClr = "bg-danger";
    }
    else if(score >= 15){
        level = "⚠️ Suspicious Content Frame";
        txtClr = "text-medium";
        bgClr = "bg-medium";
    }

    document.getElementById("resultPlaceholder").style.display = "none";
    let result = document.getElementById("messageResult");
    result.style.display = "block";

    result.innerHTML = `
        <h3 class="${txtClr}">${level}</h3>
        <p><b>Scam Probability Quotient:</b> ${score}%</p>
        <div class="hud-progress-wrap">
            <div class="hud-progress-fill ${bgClr}" style="width: ${score}%"></div>
        </div>
        <p style="font-weight: 600; font-size: 13px;">💡 Discovered Flags:</p>
        <ul>
        ${found.length ?
        found.map(item => `<li>💬 Fraud pattern match: "${item}"</li>`).join("")
        :
        "<li>🌟 Text content looks safe for normal user execution.</li>"}
        </ul>
    `;
}

// =============================
// CYBER RISK CALCULATOR
// =============================
function calculateRisk(){
    let score = 100;

    if(document.getElementById("q1").value === "Yes") score -= 30;
    if(document.getElementById("q2").value === "No") score -= 30;
    if(document.getElementById("q3").value === "Yes") score -= 40;

    let level = "";
    let txtClr = "";
    let bgClr = "";

    if(score >= 80){
        level = "✅ Excellent Cybersecurity Hygiene";
        txtClr = "text-safe";
        bgClr = "bg-safe";
    }
    else if(score >= 50){
        level = "⚠️ Minor Exposure Vectors Detected";
        txtClr = "text-medium";
        bgClr = "bg-medium";
    }
    else{
        level = "❌ Dangerous Posture Vulnerability";
        txtClr = "text-danger";
        bgClr = "bg-danger";
    }

    document.getElementById("resultPlaceholder").style.display = "none";
    let result = document.getElementById("riskResult");
    result.style.display = "block";

    result.innerHTML = `
        <h3 class="${txtClr}">${level}</h3>
        <p><b>Global Awareness Index rating:</b> ${score}%</p>
        <div class="hud-progress-wrap">
            <div class="hud-progress-fill ${bgClr}" style="width: ${score}%"></div>
        </div>
        <p style="font-weight: 600; font-size: 13px;">📝 Posture Directives:</p>
        <ul>
            <li>🔒 Maintain strong, complex variations across your distinct accounts.</li>
            <li>🔑 Ensure operational 2FA validation maps are active.</li>
            <li>🌐 Process unknown electronic communication links with caution.</li>
        </ul>
    `;
}
