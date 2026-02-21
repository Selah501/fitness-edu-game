import { useState, useEffect } from 'react'

const QUESTIONS = [
    {
        id: 1, category: '💪 근육 해부학', difficulty: '초급',
        question: '삼두근(삼두박근)을 주로 사용하는 운동은?',
        choices: ['바이셉 컬', '트라이셉 딥스', '레그 프레스', '레그 레이즈'],
        answer: 1
    },
    {
        id: 2, category: '🥗 영양학', difficulty: '초급',
        question: '근육 성장에 가장 중요한 3대 영양소 중 하나는?',
        choices: ['탄수화물', '지방', '단백질', '섬유질'],
        answer: 2
    },
    {
        id: 3, category: '🏃 운동 과학', difficulty: '중급',
        question: '근육 성장(비대)을 위한 최적 반복 횟수는?',
        choices: ['1~3회', '4~6회', '8~12회', '20회 이상'],
        answer: 2
    },
    {
        id: 4, category: '💪 근육 해부학', difficulty: '중급',
        question: '데드리프트 동작 시 주동근은?',
        choices: ['대흉근', '삼각근', '척추기립근 + 햄스트링', '이두근'],
        answer: 2
    },
    {
        id: 5, category: '🥗 영양학', difficulty: '고급',
        question: '운동 후 근글리코겐 보충에 가장 적합한 음식은?',
        choices: ['삶은 계란', '아보카도', '바나나 + 쌀밥', '아몬드'],
        answer: 2
    },
]

const TOTAL = QUESTIONS.length

export default function Quiz({ user, setUser }) {
    const [idx, setIdx] = useState(0)
    const [selected, setSelected] = useState(null)
    const [revealed, setRevealed] = useState(false)
    const [score, setScore] = useState(0)
    const [combo, setCombo] = useState(0)
    const [timer, setTimer] = useState(25)
    const [finished, setFinished] = useState(false)

    const q = QUESTIONS[idx]

    useEffect(() => {
        if (revealed || finished) return
        if (timer === 0) { reveal(null); return }
        const t = setTimeout(() => setTimer(s => s - 1), 1000)
        return () => clearTimeout(t)
    }, [timer, revealed, finished])

    const reveal = (choiceIdx) => {
        setSelected(choiceIdx)
        setRevealed(true)
        if (choiceIdx === q.answer) {
            const pts = 50 + combo * 10
            setScore(s => s + pts)
            setCombo(c => c + 1)
        } else {
            setCombo(0)
        }
    }

    const next = () => {
        if (idx + 1 >= TOTAL) { setFinished(true); return }
        setIdx(i => i + 1)
        setSelected(null)
        setRevealed(false)
        setTimer(25)
    }

    const restart = () => {
        setIdx(0); setSelected(null); setRevealed(false)
        setScore(0); setCombo(0); setTimer(25); setFinished(false)
    }

    if (finished) return (
        <div style={{ padding: '40px 20px', textAlign: 'center' }}>
            <div style={{ fontSize: '4rem', marginBottom: 16 }}>🎉</div>
            <h1 className="gradient-text" style={{ fontSize: '2rem', fontWeight: 800, marginBottom: 8 }}>퀴즈 완료!</h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>총 {TOTAL}문제 완료</p>
            <div className="card card-glow" style={{ marginBottom: 24 }}>
                <div style={{ fontSize: '3rem', fontWeight: 800, marginBottom: 4 }} className="neon-green">{score}</div>
                <div style={{ color: 'var(--text-secondary)' }}>획득 점수</div>
            </div>
            <button className="btn btn-green" style={{ width: '100%', marginBottom: 12 }} onClick={restart}>다시 도전하기</button>
        </div>
    )

    return (
        <div style={{ padding: '20px 16px' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>{q.category}</div>
                    <div style={{ fontWeight: 600 }}>{idx + 1} / {TOTAL}</div>
                </div>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                    <span style={{ color: 'var(--gold)', fontWeight: 700 }}>🔥 {score}</span>
                    {combo > 1 && <span style={{ color: 'var(--neon-blue)', fontWeight: 700 }}>⚡ ×{combo}</span>}
                </div>
            </div>

            {/* Timer */}
            <div style={{ textAlign: 'center', marginBottom: 16 }}>
                <div style={{
                    width: 60, height: 60, borderRadius: '50%', margin: '0 auto',
                    border: `3px solid ${timer <= 5 ? 'var(--danger)' : 'var(--neon-blue)'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: timer <= 5 ? 'var(--danger)' : 'var(--neon-blue)',
                    fontWeight: 800, fontSize: '1.3rem',
                    boxShadow: `0 0 15px ${timer <= 5 ? 'rgba(255,71,87,0.4)' : 'rgba(0,191,255,0.3)'}`
                }}>{timer}</div>
            </div>

            {/* Progress */}
            <div className="progress-bar" style={{ marginBottom: 20 }}>
                <div className="progress-fill" style={{ width: `${((idx) / TOTAL) * 100}%` }} />
            </div>

            {/* Question */}
            <div className="card" style={{ marginBottom: 20, textAlign: 'center', padding: '24px 20px' }}>
                <span className="badge badge-blue" style={{ marginBottom: 12, display: 'inline-block' }}>{q.difficulty}</span>
                <p style={{ fontSize: '1.1rem', fontWeight: 600, lineHeight: 1.6 }}>{q.question}</p>
            </div>

            {/* Choices */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
                {q.choices.map((c, i) => {
                    let bg = 'rgba(255,255,255,0.05)'
                    let border = 'rgba(255,255,255,0.1)'
                    let color = 'var(--text-primary)'
                    if (revealed) {
                        if (i === q.answer) { bg = 'rgba(0,255,136,0.15)'; border = 'var(--neon-green)'; color = 'var(--neon-green)' }
                        else if (i === selected && selected !== q.answer) { bg = 'rgba(255,71,87,0.15)'; border = 'var(--danger)'; color = 'var(--danger)' }
                    } else if (i === selected) {
                        bg = 'rgba(0,191,255,0.15)'; border = 'var(--neon-blue)'
                    }
                    return (
                        <button
                            key={i}
                            disabled={revealed}
                            onClick={() => !revealed && reveal(i)}
                            style={{
                                background: bg, border: `1px solid ${border}`, color,
                                borderRadius: '14px', padding: '16px 20px',
                                textAlign: 'left', fontWeight: 600, fontSize: '0.95rem',
                                cursor: revealed ? 'default' : 'pointer',
                                transition: 'all 0.2s', fontFamily: 'Space Grotesk, sans-serif',
                                display: 'flex', alignItems: 'center', gap: 12
                            }}
                        >
                            <span style={{ color: 'var(--text-secondary)', minWidth: 20 }}>{String.fromCharCode(65 + i)})</span>
                            {c}
                            {revealed && i === q.answer && <span style={{ marginLeft: 'auto' }}>✅</span>}
                            {revealed && i === selected && selected !== q.answer && <span style={{ marginLeft: 'auto' }}>❌</span>}
                        </button>
                    )
                })}
            </div>

            {revealed && (
                <button className="btn btn-blue" style={{ width: '100%' }} onClick={next}>
                    {idx + 1 >= TOTAL ? '결과 보기 🎉' : '다음 문제 →'}
                </button>
            )}
        </div>
    )
}
