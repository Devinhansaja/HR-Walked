// 1. FIREBASE CONFIGURATION (Asia Southeast 1)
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

// --- HELPER: TIME ---
function getTimeActive(startTime) {
    const now = Date.now();
    const diffMs = now - startTime;
    const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    if (days > 0) return `⏱ ${days} Days`;
    if (hours > 0) return `⏱ ${hours} Hrs`;
    return `⏱ Just now`;
}

// --- RENDER NOTES ---
function renderNote(key, data) {
    const cellId = data.level + "-" + data.category;
    const cell = document.getElementById(cellId);

    if (cell) {
        const noteDiv = document.createElement("div");
        noteDiv.className = "sticky-note";
        noteDiv.id = key;

        let actionButtons = "";
        let timerText = getTimeActive(data.time);

        if (data.status === "done") {
            // SOLVED: Show Undo + Delete
            noteDiv.classList.add("resolved"); 
            actionButtons = `
                <button class="undo-btn" onclick="markAsUndone(event, '${key}')">↺</button>
                <button class="delete-btn" onclick="deleteNote(event, '${key}')">X</button>
            `;
            timerText = "✅ SOLVED"; 
        } else {
            // PENDING: Show Checkmark
            actionButtons = `<button class="done-btn" onclick="markAsDone(event, '${key}')">✔</button>`;
        }

        // Click note to open Popup
        noteDiv.onclick = function() { openPopup(key, data, timerText); };

        noteDiv.innerHTML = `
            ${actionButtons}
            <div class="note-text-preview">${data.question}</div>
            <div style="font-size: 11px; color: #333; border-top: 1px solid rgba(0,0,0,0.1); padding-top:4px; margin-top:4px;">
                ${data.member} <span style="color:#A0522D;">(Line: ${data.line})</span>
            </div>
            <div class="timer-badge" style="${data.status === 'done' ? 'background-color:#28a745' : ''}">${timerText}</div>
        `;
        cell.prepend(noteDiv); 
    }
}

// --- DATABASE LISTENERS ---
db.ref("notes").on("child_added", (snapshot) => renderNote(snapshot.key, snapshot.val()));
db.ref("notes").on("child_changed", (snapshot) => {
    const old = document.getElementById(snapshot.key);
    if(old) old.remove();
    renderNote(snapshot.key, snapshot.val());
});
db.ref("notes").on("child_removed", (snapshot) => {
    const el = document.getElementById(snapshot.key);
    if(el) el.remove();
});

// --- ACTIONS (FIXED) ---

// 1. Mark Done (Green)
function markAsDone(event, key) {
    event.stopPropagation(); // Stops popup from opening
    if (confirm("Mark as Solved?")) {
        db.ref("notes").child(key).update({ status: "done" });
    }
}

// 2. Mark Undone (Yellow)
function markAsUndone(event, key) {
    event.stopPropagation(); // Stops popup from opening
    db.ref("notes").child(key).update({ status: null });
}

// 3. DELETE NOTE (Remove)
function deleteNote(event, key) {
    event.stopPropagation(); // CRITICAL: Stops popup from opening
    if (confirm("Delete this note permanently?")) {
        db.ref("notes").child(key).remove();
    }
}

// --- POPUP LOGIC ---
const modal = document.getElementById("detailModal");
let currentKey = ""; 

function openPopup(key, data, timerText) {
    currentKey = key; 
    document.getElementById("view-mode").style.display = "block";
    document.getElementById("edit-mode").style.display = "none";
    document.getElementById("m-question").innerText = data.question;
    document.getElementById("m-member").innerText = data.member;
    document.getElementById("m-plant").innerText = data.plant;
    document.getElementById("m-line").innerText = data.line;
    document.getElementById("m-shift").innerText = "Shift " + data.shift;
    document.getElementById("m-timer").innerText = timerText;
    // Fill Edit
    document.getElementById("edit-question").value = data.question;
    document.getElementById("edit-level").value = data.level;
    document.getElementById("edit-category").value = data.category;
    document.getElementById("edit-member").value = data.member;
    document.getElementById("edit-line").value = data.line;
    modal.style.display = "block";
}

function enableEditMode() {
    document.getElementById("view-mode").style.display = "none";
    document.getElementById("edit-mode").style.display = "block";
}

function saveChanges() {
    const updates = {
        question: document.getElementById("edit-question").value,
        level: document.getElementById("edit-level").value,
        category: document.getElementById("edit-category").value,
        member: document.getElementById("edit-member").value,
        line: document.getElementById("edit-line").value,
        status: null // Reset to Pending on edit
    };
    db.ref("notes").child(currentKey).update(updates, (error) => { if (!error) closeModal(); });
}

function closeModal() { modal.style.display = "none"; }
window.onclick = function(e) { if (e.target == modal) closeModal(); }

// --- ADMIN TOOLS ---
function downloadExcel() {
    db.ref("notes").once("value", (snapshot) => {
        const data = snapshot.val();
        if (!data) return alert("No data!");
        let csv = "Date,Member,Question,Line,Plant,Shift,Level,Category,Status\r\n";
        Object.keys(data).forEach(k => {
            const i = data[k];
            const q = `"${(i.question||'').replace(/"/g, "'").replace(/(\r\n|\n|\r)/gm, " ")}"`;
            const s = i.status === "done" ? "Solved" : "Pending";
            csv += `"${i.dateString}",${i.member},${q},${i.line},${i.plant},${i.shift},${i.level},${i.category},"${s}"\r\n`;
        });
        const blob = new Blob(["\uFEFF"+csv], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = "HR_Walk_History.csv";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });
}

function clearAllData() {
    if (!confirm("⚠️ Delete ALL data? Download Excel first!")) return;
    const p = prompt("Enter Admin Password:");
    if (p === "admin123") {
        db.ref("notes").remove().then(() => location.reload());
    } else if (p !== null) alert("Wrong Password");
}