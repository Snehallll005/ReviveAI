# ReviveAI
<div align="center">

# ✨ ReviveAI

### Your AI-Powered Project Mentor for Better Repositories, Better Projects, and Better Developers.

<p>
  <img src="https://img.shields.io/badge/AI-Repository%20Analysis-7C3AED?style=for-the-badge" alt="AI Repository Analysis" />
  <img src="https://img.shields.io/badge/Frontend-Next.js-black?style=for-the-badge&logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/Backend-Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Database-MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
</p>

<p>
  <a href="#-why-reviveai">Why ReviveAI?</a> •
  <a href="#-features">Features</a> •
  <a href="#-tech-stack">Tech Stack</a> •
  <a href="#-getting-started">Getting Started</a> •
  <a href="#-roadmap">Roadmap</a>
</p>

</div>

---

## 🚀 What is ReviveAI?

**ReviveAI** is an AI-powered repository analysis platform that helps students and developers transform unfinished, weak, or unpolished projects into portfolio-ready products.

Instead of only checking whether code works, ReviveAI evaluates a repository from multiple practical perspectives:

* 📖 Is the README clear enough for someone new to understand the project?
* 🏗️ Is the folder structure maintainable and scalable?
* 🚀 Is the project ready for deployment or production?
* 💼 Would a recruiter see it as a strong portfolio project?
* 🔧 What are the highest-impact improvements to make next?

Paste a public GitHub repository URL, and ReviveAI generates an actionable project-health report with prioritized recommendations.

> **ReviveAI does not just review code. It helps developers understand what their project needs to become industry-ready.**

---

## 💡 Why ReviveAI?

Many student projects are technically functional but still fail to stand out because they lack:

* Proper documentation
* Clean project structure
* Production readiness
* Meaningful deployment configuration
* Recruiter-friendly presentation
* Clear next steps for improvement

ReviveAI bridges that gap.

It acts like a **project mentor**, giving developers a structured evaluation of their repository and helping them improve the parts that matter most in real-world development.

---

## ✨ Features

### 🔍 GitHub Repository Analysis

Enter a public GitHub repository URL and let ReviveAI inspect key repository data such as:

* Repository metadata
* README content
* File and folder structure
* Technologies used
* Configuration files
* Deployment indicators

### 📖 README Quality Analyzer

Evaluates whether the README includes essential sections such as:

* Project overview
* Features
* Installation steps
* Usage instructions
* Tech stack
* Screenshots or demo links
* Contribution guidelines
* License information

### 🏗️ Project Structure Analyzer

Analyzes repository organization to identify whether the project follows a clean and scalable structure.

It checks for things like:

* Separation of frontend and backend
* Presence of reusable components
* Environment configuration
* Proper source directory organization
* Important configuration files

### 🚀 Production Readiness Analyzer

Helps identify whether a project is prepared for deployment and real-world usage.

It evaluates indicators such as:

* Environment variable configuration
* `.gitignore` usage
* Deployment files
* Error handling signals
* Package scripts
* Security-related basics

### 💼 Recruiter Perspective Analysis

Looks at the repository like a recruiter or hiring manager would.

It focuses on:

* Project clarity
* Professional documentation
* Visible technical depth
* Portfolio impact
* Demonstration of real-world engineering practices

### 🎯 Smart Improvement Suggestions

ReviveAI generates a list of high-impact improvements and prioritizes them based on urgency.

Each suggestion can be categorized as:

* 🔴 High Priority
* 🟡 Medium Priority
* 🟢 Low Priority

This helps developers avoid random improvements and focus on what will make the biggest difference first.

---

## 🧠 How It Works

```text
GitHub Repository URL
        ↓
Repository Data Fetching
        ↓
README + Structure + Production + Recruiter Analysis
        ↓
Project Health Score
        ↓
Prioritized Improvement Recommendations
```

---

## 📊 Analysis Categories

| Category             | What ReviveAI Evaluates                                       |
| -------------------- | ------------------------------------------------------------- |
| README Quality       | Documentation, setup steps, features, usage, links            |
| Project Structure    | Folder organization, separation of concerns, scalability      |
| Production Readiness | Config files, environment variables, deployment signals       |
| Recruiter Appeal     | Clarity, professionalism, technical depth, portfolio strength |
| Improvement Plan     | Practical next steps ranked by priority                       |

---

## 🛠️ Tech Stack

### Frontend

* **Next.js**
* **React.js**
* **Tailwind CSS**
* **ShadCN UI**
* **Framer Motion**
* **Lucide Icons**

### Backend

* **Node.js**
* **Express.js**
* **REST APIs**
* **JWT Authentication**

### Database

* **MongoDB**
* **Mongoose**

### Integrations

