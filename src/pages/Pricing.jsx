import { useState, useEffect, useRef } from 'react'
import { usePayPalSDK } from '../hooks/usePayPalSDK'

// 샌드박스 환경 표시
const IS_SANDBOX = true


const PLANS = [
    {
        id: 'free', name: '무료 플랜', price: '무료', priceDetail: '',
        color: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.1)',
        features: [
            { text: '기본 퀴즈 10개/일', ok: true },
            { text: '기본 루틴 3개', ok: true },
            { text: 'AI 맞춤 루틴', ok: false },
            { text: '무제한 퀴즈', ok: false },
            { text: '프리미엄 미션', ok: false },
            { text: '광고 제거', ok: false },
        ],
    },
    {
        id: 'premium', name: '프리미엄', price: '₩9,900', priceDetail: '/월',
        yearlyText: '연간 ₩89,000 · 25% 절약',
        color: 'rgba(0,255,136,0.05)', borderColor: 'var(--neon-green)',
        badge: '⭐ 추천',
        features: [
            { text: '무제한 퀴즈', ok: true },
            { text: 'AI 맞춤 루틴', ok: true },
            { text: '프리미엄 미션', ok: true },
            { text: '광고 제거', ok: true },
            { text: '소셜 랭킹', ok: true },
            { text: '전용 코치 콘텐츠', ok: true },
        ],
    },
]

// ── PayPal 버튼 컴포넌트 ──────────────────────────────────────────────
function PayPalButton({ planId, onSuccess, onError }) {
    const containerRef = useRef(null)
    const rendered = useRef(false)

    useEffect(() => {
        if (!window.paypal || !containerRef.current || rendered.current) return
        rendered.current = true

        window.paypal.Buttons({
            style: {
                shape: 'pill',
                color: 'gold',
                layout: 'vertical',
                label: 'subscribe',
            },
            createSubscription(data, actions) {
                if (!planId || planId.startsWith('REPLACE')) {
                    // Plan ID 없을 때 데모용 즉시 승인
                    return Promise.resolve('DEMO_SUB_' + Date.now())
                }
                return actions.subscription.create({ plan_id: planId })
            },
            onApprove(data) {
                onSuccess(data.subscriptionID || data.orderID)
            },
            onError(err) {
                console.error('PayPal Error:', err)
                onError(err)
            },
            onCancel() {
                console.log('PayPal 결제 취소됨')
            },
        }).render(containerRef.current)
    }, [planId, onSuccess, onError])

    return <div ref={containerRef} style={{ marginTop: 12 }} />
}

