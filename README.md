<div align="center">

```
 ██████╗ ██╗████████╗██╗  ██╗██╗   ██╗██████╗      █████╗  ██████╗ ███████╗███╗   ██╗████████╗
██╔════╝ ██║╚══██╔══╝██║  ██║██║   ██║██╔══██╗    ██╔══██╗██╔════╝ ██╔════╝████╗  ██║╚══██╔══╝
██║  ███╗██║   ██║   ███████║██║   ██║██████╔╝    ███████║██║  ███╗█████╗  ██╔██╗ ██║   ██║   
██║   ██║██║   ██║   ██╔══██║██║   ██║██╔══██╗    ██╔══██║██║   ██║██╔══╝  ██║╚██╗██║   ██║   
╚██████╔╝██║   ██║   ██║  ██║╚██████╔╝██████╔╝    ██║  ██║╚██████╔╝███████╗██║ ╚████║   ██║   
 ╚═════╝ ╚═╝   ╚═╝   ╚═╝  ╚═╝ ╚═════╝ ╚═════╝     ╚═╝  ╚═╝ ╚═════╝ ╚══════╝╚═╝  ╚═══╝   ╚═╝   
```

### 🤖 Your AI-Powered Browser-Native GitHub Assistant

<br>

[![MIT License](https://img.shields.io/badge/License-MIT-22c55e?style=for-the-badge&logoColor=white)](./LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-Required-3b82f6?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org)
[![Vite](https://img.shields.io/badge/Vite-Powered-a855f7?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![GitHub API](https://img.shields.io/badge/GitHub_API-Live-f59e0b?style=for-the-badge&logo=github&logoColor=white)](https://docs.github.com/en/rest)
[![GROQ](https://img.shields.io/badge/GROQ-Optional_LLM-ec4899?style=for-the-badge&logoColor=white)](https://console.groq.com)

<br>

> *Talk to GitHub the way you think. No CLI flags. No API docs. Just words.*

<br>

![GitHub Agent Demo](./Demo%20Video.gif)

</div>

---

<br>

## ✦ What Is GitHub Agent?

GitHub Agent is a **browser-based conversational interface** that connects directly to the live GitHub API — no backend, no database, no server. You type natural language commands and the agent handles the rest: fetching profiles, creating repos, writing READMEs, managing issues, pushing files, and more.

Think of it as a GitHub power-user toolkit that speaks human.

<br>

## ⚡ Feature Matrix

<div align="center">

| Category | Capability | Status |
|:---|:---|:---:|
| 👤 **Profile** | Live profile lookup & owned repo count | ✅ |
| 📦 **Repositories** | List, get details, create, update, delete | ✅ |
| 🔍 **Search** | Search repositories across GitHub | ✅ |
| 📖 **README** | Read & write READMEs for repos and profiles | ✅ |
| 🐛 **Issues** | List, create, and close issues | ✅ |
| 🌿 **Branches** | List all branches in a repository | ✅ |
| 🌲 **Repo Tree** | Directory tree traversal & file counting | ✅ |
| 📤 **Upload & Push** | Upload folders/files with push progress | ✅ |
| 💬 **LLM Chat** | General AI replies via GROQ (optional) | ✅ |
| 🧠 **Session Memory** | Browser-only, auto-expires after 24 hours | ✅ |

</div>

<br>

## 🚀 Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/AnubhavChaturvedi-GitHub/github-agent.git
cd github-agent

# 2. Install dependencies
npm install

# 3. Fire it up
npm run dev
```

> Open the local URL shown by Vite in your browser — that's it. No `.env` files needed upfront.

<br>

## 🔑 Token Setup

GitHub Agent runs entirely in your browser. Your credentials never leave your machine.

<br>

### `GITHUB_TOKEN` — Required

Create a **Personal Access Token (classic)** at [github.com/settings/tokens](https://github.com/settings/tokens) with these scopes:

```
☑  repo          — Full control of private repositories
☑  read:user     — Read all user profile data
☑  user:email    — Access user email addresses
☑  workflow      — Update GitHub Action workflows
```

> Stored in browser storage under the key `github_token`.

<br>

### `GROQ_API_KEY` — Optional

Enables general-purpose AI chat for non-GitHub questions.

Get yours free at [console.groq.com/keys](https://console.groq.com/keys).

> Whether you call it a "GROQ key" or a "Grok key" — use the same value. Stored as `groq_api_key`.

<br>

## 🧭 First Run Walkthrough

```
Step 1 ──► Open the app in your browser
Step 2 ──► Navigate to the "Auth" tab
Step 3 ──► Paste your GitHub token  (+ optional GROQ key)
Step 4 ──► Switch to the "Chat" tab
Step 5 ──► Type any command below and hit Enter
```

<br>

## 💬 Example Commands

Speak naturally. The agent understands intent.

```
┌─────────────────────────────────────────────────────────────┐
│  PROFILE & REPOS                                            │
│                                                             │
│  → "How many repositories do I have?"                      │
│  → "Show my profile"                                        │
│  → "List my 3 most recently created repositories"          │
│  → "Show repo AnubhavChaturvedi-GitHub/github-agent"        │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│  ISSUES & BRANCHES                                          │
│                                                             │
│  → "List issues on AnubhavChaturvedi-GitHub/github-agent"  │
│  → "Show branches on AnubhavChaturvedi-GitHub/github-agent"│
│                                                             │
├─────────────────────────────────────────────────────────────┤
│  README WORKFLOWS                                           │
│                                                             │
│  → "Add this README to AnubhavChaturvedi-GitHub/github-agent"│
│  → "Add this README to my profile"                         │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│  DANGER ZONE                                                │
│                                                             │
│  → "Delete repo AnubhavChaturvedi-GitHub/sandbox-repo"     │
└─────────────────────────────────────────────────────────────┘
```

<br>

## 🏗️ Architecture Overview

```
┌──────────────────────────────────────────────────────────────┐
│                        BROWSER                               │
│                                                              │
│   ┌──────────┐    ┌───────────────┐    ┌─────────────────┐  │
│   │   Chat   │───►│  Agent Core   │───►│   GitHub REST   │  │
│   │   UI     │    │  (Intent +    │    │      API        │  │
│   │          │    │   Dispatch)   │    │   (Live Data)   │  │
│   └──────────┘    └───────┬───────┘    └─────────────────┘  │
│                           │                                  │
│                    ┌──────▼──────┐                           │
│                    │  GROQ LLM   │  ← optional               │
│                    │  (General   │                           │
│                    │   Chat)     │                           │
│                    └─────────────┘                           │
│                                                              │
│   Session Memory: browser storage  |  TTL: 24 hours         │
└──────────────────────────────────────────────────────────────┘
```

**Key design principles:**
- 🚫 No backend server or database
- 🔒 Credentials stored only in your browser's local storage
- 🌐 All GitHub operations hit the live GitHub REST API directly
- ⏱ Session memory auto-prunes after 24 hours

<br>

## 📁 Project Structure

```
github-agent/
├── 📂 src/
│   ├── 📂 components/       # UI components (Chat, Auth, etc.)
│   ├── 📂 lib/              # GitHub API wrappers & agent logic
│   └── 📂 hooks/            # Session memory & state hooks
├── 📄 index.html
├── 📄 vite.config.js
├── 📄 package.json
└── 📄 README.md
```

<br>

## 🔐 Security & Privacy

| Concern | How It's Handled |
|:---|:---|
| Token storage | Browser `localStorage` — never sent to any third-party server |
| API calls | Direct browser → GitHub API — no proxy, no relay |
| Session data | Auto-deleted after 24 hours |
| GROQ calls | Only triggered for non-GitHub queries, key stays in browser |

> ⚠️ As with any browser app, avoid using this on shared or public computers with sensitive tokens.

<br>

## 🤝 Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you'd like to change.

```bash
# Fork → Clone → Branch → Code → PR
git checkout -b feature/your-awesome-feature
git commit -m "feat: add something brilliant"
git push origin feature/your-awesome-feature
```

<br>

## 📜 License

Distributed under the **MIT License**. See [`LICENSE`](./LICENSE) for details.

<br>

---

<div align="center">

Built with 🖤 by [**AnubhavChaturvedi**](https://github.com/AnubhavChaturvedi-GitHub)

*If this project saved you time, consider dropping a ⭐ — it helps more than you think.*

</div>