* **GitHub REST API**
* Repository metadata and file-content analysis

---

## 📁 Project Structure

```text
reviveai/
│
├── client/                      # Next.js frontend
│   ├── app/
│   ├── components/
│   ├── lib/
│   ├── public/
│   └── styles/
│
├── server/                      # Node.js + Express backend
│   ├── controllers/
│   ├── services/
│   ├── analyzers/
│   │   ├── readmeAnalyzer.js
│   │   ├── structureAnalyzer.js
│   │   ├── productionAnalyzer.js
│   │   ├── recruiterAnalyzer.js
│   │   └── improvementAnalyzer.js
│   ├── routes/
│   ├── models/
│   ├── middleware/
│   └── utils/
│
└── README.md
```

---

## ⚙️ Getting Started

### Prerequisites

Make sure you have the following installed:

* Node.js `v18+`
* npm or yarn
* MongoDB Atlas account or local MongoDB
* Git

### 1. Clone the Repository

```bash
git clone https://github.com/Snehallll005/ReviveAI.git
cd ReviveAI
```

### 2. Install Frontend Dependencies

```bash
cd client
npm install
```

### 3. Install Backend Dependencies

```bash
cd ../server
npm install
```

### 4. Create Environment Variables

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_jwt_key
GITHUB_TOKEN=your_github_personal_access_token
```

> You can run basic public repository analysis without exposing sensitive credentials in the frontend. Keep all private keys and tokens inside the backend environment file.

### 5. Run the Backend

```bash
cd server
npm run dev
```

The backend will run on:

```text
http://localhost:5000
```

### 6. Run the Frontend

```bash
cd client
npm run dev
```

The frontend will run on:

```text
http://localhost:3000
```

---

## 🔌 API Overview

### Analyze a GitHub Repository

```http
POST /api/github/analyze
```

### Request Body

```json
{
  "repoUrl": "https://github.com/username/repository-name"
}
```

### Example Response

```json
{
  "success": true,
  "healthScore": 78,
  "analysis": {
    "readme": {},
    "structure": {},
    "production": {},
    "recruiter": {}
  },
  "topImprovements": [
    {
      "priority": "high",
      "title": "Add deployment link",
      "description": "Include a live demo URL so recruiters can test the project."
    }
  ]
}
```

---

## 🖼️ Screenshots

> Add your product screenshots here once the UI is finalized.

```md
![ReviveAI Dashboard](./client/public/screenshots/dashboard.png)
![Repository Analysis](./client/public/screenshots/analysis.png)
![Improvement Suggestions](./client/public/screenshots/improvements.png)
```

---

## 🎯 Who Is It For?

ReviveAI is built for:

* 🎓 Students building portfolio projects
* 💻 Developers improving GitHub repositories
* 🧑‍💼 Job seekers preparing projects for recruiters
* 🚀 Hackathon teams polishing their final submission
* 🛠️ Beginners who need structured feedback on their work

---

## 🗺️ Roadmap

* [x] GitHub repository URL analysis
* [x] README quality analysis
* [x] Project structure analysis
* [x] Production readiness analysis
* [x] Recruiter perspective evaluation
* [x] Prioritized improvement suggestions
* [ ] Repository health history
* [ ] PDF project report export
* [ ] AI chat assistant for project-specific guidance
* [ ] GitHub OAuth login
* [ ] Private repository support
* [ ] Pull request analysis
* [ ] Automated README generation
* [ ] Deployment recommendations
* [ ] Team collaboration dashboard

---

## 🤝 Contributing

Contributions, ideas, and feedback are welcome.

1. Fork the repository
2. Create a new branch

```bash
git checkout -b feature/your-feature-name
```

3. Commit your changes

```bash
git commit -m "Add: meaningful feature description"
```

4. Push the branch

```bash
git push origin feature/your-feature-name
```

5. Open a Pull Request

---

## 📌 Future Vision

The long-term vision for ReviveAI is to become a complete **AI Project Mentor** for developers.

Beyond repository analysis, it will help users:

* Identify bugs and weak points
* Improve code quality
* Generate better README files
* Prepare projects for deployment
* Receive recruiter-focused feedback
* Build stronger portfolios
* Learn engineering practices while building

---

## 👩‍💻 Author

**Snehal Hatwar**

* GitHub: [@Snehallll005](https://github.com/Snehallll005)
* LinkedIn: [Snehal Hatwar](https://www.linkedin.com/in/snehal-hatwar-63a448288/)
* LeetCode: [SnehaltheCoder](https://leetcode.com/u/SnehaltheCoder/)

---

<div align="center">

### If ReviveAI helped you improve your project, consider giving it a ⭐

**Build projects. Improve them. Make them impossible to ignore.**

</div>
