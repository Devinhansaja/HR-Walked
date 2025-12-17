# HR-Walked
A real-time digital grievance recording system for BODYLINE HR teams. Replaces physical sticky notes with a mobile input form and a live TV dashboard using Firebase. Features Excel export, status tracking, and animated UI.


 🏭 HR Walk - Digital Grievance Recording System

A real-time web application designed to digitize the "HR Walk" process in a garment factory. This system replaces physical sticky notes with a digital workflow, allowing HR members to submit grievances via mobile phones and display them instantly on a meeting room TV screen.

 🚀 Key Features

📱 Mobile Input Interface:
    *   Responsive design for HR team members.
    *   "Digital Rain" Matrix background with Glassmorphism UI.
    *   Auto-detection of Plant based on Line selection.
    *   Real-time submission to the main board.

📺 Live Meeting Board:
    *   TV-optimized dashboard displaying grievances as sticky notes.
    *   **Real-Time Sync:** Powered by Google Firebase (updates instantly without refreshing).
    *   **Status Tracking:** Mark notes as "Pending" (Yellow) or "Solved" (Green).
    *   **Animations:** New notes drop in with animations; solved notes show a "check" status.

📊 Data Management:
    *   **Excel Export:** Download full history to CSV (supports Sinhala/Unicode characters).
    *   **Admin Controls:** Password-protected button to clear the board for the new week.
    *   **Edit Mode:** Click any note to edit details or move it to a different category.

🛠️ Tech Stack
*   **Frontend:** HTML5, CSS3 (Animations, Keyframes, Flexbox).
*   **Backend:** Google Firebase Realtime Database.
*   **Language:** Vanilla JavaScript (No frameworks required).

📸 How to Use
1.  **HR Team:** Opens the Input link on mobile to report issues found during the floor walk.
2.  **Management:** Views the Board link on a large screen to discuss and resolve issues.
3.  **Weekly Reset:** Admin downloads the Excel report and clears the board for the next week.
