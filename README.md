# LSPU GWA CALCULATOR
### A Responsive GWA, Dean's Lister, and Latin Honors Calculator for LSPU Students
 
<p align="center">
  Compute your semestral and cumulative General Weighted Average using the Laguna State Polytechnic University grading system, and instantly check if you qualify for Dean's Lister or Latin Honors.
</p>
 
<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/GitHub_Pages-Live-222222?logo=github&logoColor=white" alt="GitHub Pages">
</p>
 
<p align="center">
  <a href="https://codewithejay.github.io/LSPU-GWA-Calculator/"><strong>🌐 View Live Website</strong></a>
</p>
 
---
 
## 🎓 About
 
**LSPU GWA Calculator** is a free, mobile-friendly web app built for students of Laguna State Polytechnic University.
 
Add your subjects, pick your grades, and get your General Weighted Average in seconds. The app also tells you whether you qualify for **Dean's Lister** (semestral) or **Latin Honors** (cumulative), with color-coded labels for every grade.
 
Built entirely with HTML, CSS, and JavaScript, it runs directly in the browser with no backend or installation required.
 
---
 
## 📸 Screenshots
 
| Semestral GWA | Cumulative GWA |
|:---:|:---:|
| <img src="images/semestral_gwa.PNG" width="400" alt="Semestral GWA Calculator"> | <img src="images/cumulative_gwa.PNG" width="400" alt="Cumulative GWA Calculator"> |
 
---
 
## ✨ Features
 
- **Semestral GWA Calculator** – Add or remove subjects with course code, description, units, type, and grade.
- **Dean's Lister Checker** – Instantly shows "Qualifies for Dean's Lister" or "Doesn't qualify for Dean's Lister."
- **Cumulative GWA (CGWA)** – Track multiple terms and academic years to compute your cumulative average.
- **Latin Honors Checker** – Shows Summa Cum Laude, Magna Cum Laude, or Cum Laude based on your CGWA.
- **Color-Coded Grades** – Each grade is labeled by description (e.g., 1.25 is Excellent in green).
- **PATHFIT and NSTP Included** – Counted in the GWA computation, following the LSPU memo.
- **Responsive Design** – Works on mobile, tablet, and desktop.
- **Smooth UI Effects** – Hover effects, fade-in on scroll, glowing calculator card, and a campus background.
- **About Section** – Explains the grading system, computations, and references used.
- **Developer Contact** – Social icons linking to the developer's profiles.
 
---
 
## 📊 Grading System
 
| Grade | Equivalent | Description | Color |
|:---:|:---:|---|:---:|
| 1.00 | 99-100 | Excellent | 🟢 Green |
| 1.25 | 96-98 | Excellent | 🟢 Green |
| 1.50 | 93-95 | Very Satisfactory | 🔵 Blue |
| 1.75 | 90-92 | Very Satisfactory | 🔵 Blue |
| 2.00 | 87-89 | Satisfactory | 🟡 Yellow |
| 2.25 | 84-86 | Satisfactory | 🟡 Yellow |
| 2.50 | 81-83 | Fairly Satisfactory | 🟠 Red Orange |
| 2.75 | 78-80 | Fairly Satisfactory | 🟠 Red Orange |
| 3.00 | 75-77 | Passed | 🟣 Red Violet |
| 4.00 | 70-74 | Conditional Failure | 🟣 Red Violet |
| 5.00 | 69 and below | Failed | 🔴 Red |
| INC | - | Incomplete | 🔴 Red |
| DRP | - | Dropped | 🔴 Red |
 
---
 
## 🧮 How It Works
 
### Semestral GWA
 
```text
GWA = Σ(grade × units) ÷ Σ(units)
```
 
INC and DRP have no numeric value, so they are left out of the average but disqualify the student from Dean's Lister.
 
**Dean's Lister Criteria**
 
- Every grade must be between 1.00 and 2.00.
- Any grade from 2.25 to 5.00, INC, or DRP disqualifies the student.
- The GWA must be between 1.00 and 1.75.
 
