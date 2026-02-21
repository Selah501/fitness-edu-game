import { useState } from 'react'

const tabs = [
    { id: 'dashboard', label: 'Home', icon: '🏠' },
    { id: 'quiz', label: 'Quiz', icon: '🧠' },
    { id: 'routine', label: 'Workout', icon: '💪' },
    { id: 'pricing', label: 'Premium', icon: '⭐' },
    { id: 'profile', label: 'Profile', icon: '👤' },
]

export default function App({ pages }) {
    const [active, setActive] = useState('dashboard')
    const [user, setUser] = useState({
        name: 'Alex Fit', level: 23, xp: 750, maxXp: 1000,
        streak: 7, quizAcc: 84, rank: 42, isPro: false
    })

    const Page = pages[active]

    return (
        <div style={{
            maxWidth: 480, margin: '0 auto', minHeight: '100vh',
            display: 'flex', flexDirection: 'column', background: 'var(--bg-primary)', position: 'relative'
        }}>
            <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 70 }}>
                <Page user={user} setUser={setUser} />
            </div>
            <nav style={{
                position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)',
                width: '100%', maxWidth: 480, background: 'var(--bg-card)',
                borderTop: '1px solid rgba(255,255,255,0.08)',
                display: 'flex', zIndex: 100
            }}>
                {tabs.map(t => (
                    <button key={t.id} onClick={() => setActive(t.id)}
                        style={{
                            flex: 1, padding: '10px 0', background: 'none', border: 'none',
                            cursor: 'pointer', display: 'flex', flexDirection: 'column',
                            alignItems: 'center', gap: 3,
                            color: active === t.id ? 'var(--neon-green)' : 'var(--text-secondary)',
                            fontSize: '0.65rem', fontWeight: active === t.id ? 700 : 400,
                            transition: 'color 0.2s'
                        }}>
                        <span style={{ fontSize: '1.2rem' }}>{t.icon}</span>
                        {t.label}
                    </button>
                ))}
            </nav>
        </div>
    )
}
