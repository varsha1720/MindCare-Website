function book() {
    document.getElementById("msg").innerText =
        "✅ Therapy session booked successfully!";
}

function post() {
    let input = document.getElementById("postInput");
    if (input.value !== "") {
        let li = document.createElement("li");
        li.innerText = input.value;
        document.getElementById("posts").appendChild(li);
        input.value = "";
    }
}


function selfCheckResult() {
    let total =
        parseInt(document.getElementById("q1").value) +
        parseInt(document.getElementById("q2").value) +
        parseInt(document.getElementById("q3").value) +
        parseInt(document.getElementById("q4").value) +
        parseInt(document.getElementById("q5").value) +
        parseInt(document.getElementById("q6").value);

    let resultText = "";

    if (total <= 8) {
        resultText = "😊 You are doing well mentally. Keep practicing self-care!";
    } 
    else if (total <= 13) {
        resultText = "😐 You may be experiencing mild stress. Consider using resources or support groups.";
    } 
    else {
        resultText = "😔 High stress detected. We recommend booking a therapy session or seeking help.";
    }

    document.getElementById("selfResult").innerText = resultText;
}

function saveProfile() {
    document.getElementById("profileMsg").innerText =
        "✅ Profile updated successfully!";
}

function validateQuestion() {
    let questions = document.querySelectorAll(".q");
    let allAnswered = true;

    questions.forEach(q => {
        if (q.value === "") {
            allAnswered = false;
        }
    });

    if (!allAnswered) {
        document.getElementById("errorMsg").innerText =
            "⚠️ Please answer all questions before continuing.";
    } else {
        window.location.href = "dashboard.html";
    }
}

function openResource(type) {
    localStorage.setItem("resourceType", type);
    window.location.href = "resource-detail.html";
}

window.onload = function () {
    const type = localStorage.getItem("resourceType");
    if (!type) return;

    let title = "";
    let content = "";

    if (type === "meditation") {
        title = "Meditation & Mindfulness";
        content = "Practice deep breathing, mindfulness exercises, and guided meditation for mental calmness.";
    } 
    else if (type === "stress") {
        title = "Stress Management";
        content = "Manage stress by organizing tasks, taking breaks, exercising, and relaxing regularly.";
    } 
    else if (type === "anxiety") {
        title = "Anxiety & Depression Help";
        content = "Understand symptoms, talk to someone you trust, and seek professional support if needed.";
    } 
    else if (type === "selfcare") {
        title = "Self-Care Techniques";
        content = "Maintain good sleep, healthy eating, journaling, and personal time for yourself.";
    }

    const titleEl = document.getElementById("title");
    const contentEl = document.getElementById("content");

    if (titleEl && contentEl) {
        titleEl.innerText = title;
        contentEl.innerText = content;
    }
};



