import { useState, type FormEvent } from 'react'
import { login, signup } from './api'
import './App.css'

const TOKEN_STORAGE_KEY = 'fullstack-rpg-token'

function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_STORAGE_KEY) ?? '')
  const [status, setStatus] = useState('계정을 준비하세요.')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const hasToken = token.length > 0

  async function handleAuth(mode: 'signup' | 'login') {
    const trimmedEmail = email.trim()

    if (!trimmedEmail || !password) {
      setStatus('이메일과 비밀번호를 입력하세요.')
      return
    }

    setIsSubmitting(true)
    setStatus(mode === 'signup' ? '계정 생성 중...' : '로그인 중...')

    try {
      if (mode === 'signup') {
        await signup(trimmedEmail, password)
        setStatus('계정 생성 완료. 로그인할 수 있어요.')
        return
      }

      const result = await login(trimmedEmail, password)
      localStorage.setItem(TOKEN_STORAGE_KEY, result.token)
      setToken(result.token)
      setStatus(`${result.user.email} 로그인 완료`)
    } catch (error) {
      setStatus(error instanceof Error ? error.message : '요청 실패')
    } finally {
      setIsSubmitting(false)
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    void handleAuth('login')
  }

  function handleLogout() {
    localStorage.removeItem(TOKEN_STORAGE_KEY)
    setToken('')
    setStatus('로그아웃 완료')
  }

  return (
    <main className="game-shell">
      <section className="game-panel" aria-labelledby="character-title">
        <div className="character-summary">
          <p className="eyebrow">FullStack RPG</p>
          <h1 id="character-title">Character</h1>
          <p className="summary-text">캐릭터 화면 준비 중</p>
          <div className={hasToken ? 'token-badge token-badge-ready' : 'token-badge'}>
            {hasToken ? '토큰 준비됨' : '토큰 없음'}
          </div>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            <span>이메일</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="hero@example.com"
              autoComplete="email"
            />
          </label>

          <label>
            <span>비밀번호</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
            />
          </label>

          <div className="auth-actions">
            <button type="button" onClick={() => void handleAuth('signup')} disabled={isSubmitting}>
              계정 만들기
            </button>
            <button type="submit" disabled={isSubmitting}>
              로그인
            </button>
          </div>
        </form>

        <div className="status-row" aria-live="polite">
          <span>{status}</span>
          {hasToken && (
            <button type="button" className="ghost-button" onClick={handleLogout}>
              로그아웃
            </button>
          )}
        </div>
      </section>
    </main>
  )
}

export default App
