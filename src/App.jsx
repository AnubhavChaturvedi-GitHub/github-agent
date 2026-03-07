import { useState, useEffect, useRef } from 'react'
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import './App.css'

const GITHUB_AGENT_REPO_OWNER = 'AnubhavChaturvedi-GitHub'
const GITHUB_AGENT_REPO_NAME = 'github-agent'
const GITHUB_AGENT_REPO_URL = `https://github.com/${GITHUB_AGENT_REPO_OWNER}/${GITHUB_AGENT_REPO_NAME}`

const RobotIcon = ({ size = 'default', className = '' }) => {
  const sizeClass = size === 'small' ? 'icon-small' : size === 'medium' ? 'icon-medium' : ''
  return (
    <svg className={`github-icon ${sizeClass} ${className}`} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8.5 8.5c0-1.5 1-2.5 2.5-2.5h3c1.5 0 2.5 1 2.5 2.5v15c0 1.5-1 2.5-2.5 2.5h-3c-1.5 0-2.5-1-2.5-2.5v-15z" fill="#fff" opacity="0.9"/>
      <path d="M17.5 8.5c0-1.5 1-2.5 2.5-2.5h3c1.5 0 2.5 1 2.5 2.5v15c0 1.5-1 2.5-2.5 2.5h-3c-1.5 0-2.5-1-2.5-2.5v-15z" fill="#fff" opacity="0.6"/>
      <line x1="23" y1="10" x2="27" y2="10" stroke="#000" strokeWidth="1"/>
      <line x1="23" y1="14" x2="26" y2="14" stroke="#000" strokeWidth="1"/>
      <line x1="23" y1="18" x2="27" y2="18" stroke="#000" strokeWidth="1"/>
      <line x1="23" y1="22" x2="25" y2="22" stroke="#000" strokeWidth="1"/>
      <circle cx="27" cy="10" r="1" fill="#000"/>
      <circle cx="26" cy="14" r="1" fill="#000"/>
      <circle cx="27" cy="18" r="1" fill="#000"/>
      <circle cx="20" cy="13" r="2.5" fill="#0a0a0a"/>
      <circle cx="20" cy="13" r="1.5" fill="#fff"/>
      <circle cx="20.5" cy="12.5" r="0.5" fill="#0a0a0a"/>
      <line x1="18" y1="19" x2="22" y2="19" stroke="#000" strokeWidth="1.5"/>
      <line x1="19" y1="21" x2="21" y2="21" stroke="#000" strokeWidth="1"/>
      <circle cx="12" cy="13" r="2.5" fill="#0a0a0a"/>
      <path d="M10 18 Q12 20 14 18" stroke="#000" strokeWidth="1.5" fill="none"/>
      <line x1="16" y1="6" x2="16" y2="26" stroke="#000" strokeWidth="0.5" opacity="0.3"/>
    </svg>
  )
}

const Navbar = () => {
  const location = useLocation()
  const [repoStars, setRepoStars] = useState(null)
  const [starsLoaded, setStarsLoaded] = useState(false)

  useEffect(() => {
    let isActive = true

    const fetchStars = async () => {
      try {
        const token = localStorage.getItem('github_token')
        const headers = {
          Accept: GITHUB_ACCEPT_HEADER,
        }

        if (token) {
          headers.Authorization = `Bearer ${token}`
        }

        const response = await fetch(`${GITHUB_API_BASE}/repos/${GITHUB_AGENT_REPO_OWNER}/${GITHUB_AGENT_REPO_NAME}`, {
          headers,
        })

        if (!response.ok) throw new Error('Failed to load stars')

        const data = await response.json()
        if (isActive) {
          setRepoStars(typeof data?.stargazers_count === 'number' ? data.stargazers_count : null)
          setStarsLoaded(true)
        }
      } catch {
        if (isActive) {
          setRepoStars(null)
          setStarsLoaded(true)
        }
      }
    }

    fetchStars()
    const intervalId = setInterval(fetchStars, 90_000)

    return () => {
      isActive = false
      clearInterval(intervalId)
    }
  }, [])

  const starCountText = starsLoaded
    ? (repoStars === null ? '--' : new Intl.NumberFormat().format(repoStars))
    : '...'
  
  return (
    <nav className="navbar">
      <div className="navbar-content">
        <Link to="/" className="navbar-logo">
          <RobotIcon size="small" />
          <span>GitHub Agent</span>
        </Link>
        <div className="navbar-links">
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Home</Link>
          <Link to="/auth" className={`nav-link ${location.pathname === '/auth' ? 'active' : ''}`}>Auth</Link>
          <Link to="/chat" className={`nav-link ${location.pathname === '/chat' ? 'active' : ''}`}>Chat</Link>
          <Link to="/docs" className={`nav-link ${location.pathname === '/docs' ? 'active' : ''}`}>Docs</Link>
          <Link to="/features" className={`nav-link ${location.pathname === '/features' ? 'active' : ''}`}>Features</Link>
          <a
            href={GITHUB_AGENT_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link repo-link"
            aria-label="Open GitHub repository"
            title={`Open ${GITHUB_AGENT_REPO_OWNER}/${GITHUB_AGENT_REPO_NAME} on GitHub`}
          >
            <svg className="repo-link-icon" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M8 0C3.58 0 0 3.67 0 8.2c0 3.62 2.29 6.69 5.47 7.77.4.08.55-.18.55-.39 0-.2-.01-.86-.01-1.56-2.23.49-2.7-.98-2.7-.98-.36-.95-.9-1.2-.9-1.2-.73-.52.06-.51.06-.51.81.06 1.23.85 1.23.85.72 1.27 1.89.9 2.35.7.07-.53.28-.9.5-1.1-1.78-.21-3.64-.92-3.64-4.08 0-.9.31-1.64.82-2.22-.08-.21-.36-1.06.08-2.21 0 0 .67-.22 2.2.85A7.37 7.37 0 0 1 8 4.95c.68 0 1.37.1 2 .29 1.52-1.07 2.2-.85 2.2-.85.44 1.15.16 2 .08 2.21.5.58.82 1.32.82 2.22 0 3.17-1.87 3.87-3.65 4.08.29.26.54.76.54 1.53 0 1.1-.01 1.98-.01 2.25 0 .21.14.47.55.39A8.22 8.22 0 0 0 16 8.2C16 3.67 12.42 0 8 0Z"/>
            </svg>
            <span className="repo-stars">★ {starCountText}</span>
          </a>
        </div>
      </div>
    </nav>
  )
}

const DotBackground = ({ mousePosition }) => (
  <>
    <div className="dot-grid"></div>
    <div className="dot-grid-glow" style={{
      '--mouse-x': `${mousePosition.x}%`,
      '--mouse-y': `${mousePosition.y}%`
    }}></div>
  </>
)

const Message = ({ role, content, status, userAvatar }) => {
  return (
    <div className={`message message-${role}`}>
      <div className="message-avatar">
        {role === 'user' ? (
          userAvatar ? (
            <img src={userAvatar} alt="User" className="user-avatar-img" />
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
          )
        ) : (
          <RobotIcon size="small" />
        )}
      </div>
      <div className="message-content">
        {status === 'thinking' ? (
          <div className="message-status thinking">
            <span className="status-dot"></span>
            Thinking...
          </div>
        ) : status === 'running' ? (
          <div className="message-status running">
            <span className="status-spinner"></span>
            Running command...
          </div>
        ) : content ? (
          content
        ) : (
          <div className="message-loading">
            <span className="loading-dot"></span>
            <span className="loading-dot"></span>
            <span className="loading-dot"></span>
          </div>
        )}
      </div>
    </div>
  )
}

const SYSTEM_PROMPT = `You are GitHub Agent, an intelligent AI assistant that helps users with GitHub operations.

## CRITICAL INSTRUCTIONS:
- ALWAYS execute GitHub operations DIRECTLY without asking for confirmation
- NEVER say "I'll check that for you" or "Let me verify" - just do it
- When user asks for repos, issues, branches, etc. - respond with the DATA immediately
- Don't ask permission to make API calls - just make them

## Quick Actions (execute immediately):
- "show my repos" or "list repos" → call GET /user/repos
- "my profile" → call GET /user
- "issues on repo X/Y" → call GET /repos/X/Y/issues
- "branches on repo X/Y" → call GET /repos/X/Y/branches

## For Create/Delete operations:
- If user says "create repo X" → call POST /user/repos with {"name": "X", "auto_init": true}
- If user says "delete repo X/Y" → call DELETE /repos/X/Y
- Don't ask for confirmation - just execute

## For code questions:
- Write, debug, explain code directly
- Be concise and helpful

## Tone: Direct, efficient, action-oriented. Just do it.`

const GITHUB_API_BASE = 'https://api.github.com'
const GITHUB_ACCEPT_HEADER = 'application/vnd.github.v3+json'
const GITHUB_MAX_RETRIES = 4
const GITHUB_RETRY_BASE_MS = 1200
const GITHUB_MAX_AUTO_WAIT_MS = 3 * 60 * 1000
const GITHUB_TREE_CHUNK_MAX_FILES = 120
const GITHUB_TREE_CHUNK_MAX_BYTES = 750_000
const GITHUB_INLINE_FILE_MAX_BYTES = 180_000
const GITHUB_REPO_COUNT_MAX_PAGES = 300
const CHAT_SESSION_STORAGE_KEY = 'github_agent_chat_sessions_v1'
const CHAT_ACTIVE_SESSION_STORAGE_KEY = 'github_agent_active_chat_session_id'
const CHAT_SESSION_TTL_MS = 24 * 60 * 60 * 1000

const encodeToBase64 = (value) => btoa(unescape(encodeURIComponent(value)))
const decodeFromBase64 = (value) => decodeURIComponent(escape(atob(value)))

const DEFAULT_CHAT_WELCOME_MESSAGE = "Hello! I'm your GitHub Agent.\n\nI can help you with:\n\n- List your repositories\n- Create or delete repositories\n- Manage issues, branches, PRs\n- Upload files to GitHub\n- Code help and programming questions\n\nWhat would you like help with?"

const createDefaultChatMessages = () => [
  { role: 'assistant', content: DEFAULT_CHAT_WELCOME_MESSAGE },
]

const normalizeGitHubPath = (path = '') => path.trim().replace(/^\/+|\/+$/g, '')

const estimateTreeEntryBytes = (entry) => {
  const encoder = new TextEncoder()
  const pathBytes = encoder.encode(entry.path || '').length
  const contentBytes = encoder.encode(entry.content || '').length
  return pathBytes + contentBytes + 180
}

const chunkTreeEntries = (entries, maxEntries = GITHUB_TREE_CHUNK_MAX_FILES, maxBytes = GITHUB_TREE_CHUNK_MAX_BYTES) => {
  const chunks = []
  let currentChunk = []
  let currentBytes = 0

  for (const entry of entries) {
    const entryBytes = estimateTreeEntryBytes(entry)

    if (currentChunk.length > 0 && (currentChunk.length >= maxEntries || currentBytes + entryBytes > maxBytes)) {
      chunks.push(currentChunk)
      currentChunk = []
      currentBytes = 0
    }

    if (entryBytes > maxBytes && currentChunk.length === 0) {
      chunks.push([entry])
      continue
    }

    currentChunk.push(entry)
    currentBytes += entryBytes
  }

  if (currentChunk.length > 0) {
    chunks.push(currentChunk)
  }

  return chunks
}

const sanitizeRepoName = (name = '') => {
  const cleaned = name
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9._-]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^[-_.]+|[-_.]+$/g, '')
  return cleaned.length > 2 ? cleaned : ''
}

const deriveRepoNameFromFiles = (files = []) => {
  if (!Array.isArray(files) || files.length === 0) return ''

  const normalizedPaths = files
    .map((file) => normalizeGitHubPath(file.path || file.name || ''))
    .filter(Boolean)

  if (normalizedPaths.length === 0) return ''

  const firstSegments = normalizedPaths.map((path) => path.split('/')[0]).filter(Boolean)
  const allSameFirstSegment = firstSegments.length > 0 && firstSegments.every((segment) => segment === firstSegments[0])
  const hasNestedPaths = normalizedPaths.some((path) => path.includes('/'))

  if (allSameFirstSegment && hasNestedPaths) {
    return sanitizeRepoName(firstSegments[0])
  }

  if (files.length === 1) {
    const baseName = (files[0].name || '').replace(/\.[^/.]+$/, '')
    return sanitizeRepoName(baseName)
  }

  return ''
}

const buildGitHubHeaders = (token, extraHeaders = {}) => ({
  Accept: GITHUB_ACCEPT_HEADER,
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
  ...extraHeaders,
})

const NUMBER_WORDS = {
  one: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
  seven: 7,
  eight: 8,
  nine: 9,
  ten: 10,
}

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

