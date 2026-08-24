# Abdhul Aasif A - Modern Developer Portfolio

A sleek, responsive, dark-mode personal portfolio website built for **Abdhul Aasif A**, an aspiring **Automation Test Engineer / Software Testing Engineer**.

Designed specifically for IT recruiters, HR professionals, and technical interviewers to showcase testing expertise, Java development skills, automation experience, and projects.

---

## 🌟 Key Features

- **Live Computer & Technology Background (`js/background-tech.js`)**:
  - Full-screen interactive HTML5 Canvas background rendering floating automation code snippets (`@Test`, `WebDriver driver`, `findElement()`, `SELECT * FROM users`, `assertEquals()`).
  - Vertical drifting binary streams (`010101`, `101010`).
  - Interactive connected AI/Neural network nodes that subtly react to mouse cursor movement.
  - Circuit board light pulses traveling along grid paths representing continuous test execution.
  - Performance optimized (`requestAnimationFrame`, mobile node throttles, auto-pause on tab hide, `prefers-reduced-motion` compliance).
- **Decorative Hero Automation Terminal**:
  - Integrated glassmorphic terminal window displaying simulated test automation execution logs (`> npm run test --suite=selenium`, `✓ Login Test Passed`).
- **Modern Glassmorphic UI**: Deep dark theme (`#050814`) with cyan (`#38bdf8`) & indigo (`#818cf8`) accents and `backdrop-filter: blur(18px)` cards.
- **Hero Showcase**: Glowing circular profile photo frame, social media links, quick contact CTAs, and technical role highlights.
- **Flagship Project Highlight**: Dedicated showcase for **PrepAI - Smart Interview Booster System** (Java, Spring Boot, MySQL, Gemini API).
- **Other Projects Grid**: Interactive project cards for *Smart Blink Stick*, *Java Number Game*, *Student Grade Calculator*, and *ATM Interface*.
- **Comprehensive Skills Section**: Organized skill badges for Testing (Manual, SDLC, STLC, Smoke, Sanity, Regression), Automation (Selenium WebDriver, Java), Programming (Core Java, OOP, Collections), Database (SQL, Oracle), and Developer Tools.
- **Career & Education Timelines**: Detailed internship experience (CodSoft, Viva Technology), Education (B.E. CST at SNS College of Engineering with 8.13 CGPA), and NPTEL/PrepInsta/KCT Certifications.
- **Resume Download**: Functional PDF resume download CTA (`assets/Abdhul_Aasif_Resume.pdf`).
- **Interactive JavaScript Features**:
  - Sticky navbar with scroll elevation.
  - Active Section Scroll-Spy (highlights navigation item as you scroll).
  - Mobile responsive hamburger menu with auto-close.
  - Smooth reveal animations via `IntersectionObserver`.
  - Client-side contact form validation with instant user feedback.
- **Full SEO & Accessibility**: OpenGraph tags, semantic HTML5 structure, ARIA labels, and color contrast compliance.

---

## 📁 Directory Structure

```text
c:\Users\Personal\OneDrive\Documents\My Portfolio\
├── index.html                  # Main HTML5 semantic file with OpenGraph SEO & hero terminal
├── css/
│   └── style.css               # Complete responsive CSS design system & circuit overlay
├── js/
│   ├── background-tech.js      # Live Computer & Automation Canvas Engine
│   └── script.js               # Interactivity, mobile navigation, scroll-spy
├── assets/
│   ├── profile.jpg             # Profile photo (circular glowing frame)
│   ├── prepai.png              # PrepAI project mockup image
│   ├── smart-blink-stick.png   # Smart Blink Stick project image
│   ├── number-game.png         # Java Number Game screenshot
│   ├── grade-calculator.png    # Student Grade Calculator screenshot
│   ├── atm-interface.png       # ATM Interface project image
│   └── Abdhul_Aasif_Resume.pdf # Downloadable resume PDF placeholder
└── README.md                   # Project documentation
```

---

## 🛠️ How to Customize

### 1. Replacing Profile Photo
To use your actual photo, simply replace the file:
`assets/profile.jpg` with your own image file named `profile.jpg`. The website automatically applies `object-fit: cover` and circular framing.

### 2. Updating Resume PDF
To update your resume, replace `assets/Abdhul_Aasif_Resume.pdf` with your actual resume PDF file using the exact same filename.

### 3. Adding LinkedIn & LeetCode URLs
Open `index.html` and replace the placeholder `#` hrefs with your actual profile links:
- **LinkedIn**: Search for `href="#" title="LinkedIn Profile (Placeholder)"` and insert your LinkedIn URL.
- **LeetCode**: Search for `href="#" title="LeetCode Profile (Placeholder)"` and insert your LeetCode URL.

### 4. Updating Project Images
Replace any of the image files inside `assets/` with your actual screenshots:
- `assets/prepai.png`
- `assets/smart-blink-stick.png`
- `assets/number-game.png`
- `assets/grade-calculator.png`
- `assets/atm-interface.png`

---

## 🚀 Running Locally

### Option 1: Direct File Opening
Double-click `index.html` in your file explorer to view the website directly in any modern web browser.

### Option 2: Local HTTP Server (Recommended)
Using Node.js:
```bash
npx serve .
```
Or using python:
```bash
python -m http.server 8000
```
Open `http://localhost:8000` in your web browser.
