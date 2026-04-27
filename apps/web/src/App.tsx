import { useEffect, useState, type FormEvent } from 'react'
import { getCurrentCharacter, login, signup, type Character } from './api'
import './App.css'

const TOKEN_STORAGE_KEY = 'fullstack-rpg-token'

function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_STORAGE_KEY) ?? '')
  const [character, setCharacter] = useState<Character | null>(null)
  const [characterStatus, setCharacterStatus] = useState('로그인하면 캐릭터 정보를 불러옵니다.')
  const [status, setStatus] = useState('계정을 준비하세요.')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isCharacterLoading, setIsCharacterLoading] = useState(false)

  const hasToken = token.length > 0

  useEffect(() => {
    let ignore = false

    async function loadCharacter() {
      if (!token) {
        setCharacter(null)
        setCharacterStatus('로그인하면 캐릭터 정보를 불러옵니다.')
        return
      }

      setIsCharacterLoading(true)
      setCharacterStatus('캐릭터 정보를 불러오는 중...')

      try {
        const nextCharacter = await getCurrentCharacter(token)

        if (ignore) {
          return
        }

        setCharacter(nextCharacter)
        setCharacterStatus(
          nextCharacter
            ? `${nextCharacter.name} 캐릭터를 불러왔어요.`
            : '아직 캐릭터가 없습니다. 다음 단계에서 생성 흐름을 연결합니다.',
        )
      } catch (error) {
        if (ignore) {
          return
        }

        setCharacter(null)
        setCharacterStatus(error instanceof Error ? error.message : '캐릭터 정보를 불러오지 못했습니다.')
      } finally {
        if (!ignore) {
          setIsCharacterLoading(false)
        }
      }
    }

    void loadCharacter()

    return () => {
      ignore = true
    }
  }, [token])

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
    setCharacter(null)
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
          <div className="character-card">
            <p className="character-state">
              {isCharacterLoading ? '캐릭터 확인 중...' : characterStatus}
            </p>
            {character && (
              <dl className="stat-grid">
                <div>
                  <dt>이름</dt>
                  <dd>{character.name}</dd>
                </div>
                <div>
                  <dt>레벨</dt>
                  <dd>{character.level}</dd>
                </div>
                <div>
                  <dt>HP</dt>
                  <dd>
                    {character.hp}/{character.maxHp}
                  </dd>
                </div>
                <div>
                  <dt>골드</dt>
                  <dd>{character.gold}</dd>
                </div>
              </dl>
            )}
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