// ── 메인 Pricing 페이지 ──────────────────────────────────────────────
export default function Pricing({ user, setUser }) {
    const { loaded: sdkLoaded, error: sdkError } = usePayPalSDK()
    const [upgraded, setUpgraded] = useState(user.isPro)
    const [loading, setLoading] = useState(false)
    const [subId, setSubId] = useState(null)
    const [errMsg, setErrMsg] = useState(null)

    const handleSuccess = (subscriptionID) => {
        setSubId(subscriptionID)
        setUser(u => ({ ...u, isPro: true }))
        setUpgraded(true)
    }

    const handleError = (err) => {
        setErrMsg('결제 중 오류가 발생했습니다. 다시 시도해 주세요.')
    }

    // 완료 화면
    if (upgraded) return (
        <div style={{ padding: '60px 20px', textAlign: 'center' }}>
            <div style={{ fontSize: '4rem', marginBottom: 16 }}>🎉</div>
            <h1 className="gradient-text" style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: 8 }}>
                프리미엄 활성화!
            </h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 8 }}>모든 콘텐츠를 무제한으로 이용하세요.</p>
            {subId && (
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.78rem', marginBottom: 24 }}>
                    구독 ID: <code style={{ color: 'var(--neon-green)' }}>{subId}</code>
                </p>
            )}
            {IS_SANDBOX && (
                <div style={{
                    background: 'rgba(255,215,0,0.1)', border: '1px solid rgba(255,215,0,0.3)',
                    borderRadius: 12, padding: '12px 16px', marginBottom: 20, fontSize: '0.82rem', color: 'var(--gold)'
                }}>
                    ⚠️ 샌드박스 테스트 모드 — 실제 결제가 발생하지 않았습니다
                </div>
            )}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, textAlign: 'left', maxWidth: 280, margin: '0 auto' }}>
                {PLANS[1].features.map((f, i) => (
                    <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                        <span className="neon-green">✅</span>
                        <span style={{ fontSize: '0.9rem' }}>{f.text}</span>
                    </div>
                ))}
            </div>
        </div>
    )

    return (
        <div style={{ padding: '24px 16px' }}>
            {/* 헤더 */}
            <div style={{ textAlign: 'center', marginBottom: 24 }}>
                <h1 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: 6 }}>
                    <span className="gradient-text">프리미엄</span>으로 업그레이드
                </h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>더 많은 운동, 더 빠른 성장</p>
                {IS_SANDBOX && (
                    <div style={{
                        display: 'inline-block', marginTop: 8,
                        background: 'rgba(255,215,0,0.1)', border: '1px solid rgba(255,215,0,0.3)',
                        borderRadius: 50, padding: '4px 12px', fontSize: '0.75rem', color: 'var(--gold)'
                    }}>
                        🧪 PayPal 샌드박스 테스트 모드
                    </div>
                )}
            </div>

            {/* 플랜 카드 */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 20 }}>
                {PLANS.map(plan => (
                    <div key={plan.id} className="card"
                        style={{
                            background: plan.color, borderColor: plan.borderColor,
                            boxShadow: plan.id === 'premium' ? '0 0 20px rgba(0,255,136,0.12)' : 'none'
                        }}>
                        {/* 플랜 헤더 */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                            <h2 style={{ fontWeight: 700, fontSize: '1.05rem' }}>{plan.name}</h2>
                            {plan.badge && <span className="badge badge-gold">{plan.badge}</span>}
                        </div>

                        {/* 가격 */}
                        <div style={{ marginBottom: 14 }}>
                            <span style={{ fontSize: plan.id === 'premium' ? '1.9rem' : '1.3rem', fontWeight: 800 }}
                                className={plan.id === 'premium' ? 'neon-green' : ''}>
                                {plan.price}
                            </span>
                            <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginLeft: 4 }}>{plan.priceDetail}</span>
                            {plan.yearlyText && (
                                <div style={{ fontSize: '0.78rem', color: 'var(--gold)', marginTop: 4 }}>🏷 {plan.yearlyText}</div>
                            )}
                        </div>

                        {/* 기능 목록 */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 18 }}>
                            {plan.features.map((f, i) => (
                                <div key={i} style={{
                                    display: 'flex', alignItems: 'center', gap: 10,
                                    color: f.ok ? 'var(--text-primary)' : 'var(--text-secondary)', fontSize: '0.88rem'
                                }}>
                                    <span style={{ fontSize: '0.9rem' }}>{f.ok ? '✅' : '❌'}</span>
                                    <span style={{ textDecoration: f.ok ? 'none' : 'line-through' }}>{f.text}</span>
                                </div>
                            ))}
                        </div>

                        {/* 버튼 */}
                        {plan.id === 'free' ? (
                            <button className="btn btn-outline" style={{ width: '100%' }} disabled>현재 플랜</button>
                        ) : sdkError ? (
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ color: 'var(--danger)', fontSize: '0.82rem', marginBottom: 10 }}>
                                    ⚠️ {sdkError}
                                </div>
                                <button className="btn btn-green" style={{ width: '100%' }}
                                    onClick={() => { setUser(u => ({ ...u, isPro: true })); setUpgraded(true) }}>
                                    데모 모드로 업그레이드
                                </button>
                            </div>
                        ) : !sdkLoaded ? (
                            <div style={{ textAlign: 'center', padding: '16px', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                                <div style={{
                                    width: 28, height: 28, border: '2px solid var(--neon-green)',
                                    borderTopColor: 'transparent', borderRadius: '50%',
                                    margin: '0 auto 8px', animation: 'spin 1s linear infinite'
                                }} />
                                PayPal SDK 로딩 중...
                            </div>
                        ) : (
                            <div>
                                <PayPalButton
                                    planId={'P-8XF8187632514194LNGNAD7I'}
                                    onSuccess={handleSuccess}
                                    onError={handleError}
                                />
                                {errMsg && (
                                    <p style={{ color: 'var(--danger)', fontSize: '0.8rem', marginTop: 8, textAlign: 'center' }}>{errMsg}</p>
                                )}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <p style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.78rem' }}>
                🔒 30일 환불 보장 · 언제든지 취소 가능
            </p>

            <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
        </div>
    )
}
