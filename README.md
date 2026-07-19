# CredX Match

CredX Match is a web-based job and internship matching platform built for the CredX Hiring Hackathon. The platform enables students to create a professional profile and receive personalized job recommendations based on their skills, GPA, preferred role, work mode, and sponsorship preference.

The objective is to provide an explainable, rule-based matching system that helps students discover the most relevant opportunities.

---

## Features

- Student Registration & Login
- Student Profile Creation
- Skill & GPA-Based Matching Engine
- Personalized Job Recommendations
- Match Percentage for Every Job
- Filter Jobs (All, Remote, Hybrid)
- Sort by Highest Match
- Demo Apply Feature
- Logout

---

## Project Workflow

```text
Register
    ↓
Login
    ↓
Complete Student Profile
(Name, College, GPA, Skills, Preferred Role)
    ↓
Save Profile
    ↓
Matching Engine
(Compares Skills, GPA, Role & Preferences)
    ↓
Recommended Jobs
    ↓
Filter & Sort Jobs
    ↓
Apply (Demo)
```

---

## Tech Stack

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

---

## Installation

### Clone the repository

```bash
git clone https://github.com/Dgd456sfh/Credx.git
```

### Move into the project directory

```bash
cd Credx
```

### Install backend dependencies

```bash
cd server
npm install
```

### Create a `.env` file inside the `server` folder

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### Start the backend server

```bash
npm run dev
```

or

```bash
node server.js
```

### Open the application

Open the frontend entry page (`index.html` or `login.html`, depending on your project structure) in your browser.

---

## Matching Logic

The platform calculates a match percentage for every job using a rule-based scoring system based on:

- Skills matched with job requirements
- GPA eligibility
- Preferred job role
- Work mode preference
- Sponsorship requirement

Jobs with higher scores appear at the top of the dashboard.

---

## Future Enhancements

- Resume Upload
- Recruiter Dashboard
- Explain Match Breakdown
- Application Tracking
- Email Notifications
- Resume Parsing
- Advanced Recommendation Engine

---

## Repository

https://github.com/Dgd456sfh/Credx

---

## Author

**Khushi Manikpuri**

B.Tech – Information Technology

Government Engineering College, Bilaspur
