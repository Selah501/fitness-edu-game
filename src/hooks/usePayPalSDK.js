import { useEffect, useState } from 'react'

// Sandbox Client ID (테스트용 - 실제 서비스 시 환경변수로 교체)
const SANDBOX_CLIENT_ID = 'AaOnGk4TnA2Bm36Wf_j4NE5A0-FwWuJ7tSKxHqq9oi9dWkBKHae8jW4IsAk6GRsVfNGmMJM0u4bIRmts'

export function usePayPalSDK() {
    const [loaded, setLoaded] = useState(false)
    const [error, setError] = useState(null)

    useEffect(() => {
        // 이미 로드됐으면 스킵
        if (window.paypal) {
            setLoaded(true)
            return
        }

        const script = document.createElement('script')
        script.src = `https://www.paypal.com/sdk/js?client-id=${SANDBOX_CLIENT_ID}&vault=true&intent=subscription&currency=USD`
        script.async = true
        script.onload = () => {
            console.log('PayPal SDK loaded ✅')
            setLoaded(true)
        }
        script.onerror = () => {
            console.error('PayPal SDK load failed ❌')
            setError('PayPal SDK 로드 실패')
        }

        document.body.appendChild(script)
    }, [])

    return { loaded, error }
}

export { SANDBOX_CLIENT_ID }
