<picture>
  <source media="(min-width: 640px) and (prefers-color-scheme: dark)" srcset=".github/readme/banner-dark.svg">
  <source media="(min-width: 640px) and (prefers-color-scheme: light)" srcset=".github/readme/banner-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/banner-dark-phone.svg">
  <source media="(prefers-color-scheme: light)" srcset=".github/readme/banner-light-phone.svg">
  <img alt="GitHub Agent: Type it, GitHub does it. A chat page for your GitHub account. Make repositories, open issues, push files." src=".github/readme/banner-light.svg" width="100%">
</picture>

<img alt="React 19" src=".github/readme/pill-react-19.svg" height="26"> <img alt="Runs in your browser" src=".github/readme/pill-runs-in-your-browser.svg" height="26"> <img alt="No server" src=".github/readme/pill-no-server.svg" height="26"> <img alt="Needs a token" src=".github/readme/pill-needs-a-token.svg" height="26">

> [!CAUTION]
> **It can delete a repository without asking you first.** The command rules look for words, so even "don't delete repo demo" is read as "delete demo". Use a token that is **not** allowed to delete, or a test account.

<img alt="A real chat. You write: create new repo called test in my github. It answers: repository created, with the link. You write: create one readme md for this and push. It answers: readme committed" src=".github/readme/chat.webp" width="100%">

## Start

```bash
git clone --depth 1 https://github.com/AnubhavChaturvedi-GitHub/github-agent.git
cd github-agent
npm install && npm run dev
```

Open the address it prints. Paste a GitHub token. For free chat, also paste a [Groq](https://console.groq.com) key.

**A safe token:** on GitHub choose *Fine-grained token*, pick only the repositories you want to try, and leave *Administration* off. Then nothing can be deleted. It also cannot make new repositories, because GitHub puts both under the same permission. The button inside the app asks for a much wider token, so make this one yourself.

## How it works

<picture>
  <source media="(min-width: 640px) and (prefers-color-scheme: dark)" srcset=".github/readme/how-dark.svg">
  <source media="(min-width: 640px) and (prefers-color-scheme: light)" srcset=".github/readme/how-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/how-dark-phone.svg">
  <source media="(prefers-color-scheme: light)" srcset=".github/readme/how-light-phone.svg">
  <img alt="How it works: 1. You type: &quot;create a new repo called test&quot; 2. Word rules: Fixed rules find the command. This part is not AI. 3. GitHub: The page calls the GitHub API with your token. 4. No rule fits?: Then the message goes to a chat model at Groq." src=".github/readme/how-light.svg" width="100%">
</picture>

## What it can do

| Ask for | It does |
|:--|:--|
| "list my repos" | Shows your repositories |
| "create a new repo called test" | Makes it |
| Issues | Lists and opens them |
| Files | Pushes text files you choose |

## Good to know

- The token and the key are saved in the browser, as plain text, on your computer. Use it only on your own computer.
- The token goes to GitHub only. The chat text goes to Groq, and it can contain the names of your repositories.
- Push text files only. Pictures and other binary files arrive broken.
- It does not read your code to answer questions.

## Licence

All rights reserved, see [LICENSE.txt](LICENSE.txt). You can look and learn. Please ask before you copy.

---

<sub>The disc on top is a row of still drawings and one line of CSS. <a href="https://github.com/AnubhavChaturvedi-GitHub">See how it moves</a>. Made by Anubhav Chaturvedi in Bengaluru, India · <a href="https://www.youtube.com/@NetHyTech">YouTube</a> · <a href="https://www.linkedin.com/in/anubhav-chaturvedi-/">LinkedIn</a></sub>
