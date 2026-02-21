const RANKING = [
    { rank: 1, name: '철인삼식', level: 87, score: 9840, emoji: '🥇' },
    { rank: 2, name: '헬스여신', level: 72, score: 8720, emoji: '🥈' },
    { rank: 3, name: '런닝맨', level: 65, score: 7910, emoji: '🥉' },
    { rank: 4, name: '나다운바디', level: 58, score: 6540, emoji: '4' },
    { rank: 42, name: '김피트', level: 23, score: 2340, emoji: '👤', isMe: true },
]

export default function Profile({ user, onNavigate }) {
    return (
        <div style={{ padding: '24px 16px' }}>
            {/* Profile Header */}
            <div className="card card-glow" style={{ textAlign: 'center', marginBottom: 20, padding: '28px 20px' }}>
                <div style={{
                    width: 80, height: 80, borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--neon-green), var(--neon-blue))',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '2.5rem', margin: '0 auto 16px'
                }}>🏋️</div>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: 4 }}>{user.nickname}</h1>
                <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 16 }}>
                    <span className="badge badge-green">Lv.{user.level}</span>
                    {user.isPro && <span className="badge badge-gold">⭐ PRO</span>}
                </div>
                <div className="progress-bar" style={{ marginBottom: 8 }}>
                    <div className="progress-fill" style={{ width: `${(user.xp / user.maxXp) * 100}%` }} />
                </div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                    {user.xp} / {user.maxXp} XP — 다음 레벨까지 {user.maxXp - user.xp} XP
                </div>
            </div>

            {/* Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
                {[
                    { label: '완료 퀴즈', value: '127', icon: '🧠' },
                    { label: '완료 미션', value: '43', icon: '🎯' },
                    { label: '연속 출석', value: '7일', icon: '🔥' },
                    { label: '총 획득 XP', value: '4,320', icon: '⭐' },
                ].map((s, i) => (
                    <div key={i} className="card" style={{ textAlign: 'center', padding: '18px 12px' }}>
                        <span style={{ fontSize: '1.8rem' }}>{s.icon}</span>
                        <div style={{ fontWeight: 800, fontSize: '1.3rem', marginTop: 6 }} className="gradient-text">{s.value}</div>
                        <div style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', marginTop: 4 }}>{s.label}</div>
                    </div>
                ))}
            </div>

            {/* Ranking */}
            <h2 style={{ fontWeight: 700, marginBottom: 14 }}>🏆 전국 랭킹</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 20 }}>
                {RANKING.map((r, i) => (
                    <div key={i} className={`card ${r.isMe ? 'card-glow' : ''}`}
                        style={{
                            display: 'flex', alignItems: 'center', gap: 14, padding: '14px 18px',
                            background: r.isMe ? 'rgba(0,255,136,0.07)' : 'var(--bg-card)'
                        }}>
                        <div style={{
                            fontWeight: 800, width: 28, textAlign: 'center', fontSize: r.rank <= 3 ? '1.4rem' : '1rem',
                            color: r.isMe ? 'var(--neon-green)' : 'var(--text-secondary)'
                        }}>
                            {r.emoji}
                        </div>
                        <div style={{ flex: 1 }}>
                            <div style={{ fontWeight: 700, color: r.isMe ? 'var(--neon-green)' : 'var(--text-primary)' }}>
                                {r.name} {r.isMe && <span style={{ fontSize: '0.7rem', fontWeight: 400, color: 'var(--text-secondary)' }}>(나)</span>}
                            </div>
                            <div style={{ color: 'var(--text-secondary)', fontSize: '0.78rem' }}>Lv.{r.level}</div>
                        </div>
                        <div style={{ fontWeight: 700, color: 'var(--gold)' }}>{r.score.toLocaleString()}점</div>
                    </div>
                ))}
            </div>

            {/* Upgrade CTA */}
            {!user.isPro && (
                <div className="card" style={{ textAlign: 'center', background: 'rgba(0,255,136,0.07)', border: '1px solid rgba(0,255,136,0.2)' }}>
                    <p style={{ marginBottom: 12, fontWeight: 600 }}>🚀 프리미엄 랭킹에 도전하세요!</p>
                    <button className="btn btn-green" style={{ width: '100%' }} onClick={() => onNavigate('pricing')}>
                        프리미엄 업그레이드
                    </button>
                </div>
            )}
        </div>
    )
}
