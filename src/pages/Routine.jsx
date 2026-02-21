import { useState } from 'react'

const ROUTINES = {
    '다이어트': {
        '초급': ['워킹 30분', '바디웨이트 스쿼트 3×15', '팔굽혀펴기 3×10', '플랭크 3×30초', '쿨다운 스트레칭 10분'],
        '중급': ['런닝 40분', '런지 3×12', '버피 3×10', '산악달리기 3×20', '코어 서킷 10분'],
        '고급': ['인터벌 러닝 45분 (HIIT)', '점프 스쿼트 4×15', '스파이더맨 플랭크 4×12', '배틀로프 3×30초', '요가 쿨다운 15분'],
    },
    '근성장': {
        '초급': ['벤치프레스 3×10', '숄더프레스 3×10', '바벨 스쿼트 3×10', '루마니안 데드리프트 3×10', '컬 3×12'],
        '중급': ['벤치프레스 4×8', '데드리프트 4×6', '업라이트 로우 4×10', '덤벨 런지 3×12', '케이블 컬 3×15'],
        '고급': ['파워클린 5×5', '프레스 4×6', '스쿼트 5×5', '데드리프트 1×5 (중량)', '격리 운동 슈퍼셋'],
    },
    '유연성': {
        '초급': ['고양이-소 자세 3×10', '비둘기 자세 2분/측', '앞으로 굽히기 3×30초', '어깨 스트레칭 각 30초', '어린이 자세 2분'],
        '중급': ['태양경배 5회', '전사 1/2 각 60초', '다운독 1분', '허벅지 앞 스트레칭 각 45초', '등 꽈배기 각 45초'],
        '고급': ['사지 요가 플로우 30분', '분할 자세 연습', '브릿지 with 발차기', '깊은 고관절 스트레칭 시퀀스 20분'],
    },
}

export default function Routine({ user }) {
    const [goal, setGoal] = useState('')
    const [level, setLevel] = useState('')
    const [routine, setRoutine] = useState(null)

    const generate = () => {
        const list = ROUTINES[goal]?.[level] || []
        setRoutine(list)
    }

    return (
        <div style={{ padding: '24px 16px' }}>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: 6 }}>💪 AI 루틴 빌더</h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>목표와 레벨을 선택하면 맞춤 루틴을 생성합니다</p>

            <div className="card" style={{ marginBottom: 20 }}>
                <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>🎯 운동 목표</label>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
                    {['다이어트', '근성장', '유연성'].map(g => (
                        <button key={g} className={`btn ${goal === g ? 'btn-green' : 'btn-ghost'}`}
                            style={{ padding: '10px 18px', fontSize: '0.9rem' }} onClick={() => setGoal(g)}>{g}</button>
                    ))}
                </div>

                <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>📊 체력 레벨</label>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 24 }}>
                    {['초급', '중급', '고급'].map(l => (
                        <button key={l} className={`btn ${level === l ? 'btn-blue' : 'btn-ghost'}`}
                            style={{ padding: '10px 18px', fontSize: '0.9rem' }} onClick={() => setLevel(l)}>{l}</button>
                    ))}
                </div>

                <button className="btn btn-green" style={{ width: '100%' }}
                    disabled={!goal || !level} onClick={generate}>
                    🤖 루틴 생성하기
                </button>
            </div>

            {routine && (
                <div className="fade-in">
                    <h2 style={{ fontWeight: 700, marginBottom: 14 }}>
                        ✨ <span className="gradient-text">{goal} {level} 루틴</span>
                    </h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                        {routine.map((ex, i) => (
                            <div key={i} className="card" style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                                <div style={{
                                    width: 36, height: 36, borderRadius: '50%',
                                    background: `hsl(${130 + i * 30},80%,40%)`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontWeight: 800, fontSize: '0.9rem', color: 'white', flexShrink: 0
                                }}>{i + 1}</div>
                                <div>
                                    <p style={{ fontWeight: 600 }}>{ex}</p>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.78rem' }}>단계 {i + 1}/{routine.length}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div style={{ marginTop: 20, textAlign: 'center', padding: '16px', background: 'rgba(0,255,136,0.07)', borderRadius: 14, border: '1px solid rgba(0,255,136,0.2)' }}>
                        <span className="neon-green" style={{ fontWeight: 700 }}>🔥 예상 소모 칼로리: {150 + routine.length * 30}~{220 + routine.length * 40} kcal</span>
                    </div>
                </div>
            )}
        </div>
    )
}
