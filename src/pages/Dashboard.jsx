import { useState } from 'react'

const MISSIONS = [
    { id: 1, title: '팔굽혀펴기 30회', category: '상체', progress: 0.6, xp: 50 },
    { id: 2, title: '플랭크 60초', category: '코어', progress: 0, xp: 30 },
    { id: 3, title: '스쿼트 40회', category: '하체', progress: 0, xp: 40 },
]

export default function Dashboard({ user, onNavigate }) {
    const [missions, setMissions] = useState(MISSIONS)

    const startMission = (id) => {
        setMissions(ms => ms.map(m => m.id === id ? { ...m, progress: 1 } : m))
    }

    return (
        <div style={{ padding: '24px 16px' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>안녕하세요 👋</p>
                    <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{user.nickname} <span className="neon-green">님</span></h1>
                </div>
                {user.isPro
                    ? <span className="badge badge-gold">⭐ PRO</span>
                    : <button className="btn btn-ghost" onClick={() => onNavigate('pricing')} style={{ padding: '8px 16px', fontSize: '0.8rem' }}>업그레이드</button>
                }
            </div>

            {/* XP Card */}
            <div className="card" style={{ marginBottom: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{
                            width: 44, height: 44, borderRadius: '50%',
                            background: 'linear-gradient(135deg, var(--neon-green), var(--neon-blue))',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem'
                        }}>🏋️</div>
                        <div>
                            <div style={{ fontWeight: 700, fontSize: '1rem' }}>레벨 {user.level}</div>
                            <div style={{ color: 'var(--text-secondary)', fontSize: '0.78rem' }}>
                                {user.xp} / {user.maxXp} XP
                            </div>
                        </div>
                    </div>
                    <span className="badge badge-green">경험치</span>
                </div>
                <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${(user.xp / user.maxXp) * 100}%` }} />
                </div>
            </div>

            {/* Stats Row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 20 }}>
                {[
                    { emoji: '🔥', label: '연속 출석', value: '7일' },
                    { emoji: '⭐', label: '퀴즈 정답률', value: '84%' },
                    { emoji: '🏆', label: '전국 랭킹', value: '42위' },
                ].map((s, i) => (
                    <div key={i} className="card" style={{ textAlign: 'center', padding: '14px 8px' }}>
                        <div style={{ fontSize: '1.4rem' }}>{s.emoji}</div>
                        <div style={{ fontWeight: 700, fontSize: '1rem', marginTop: 4 }} className={i === 0 ? 'neon-green' : i === 1 ? 'gold' : 'neon-blue'}>{s.value}</div>
                        <div style={{ color: 'var(--text-secondary)', fontSize: '0.65rem', marginTop: 2 }}>{s.label}</div>
                    </div>
                ))}
            </div>

            {/* Today's Missions */}
            <h2 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: 14 }}>🎯 오늘의 미션</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {missions.map(m => (
                    <div key={m.id} className={`card ${m.progress === 1 ? '' : 'pulse'}`} style={{ borderColor: m.progress === 1 ? 'rgba(0,255,136,0.5)' : 'rgba(255,255,255,0.07)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                            <div>
                                <p style={{ fontWeight: 600 }}>{m.title}</p>
                                <span className="badge badge-blue" style={{ marginTop: 4, fontSize: '0.7rem' }}>{m.category}</span>
                            </div>
                            <span style={{ color: 'var(--gold)', fontSize: '0.85rem', fontWeight: 600 }}>+{m.xp} XP</span>
                        </div>
                        <div className="progress-bar" style={{ marginBottom: 12 }}>
                            <div className="progress-fill" style={{ width: `${m.progress * 100}%` }} />
                        </div>
                        {m.progress < 1
                            ? <button className="btn btn-green" style={{ width: '100%', padding: '12px' }} onClick={() => startMission(m.id)}>시작하기</button>
                            : <div style={{ textAlign: 'center', color: 'var(--neon-green)', fontWeight: 700 }}>✅ 완료!</div>
                        }
                    </div>
                ))}
            </div>

            {/* Quick Actions */}
            <h2 style={{ fontSize: '1.05rem', fontWeight: 700, margin: '24px 0 14px' }}>⚡ 빠른 메뉴</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <button className="btn btn-blue" onClick={() => onNavigate('quiz')} style={{ padding: '18px', borderRadius: '14px', fontSize: '1rem' }}>🧠 퀴즈 시작</button>
                <button className="btn btn-ghost" onClick={() => onNavigate('routine')} style={{ padding: '18px', borderRadius: '14px', fontSize: '1rem' }}>💪 루틴 빌더</button>
            </div>
        </div>
    )
}
