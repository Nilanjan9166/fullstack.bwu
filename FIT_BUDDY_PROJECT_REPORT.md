# FIT BUDDY
**(Partner Training, Workout Builder & Studio Management Platform)**

## A PROJECT REPORT

### SUBMITTED BY

| Name | Student Code | Registration Number | Roll Number |
| :--- | :--- | :--- | :--- |
| | | | |
| | | | |
| | | | |
| | | | |
| | | | |

*in partial fulfillment for the award of the degree of*  
**BACHELOR OF COMPUTER APPLICATIONS (Honours)**  
IN  
**DEPARTMENT OF ______________________________**  
University / Institution: ______________________________  
Address: ______________________________  
Graduation Year: ________

---

## ACKNOWLEDGEMENT

We, the members of the project group, would like to express our heartfelt gratitude to the Management and Faculty of ______________________________ for providing us with the opportunity, guidance, and resources required to successfully complete this project, **Fit Buddy – Partner Training, Workout Builder & Studio Management Platform**.

We extend our sincere thanks to our esteemed project supervisor ______________________________ (Designation: __________________), whose guidance, valuable suggestions, and technical feedback have been instrumental throughout the development of this project.

We are also deeply thankful to ______________________________, Head of the Department of ______________________________, for providing a supportive academic environment and laboratory facilities.

### SIGNATURE

| NAME | STUDENT CODE | SIGNATURE |
| :--- | :--- | :--- |
| | | |
| | | |
| | | |
| | | |
| | | |

---

## ABSTRACT

**Fit Buddy** is a partner training, structured workout program, interactive workout builder, weekly studio class scheduling, and daily calorie/macro planning web application built with **React 19.0.1 (.js/.jsx)**, **Vite 8.3.0**, **Tailwind CSS v4.3.3**, **Firebase Authentication**, and **Cloud Firestore (Enterprise Edition)**. Guests can explore programs, build workouts, run the integrated rest timer, book sample class spots, compute Mifflin-St Jeor macro targets, and reserve a 14-day trial pass immediately via `localStorage`. Signing in with Google activates owner-isolated Cloud Firestore synchronization protected by audited Eight-Pillar security rules (`firestore.rules`).

---

## CHAPTER OUTLINE

1. **Introduction** (1.1–1.8: Digital Fitness Platforms, Accountability, Traditional Problems, Fit Buddy Overview, Objectives, Scope, Importance, Functionalities)
2. **Literature Survey** (2.1–2.9: Traditional Logs, Web Systems, Vite, React 19 + Tailwind v4, Firebase Auth, Firestore Subcollections, Hybrid localStorage, Security Rules, Table 2.1 Comparison)
3. **System Analysis and Design** (3.1–3.7: Hardware/Software Specs, Functional FR1–FR14, Three-Layer Architecture, Modules, Firestore & localStorage Schema, DFD Level 0 & 1, ER Diagram, Use Case, Flowchart, Sequence Diagram)
4. **Implementation** (4.1–4.5: Pure `.js/.jsx` Architecture, Firebase Auth & Cloud Sync, Validation Synchronicity, Guest vs Member Flows, Volume & Mifflin-St Jeor Calculations)
5. **Output Screenshots & Visual Previews** (5.1–5.6: Hero, Programs Bento, Login Page, Workout Builder & Timer, Schedule, Macro Calculator)
6. **Source Code** (6.1–6.7: `firebase.js`, `firebaseSync.js`, `LoginPage.jsx`, `WorkoutBuilderSection.jsx`, `MacroCalculatorSection.jsx`, `App.jsx`, `firestore.rules`)
7. **Testing and Debugging** (7.1–7.7: Build/Lint/Rules Audit, Test Matrix TC01–TC18, Debugging Strategy)
8. **Conclusion and Future Enhancement** (8.1–8.2)
9. **References** (Table 9.1)

> Open `/Fit_Buddy_Project_Report.html` in the running app to view all 37 formatted A4 pages with embedded SVG diagrams, real studio images, code boxes, and one-click **Print / Save as PDF**.
