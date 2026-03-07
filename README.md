# GitHub Agent

Browser-based GitHub assistant for real repository operations, README workflows, and guided upload/push flows.

## Demo Video

<video src="./Demo%20Video.mp4" controls width="100%"></video>

If the embedded player does not load in your viewer, use this direct file link: [Demo Video](./Demo%20Video.mp4).

## What This App Does

- Live GitHub profile lookup and owned repository count
- Repository actions: list, get details, create, update, delete, search
- README actions for repositories and profiles
- Issue actions: list, create, close
- Branch actions: list
- Repository tree and directory counting helpers
- Upload folder/files and push to GitHub with progress
- Optional LLM chat replies via GROQ key
- Browser-only session memory with automatic 24-hour expiry

## Quick Start

```bash
npm install
npm run dev
```

Open the local app URL shown by Vite, then:

1. Go to `Auth`.
2. Add your GitHub token.
3. Optionally add your GROQ API key.
4. Open `Chat` and start with a GitHub command.

## Token Setup

### GitHub token (required)

Use a GitHub Personal Access Token (classic) with:

- `repo`
- `read:user`
- `user:email`
- `workflow`

The app stores it in browser storage under `github_token`.

### GROQ key (optional)

Add from [console.groq.com/keys](https://console.groq.com/keys).

Used for general non-GitHub chat responses. If you call it a "Grok key", use the same value here. Stored as `groq_api_key`.

## Example Commands

- `How many repositories do I have?`
- `My profile`
- `List 3 most recently created repositories`
- `Show repo AnubhavChaturvedi-GitHub/github-agent`
- `List issues on AnubhavChaturvedi-GitHub/github-agent`
- `Show branches on AnubhavChaturvedi-GitHub/github-agent`
- `Add this README to AnubhavChaturvedi-GitHub/github-agent`
- `Add this README to my profile`
- `Delete repo AnubhavChaturvedi-GitHub/sandbox-repo`

## Notes

- No server database is used for chat sessions.
- Sessions are persisted in browser storage and pruned after 24 hours.
- GitHub operations run against live GitHub API responses.
