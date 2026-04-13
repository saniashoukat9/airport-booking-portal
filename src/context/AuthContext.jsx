import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useEffect,
} from 'react'
import { STORAGE_KEYS, defaultUsers } from '../data/seed'

const AuthContext = createContext(null)

function loadUsers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.users)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.length) return parsed
    }
  } catch {
    /* ignore */
  }
  localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(defaultUsers))
  return [...defaultUsers]
}

function loadSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.session)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(loadUsers)
  const [session, setSession] = useState(loadSession)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users))
  }, [users])

  useEffect(() => {
    if (session?.userId) {
      localStorage.setItem(STORAGE_KEYS.session, JSON.stringify(session))
    } else {
      localStorage.removeItem(STORAGE_KEYS.session)
    }
  }, [session])

  const user = useMemo(() => {
    if (!session?.userId) return null
    return users.find((u) => u.id === session.userId) ?? null
  }, [session, users])

  const login = useCallback((email, password) => {
    const found = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    )
    if (!found) return { ok: false, error: 'Invalid email or password.' }
    setSession({ userId: found.id })
    return { ok: true }
  }, [users])

  const logout = useCallback(() => setSession(null), [])

  const register = useCallback((payload) => {
    const { name, email, password, phone } = payload
    if (users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase())) {
      return { ok: false, error: 'An account with this email already exists.' }
    }
    const id = `u_${Date.now()}`
    const newUser = {
      id,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      role: 'passenger',
      phone: phone?.trim() || '',
    }
    setUsers((prev) => [...prev, newUser])
    setSession({ userId: id })
    return { ok: true }
  }, [users])

  const updateProfile = useCallback((userId, updates) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, ...updates } : u))
    )
  }, [])

  const adminCreateUser = useCallback((payload) => {
    const { name, email, password, role, phone } = payload
    if (users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase())) {
      return { ok: false, error: 'Email already in use.' }
    }
    const id = `u_${Date.now()}`
    setUsers((prev) => [
      ...prev,
      {
        id,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
        role,
        phone: phone?.trim() || '',
      },
    ])
    return { ok: true }
  }, [users])

  const adminDeleteUser = useCallback((userId) => {
    setUsers((prev) => prev.filter((u) => u.id !== userId))
    setSession((s) => (s?.userId === userId ? null : s))
  }, [])

  const value = useMemo(
    () => ({
      user,
      users,
      login,
      logout,
      register,
      updateProfile,
      adminCreateUser,
      adminDeleteUser,
    }),
    [
      user,
      users,
      login,
      logout,
      register,
      updateProfile,
      adminCreateUser,
      adminDeleteUser,
    ]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components -- context module pattern
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
