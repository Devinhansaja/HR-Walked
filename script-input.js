// FIREBASE CONFIGURATION (Asia Southeast 1)
const firebaseConfig = {
    apiKey: "AIzaSyArldJaTqDoY73QLL4YQTLBx0Cuh6eY34k",
    authDomain: "hr-walk.firebaseapp.com",
    databaseURL: "https://hr-walk-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "hr-walk",
    storageBucket: "hr-walk.firebasestorage.app",
    messagingSenderId: "426900754586",
    appId: "1:426900754586:web:bd369fdd354fc0298b0f23"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.database();

// AUTO SELECT PLANT
const bpl3Lines = [
    "201", "202", "203", "204", "205", "206", "207", "208", 
    "209", "210", "212", "214", "215", "216", "Sub", "MQA", "RMW/FGW", "Cutting"
];

function autoSelectPlant() {
    const line = document.getElementById("line").value;
    const plantBox = document.getElementById("plant");
    if (bpl3Lines.includes(line)) {
        plantBox.value = "BPL III";
    } else {
        plantBox.value = "BPL II";
    }
}

// SUBMIT FUNCTION
function addNote() {
    // 1. Get Elements
    const memberEl = document.getElementById("member");
    const shiftEl = document.getElementById("shift");
    const lineEl = document.getElementById("line");
    const plantEl = document.getElementById("plant");
    const levelEl = document.getElementById("level");
    const categoryEl = document.getElementById("category");
    const questionEl = document.getElementById("question");
    
    // 2. Clear previous errors
    [memberEl, shiftEl, lineEl, levelEl, categoryEl, questionEl].forEach(el => el.classList.remove("input-error"));

    // 3. Validation
    let isValid = true;
    if (memberEl.value === "") { memberEl.classList.add("input-error"); isValid = false; }
    if (lineEl.value === "") { lineEl.classList.add("input-error"); isValid = false; }
    if (questionEl.value.trim() === "") { questionEl.classList.add("input-error"); isValid = false; }

    if (!isValid) {
        alert("⚠️ Please fill in all required fields!");
        return;
    }

    // 4. Change Button Text
    const btn = document.querySelector("button");
    const originalText = btn.innerText;
    btn.innerText = "Sending...";
    btn.disabled = true;

    // 5. Send to Firebase
    db.ref("notes").push({
        member: memberEl.value,
        shift: shiftEl.value,
        line: lineEl.value,
        plant: plantEl.value,
        level: levelEl.value,
        category: categoryEl.value,
        question: questionEl.value.trim(),
        time: Date.now(),
        dateString: new Date().toLocaleDateString(),
        status: "pending" // Default status
    }, (error) => {
        if (error) {
            alert("Error: " + error.message);
            btn.innerText = originalText;
            btn.disabled = false;
        } else {
            alert("✅ Submitted Successfully!");
            location.reload(); // Reloads page to reset everything
        }
    });
}