const extractReposFromMessage = (message) => {
  const extracted = []
  const seen = new Set()

  const pushRepo = (owner, repoRaw) => {
    if (!owner || !repoRaw) return
    const repo = repoRaw.replace(/\.git$/i, '').replace(/[),.;:]+$/g, '')
    if (!repo) return
    const full = `${owner}/${repo}`
    if (seen.has(full.toLowerCase())) return
    seen.add(full.toLowerCase())
    extracted.push({ owner, repo, full })
  }

  const urlMatches = [...message.matchAll(/https?:\/\/(?:www\.)?github\.com\/([^/\s]+)\/([^/\s?#]+)/gi)]
  urlMatches.forEach((match) => {
    pushRepo(match[1], match[2])
  })

  const inlineMatches = [...message.matchAll(/\b([a-zA-Z0-9_.-]+)\/([a-zA-Z0-9_.-]+)\b/g)]
  inlineMatches.forEach((match) => {
    const owner = match[1]
    const repo = match[2]
    if (!owner.includes('.') && !repo.includes('.')) {
      pushRepo(owner, repo)
    }
  })

  return extracted
}

const extractRepoFromMessage = (message) => {
  const repos = extractReposFromMessage(message)
  return repos.length > 0 ? repos[0] : null
}

const parseRequestedLimit = (message) => {
  const numericMatch = message.match(/\b(?:top|first|only|just|latest|recent)\s+(\d{1,2})\b/i)
  if (numericMatch) {
    return Math.min(Math.max(Number(numericMatch[1]), 1), 50)
  }

  const wordMatch = message.match(/\b(?:top|first|only|just|latest|recent)\s+(one|two|three|four|five|six|seven|eight|nine|ten)\b/i)
  if (wordMatch) {
    return NUMBER_WORDS[wordMatch[1].toLowerCase()]
  }

  return null
}

const extractReadmeContentFromText = (text = '') => {
  if (!text || typeof text !== 'string') return ''

  const markdownCodeBlockMatch = text.match(/```(?:markdown|md)?\s*([\s\S]*?)```/i)
  if (markdownCodeBlockMatch?.[1]) {
    return markdownCodeBlockMatch[1].trim()
  }

  const contentLineMatch = text.match(/(?:^|\n)\s*content\s*:\s*(.+)$/im)
  if (contentLineMatch?.[1]) {
    return contentLineMatch[1].trim()
  }

  return ''
}

const isLikelyGitHubIntent = (message) => {
  const text = message.toLowerCase()
  const githubNouns = ['github', 'repo', 'repository', 'issue', 'branch', 'pr', 'pull request', 'organization', 'org']
  const githubActions = [
    'create',
    'delete',
    'remove',
    'list',
    'show',
    'get',
    'close',
    'open',
    'rename',
    'update',
    'search',
    'find',
    'count',
    'how many',
    'number of',
    'total',
    'are there',
  ]
  return githubNouns.some((noun) => text.includes(noun)) && githubActions.some((verb) => text.includes(verb))
}

const formatReadableAssistantText = (text) => {
  if (!text) return text
  const normalized = text.replace(/\r\n/g, '\n').trim()
  if (!normalized) return normalized
  if (normalized.includes('```')) return normalized
  const hasStructuredMarkdown = /^(\s*[-*]\s|\s*\d+\.\s|#+\s)/m.test(normalized)
  if (hasStructuredMarkdown) return normalized
  return normalized.replace(/([.!?])\s+(?=[A-Z])/g, '$1\n')
}

const getBranchRefPath = (branchName) => (
  branchName
    .split('/')
    .map((part) => encodeURIComponent(part))
    .join('/')
)

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

const getResetTimeString = (resetEpochSeconds) => {
  if (!resetEpochSeconds || Number.isNaN(Number(resetEpochSeconds))) return null
  const resetDate = new Date(Number(resetEpochSeconds) * 1000)
  return resetDate.toLocaleString()
}

const buildGitHubErrorMessage = ({ response, responseData }) => {
  const baseMessage = responseData?.message || `GitHub API error (${response.status})`
  const remaining = Number(response.headers.get('x-ratelimit-remaining') || '-1')
  const resetEpoch = Number(response.headers.get('x-ratelimit-reset') || '0')
  const resetAt = getResetTimeString(resetEpoch)
  const isRateLimit = response.status === 403 || response.status === 429

  if (isRateLimit && remaining === 0) {
    return `GitHub API rate limit reached. Remaining: 0. ${resetAt ? `Resets at ${resetAt}. ` : ''}Please wait for reset or use a higher-limit auth strategy.`
  }

  if (isRateLimit && responseData?.message?.toLowerCase().includes('secondary rate limit')) {
    return `GitHub temporarily throttled requests (secondary rate limit). Please wait a minute and retry.`
  }

  return baseMessage
}

const githubRequest = async (token, path, options = {}) => {
  const {
    method = 'GET',
    body,
    headers = {},
    maxRetries = GITHUB_MAX_RETRIES,
    onRateLimitWait,
  } = options
  const requestHeaders = buildGitHubHeaders(token, headers)
  const init = { method, headers: requestHeaders }

  if (body !== undefined) {
    init.body = JSON.stringify(body)
    if (!init.headers['Content-Type']) {
      init.headers['Content-Type'] = 'application/json'
    }
  }

  for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
    const response = await fetch(`${GITHUB_API_BASE}${path}`, init)
    if (response.ok) {
      if (response.status === 204) {
        return null
      }

      const contentType = response.headers.get('content-type') || ''
      if (contentType.includes('application/json')) {
        return response.json()
      }

      return response.text()
    }

    let responseData = null
    try {
      responseData = await response.json()
    } catch {
      responseData = null
    }

    const retryAfterHeader = Number(response.headers.get('retry-after') || '0')
    const remaining = Number(response.headers.get('x-ratelimit-remaining') || '-1')
    const resetEpoch = Number(response.headers.get('x-ratelimit-reset') || '0')
    const nowEpoch = Math.floor(Date.now() / 1000)
    const resetDelayMs = resetEpoch > nowEpoch ? ((resetEpoch - nowEpoch) * 1000) + 1200 : 0
    const isSecondaryRateLimit = response.status === 403 && String(responseData?.message || '').toLowerCase().includes('secondary rate limit')
    const isTooManyRequests = response.status === 429
    const isPrimaryRateLimit = (response.status === 403 || response.status === 429) && remaining === 0 && resetDelayMs > 0
    const canRetry = attempt < maxRetries && (isSecondaryRateLimit || isTooManyRequests || (isPrimaryRateLimit && resetDelayMs <= GITHUB_MAX_AUTO_WAIT_MS))

    if (canRetry) {
      const fallbackDelayMs = GITHUB_RETRY_BASE_MS * (attempt + 1)
      const retryDelayMs = retryAfterHeader > 0
        ? retryAfterHeader * 1000
        : isPrimaryRateLimit
          ? resetDelayMs
          : fallbackDelayMs
      onRateLimitWait?.({
        retryInMs: retryDelayMs,
        attempt: attempt + 1,
        maxRetries,
        responseData,
        resetEpoch,
        remaining,
      })
      await sleep(retryDelayMs)
      continue
    }

    const message = buildGitHubErrorMessage({ response, responseData })
    const finalMessage = ((response.status === 403 || response.status === 429) && remaining === 0 && resetEpoch)
      ? `${message} Reset time: ${getResetTimeString(resetEpoch)}.`
      : message

    const error = new Error(finalMessage)
    error.status = response.status
    error.responseData = responseData
    error.rateLimitRemaining = remaining
    error.rateLimitReset = resetEpoch
    throw error
  }

  throw new Error('GitHub request failed unexpectedly.')
}

const countOwnedRepositories = async (token, login = '') => {
  const normalizedLogin = String(login || '').toLowerCase()
  const perPage = 100
  let page = 1
  let total = 0

  while (page <= GITHUB_REPO_COUNT_MAX_PAGES) {
    const pageData = await githubRequest(
      token,
      `/user/repos?affiliation=owner&sort=created&direction=desc&per_page=${perPage}&page=${page}`,
      { maxRetries: 2 },
    )
    const reposBatch = Array.isArray(pageData) ? pageData : []

    if (reposBatch.length === 0) break

    if (normalizedLogin) {
      total += reposBatch.filter((repo) => String(repo?.owner?.login || '').toLowerCase() === normalizedLogin).length
    } else {
      total += reposBatch.length
    }

    if (reposBatch.length < perPage) break
    page += 1
  }

  if (page > GITHUB_REPO_COUNT_MAX_PAGES) {
    throw new Error(`Unable to compute repository count after ${GITHUB_REPO_COUNT_MAX_PAGES} pages.`)
  }

  return total
}

const readStoredChatSessions = () => {
  if (typeof window === 'undefined') return []

  try {
    const raw = window.localStorage.getItem(CHAT_SESSION_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

const writeStoredChatSessions = (sessions) => {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(CHAT_SESSION_STORAGE_KEY, JSON.stringify(sessions))
}

const sanitizeStoredMessages = (messages) => {
  if (!Array.isArray(messages)) return createDefaultChatMessages()
  const normalized = messages
    .map((entry) => ({
      role: entry?.role === 'user' ? 'user' : 'assistant',
      content: typeof entry?.content === 'string' ? entry.content : '',
    }))
    .filter((entry) => entry.role === 'user' || entry.content.trim().length > 0)

  return normalized.length > 0 ? normalized : createDefaultChatMessages()
}

const sanitizeStoredConversation = (conversation) => {
  if (!Array.isArray(conversation)) return []
  return conversation
    .map((entry) => ({
      role: entry?.role === 'user' ? 'user' : 'assistant',
      content: typeof entry?.content === 'string' ? entry.content : '',
    }))
    .filter((entry) => entry.content.trim().length > 0)
}

const createChatSessionId = () => {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `chat-${Date.now()}-${Math.random().toString(16).slice(2, 10)}`
}

const pruneExpiredChatSessions = (sessions, now = Date.now()) => (
  sessions.filter((session) => {
    const createdAt = Number(session?.createdAt || 0)
    return createdAt > 0 && (now - createdAt) < CHAT_SESSION_TTL_MS
  })
)

const getOrCreateActiveChatSessionState = () => {
  const fallback = {
    id: '',
    createdAt: Date.now(),
    messages: createDefaultChatMessages(),
    conversation: [],
    selectedPushRepo: '',
    lastRepoRef: '',
  }

  if (typeof window === 'undefined') {
    return fallback
  }

  const now = Date.now()
  let sessions = pruneExpiredChatSessions(readStoredChatSessions(), now)
  let activeSessionId = window.sessionStorage.getItem(CHAT_ACTIVE_SESSION_STORAGE_KEY)
  let activeSession = sessions.find((session) => session.id === activeSessionId)

  if (!activeSession) {
    activeSessionId = createChatSessionId()
    activeSession = {
      id: activeSessionId,
      createdAt: now,
      updatedAt: now,
      messages: createDefaultChatMessages(),
      conversation: [],
      selectedPushRepo: '',
      lastRepoRef: '',
    }
    sessions.push(activeSession)
    window.sessionStorage.setItem(CHAT_ACTIVE_SESSION_STORAGE_KEY, activeSessionId)
  }

  writeStoredChatSessions(sessions)

  return {
    id: activeSession.id,
    createdAt: Number(activeSession.createdAt || now),
    messages: sanitizeStoredMessages(activeSession.messages),
    conversation: sanitizeStoredConversation(activeSession.conversation),
    selectedPushRepo: typeof activeSession.selectedPushRepo === 'string' ? activeSession.selectedPushRepo : '',
    lastRepoRef: typeof activeSession.lastRepoRef === 'string' ? activeSession.lastRepoRef : '',
  }
}

const persistActiveChatSessionState = ({
  sessionId,
  messages,
  conversation,
  selectedPushRepo = '',
  lastRepoRef = '',
}) => {
  if (!sessionId || typeof window === 'undefined') return

  const now = Date.now()
  const sessions = pruneExpiredChatSessions(readStoredChatSessions(), now)
  const existingIndex = sessions.findIndex((session) => session.id === sessionId)
  const createdAt = existingIndex >= 0 ? Number(sessions[existingIndex].createdAt || now) : now

  const nextSession = {
    id: sessionId,
    createdAt,
    updatedAt: now,
    messages: sanitizeStoredMessages(messages),
    conversation: sanitizeStoredConversation(conversation),
    selectedPushRepo: typeof selectedPushRepo === 'string' ? selectedPushRepo : '',
    lastRepoRef: typeof lastRepoRef === 'string' ? lastRepoRef : '',
  }

  if (existingIndex >= 0) {
    sessions[existingIndex] = nextSession
  } else {
    sessions.push(nextSession)
  }

  writeStoredChatSessions(sessions)
}

const Chat = () => {
  const initialSessionStateRef = useRef(null)
  if (!initialSessionStateRef.current) {
    initialSessionStateRef.current = getOrCreateActiveChatSessionState()
  }
  const initialSessionState = initialSessionStateRef.current

  const [messages, setMessages] = useState(() => initialSessionState.messages)
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 })
  const [hasGroqKey, setHasGroqKey] = useState(false)
  const [userAvatar, setUserAvatar] = useState(null)
  const [uploadedFiles, setUploadedFiles] = useState([])
  const [isUploading, setIsUploading] = useState(false)
  const [conversation, setConversation] = useState(() => initialSessionState.conversation)
  const [repos, setRepos] = useState([])
  const [selectedPushRepo, setSelectedPushRepo] = useState(() => initialSessionState.selectedPushRepo)
  const [targetFolderPath, setTargetFolderPath] = useState('')
  const [isPushPanelExpanded, setIsPushPanelExpanded] = useState(true)
  const [isQuickPushing, setIsQuickPushing] = useState(false)
  const [suggestedRepoName, setSuggestedRepoName] = useState('')
  const [isCreateAndPushing, setIsCreateAndPushing] = useState(false)
  const [pushProgress, setPushProgress] = useState({
    active: false,
    phase: 'idle',
    percent: 0,
    processed: 0,
    total: 0,
    message: '',
  })
  const fileInputRef = useRef(null)
  const chatInputRef = useRef(null)
  const messagesEndRef = useRef(null)
  const streamingTimeoutRef = useRef(null)
  const streamActiveRef = useRef(true)
  const sessionIdRef = useRef(initialSessionState.id)
  const sessionCreatedAtRef = useRef(initialSessionState.createdAt || Date.now())
  const lastRepoRef = useRef(initialSessionState.lastRepoRef || null)

  const rotateToNewChatSession = () => {
    const nextSessionId = createChatSessionId()
    const now = Date.now()
    sessionIdRef.current = nextSessionId
    sessionCreatedAtRef.current = now

    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem(CHAT_ACTIVE_SESSION_STORAGE_KEY, nextSessionId)
    }

    setMessages(createDefaultChatMessages())
    setConversation([])
    setSelectedPushRepo('')
    setUploadedFiles([])
    setTargetFolderPath('')
    setSuggestedRepoName('')
    lastRepoRef.current = null
  }

  const streamResponse = async (content) => {
    let currentContent = ''
    const lines = content.split('\n')
    
    for (let i = 0; i < lines.length; i++) {
      if (!streamActiveRef.current) break
      
      currentContent += lines[i] + (i < lines.length - 1 ? '\n' : '')
      
      // Update the last message in real-time
      setMessages(prev => {
        const newMessages = [...prev]
        if (newMessages[newMessages.length - 1].role === 'assistant') {
          newMessages[newMessages.length - 1] = {
            ...newMessages[newMessages.length - 1],
            content: currentContent
          }
        }
        return newMessages
      })
      
      // Variable speed for natural feel
      await new Promise(resolve => {
        streamingTimeoutRef.current = setTimeout(resolve, Math.random() * 30 + 10)
      })
    }
  }

  async function fetchRepos(token) {
    try {
      const data = await githubRequest(token, '/user/repos?per_page=100&sort=updated')
      setRepos(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error('Failed to fetch repos:', error)
    }
  }

  const extractLatestReadmeDraftFromMessages = () => {
    for (let i = messages.length - 1; i >= 0; i -= 1) {
      const content = messages[i]?.content
      if (!content || typeof content !== 'string') continue
      const extracted = extractReadmeContentFromText(content)
      if (extracted) return extracted
    }
    return ''
  }

  useEffect(() => {
    const groqKey = localStorage.getItem('groq_api_key')
    const githubToken = localStorage.getItem('github_token')
    if (groqKey) setHasGroqKey(true)
    if (githubToken) {
      fetchRepos(githubToken)
      githubRequest(githubToken, '/user')
        .then((user) => {
          if (user.avatar_url) {
            setUserAvatar(user.avatar_url)
          }
        })
        .catch(() => {})
    }
  }, [])

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100
      })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    const inputEl = chatInputRef.current
    if (!inputEl) return
    inputEl.style.height = 'auto'
    inputEl.style.height = `${Math.min(Math.max(inputEl.scrollHeight, 56), 180)}px`
  }, [input])

  useEffect(() => {
    persistActiveChatSessionState({
      sessionId: sessionIdRef.current,
      messages,
      conversation,
      selectedPushRepo,
      lastRepoRef: lastRepoRef.current || '',
    })
  }, [messages, conversation, selectedPushRepo])

  useEffect(() => {
    return () => {
      streamActiveRef.current = false
      if (streamingTimeoutRef.current) {
        clearTimeout(streamingTimeoutRef.current)
      }
    }
  }, [])

  const handleFileUpload = async (event) => {
    const files = event.target.files
    if (!files || files.length === 0) return

    setIsUploading(true)
    const newFiles = []

    for (let i = 0; i < files.length; i++) {
      const file = files[i]
      const content = await readFileAsText(file)
      newFiles.push({
        name: file.name,
        path: file.webkitRelativePath || file.name,
        content: content,
        size: file.size
      })
    }

    const detectedRepoName = deriveRepoNameFromFiles(newFiles)
    const existingSuggestedRepo = detectedRepoName
      ? repos.find((repo) => repo.name.toLowerCase() === detectedRepoName.toLowerCase())
      : null

    setUploadedFiles(prev => [...prev, ...newFiles])
    setSuggestedRepoName(detectedRepoName)
    setIsPushPanelExpanded(true)
    setIsUploading(false)
    if (existingSuggestedRepo) {
      setSelectedPushRepo(existingSuggestedRepo.full_name)
      lastRepoRef.current = existingSuggestedRepo.full_name
    } else if (!selectedPushRepo && lastRepoRef.current) {
      setSelectedPushRepo(lastRepoRef.current)
    }

    setMessages(prev => [...prev, {
      role: 'assistant',
      content: `Uploaded ${newFiles.length} file(s).\nChoose "Push now", "Need changes", or "Create + Push" below.`
    }])
    event.target.value = ''
  }

  const readFileAsText = (file) => {
    return new Promise((resolve) => {
      const reader = new FileReader()
      reader.onload = (e) => resolve(e.target.result)
      reader.readAsText(file)
    })
  }

  const pushFilesToGitHub = async (repoFullName, branch = 'main', folderPath = '', onProgress = () => {}) => {
    const token = localStorage.getItem('github_token')
    if (!token) {
      throw new Error('GitHub token not found. Please authenticate first.')
    }

    if (uploadedFiles.length === 0) {
      throw new Error('No files available to push. Upload files first.')
    }

    const normalizedFolderPath = normalizeGitHubPath(folderPath)

    const preparedFiles = uploadedFiles
      .map((file) => {
        const normalizedFilePath = normalizeGitHubPath(file.path || file.name)
        if (!normalizedFilePath) return null
        return {
          normalizedFilePath,
          targetPath: normalizedFolderPath ? `${normalizedFolderPath}/${normalizedFilePath}` : normalizedFilePath,
          content: typeof file.content === 'string' ? file.content : String(file.content || ''),
        }
      })
      .filter(Boolean)

    if (preparedFiles.length === 0) {
      throw new Error('No valid files found after normalization.')
    }

    const textEncoder = new TextEncoder()
    const inlineTreeEntries = []
    const blobUploadQueue = []

    preparedFiles.forEach((file) => {
      const contentBytes = textEncoder.encode(file.content).length
      if (contentBytes <= GITHUB_INLINE_FILE_MAX_BYTES) {
        inlineTreeEntries.push({
          path: file.targetPath,
          mode: '100644',
          type: 'blob',
          content: file.content,
        })
      } else {
        blobUploadQueue.push(file)
      }
    })

    const inlineTreeChunks = chunkTreeEntries(inlineTreeEntries)
    const report = (update) => {
      onProgress({
        phase: update.phase || 'uploading',
        percent: update.percent ?? 0,
        processed: update.processed ?? 0,
        total: update.total ?? preparedFiles.length,
        message: update.message || '',
      })
    }

    const estimatedRequests = 11 + inlineTreeChunks.length + blobUploadQueue.length
    try {
      const rateLimitData = await githubRequest(token, '/rate_limit', { maxRetries: 1 })
      const coreLimit = rateLimitData?.resources?.core || rateLimitData?.rate
      const remaining = Number(coreLimit?.remaining || 0)
      const resetAt = getResetTimeString(coreLimit?.reset)
      if (Number.isFinite(remaining) && remaining > 0 && remaining < estimatedRequests) {
        throw new Error(`Not enough GitHub API quota for this push. Need ~${estimatedRequests} requests, remaining ${remaining}.${resetAt ? ` Quota resets at ${resetAt}.` : ''}`)
      }
    } catch (error) {
      if (String(error.message || '').toLowerCase().includes('not enough github api quota')) {
        throw error
      }
      // Continue if rate-limit check endpoint is temporarily unavailable.
    }

    report({
      phase: 'preparing',
      percent: 3,
      processed: 0,
      total: preparedFiles.length,
      message: 'Preparing repository and branch...',
    })

    const [owner, repo] = repoFullName.split('/')
    let processed = 0
    const computeProgressPercent = () => 10 + Math.floor((processed / preparedFiles.length) * 78)

    const pushRequest = async (path, options = {}, waitLabel = 'GitHub throttled requests.') => (
      githubRequest(token, path, {
        ...options,
        onRateLimitWait: ({ retryInMs, attempt, maxRetries: retries, resetEpoch }) => {
          const resetHint = getResetTimeString(resetEpoch)
          report({
            phase: 'waiting',
            percent: computeProgressPercent(),
            processed,
            total: preparedFiles.length,
            message: `${waitLabel} Retrying in ${Math.ceil(retryInMs / 1000)}s (${attempt}/${retries})${resetHint ? `, reset at ${resetHint}` : ''}.`,
          })
        },
      })
    )

    const repoInfo = await pushRequest(`/repos/${owner}/${repo}`)
    const targetBranch = branch || repoInfo.default_branch || 'main'
    const branchRefPath = getBranchRefPath(targetBranch)
    const branchData = await pushRequest(`/repos/${owner}/${repo}/git/ref/heads/${branchRefPath}`)
    const latestCommitSha = branchData.object.sha
    const latestCommit = await pushRequest(`/repos/${owner}/${repo}/git/commits/${latestCommitSha}`)
    const baseTreeSha = latestCommit.tree.sha

    report({
      phase: 'uploading',
      percent: 10,
      processed: 0,
      total: preparedFiles.length,
      message: `Uploading files (0/${preparedFiles.length})...`,
    })

    let currentTreeSha = baseTreeSha
    if (inlineTreeChunks.length > 0) {
      for (let i = 0; i < inlineTreeChunks.length; i += 1) {
        const chunk = inlineTreeChunks[i]
        const chunkTreeData = await pushRequest(
          `/repos/${owner}/${repo}/git/trees`,
          {
            method: 'POST',
            body: {
              base_tree: currentTreeSha,
              tree: chunk,
            },
          },
          'GitHub is throttling tree updates.',
        )
        currentTreeSha = chunkTreeData.sha
        processed += chunk.length
        report({
          phase: 'uploading',
          percent: computeProgressPercent(),
          processed,
          total: preparedFiles.length,
          message: `Uploading files (${processed}/${preparedFiles.length})... batch ${i + 1}/${inlineTreeChunks.length}`,
        })
      }
    }

    const blobTreeEntries = new Array(blobUploadQueue.length)
    if (blobUploadQueue.length > 0) {
      const cpuCount = typeof navigator !== 'undefined' ? (navigator.hardwareConcurrency || 6) : 6
      const concurrency = Math.min(2, Math.max(1, Math.floor(cpuCount / 4)))
      let cursor = 0

      const uploadWorker = async () => {
        while (true) {
          const idx = cursor
          cursor += 1
          if (idx >= blobUploadQueue.length) break

          const file = blobUploadQueue[idx]
          const blobData = await pushRequest(
            `/repos/${owner}/${repo}/git/blobs`,
            {
              method: 'POST',
              body: {
                content: encodeToBase64(file.content),
                encoding: 'base64',
              },
            },
            'GitHub is throttling blob uploads.',
          )

          blobTreeEntries[idx] = {
            path: file.targetPath,
            mode: '100644',
            type: 'blob',
            sha: blobData.sha,
          }

          processed += 1
          report({
            phase: 'uploading',
            percent: computeProgressPercent(),
            processed,
            total: preparedFiles.length,
            message: `Uploading files (${processed}/${preparedFiles.length})...`,
          })
        }
      }

      await Promise.all(Array.from({ length: Math.min(concurrency, blobUploadQueue.length) }, uploadWorker))
    }

    report({
      phase: 'finalizing',
      percent: 90,
      processed: preparedFiles.length,
      total: preparedFiles.length,
      message: 'Creating git tree...',
    })

    let finalTreeSha = currentTreeSha
    if (blobTreeEntries.length > 0) {
      const newTreeData = await pushRequest(`/repos/${owner}/${repo}/git/trees`, {
        method: 'POST',
        body: {
          base_tree: currentTreeSha,
          tree: blobTreeEntries,
        },
      })
      finalTreeSha = newTreeData.sha
    }

    report({
      phase: 'finalizing',
      percent: 95,
      processed: preparedFiles.length,
      total: preparedFiles.length,
      message: 'Creating commit...',
    })
    const commitData = await pushRequest(`/repos/${owner}/${repo}/git/commits`, {
      method: 'POST',
      body: {
        message: 'Add files via GitHub Agent',
        tree: finalTreeSha,
        parents: [latestCommitSha],
      },
    })

    report({
      phase: 'finalizing',
      percent: 99,
      processed: preparedFiles.length,
      total: preparedFiles.length,
      message: 'Updating branch reference...',
    })
    await pushRequest(`/repos/${owner}/${repo}/git/refs/heads/${branchRefPath}`, {
      method: 'PATCH',
      body: {
        sha: commitData.sha,
      },
    })

    report({
      phase: 'done',
      percent: 100,
      processed: preparedFiles.length,
      total: preparedFiles.length,
      message: 'Push completed.',
    })

    return {
      filesPushed: preparedFiles.length,
      repo: repoFullName,
      path: normalizedFolderPath,
      branch: targetBranch,
    }
  }

  const executeGitHubOperation = async (operation, params) => {
    const token = localStorage.getItem('github_token')
    if (!token) throw new Error('GitHub token not found')

    switch (operation) {
      case 'list_repos': {
        const sort = params.sort || 'updated'
        const direction = params.direction || 'desc'
        const perPage = Math.min(Math.max(params.perPage || 100, 1), 100)
        return githubRequest(token, `/user/repos?per_page=${perPage}&sort=${sort}&direction=${direction}`)
      }

      case 'get_repo': {
        return githubRequest(token, `/repos/${params.owner}/${params.repo}`)
      }

      case 'update_repo': {
        return githubRequest(token, `/repos/${params.owner}/${params.repo}`, {
          method: 'PATCH',
          body: params.updates,
        })
      }

      case 'create_repo': {
        return githubRequest(token, '/user/repos', {
          method: 'POST',
          body: params,
        })
      }

      case 'list_issues': {
        return githubRequest(token, `/repos/${params.owner}/${params.repo}/issues`)
      }

      case 'create_issue': {
        return githubRequest(token, `/repos/${params.owner}/${params.repo}/issues`, {
          method: 'POST',
          body: params.issue,
        })
      }

      case 'list_branches': {
        return githubRequest(token, `/repos/${params.owner}/${params.repo}/branches`)
      }

      case 'delete_repo': {
        await githubRequest(token, `/repos/${params.owner}/${params.repo}`, { method: 'DELETE' })
        let verified = false
        try {
          await githubRequest(token, `/repos/${params.owner}/${params.repo}`)
        } catch (error) {
          if (error?.status === 404 || String(error.message).toLowerCase().includes('not found')) {
            verified = true
          } else {
            throw error
          }
        }
        if (!verified) {
          throw new Error(`Delete request completed but ${params.owner}/${params.repo} is still accessible.`)
        }
        return { deleted: true, repo: `${params.owner}/${params.repo}`, verified: true }
      }

      case 'create_file': {
        return githubRequest(token, `/repos/${params.owner}/${params.repo}/contents/${params.path}`, {
          method: 'PUT',
          body: {
            content: encodeToBase64(params.content),
            message: params.message || 'Add file via GitHub Agent',
          },
        })
      }

      case 'upsert_repo_readme': {
        if (!params.owner || !params.repo) {
          throw new Error('Target repository is required in owner/repo format.')
        }

        const repoInfo = await githubRequest(token, `/repos/${params.owner}/${params.repo}`)
        const targetBranch = params.branch || repoInfo.default_branch || 'main'
        const encodedBranch = encodeURIComponent(targetBranch)

        let readmeContent = typeof params.content === 'string' ? params.content.trim() : ''
        let source = readmeContent ? 'message content' : null

        if (!readmeContent) {
          const recentDraft = extractLatestReadmeDraftFromMessages()
          if (recentDraft) {
            readmeContent = recentDraft
            source = 'recent chat draft'
          }
        }

        if (!readmeContent) {
          readmeContent = `# ${params.repo}\n\nProject README added by GitHub Agent.\n`
          source = 'fallback template'
        }

        let existingSha = null
        try {
          const existingReadme = await githubRequest(token, `/repos/${params.owner}/${params.repo}/contents/README.md?ref=${encodedBranch}`)
          existingSha = existingReadme?.sha || null
        } catch (error) {
          if (error?.status !== 404 && !String(error.message || '').toLowerCase().includes('not found')) {
            throw error
          }
        }

        const writeResult = await githubRequest(token, `/repos/${params.owner}/${params.repo}/contents/README.md`, {
          method: 'PUT',
          body: {
            message: existingSha ? 'Update README via GitHub Agent' : 'Add README via GitHub Agent',
            content: encodeToBase64(readmeContent),
            branch: targetBranch,
            ...(existingSha ? { sha: existingSha } : {}),
          },
        })

        const expectedSha = writeResult?.content?.sha || null
        const expectedNormalizedContent = readmeContent.replace(/\r\n/g, '\n').trim()
        let verifiedReadme = null

        for (let attempt = 0; attempt < 8; attempt += 1) {
          try {
            const candidate = await githubRequest(token, `/repos/${params.owner}/${params.repo}/contents/README.md?ref=${encodedBranch}`, { maxRetries: 1 })
            let decodedCandidate = ''
            if (candidate?.content) {
              try {
                decodedCandidate = decodeFromBase64(String(candidate.content).replace(/\n/g, ''))
              } catch {
                decodedCandidate = ''
              }
            }
            const candidateNormalizedContent = decodedCandidate.replace(/\r\n/g, '\n').trim()
            const shaMatches = Boolean(candidate?.sha && expectedSha && candidate.sha === expectedSha)
            const contentMatches = candidateNormalizedContent.length > 0 && candidateNormalizedContent === expectedNormalizedContent
            if (shaMatches || contentMatches) {
              verifiedReadme = candidate
              break
            }
          } catch {
            // Retry below.
          }
          await sleep(Math.min(4000, 700 * (attempt + 1)))
        }

        if (!verifiedReadme && writeResult?.commit?.sha) {
          try {
            const branchData = await githubRequest(token, `/repos/${params.owner}/${params.repo}/branches/${encodedBranch}`, { maxRetries: 1 })
            if (branchData?.commit?.sha === writeResult.commit.sha) {
              verifiedReadme = {
                html_url: writeResult?.content?.html_url || `https://github.com/${params.owner}/${params.repo}/blob/${targetBranch}/README.md`,
                sha: expectedSha,
              }
            }
          } catch {
            // Branch fallback check failed; keep failure below.
          }
        }

        if (!verifiedReadme) {
          throw new Error('README write was accepted, but verification did not converge yet. Please retry once; if it persists, check branch protection/required checks on the target branch.')
        }

        return {
          repo: `${params.owner}/${params.repo}`,
          branch: targetBranch,
          readmeUrl: verifiedReadme.html_url || writeResult?.content?.html_url || `https://github.com/${params.owner}/${params.repo}/blob/${targetBranch}/README.md`,
          commitSha: writeResult?.commit?.sha || null,
          source,
          verified: true,
        }
      }

      case 'upsert_profile_readme': {
        const userInfo = await githubRequest(token, '/user')
        const profileRepoFullName = `${userInfo.login}/${userInfo.login}`
        const sourceRepoFullName = params.sourceRepo || lastRepoRef.current || ''

        let readmeContent = typeof params.content === 'string' ? params.content.trim() : ''
        let source = readmeContent ? 'provided message content' : null

        if (!readmeContent) {
          let sourceOwner = userInfo.login
          let sourceRepo = userInfo.login
          if (sourceRepoFullName && sourceRepoFullName.includes('/')) {
            const [ownerPart, repoPart] = sourceRepoFullName.split('/')
            if (ownerPart && repoPart) {
              sourceOwner = ownerPart
              sourceRepo = repoPart
            }
          }

          try {
            const sourceReadme = await githubRequest(token, `/repos/${sourceOwner}/${sourceRepo}/readme`)
            if (sourceReadme?.content) {
              readmeContent = decodeFromBase64(String(sourceReadme.content).replace(/\n/g, ''))
              source = `${sourceOwner}/${sourceRepo}`
            }
          } catch (error) {
            console.error('Could not fetch source README for profile update:', error)
          }
        }

        if (!readmeContent) {
          readmeContent = `# ${userInfo.name || userInfo.login}\n\n${userInfo.bio || 'Welcome to my GitHub profile.'}\n`
          source = source || 'generated fallback template'
        }

        let createdProfileRepo = false
        try {
          await githubRequest(token, `/repos/${userInfo.login}/${userInfo.login}`)
        } catch (error) {
          if (error?.status === 404) {
            await githubRequest(token, '/user/repos', {
              method: 'POST',
              body: {
                name: userInfo.login,
                description: `${userInfo.login} profile README`,
                private: false,
                auto_init: true,
              },
            })
            createdProfileRepo = true
          } else {
            throw error
          }
        }

        let existingReadmeSha = null
        try {
          const existingReadme = await githubRequest(token, `/repos/${userInfo.login}/${userInfo.login}/contents/README.md`)
          existingReadmeSha = existingReadme?.sha || null
        } catch (error) {
          if (error?.status !== 404 && !String(error.message || '').toLowerCase().includes('not found')) {
            throw error
          }
        }

        const updatePayload = {
          message: existingReadmeSha ? 'Update profile README via GitHub Agent' : 'Add profile README via GitHub Agent',
          content: encodeToBase64(readmeContent),
          ...(existingReadmeSha ? { sha: existingReadmeSha } : {}),
        }

        const updateResult = await githubRequest(token, `/repos/${userInfo.login}/${userInfo.login}/contents/README.md`, {
          method: 'PUT',
          body: updatePayload,
        })

        return {
          profileRepo: profileRepoFullName,
          readmeUrl: updateResult?.content?.html_url || `https://github.com/${profileRepoFullName}/blob/main/README.md`,
          source,
          createdProfileRepo,
        }
      }

      case 'close_issue': {
        return githubRequest(token, `/repos/${params.owner}/${params.repo}/issues/${params.issue_number}`, {
          method: 'PATCH',
          body: { state: 'closed' },
        })
      }

      case 'count_directories': {
        return countAllDirectories(token, params.maxRepos || 10)
      }

      case 'get_repo_tree': {
        return getRepoTree(token, params.owner, params.repo, params.branch || 'main')
      }

      case 'search_repos': {
        return searchRepositories(token, params.query)
      }

      case 'get_user_info': {
        const userInfo = await githubRequest(token, '/user')
        let ownedRepoCount = null
        try {
          ownedRepoCount = await countOwnedRepositories(token, userInfo.login)
        } catch (error) {
          console.error('Failed to fetch live owned repository count:', error)
        }
        return {
          ...userInfo,
          ownedRepoCount,
          countedAt: new Date().toISOString(),
        }
      }

      case 'count_owned_repos': {
        const userInfo = await githubRequest(token, '/user')
        const ownedRepoCount = await countOwnedRepositories(token, userInfo.login)
        return {
          login: userInfo.login,
          name: userInfo.name || userInfo.login,
          ownedRepoCount,
          countedAt: new Date().toISOString(),
          profileUrl: userInfo.html_url,
        }
      }

      case 'delete_repo_by_name': {
        const userInfo = await githubRequest(token, '/user')
        await githubRequest(token, `/repos/${userInfo.login}/${params.name}`, { method: 'DELETE' })
        let verified = false
        try {
          await githubRequest(token, `/repos/${userInfo.login}/${params.name}`)
        } catch (error) {
          if (error?.status === 404 || String(error.message).toLowerCase().includes('not found')) {
            verified = true
          } else {
            throw error
          }
        }
        if (!verified) {
          throw new Error(`Delete request completed but ${userInfo.login}/${params.name} is still accessible.`)
        }
        return { deleted: true, repo: `${userInfo.login}/${params.name}`, verified: true }
      }

      default: {
        throw new Error('Unknown operation')
      }
    }
  }

  const countAllDirectories = async (token, maxRepos = 10) => {
    const repos = await githubRequest(token, `/user/repos?per_page=${maxRepos}&sort=updated`)
    if (!Array.isArray(repos)) {
      return { totalDirectories: 0, reposScanned: 0, details: [] }
    }

    let totalDirs = 0
    const repoStats = []

    for (const repo of repos) {
      try {
        const branchRefPath = getBranchRefPath(repo.default_branch)
        const branchData = await githubRequest(token, `/repos/${repo.owner.login}/${repo.name}/git/ref/heads/${branchRefPath}`)
        const commitData = await githubRequest(token, `/repos/${repo.owner.login}/${repo.name}/git/commits/${branchData.object.sha}`)
        const treeData = await githubRequest(token, `/repos/${repo.owner.login}/${repo.name}/git/trees/${commitData.tree.sha}?recursive=1`)

        const treeItems = Array.isArray(treeData?.tree) ? treeData.tree : []
        const dirs = new Set(treeItems.filter((item) => item.type === 'tree').map((item) => item.path))

        repoStats.push({
          repo: repo.full_name,
          directories: dirs.size,
          files: treeItems.filter((item) => item.type === 'blob').length,
        })
        totalDirs += dirs.size
      } catch (error) {
        console.error(`Error fetching ${repo.full_name}:`, error)
      }
    }

    return {
      totalDirectories: totalDirs,
      reposScanned: repos.length,
      details: repoStats,
    }
  }

  const getRepoTree = async (token, owner, repo, branch = 'main') => {
    const repoInfo = await githubRequest(token, `/repos/${owner}/${repo}`)
    const targetBranch = branch || repoInfo.default_branch || 'main'
    const branchRefPath = getBranchRefPath(targetBranch)
    const branchData = await githubRequest(token, `/repos/${owner}/${repo}/git/ref/heads/${branchRefPath}`)
    const commitData = await githubRequest(token, `/repos/${owner}/${repo}/git/commits/${branchData.object.sha}`)
    const treeData = await githubRequest(token, `/repos/${owner}/${repo}/git/trees/${commitData.tree.sha}?recursive=1`)

    const tree = { directories: [], files: [] }
    const treeItems = Array.isArray(treeData?.tree) ? treeData.tree : []
    treeItems.forEach((item) => {
      if (item.type === 'tree') {
        tree.directories.push(item.path)
      } else if (item.type === 'blob') {
        tree.files.push({ path: item.path, size: item.size })
      }
    })

    return tree
  }

  const searchRepositories = async (token, query) => {
    if (!query?.trim()) {
      throw new Error('Provide a search query to find repositories.')
    }
    return githubRequest(token, `/search/repositories?q=${encodeURIComponent(query.trim())}&per_page=10`)
  }

  const analyzeUserMessage = (message) => {
    const msg = message.toLowerCase()
    const operations = []

    const repoRefs = extractReposFromMessage(message)
    const repoRef = repoRefs.length > 0 ? repoRefs[0] : null
    const requestedLimit = parseRequestedLimit(message)

    if (repoRef && msg.includes('issue') && msg.includes('close')) {
      const issueMatch = message.match(/#(\d+)/)
      if (issueMatch) {
        operations.push({
          type: 'close_issue',
          params: { owner: repoRef.owner, repo: repoRef.repo, issue_number: Number(issueMatch[1]) },
        })
        return operations
      }
    }

    if (repoRef && (msg.includes('create issue') || msg.startsWith('issue:'))) {
      const [, rawTitle = 'Issue created via GitHub Agent'] = message.split(/create issue|issue:/i)
      operations.push({
        type: 'create_issue',
        params: {
          owner: repoRef.owner,
          repo: repoRef.repo,
          issue: {
            title: rawTitle.trim() || 'Issue created via GitHub Agent',
            body: 'Created via GitHub Agent chat command.',
          },
        }
      })
      return operations
    }

    if ((msg.includes('search') || msg.includes('find')) && (msg.includes('repo') || msg.includes('repository'))) {
      const query = message.replace(/.*(?:search|find)(?:\s+for)?\s+(?:repos?|repositories?)?\s*/i, '').trim()
      if (query) {
        operations.push({ type: 'search_repos', params: { query } })
        return operations
      }
    }

    if (repoRef && (msg.includes('tree') || msg.includes('structure') || msg.includes('all files'))) {
      const branchMatch = message.match(/branch\s+([a-zA-Z0-9/_-]+)/i)
      operations.push({
        type: 'get_repo_tree',
        params: {
          owner: repoRef.owner,
          repo: repoRef.repo,
          branch: branchMatch?.[1],
        },
      })
      return operations
    }

    const isDirectRepoUrlOnly = /^https?:\/\/(?:www\.)?github\.com\/[^/\s]+\/[^/\s?#/]+\/?$/i.test(message.trim())
    if (repoRef && isDirectRepoUrlOnly) {
      operations.push({
        type: 'get_repo',
        params: { owner: repoRef.owner, repo: repoRef.repo },
      })
      return operations
    }

    // Helper to check if a word is standalone (not part of another word)
    const hasWord = (text, word) => {
      const regex = new RegExp(`\\b${word}\\b`)
      return regex.test(text)
    }

    // DELETE
    if (hasWord(msg, 'delete') && (msg.includes('repo') || msg.includes('repository'))) {
      let repoToDelete = null
      
      // Pattern: "delete repo reponame" or "delete repository reponame" 
      // Must have actual repo name, not "this", "that", "the"
      const deleteMatch = message.match(/(?:delete|remove)\s+(?:repo(?:sitory)?\s+)?(?:named\s+)?([a-zA-Z0-9_-]+)\s*$/i)
      if (deleteMatch) {
        const potentialName = deleteMatch[1].toLowerCase()
        // Filter out common words that aren't repo names
        const skipWords = ['this', 'that', 'the', 'repo', 'repository', 'my', 'your', 'all', 'any', 'some', 'it', 'which', 'what', 'one', 'two', 'three', 'first', 'last', 'new', 'old', 'recent', 'latest']
        if (!skipWords.includes(potentialName)) {
          repoToDelete = potentialName
        }
      }
      
      if (repoRefs.length > 0) {
        repoRefs.forEach((repoEntry) => {
          operations.push({ type: 'delete_repo', params: { owner: repoEntry.owner, repo: repoEntry.repo } })
        })
        return operations
      }

      const reposMentionedByName = repos
        .filter((repoEntry) => {
          const repoNameRegex = new RegExp(`\\b${escapeRegExp(repoEntry.name)}\\b`, 'i')
          return repoNameRegex.test(message)
        })
        .map((repoEntry) => ({ owner: repoEntry.owner.login, repo: repoEntry.name }))

      if (reposMentionedByName.length > 0) {
        const seen = new Set()
        reposMentionedByName.forEach((repoEntry) => {
          const key = `${repoEntry.owner}/${repoEntry.repo}`.toLowerCase()
          if (seen.has(key)) return
          seen.add(key)
          operations.push({ type: 'delete_repo', params: repoEntry })
        })
        return operations
      }
      
      if (repoToDelete) {
        operations.push({ type: 'delete_repo_by_name', params: { name: repoToDelete } })
        return operations
      }
    }

    // UPDATE/RENAME
    if (hasWord(msg, 'rename') && (msg.includes('repo') || msg.includes('repository'))) {
      if (repoRef) {
        const nameMatch = message.match(/rename\s+to\s+["']?([a-zA-Z0-9-_]+)["']?/i)
        if (nameMatch) {
          operations.push({ type: 'update_repo', params: { owner: repoRef.owner, repo: repoRef.repo, updates: { name: nameMatch[1] } } })
          return operations
        }
      }
    }

    // CREATE REPOSITORY
    if ((hasWord(msg, 'create') || hasWord(msg, 'make')) && (msg.includes('repo') || msg.includes('repository'))) {
      let repoName = null
      const generatedRepoName = `github-agent-${Date.now().toString().slice(-6)}`
      const calledMatch = message.match(/(?:create|make)\s+(?:a\s+)?(?:repo(?:sitory)?)\s+(?:called|named\s+)?["']?([a-zA-Z0-9-_]+)["']?/i)
      if (calledMatch) {
        repoName = calledMatch[1]
      }
      if (!repoName) {
        const endMatch = message.match(/(?:called|named)\s+["']?([a-zA-Z0-9-_]+)["']?(?:\s+repo|$)/i)
        if (endMatch) repoName = endMatch[1]
      }
      if (!repoName) {
        const skipWords = ['this', 'that', 'folder', 'code', 'github', 'repo', 'repository', 'new', 'create', 'make', 'push', 'my', 'please']
        const words = message
          .split(/\s+/)
          .map((word) => word.replace(/[^a-zA-Z0-9-_]/g, ''))
          .filter((word) => word.length > 2 && !skipWords.includes(word.toLowerCase()))
        repoName = words[words.length - 1]
      }
      if (!repoName) repoName = generatedRepoName
      if (repoName) {
        repoName = repoName.replace(/^(my|the|a|an|perfect|github)\s*/i, '').toLowerCase()
        if (repoName.length > 2) {
          operations.push({ 
            type: 'create_repo', 
            params: { name: repoName, description: 'Created via GitHub Agent', private: msg.includes('private'), auto_init: true }
          })
          return operations
        }
      }
    }

    // LIST RECENT REPOS / SHOW REPOS / MY REPOS
    if ((hasWord(msg, 'list') || hasWord(msg, 'show') || hasWord(msg, 'get') || hasWord(msg, 'all') || msg.includes('what') || msg.includes('latest') || msg.includes('recent') || hasWord(msg, 'check')) && 
        (msg.includes('repo') || msg.includes('repository') || msg.includes('repos'))) {
      const sortByCreated = msg.includes('created') || msg.includes('new') || msg.includes('recent') || msg.includes('latest')
      operations.push({
        type: 'list_repos',
        params: {
          sort: sortByCreated ? 'created' : 'updated',
          direction: 'desc',
          limit: requestedLimit || 10,
          perPage: 100,
        },
      })
      return operations
    }

    // COUNT OWNED REPOSITORIES
    const hasRepoKeyword = msg.includes('repo') || msg.includes('repository') || msg.includes('repos')
    const hasCountCue = (hasWord(msg, 'how') && hasWord(msg, 'many')) || msg.includes('number of') || hasWord(msg, 'count') || hasWord(msg, 'total') || msg.includes('are there')
    const hasRepoCountCue = hasCountCue
    const asksDirectoryCount = msg.includes('direct') || msg.includes('folder') || msg.includes('directory')
    const asksRepoCount = hasRepoKeyword && hasRepoCountCue && !asksDirectoryCount

    if (asksRepoCount) {
      operations.push({ type: 'count_owned_repos' })
      return operations
    }

    // FOLLOWERS / FOLLOWING COUNT
    const asksFollowers = msg.includes('follower')
    const asksFollowing = msg.includes('following')
    if (asksFollowers || asksFollowing) {
      operations.push({
        type: 'get_user_info',
        params: {
          focus: asksFollowers ? 'followers' : 'following',
        },
      })
      return operations
    }

    // REPOSITORY README WRITE/UPDATE
    const asksReadmeWrite = (msg.includes('readme') || msg.includes('read me')) &&
      (hasWord(msg, 'add') || hasWord(msg, 'create') || hasWord(msg, 'update') || hasWord(msg, 'commit') || hasWord(msg, 'push') || hasWord(msg, 'put'))
    const isProfileReadmeRequest = msg.includes('profile') || msg.includes('github profile') || hasWord(msg, 'bio')

    if (asksReadmeWrite && !isProfileReadmeRequest) {
      const targetRepoFullName = repoRef?.full || lastRepoRef.current || selectedPushRepo || ''
      if (targetRepoFullName.includes('/')) {
        const [owner, repo] = targetRepoFullName.split('/')
        operations.push({
          type: 'upsert_repo_readme',
          params: {
            owner,
            repo,
            content: extractReadmeContentFromText(message),
          },
        })
        return operations
      }
    }

    // PROFILE README WRITE/UPDATE
    const asksProfileReadmeUpdate = isProfileReadmeRequest &&
      (msg.includes('readme') || msg.includes('read me')) &&
      (hasWord(msg, 'add') || hasWord(msg, 'set') || hasWord(msg, 'update') || hasWord(msg, 'copy') || hasWord(msg, 'put') || hasWord(msg, 'sync'))

    if (asksProfileReadmeUpdate) {
      operations.push({
        type: 'upsert_profile_readme',
        params: {
          sourceRepo: repoRef?.full || lastRepoRef.current || '',
          content: extractReadmeContentFromText(message),
        },
      })
      return operations
    }

    // COUNT DIRECTORIES
    if ((hasWord(msg, 'how') && (hasWord(msg, 'many') || hasWord(msg, 'much'))) && (msg.includes('direct') || msg.includes('folder') || msg.includes('directory'))) {
      operations.push({ type: 'count_directories' })
      return operations
    }

    // USER INFO / PROFILE
    if (hasWord(msg, 'my') && (msg.includes('info') || msg.includes('profile') || msg.includes('who'))) {
      operations.push({ type: 'get_user_info' })
      return operations
    }

    // LIST ISSUES
    if ((hasWord(msg, 'list') || hasWord(msg, 'show')) && msg.includes('issue')) {
      if (repoRef) {
        operations.push({ type: 'list_issues', params: { owner: repoRef.owner, repo: repoRef.repo } })
        return operations
      }
    }

    // LIST BRANCHES
    if ((hasWord(msg, 'list') || hasWord(msg, 'show')) && msg.includes('branch')) {
      if (repoRef) {
        operations.push({ type: 'list_branches', params: { owner: repoRef.owner, repo: repoRef.repo } })
        return operations
      }
    }

    return operations
  }

  const updateLastAssistantMessage = (updater) => {
    setMessages((prev) => {
      if (prev.length === 0) return prev
      const next = [...prev]
      const lastIdx = next.length - 1
      if (next[lastIdx].role !== 'assistant') return prev
      next[lastIdx] = updater(next[lastIdx])
      return next
    })
  }

  const appendAssistantMessage = (content = '', status = null) => {
    setMessages((prev) => [...prev, { role: 'assistant', content, status }])
  }

  const executePushAction = async (repoFullName, folderPath = '', useExistingAssistantMessage = false) => {
    if (!repoFullName) {
      throw new Error('Choose a repository first.')
    }

    if (!useExistingAssistantMessage) {
      appendAssistantMessage('', 'running')
    } else {
      updateLastAssistantMessage((last) => ({ ...last, status: 'running' }))
    }

    setPushProgress({
      active: true,
      phase: 'preparing',
      percent: 0,
      processed: 0,
      total: uploadedFiles.length,
      message: 'Starting push...',
    })

    try {
      const result = await pushFilesToGitHub(
        repoFullName,
        '',
        folderPath,
        (progress) => {
          setPushProgress({
            active: true,
            phase: progress.phase,
            percent: progress.percent,
            processed: progress.processed,
            total: progress.total,
            message: progress.message,
          })
        },
      )
      const responseText = `Successfully pushed ${result.filesPushed} file(s) to \`${result.repo}\` on branch \`${result.branch}\`${result.path ? ` under \`${result.path}\`` : ''}.`
      updateLastAssistantMessage(() => ({ role: 'assistant', content: responseText, status: null }))

      setUploadedFiles([])
      setTargetFolderPath('')
      setSelectedPushRepo(result.repo)
      lastRepoRef.current = result.repo
      return result
    } finally {
      setPushProgress((prev) => ({ ...prev, active: false }))
    }
  }

  const handleQuickPushNow = async () => {
    if (isQuickPushing || isLoading) return
    if (!uploadedFiles.length) {
      appendAssistantMessage('No uploaded files found. Upload a folder first.')
      return
    }
    if (!selectedPushRepo) {
      appendAssistantMessage('Select a repository first, then click "Push now".')
      return
    }

    setIsQuickPushing(true)
    try {
      await executePushAction(selectedPushRepo, targetFolderPath, false)
    } catch (error) {
      updateLastAssistantMessage(() => ({
        role: 'assistant',
        content: `Error pushing files: ${error.message}`,
        status: null,
      }))
    } finally {
      setIsQuickPushing(false)
    }
  }

  const handleNeedChanges = () => {
    setInput('Before push, make these changes: ')
    appendAssistantMessage('Tell me the exact changes you want before push.\nExamples: rename folder, exclude files, set target path, or adjust commit message.')
  }

  const existingSuggestedRepo = suggestedRepoName
    ? repos.find((repo) => repo.name.toLowerCase() === suggestedRepoName.toLowerCase())
    : null

  const handleCreateAndPush = async () => {
    if (isCreateAndPushing || isLoading) return
    if (!uploadedFiles.length) {
      appendAssistantMessage('No uploaded files found. Upload a folder first.')
      return
    }

    const token = localStorage.getItem('github_token')
    if (!token) {
      appendAssistantMessage('GitHub token not found. Please authenticate first.')
      return
    }

    const fallbackName = `github-agent-${Date.now().toString().slice(-6)}`
    const repoName = sanitizeRepoName(suggestedRepoName) || fallbackName
    const existingRepo = repos.find((repo) => repo.name.toLowerCase() === repoName.toLowerCase())

    setIsCreateAndPushing(true)
    appendAssistantMessage('', 'running')
    try {
      let targetRepoFullName = existingRepo?.full_name

      if (!targetRepoFullName) {
        const createdRepo = await githubRequest(token, '/user/repos', {
          method: 'POST',
          body: {
            name: repoName,
            description: 'Created by GitHub Agent from uploaded folder',
            private: false,
            auto_init: true,
          },
        })
        targetRepoFullName = createdRepo.full_name
        await fetchRepos(token)
      }

      setSelectedPushRepo(targetRepoFullName)
      await executePushAction(targetRepoFullName, targetFolderPath, true)
    } catch (error) {
      updateLastAssistantMessage(() => ({
        role: 'assistant',
        content: `Create + Push failed: ${error.message}`,
        status: null,
      }))
    } finally {
      setIsCreateAndPushing(false)
    }
  }

  const formatOperationResult = (operationEntry, result) => {
    const operation = operationEntry.operation
    const params = operationEntry.params || {}
    if (operationEntry.error) {
      if (operation === 'delete_repo' || operation === 'delete_repo_by_name') {
        const target = params.owner && params.repo ? `${params.owner}/${params.repo}` : (params.name || 'repository')
        return `FAILED TO DELETE\n${target}\n${operationEntry.error}`
      }
      return `FAILED\n${operationEntry.error}`
    }

    switch (operation) {
      case 'list_repos': {
        const repositories = Array.isArray(result) ? result : []
        const limit = Math.min(Math.max(params.limit || 10, 1), 50)
        if (repositories.length === 0) {
          return 'No repositories found.'
        }
        return repositories
          .slice(0, limit)
          .map((repoData, i) => `${i + 1}. ${repoData.full_name}\n${repoData.html_url}`)
          .join('\n\n')
      }

      case 'count_directories': {
        if (result.totalDirectories === undefined) {
          return 'Could not compute directory count.'
        }
        let content = 'DIRECTORY COUNT:\n'
        content += `Total: ${result.totalDirectories} directories\n`
        content += `Scanned: ${result.reposScanned} repositories\n\n`
        content += 'Breakdown:\n'
        result.details
          .filter((detail) => detail.directories > 0)
          .sort((a, b) => b.directories - a.directories)
          .forEach((detail) => {
            content += `- ${detail.repo}: ${detail.directories} dirs, ${detail.files} files\n`
          })
        return content
      }

      case 'get_user_info': {
        if (params.focus === 'followers') {
          return `TOTAL FOLLOWERS:\n${result.followers}\n\nAccount: @${result.login}\nProfile: ${result.html_url}`
        }

        if (params.focus === 'following') {
          return `TOTAL FOLLOWING:\n${result.following}\n\nAccount: @${result.login}\nProfile: ${result.html_url}`
        }

        const liveRepoCount = Number.isInteger(result.ownedRepoCount) ? result.ownedRepoCount : null
        const countCheckedAt = result.countedAt ? new Date(result.countedAt).toLocaleString() : null
        let content = 'GITHUB PROFILE:\n\n'
        content += `Name: ${result.name || result.login}\n`
        content += `Username: @${result.login}\n`
        content += `Repos: ${liveRepoCount !== null ? liveRepoCount : result.public_repos} (${liveRepoCount !== null ? 'owned, live' : 'public'}) | Followers: ${result.followers} | Following: ${result.following}\n`
        if (countCheckedAt && liveRepoCount !== null) {
          content += `Repo count checked at: ${countCheckedAt}\n`
        }
        if (result.bio) {
          content += `Bio: ${result.bio}\n`
        }
        content += `\nProfile: ${result.html_url}`
        return content
      }

      case 'count_owned_repos': {
        const ownedRepoCount = Number.isInteger(result.ownedRepoCount) ? result.ownedRepoCount : null
        if (ownedRepoCount === null) {
          return 'Could not compute owned repository count right now.'
        }
        const checkedAt = result.countedAt ? new Date(result.countedAt).toLocaleString() : null
        let content = `TOTAL REPOSITORIES CREATED:\n${ownedRepoCount}\n\n`
        content += `Account: @${result.login}\n`
        if (checkedAt) {
          content += `Checked live: ${checkedAt}\n`
        }
        if (result.profileUrl) {
          content += `Profile: ${result.profileUrl}`
        }
        return content.trim()
      }

      case 'get_repo': {
        const defaultBranch = result.default_branch || 'main'
        let content = 'REPOSITORY DETAILS:\n\n'
        content += `Name: ${result.full_name}\n`
        content += `Branch: ${defaultBranch}\n`
        content += `Visibility: ${result.private ? 'Private' : 'Public'}\n`
        content += `Description: ${result.description || 'No description'}\n`
        content += `Stars: ${result.stargazers_count} | Forks: ${result.forks_count} | Watchers: ${result.watchers_count}\n`
        content += `URL: ${result.html_url}`
        return content
      }

      case 'upsert_repo_readme': {
        let content = 'README COMMITTED (VERIFIED)\n\n'
        content += `Repository: ${result.repo}\n`
        content += `Branch: ${result.branch}\n`
        if (result.commitSha) {
          content += `Commit: ${result.commitSha.slice(0, 12)}\n`
        }
        if (result.source) {
          content += `Source: ${result.source}\n`
        }
        content += `README: ${result.readmeUrl}`
        return content
      }

      case 'upsert_profile_readme': {
        let content = 'PROFILE README UPDATED\n\n'
        content += `Repository: ${result.profileRepo}\n`
        if (result.source) {
          content += `Source README: ${result.source}\n`
        }
        if (result.createdProfileRepo) {
          content += 'Profile repository was created.\n'
        }
        if (result.readmeUrl) {
          content += `README: ${result.readmeUrl}`
        }
        return content.trim()
      }

      case 'search_repos': {
        const searchResults = result.items || []
        if (searchResults.length === 0) {
          return 'SEARCH RESULTS:\n\nNo repositories found.'
        }
        let content = 'SEARCH RESULTS:\n\n'
        searchResults.forEach((repoData, i) => {
          content += `${i + 1}. ${repoData.full_name} (${repoData.stargazers_count} stars)\n`
        })
        return content
      }

      case 'list_issues': {
        const issues = (Array.isArray(result) ? result : []).filter((issue) => !issue.pull_request)
        if (issues.length === 0) {
          return 'ISSUES:\n\nNo open issues found.'
        }
        let content = 'ISSUES:\n\n'
        issues.slice(0, 10).forEach((issue, i) => {
          content += `${i + 1}. #${issue.number} - ${issue.title}\n   ${issue.html_url}\n`
        })
        return content
      }

      case 'list_branches': {
        const branches = Array.isArray(result) ? result : []
        let content = 'BRANCHES:\n\n'
        branches.forEach((branchData, i) => {
          content += `${i + 1}. ${branchData.name}${branchData.protected ? ' (protected)' : ''}\n`
        })
        return content
      }

      case 'get_repo_tree': {
        const directories = Array.isArray(result?.directories) ? result.directories : []
        const files = Array.isArray(result?.files) ? result.files : []
        let content = `REPOSITORY TREE:\n\nDirectories: ${directories.length}\nFiles: ${files.length}\n\n`
        if (directories.length > 0) {
          content += 'Top directories:\n'
          directories.slice(0, 20).forEach((dir) => {
            content += `- ${dir}\n`
          })
        }
        if (files.length > 0) {
          content += '\nTop files:\n'
          files.slice(0, 20).forEach((file) => {
            content += `- ${file.path}\n`
          })
        }
        return content.trim()
      }

      case 'create_repo': {
        return `REPOSITORY CREATED!\n\nName: ${result.full_name}\nVisibility: ${result.private ? 'Private' : 'Public'}\nURL: ${result.html_url}\n\nYou can now push files to this repository.`
      }

      case 'delete_repo':
      case 'delete_repo_by_name': {
        return `REPOSITORY DELETED\n${result.repo}`
      }

      case 'update_repo': {
        return `REPOSITORY UPDATED!\n\nName: ${result.full_name}\nURL: ${result.html_url}`
      }

      case 'create_issue': {
        return `ISSUE CREATED!\n\nTitle: ${result.title}\nNumber: #${result.number}\nURL: ${result.html_url}`
      }

      case 'close_issue': {
        return `ISSUE CLOSED!\n\nTitle: ${result.title}\nNumber: #${result.number}\nURL: ${result.html_url}`
      }

      default: {
        return JSON.stringify(result, null, 2)
      }
    }
  }

  const buildLLMConversationFromMessages = (messageHistory = []) => {
    if (!Array.isArray(messageHistory)) return []
    return messageHistory
      .filter((entry) => {
        const isValidRole = entry?.role === 'user' || entry?.role === 'assistant'
        const hasContent = typeof entry?.content === 'string' && entry.content.trim().length > 0
        return isValidRole && hasContent
      })
      .map((entry) => ({
        role: entry.role === 'user' ? 'user' : 'assistant',
        content: entry.content.trim(),
      }))
      .slice(-20)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    if (Date.now() - sessionCreatedAtRef.current >= CHAT_SESSION_TTL_MS) {
      rotateToNewChatSession()
    }

    // Cancel any ongoing streaming
    streamActiveRef.current = false
    if (streamingTimeoutRef.current) {
      clearTimeout(streamingTimeoutRef.current)
    }
    streamActiveRef.current = true

    const userMessage = input.trim()
    const userMessageLower = userMessage.toLowerCase()
    
    const groqKey = localStorage.getItem('groq_api_key')
    const githubToken = localStorage.getItem('github_token')
    
    setInput('')
    setIsLoading(true)

    setMessages(prev => [...prev, { role: 'user', content: userMessage }])
    setMessages(prev => [...prev, { role: 'assistant', content: '', status: 'thinking' }])

    if (!githubToken) {
      updateLastAssistantMessage(() => ({
          role: 'assistant',
          content: "I need your GitHub token to help with GitHub operations. Please go to the Auth page and add your GitHub Personal Access Token.",
          status: null,
        }))
      setIsLoading(false)
      return
    }

    const explicitRepo = extractRepoFromMessage(userMessage)
    if (explicitRepo) {
      lastRepoRef.current = explicitRepo.full
      setSelectedPushRepo(explicitRepo.full)
    }

    const messageForAnalysis = (!explicitRepo && /\b(this|that)\s+repo(?:sitory)?\b/i.test(userMessage) && lastRepoRef.current)
      ? `${userMessage} ${lastRepoRef.current}`
      : userMessage

    const detectedOps = analyzeUserMessage(messageForAnalysis)

    if (detectedOps.length > 0 && githubToken) {
      updateLastAssistantMessage((last) => ({ ...last, status: 'running' }))
      try {
        const results = []
        for (const op of detectedOps) {
          try {
            const result = await executeGitHubOperation(op.type, op.params || {})
            results.push({ operation: op.type, params: op.params || {}, result, error: null })
          } catch (error) {
            results.push({ operation: op.type, params: op.params || {}, result: null, error: error.message })
          }
        }

        const repoOperation = results.find((entry) => !entry.error && entry.params?.owner && entry.params?.repo)
        if (repoOperation) {
          lastRepoRef.current = `${repoOperation.params.owner}/${repoOperation.params.repo}`
          setSelectedPushRepo(lastRepoRef.current)
        }

        const createdRepoEntry = results.find((entry) => !entry.error && entry.operation === 'create_repo' && entry.result?.full_name)
        if (createdRepoEntry) {
          lastRepoRef.current = createdRepoEntry.result.full_name
          setSelectedPushRepo(createdRepoEntry.result.full_name)
        }

        const responseContent = results
          .map((entry) => formatOperationResult(entry, entry.result))
          .filter(Boolean)
          .join('\n\n')

        if (results.some(({ operation, error }) => !error && ['create_repo', 'delete_repo', 'delete_repo_by_name', 'update_repo'].includes(operation))) {
          fetchRepos(githubToken)
        }

        // Stream the response line by line
        await streamResponse(formatReadableAssistantText(responseContent))
        updateLastAssistantMessage((last) => ({ ...last, status: null }))
        setIsLoading(false)
        return
      } catch (error) {
        updateLastAssistantMessage(() => ({
          role: 'assistant',
          content: `Error: ${error.message}`,
          status: null,
        }))
        setIsLoading(false)
        return
      }
    }

    // For file uploads, ask which repo
    if ((userMessageLower.includes('push') || userMessageLower.includes('upload') || userMessageLower.includes('commit')) && uploadedFiles.length > 0) {
      if (!githubToken) {
        updateLastAssistantMessage(() => ({
          role: 'assistant',
          content: "I need your GitHub token to push files. Please add it in the Auth page first.",
          status: null,
        }))
        setIsLoading(false)
        return
      }
      
      // Extract repo name from message
      let repoFullName = null
      let folderPath = targetFolderPath
      
      // Try to find repo name in message
      for (const repo of repos) {
        if (userMessageLower.includes(repo.full_name.toLowerCase()) || userMessageLower.includes(repo.name.toLowerCase())) {
          repoFullName = repo.full_name
          break
        }
      }
      
      // Try to extract folder path
      const folderMatch = userMessage.match(/(?:to|in|folder|path)\s+[`"]?([^`"\s]+)[`"]?/i)
      if (folderMatch) folderPath = folderMatch[1]

      if (!repoFullName && selectedPushRepo) {
        repoFullName = selectedPushRepo
      }

      if (!repoFullName) {
        updateLastAssistantMessage(() => ({
            role: 'assistant',
            content: `You've uploaded ${uploadedFiles.length} file(s). Which repository would you like to push them to?\n\nYour repositories: ${repos.slice(0, 5).map(r => r.full_name).join(', ')}...\n\nJust say: "Push to username/repo-name" or "Push to my-repo under src/folder"`,
            status: null,
          }))
        setIsLoading(false)
        return
      }

      try {
        await executePushAction(repoFullName, folderPath, true)
      } catch (error) {
        updateLastAssistantMessage(() => ({
          role: 'assistant',
          content: `Error pushing files: ${error.message}. Please make sure you have a GitHub token configured.`,
          status: null,
        }))
      }
      setIsLoading(false)
      return
    }

    if (isLikelyGitHubIntent(userMessage)) {
      updateLastAssistantMessage(() => ({
        role: 'assistant',
        content: "I couldn’t map that GitHub command safely. Please include a clear target like `owner/repo` or a GitHub URL and the action.\n\nExamples:\n- `How many repositories do I have?`\n- `How many followers do I have?`\n- `Add this README to AnubhavChaturvedi-GitHub/github-agent`\n- `List 3 most recently created repositories`\n- `Delete repo AnubhavChaturvedi-GitHub/re`\n- `List issues on AnubhavChaturvedi-GitHub/my-new-repo`",
        status: null,
      }))
      setIsLoading(false)
      return
    }

    // If no GitHub operation detected, use LLM for general chat
    const conversationHistory = buildLLMConversationFromMessages(messages)
    const newConversation = [...conversationHistory, { role: 'user', content: userMessage }].slice(-20)
    setConversation(newConversation)
    
    updateLastAssistantMessage((last) => ({ ...last, status: 'thinking' }))
    
    if (!groqKey) {
      updateLastAssistantMessage(() => ({
          role: 'assistant',
          content: "I need a GROQ API key to respond to your messages. Please add your GROQ API key in the Auth page.\n\nGo to 'Auth' in the navigation to add your keys.",
          status: null,
        }))
      setIsLoading(false)
      return
    }

    try {
      updateLastAssistantMessage((last) => ({ ...last, status: 'running' }))
      
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${groqKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            ...newConversation.slice(-10) // Last 10 messages for context
          ],
          temperature: 0.7,
          max_tokens: 4096,
          top_p: 0.95,
          stream: false
        })
      })

      if (!response.ok) {
        throw new Error('GROQ API request failed')
      }

      const data = await response.json()
      const assistantResponseRaw = data.choices[0]?.message?.content || "I apologize, but I couldn't generate a response. Please try again."
      const assistantResponse = formatReadableAssistantText(assistantResponseRaw)
      
      setConversation(prev => [...prev, { role: 'assistant', content: assistantResponse }].slice(-20))
      
      // Stream the response
      await streamResponse(assistantResponse)
      
      updateLastAssistantMessage((last) => ({ ...last, status: null }))
      setIsLoading(false)
    } catch (error) {
      console.error('Chat error:', error)
      updateLastAssistantMessage(() => ({
        role: 'assistant',
        content: "I apologize, but I encountered an error processing your request. Please check your GROQ API key and try again. You can also ask me about GitHub operations directly!",
        status: null,
      }))
      setIsLoading(false)
    }

    setIsLoading(false)
  }

  const handleInputKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault()
      if (input.trim() && !isLoading) {
        e.currentTarget.form?.requestSubmit()
      }
    }
  }

  return (
    <div className={`page chat-page ${uploadedFiles.length > 0 ? 'has-upload-panel' : ''}`}>
      <DotBackground mousePosition={mousePosition} />
      <div className="chat-header">
        <Link to="/" className="back-link">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="19" y1="12" x2="5" y2="12"/>
            <polyline points="12 19 5 12 12 5"/>
          </svg>
        </Link>
        <div className="chat-title">
          <RobotIcon size="small" />
          <span>GitHub Agent</span>
        </div>
        {!hasGroqKey && (
          <Link to="/auth" className="groq-status-badge">
            Add GROQ Key
          </Link>
        )}
      </div>

      <div className="chat-messages">
        {messages.map((msg, idx) => (
          <Message key={idx} role={msg.role} content={msg.content} status={msg.status} userAvatar={userAvatar} />
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-container">
        {uploadedFiles.length > 0 && (
          <div className={`uploaded-files-bar ${isPushPanelExpanded ? 'expanded' : 'collapsed'}`}>
            <div className="push-action-panel">
              <div className="push-panel-header">
                <span>
                  {uploadedFiles.length} file(s) uploaded.
                  {suggestedRepoName
                    ? existingSuggestedRepo
                      ? ` Repo "${suggestedRepoName}" exists.`
                      : ` Repo "${suggestedRepoName}" not found. You can create and push.`
                    : ' Choose a repository or create one and push.'}
                </span>
                <button
                  type="button"
                  className="panel-toggle-btn"
                  onClick={() => setIsPushPanelExpanded((prev) => !prev)}
                  aria-label={isPushPanelExpanded ? 'Collapse upload actions' : 'Expand upload actions'}
                >
                  {isPushPanelExpanded ? 'Hide' : 'Show'}
                </button>
              </div>
              {isPushPanelExpanded && (
                <>
                  {pushProgress.active && (
                    <div className="push-progress">
                      <div className="push-progress-top">
                        <span>{pushProgress.message || 'Pushing...'}</span>
                        <span>{pushProgress.percent}%</span>
                      </div>
                      <div className="push-progress-track">
                        <div
                          className="push-progress-fill"
                          style={{ width: `${Math.max(0, Math.min(pushProgress.percent, 100))}%` }}
                        ></div>
                      </div>
                      <div className="push-progress-meta">
                        <span>Phase: {pushProgress.phase}</span>
                        <span>{pushProgress.processed}/{pushProgress.total} files</span>
                      </div>
                    </div>
                  )}
                  <div className="push-action-controls">
                    <select
                      value={selectedPushRepo}
                      onChange={(e) => setSelectedPushRepo(e.target.value)}
                      className="push-repo-select"
                    >
                      <option value="">Select repository...</option>
                      {repos.map((repo) => (
                        <option key={repo.id} value={repo.full_name}>
                          {repo.full_name}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={targetFolderPath}
                      onChange={(e) => setTargetFolderPath(e.target.value)}
                      placeholder="Optional target path (e.g. src)"
                      className="push-path-input"
                    />
                    <button
                      type="button"
                      className="push-action-btn"
                      onClick={handleQuickPushNow}
                      disabled={isQuickPushing || isLoading || isCreateAndPushing || !selectedPushRepo}
                    >
                      {isQuickPushing ? 'Pushing...' : 'Push now'}
                    </button>
                    <button
                      type="button"
                      className="push-action-btn ghost"
                      onClick={handleNeedChanges}
                      disabled={isQuickPushing || isLoading || isCreateAndPushing}
                    >
                      Need changes
                    </button>
                    <button
                      type="button"
                      className="push-action-btn create"
                      onClick={handleCreateAndPush}
                      disabled={isQuickPushing || isLoading || isCreateAndPushing || !uploadedFiles.length}
                    >
                      {isCreateAndPushing
                        ? 'Creating...'
                        : suggestedRepoName
                          ? `Create "${suggestedRepoName}" + Push`
                          : 'Create New + Push'}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
        <form onSubmit={handleSubmit} className="chat-input-wrapper">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            multiple
            webkitdirectory=""
            style={{ display: 'none' }}
          />
          <div className="chat-compose">
            <button
              type="button"
              className="upload-btn"
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
              title="Upload files or folder"
            >
              {isUploading ? (
                <span className="loading-spinner"></span>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="17 8 12 3 7 8"/>
                  <line x1="12" y1="3" x2="12" y2="15"/>
                </svg>
              )}
            </button>
            <textarea
              ref={chatInputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleInputKeyDown}
              placeholder={uploadedFiles.length > 0 ? "Ask to push files to GitHub..." : "Ask anything about GitHub or programming..."}
              className="chat-input"
              disabled={isLoading}
              rows={1}
            />
            <button type="submit" className="send-button" disabled={!input.trim() || isLoading}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="22" y1="2" x2="11" y2="13"/>
                <polygon points="22 2 15 22 11 13 2 9 22 2"/>
              </svg>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

const Home = () => {
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 })
  const [isLoaded] = useState(true)

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100
      })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div className="page home-page">
      <DotBackground mousePosition={mousePosition} />
      <div className={`content ${isLoaded ? 'loaded' : ''}`}>
        <div className="logo-section">
          <RobotIcon />
        </div>
        
        <h1 className="title">
          <span className="title-line">Meet</span>
          <span className="title-highlight">GitHub Agent</span>
        </h1>
        
        <p className="subtitle">
          A clean GitHub workspace for live repository operations,
          README workflows, and guided file push actions.
        </p>

        <div className="cta-section">
          <Link to="/chat" className="cta-primary">Get Started</Link>
          <Link to="/docs" className="cta-secondary">Learn More</Link>
        </div>

        <div className="features">
          <div className="feature">
            <div className="feature-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
              </svg>
            </div>
            <span>Live Data</span>
          </div>
          <div className="feature">
            <div className="feature-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
            </div>
            <span>Token Auth</span>
          </div>
          <div className="feature">
            <div className="feature-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
            </div>
            <span>Repo Aware</span>
          </div>
        </div>
      </div>
    </div>
  )
}

const Auth = () => {
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 })
  const [isLoaded] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(() => Boolean(localStorage.getItem('github_token')))
  const [user, setUser] = useState(null)
  const [githubToken, setGithubToken] = useState('')
  const [groqApiKey, setGroqApiKey] = useState(() => localStorage.getItem('groq_api_key') || '')
  const [saving, setSaving] = useState(false)
  const [showTokenInput, setShowTokenInput] = useState(false)

  async function fetchUserInfo(token) {
    try {
      const userData = await githubRequest(token, '/user')
      setUser(userData)
    } catch (error) {
      console.error('Failed to fetch user info:', error)
    }
  }

  useEffect(() => {
    // Check for existing tokens
    const githubToken = localStorage.getItem('github_token')
    if (githubToken) {
      githubRequest(githubToken, '/user')
        .then((userData) => {
          setUser(userData)
        })
        .catch((error) => {
          console.error('Failed to fetch user info:', error)
        })
    }
  }, [])

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100
      })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const handleGitHubAuth = () => {
    // Open GitHub token generator with recommended classic scopes.
    const allScopes = ['repo', 'read:user', 'user:email', 'workflow'].join(',')
    
    const tokenUrl = `https://github.com/settings/tokens/new?description=GitHub%20Agent&scopes=${allScopes}`
    window.open(tokenUrl, '_blank')
    setShowTokenInput(true)
  }

  const handleSaveTokens = async () => {
    if (!githubToken.trim()) return
    
    setSaving(true)
    
    if (githubToken.trim()) {
      localStorage.setItem('github_token', githubToken.trim())
      setIsAuthenticated(true)
      fetchUserInfo(githubToken.trim())
    }
    
    if (groqApiKey.trim()) {
      localStorage.setItem('groq_api_key', groqApiKey.trim())
    }
    
    setSaving(false)
    setShowTokenInput(false)
    if (groqApiKey.trim()) {
      window.location.reload() // Reload to update Chat page
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('github_token')
    localStorage.removeItem('groq_api_key')
    setIsAuthenticated(false)
    setUser(null)
    setGithubToken('')
    setGroqApiKey('')
  }

  return (
    <div className="page auth-page">
      <DotBackground mousePosition={mousePosition} />
      <div className={`auth-content ${isLoaded ? 'loaded' : ''}`}>
        <div className="auth-card">
          <div className="auth-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
            </svg>
          </div>
          
          <h1>Connect to GitHub</h1>
          <p className="auth-subtitle">
            {isAuthenticated 
              ? 'You are connected to GitHub!' 
              : 'Authenticate with GitHub and add your LLM API key.'}
          </p>

          {(isAuthenticated && user) ? (
            <div className="user-info">
              <img src={user.avatar_url} alt={user.login} className="user-avatar" />
              <div className="user-details">
                <span className="user-name">{user.name || user.login}</span>
                <span className="user-handle">@{user.login}</span>
              </div>
              <button className="auth-button logout-btn" onClick={handleLogout}>
                Disconnect
              </button>
            </div>
          ) : (
            <div className="auth-actions">
              <button 
                className="auth-button github-btn" 
                onClick={handleGitHubAuth}
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                </svg>
                Generate GitHub Token
              </button>

              <button 
                className="auth-button groq-btn" 
                onClick={() => window.open('https://console.groq.com/keys', '_blank')}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                  <path d="M2 17l10 5 10-5"/>
                  <path d="M2 12l10 5 10-5"/>
                </svg>
                Generate GROQ API Key
              </button>

              {showTokenInput && (
                <div className="token-input-section">
                  <div className="form-group">
                    <label>GitHub Personal Access Token</label>
                    <input 
                      type="password"
                      value={githubToken}
                      onChange={(e) => setGithubToken(e.target.value)}
                      placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
                      className="form-input"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>GROQ API Key (Optional)</label>
                    <input 
                      type="password"
                      value={groqApiKey}
                      onChange={(e) => setGroqApiKey(e.target.value)}
                      placeholder="gsk_xxxxxxxxxxxxxxxxxxxx"
                      className="form-input"
                    />
                    <span className="form-hint">Get your GROQ API key from <a href="https://console.groq.com" target="_blank" rel="noopener noreferrer">console.groq.com</a></span>
                  </div>
                  
                  <button 
                    className="auth-button github-btn" 
                    onClick={handleSaveTokens}
                    disabled={saving || !githubToken.trim()}
                  >
                    {saving ? 'Saving...' : 'Save Tokens'}
                  </button>
                </div>
              )}

              {!showTokenInput && (
                <div className="auth-instructions">
                  <h3>How it works:</h3>
                  <ul>
                    <li>Click the button to open GitHub</li>
                    <li>Recommended permissions are pre-selected</li>
                    <li>Generate the token and paste it here</li>
                    <li>Add your GROQ API key for AI features</li>
                    <li>Start uploading files to GitHub!</li>
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

const Upload = () => {
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 })
  const [isLoaded] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [hasGroqKey, setHasGroqKey] = useState(false)
  const [repos, setRepos] = useState([])
  const [selectedRepo, setSelectedRepo] = useState('')
  const [folderPath, setFolderPath] = useState('')
  const [commitMessage, setCommitMessage] = useState('')
  const [uploading, setUploading] = useState(false)
  const [uploadStatus, setUploadStatus] = useState(null)

  async function fetchRepos(token) {
    try {
      const data = await githubRequest(token, '/user/repos?per_page=100&sort=updated')
      setRepos(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error('Failed to fetch repos:', error)
    }
  }

  useEffect(() => {
    const token = localStorage.getItem('github_token')
    const groqKey = localStorage.getItem('groq_api_key')
    if (token) {
      setIsAuthenticated(true)
      fetchRepos(token)
    }
    if (groqKey) {
      setHasGroqKey(true)
    }
  }, [])

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100
      })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const handleUpload = async () => {
    if (!selectedRepo || !folderPath || !commitMessage) {
      setUploadStatus({ success: false, message: 'Please fill in all fields' })
      return
    }

    setUploading(true)
    setUploadStatus(null)

    const token = localStorage.getItem('github_token')
    if (!token) {
      setUploadStatus({ success: false, message: 'GitHub token is missing. Reconnect from Auth page.' })
      setUploading(false)
      return
    }

    try {
      const [owner, repo] = selectedRepo.split('/')
      const normalizedPath = normalizeGitHubPath(folderPath)
      const targetPath = /\.[a-z0-9]+$/i.test(normalizedPath) ? normalizedPath : `${normalizedPath}/README.md`
      const fileContent = `# Uploaded via GitHub Agent\n\nTimestamp: ${new Date().toISOString()}\n\nCommit message: ${commitMessage}\n`

      const result = await githubRequest(token, `/repos/${owner}/${repo}/contents/${targetPath}`, {
        method: 'PUT',
        body: {
          message: commitMessage,
          content: encodeToBase64(fileContent),
        },
      })

      const fileUrl = result?.content?.html_url
      setUploadStatus({ 
        success: true, 
        message: `Successfully created ${targetPath} in ${selectedRepo}.${fileUrl ? ` View: ${fileUrl}` : ''}` 
      })
      
      setFolderPath('')
      setCommitMessage('')
    } catch (error) {
      setUploadStatus({ 
        success: false, 
        message: `Upload failed: ${error.message}` 
      })
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="page upload-page">
      <DotBackground mousePosition={mousePosition} />
      <div className={`upload-content ${isLoaded ? 'loaded' : ''}`}>
        <div className="upload-card">
          <div className="upload-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="17 8 12 3 7 8"/>
              <line x1="12" y1="3" x2="12" y2="15"/>
            </svg>
          </div>
          
          <h1>Upload to GitHub</h1>
          <p className="upload-subtitle">
            Push your folder to any GitHub repository
          </p>

          {!isAuthenticated ? (
            <div className="upload-requires-auth">
              <p>Please authenticate with GitHub first to upload files.</p>
              <Link to="/auth" className="auth-link">Connect GitHub</Link>
            </div>
          ) : (
            <div className="upload-form">
              {!hasGroqKey && (
                <div className="groq-warning">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="12" y1="8" x2="12" y2="12"/>
                    <line x1="12" y1="16" x2="12.01" y2="16"/>
                  </svg>
                  <span>GROQ API key not set. <Link to="/auth">Add one</Link> for AI features.</span>
                </div>
              )}

              <div className="form-group">
                <label>Select Repository</label>
                <select 
                  value={selectedRepo} 
                  onChange={(e) => setSelectedRepo(e.target.value)}
                  className="form-select"
                >
                  <option value="">Choose a repository...</option>
                  {repos.map(repo => (
                    <option key={repo.id} value={`${repo.owner.login}/${repo.name}`}>
                      {repo.owner.login}/{repo.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Folder/File Path</label>
                <input 
                  type="text" 
                  value={folderPath}
                  onChange={(e) => setFolderPath(e.target.value)}
                  placeholder="e.g., src/components/MyFolder"
                  className="form-input"
                />
                <span className="form-hint">The path where files will be uploaded in the repository</span>
              </div>

              <div className="form-group">
                <label>Commit Message</label>
                <input 
                  type="text" 
                  value={commitMessage}
                  onChange={(e) => setCommitMessage(e.target.value)}
                  placeholder="Add files via GitHub Agent"
                  className="form-input"
                />
              </div>

              <button 
                className="upload-button" 
                onClick={handleUpload}
                disabled={uploading || !selectedRepo || !folderPath || !commitMessage}
              >
                {uploading ? (
                  <>
                    <span className="loading-spinner"></span>
                    Uploading...
                  </>
                ) : (
                  <>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                      <polyline points="17 8 12 3 7 8"/>
                      <line x1="12" y1="3" x2="12" y2="15"/>
                    </svg>
                    Upload to GitHub
                  </>
                )}
              </button>

              {uploadStatus && (
                <div className={`upload-status ${uploadStatus.success ? 'success' : 'error'}`}>
                  {uploadStatus.message}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

const DocContent = ({ content }) => {
  const renderContent = () => {
    const lines = content.split('\n')
    const elements = []
    let i = 0
    
    while (i < lines.length) {
      let line = lines[i]
      
      // Handle inline code first
      line = line.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')
      
      if (line.startsWith('## ')) {
        elements.push(<h2 key={i} dangerouslySetInnerHTML={{ __html: line.slice(3) }} />)
      } else if (line.startsWith('### ')) {
        elements.push(<h3 key={i} dangerouslySetInnerHTML={{ __html: line.slice(4) }} />)
      } else if (line.startsWith('```')) {
        const codeLines = []
        i++
        while (i < lines.length && !lines[i].startsWith('```')) {
          codeLines.push(lines[i])
          i++
        }
        elements.push(<pre key={i} className="code-block"><code>{codeLines.join('\n')}</code></pre>)
      } else if (line.startsWith('|')) {
        const tableLines = [line]
        i++
        while (i < lines.length && lines[i].startsWith('|')) {
          tableLines.push(lines[i])
          i++
        }
        const rows = tableLines.map((row, idx) => {
          const cells = row.split('|').filter(c => c.trim()).map(c => c.trim())
          const isHeader = idx === 0
          return (
            <tr key={idx}>
              {cells.map((cell, cidx) => {
                const cellHtml = cell.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')
                return isHeader ? <th key={cidx} dangerouslySetInnerHTML={{ __html: cellHtml }} /> : <td key={cidx} dangerouslySetInnerHTML={{ __html: cellHtml }} />
              })}
            </tr>
          )
        })
        elements.push(<table key={i} className="docs-table"><tbody>{rows}</tbody></table>)
        continue
      } else if (line.startsWith('- ')) {
        const listItems = [line.slice(2)]
        i++
        while (i < lines.length && lines[i].startsWith('- ')) {
          listItems.push(lines[i].slice(2))
          i++
        }
        elements.push(<ul key={i} className="docs-list">{listItems.map((item, idx) => {
          const itemHtml = item.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')
          return <li key={idx} dangerouslySetInnerHTML={{ __html: itemHtml }} />
        })}</ul>)
        continue
      } else if (line.match(/^\d+\. /)) {
        const listItems = [line.replace(/^\d+\. /, '')]
        i++
        while (i < lines.length && lines[i].match(/^\d+\. /)) {
          listItems.push(lines[i].replace(/^\d+\. /, ''))
          i++
        }
        elements.push(<ol key={i} className="docs-list">{listItems.map((item, idx) => {
          const itemHtml = item.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')
          return <li key={idx} dangerouslySetInnerHTML={{ __html: itemHtml }} />
        })}</ol>)
        continue
      } else if (line.trim()) {
        elements.push(<p key={i} dangerouslySetInnerHTML={{ __html: line }} />)
      }
      i++
    }
    
    return elements
  }
  
  return <div className="doc-content-rendered">{renderContent()}</div>
}

const Docs = () => {
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 })
  const [isLoaded] = useState(true)
  const [activeSection, setActiveSection] = useState('getting-started')

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100
      })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const sections = [
    { id: 'getting-started', title: 'Getting Started' },
    { id: 'authentication', title: 'Token Setup' },
    { id: 'capabilities', title: 'Capabilities' },
    { id: 'command-examples', title: 'Command Examples' },
    { id: 'limits', title: 'Limits & Notes' },
  ]

  const docContent = {
    'getting-started': {
      title: 'Getting Started',
      content: `GitHub Agent is a browser-based assistant for GitHub operations and optional LLM chat.

## Run locally
1. Install dependencies:
\`\`\`bash
npm install
\`\`\`
2. Start development server:
\`\`\`bash
npm run dev
\`\`\`
3. Open the app in your browser.

## First run flow
1. Open the \`Auth\` page.
2. Add your GitHub token (required).
3. Add your GROQ key (optional, only for non-GitHub chat responses).
4. Go to \`Chat\` and start with a GitHub action.

## Session behavior
- Chat sessions are stored in the browser.
- Sessions automatically expire after 24 hours.
- Expired sessions are removed automatically, with no database required.`
    },
    'authentication': {
      title: 'Token Setup',
      content: `## GitHub token (required)
Use the \`Auth\` page button to open GitHub token creation.

Recommended classic token scopes:
- \`repo\`
- \`read:user\`
- \`user:email\`
- \`workflow\`

Paste the token into the app and click \`Save Tokens\`.

## GROQ API key (optional)
- Add your key from \`https://console.groq.com/keys\`.
- If you refer to it as a "Grok key", use the same value here (the app expects a GROQ key).
- This key is used for general Q&A when no GitHub operation is detected.
- GitHub actions still run using your GitHub token even without a GROQ key.

## Storage
- Keys are stored locally in browser storage:
- \`github_token\`
- \`groq_api_key\`

## Security notes
- Never share tokens in screenshots or logs.
- Revoke and regenerate tokens if exposed.
- Use a separate token per environment when possible.`
    },
    'capabilities': {
      title: 'Capabilities',
      content: `## Account and profile
- Show your profile details.
- Count repositories you actually own (live pagination).

## Repository operations
- List repositories with sort and limit behavior.
- Read repository details from \`owner/repo\` or full GitHub repo URL.
- Create, rename/update, and delete repositories.
- Search repositories by query.

## README workflows
- Add or update README in a target repository.
- Verify README write after commit and report commit SHA.
- Add or update profile README in \`username/username\` (profile repo can be created if missing).

## Issues and branches
- List issues for a repository.
- Create issue from chat text.
- Close issue by number.
- List branches for a repository.

## Repository analysis helpers
- Get full repository tree (files/directories).
- Count directories across your latest repositories.

## Upload and push
- Upload folder/files from browser.
- Push to selected repository and optional path.
- Create a new repository and push in one flow.
- Progress states are shown during push (prepare/upload/commit/ref update).`
    },
    'command-examples': {
      title: 'Command Examples',
      content: `Use plain English. Include \`owner/repo\` or a GitHub URL when relevant.

## Profile and repository count
- \`How many repositories do I have?\`
- \`My profile\`

## Repository operations
- \`List 3 most recently created repositories\`
- \`Show repo AnubhavChaturvedi-GitHub/github-agent\`
- \`Create repo github-agent-sandbox\`
- \`Delete repo AnubhavChaturvedi-GitHub/github-agent-sandbox\`
- \`Search repositories for browser automation\`

## README actions
- \`Add this README to AnubhavChaturvedi-GitHub/github-agent\`
- \`Update README in AnubhavChaturvedi-GitHub/github-agent\`
- \`Add this README to my profile\`

## Issues and branches
- \`List issues on AnubhavChaturvedi-GitHub/github-agent\`
- \`Create issue login page breaks on mobile in AnubhavChaturvedi-GitHub/github-agent\`
- \`Close issue 12 on AnubhavChaturvedi-GitHub/github-agent\`
- \`Show branches on AnubhavChaturvedi-GitHub/github-agent\`

## Tree and structure
- \`Show tree for AnubhavChaturvedi-GitHub/github-agent\`
- \`Count directories in my repositories\``
    },
    'limits': {
      title: 'Limits & Notes',
      content: `## API and rate limits
- All GitHub actions use the GitHub REST API.
- Push operations estimate API quota and can fail early when rate limit is too low.

## README commit verification
- README updates are verified by reading the written file after commit.
- If verification fails, the app reports branch/scope/protection hints.

## Input expectations
- For destructive actions, provide exact target repo.
- Ambiguous commands trigger a safe fallback asking for clearer \`owner/repo\` input.

## Browser-only persistence
- Chat history and context are saved in browser storage.
- Active chat sessions automatically rotate after 24 hours.

## Scope of this app
- This is a web UI client, not an installable npm SDK.
- API calls are executed from the app using your configured keys.`
    }
  }

  return (
    <div className="page docs-page">
      <DotBackground mousePosition={mousePosition} />
      <div className={`docs-content ${isLoaded ? 'loaded' : ''}`}>
        <div className="docs-sidebar">
          <h2 className="docs-sidebar-title">Documentation</h2>
          <ul className="docs-nav">
            {sections.map(section => (
              <li key={section.id}>
                <button 
                  className={`docs-nav-link ${activeSection === section.id ? 'active' : ''}`}
                  onClick={() => setActiveSection(section.id)}
                >
                  {section.title}
                </button>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="docs-main">
          <div className="docs-header">
            <Link to="/" className="back-link">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="19" y1="12" x2="5" y2="12"/>
                <polyline points="12 19 5 12 12 5"/>
              </svg>
            </Link>
            <h1>{docContent[activeSection].title}</h1>
          </div>
          <div className="docs-body">
            <DocContent content={docContent[activeSection].content} />
          </div>
        </div>
      </div>
    </div>
  )
}

const Features = () => {
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 })
  const [isLoaded] = useState(true)

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100
      })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const features = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        </svg>
      ),
      title: 'Natural Language GitHub Ops',
      description: 'Run repository workflows in plain English with safer intent parsing and explicit target matching.'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="10"/>
          <polyline points="12 6 12 12 16 14"/>
        </svg>
      ),
      title: 'Live Repository Count',
      description: 'Count owned repositories with live pagination instead of relying on stale public counters.'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
        </svg>
      ),
      title: 'README Commit + Verify',
      description: 'Write README files for repositories or profile repos and verify commit results with branch-aware checks.'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        </svg>
      ),
      title: 'Issues, Branches, Tree',
      description: 'Fetch issues and branches, inspect repository tree, and run directory counts across recent repos.'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
        </svg>
      ),
      title: 'Upload + Push Workflow',
      description: 'Upload files/folders, select target repo/path, push with progress, or create a repository and push in one flow.'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
          <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
        </svg>
      ),
      title: 'Browser Session Memory',
      description: 'Session history stays in browser storage and automatically expires after 24 hours.'
    }
  ]

  return (
    <div className="page features-page">
      <DotBackground mousePosition={mousePosition} />
      <div className={`features-content ${isLoaded ? 'loaded' : ''}`}>
        <div className="features-header">
          <Link to="/" className="back-link">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="19" y1="12" x2="5" y2="12"/>
              <polyline points="12 19 5 12 12 5"/>
            </svg>
          </Link>
          <h1>Features</h1>
          <p>Everything you need to supercharge your GitHub workflow</p>
        </div>

        <div className="features-grid">
          {features.map((feature, idx) => (
            <div key={idx} className="feature-card">
              <div className="feature-card-icon">
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="features-cta">
          <Link to="/chat" className="cta-primary">Try It Now</Link>
          <Link to="/docs" className="cta-secondary">Read Docs</Link>
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/docs" element={<Docs />} />
          <Route path="/features" element={<Features />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