### Cumulative GWA (CGWA)
 
```text
CGWA = Σ(term GWA × term units) ÷ Σ(term units)
```
 
**Latin Honors**
 
| Honor | CGWA |
|---|:---:|
| Summa Cum Laude | 1.00 to 1.20 |
| Magna Cum Laude | 1.21 to 1.45 |
| Cum Laude | 1.46 to 1.75 |
 
> **Note:** Results are estimates only. Always confirm with the Registrar and the official LSPU Student Handbook.
 
---
 
## 🛠️ Tech Stack
 
| Technology | Purpose |
|---|---|
| **HTML5** | Page structure and semantic layout |
| **CSS3** | Styling, responsive design, gradients, and animations |
| **JavaScript** | Calculator logic, dynamic rows, and scroll effects |
| **IntersectionObserver API** | Fade-in effects while scrolling |
| **SVG** | Social media and UI icons |
| **GitHub Pages** | Free website hosting |
 
---
 
## 📂 Project Structure
 
```text
LSPU-GWA-Calculator/
│
├── images/
│   ├── logo.png
│   ├── campus.jpg
│   ├── semestral_gwa.PNG
│   └── cumulative_gwa.PNG
│
├── index.html
├── style.css
├── script.js
└── README.md
```
 
---
 
## 🚀 Getting Started
 
### Prerequisites
 
- A modern web browser such as [Google Chrome](https://www.google.com/chrome/) or [Microsoft Edge](https://www.microsoft.com/edge/)
- [Visual Studio Code](https://code.visualstudio.com/) (optional)
- [Live Server Extension for VS Code](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) (optional)
 
No backend, database, or package installation is required.
 
### 1. Clone the Repository
 
```bash
git clone https://github.com/CodeWithEJAY/LSPU-GWA-Calculator.git
```
 
Navigate to the project directory:
 
```bash
cd LSPU-GWA-Calculator
```
 
### 2. Run the Website
 
**Option A: Open directly**
 
Double-click `index.html` to open it in your browser.
 
**Option B: Using Live Server (recommended)**
 
1. Open the project folder in Visual Studio Code.
2. Right-click `index.html`.
3. Select **Open with Live Server**.
 
---
 
## 📋 Development Notes
 
- Keep `index.html`, `style.css`, and `script.js` in the correct folder structure.
- Do not move images without updating their references in the code.
- Always push to the `main` branch, which is the branch used by GitHub Pages.
- The calculator runs fully in the browser and does not store or send any grade data.
 
---
 
## 👨‍💻 Developer
 
**Erickson Joseph Kristoffer P. Luna**
LSPU Los Baños, Class of 2029
 
<p>
  <a href="https://www.facebook.com/erickson.lunaii">Facebook</a> ·
  <a href="https://www.instagram.com/_e.jaykristoffer?fqnt=MWdzZms4M2c5OXMzdA==">Instagram</a> ·
  <a href="https://www.linkedin.com/in/ericksonjkpluna?utm_source=share_via&utm_content=profile&utm_medium=member_android">LinkedIn</a> ·
  <a href="https://github.com/CodeWithEJAY">GitHub</a> ·
  <a href="mailto:ejkristofferluna@gmail.com">Email</a>
</p>
 
---
 
## 🙏 References
 
- [Laguna State Polytechnic University Official Website](https://lspu.edu.ph/)
- [Laguna State Polytechnic University Student Handbook](https://drive.google.com/drive/folders/1IQ_2vcS9sScXnr-YztquQfT3YzGMejwq)
- [UP GWA Calculator](https://up-gwa.vercel.app/) (design inspiration)
 
---
 
## 📄 License
 
This project was developed as an academic software development project.
 
Unless a license is added to this repository, all rights to the project's original source code and assets remain with its author.
 
---
 
<p align="center">
  <strong>LSPU GWA CALCULATOR</strong>
  <br>
  <em>Know your grades. Know your honors.</em>
</p>
 
