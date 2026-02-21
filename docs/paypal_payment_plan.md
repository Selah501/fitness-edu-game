# PayPal 결제 연동 명세서 — 피트니스 교육 게임

## 1. 현재 상태 점검 (2026-02-22)

| 항목 | 상태 | 원인 |
|---|---|---|
| PayPal MCP 연결 | ❌ 401 오류 | Access Token 캐시 없음 |
| 상품(Product) 생성 | ⏳ 대기 | 토큰 갱신 후 진행 |
| 구독 플랜 생성 | ⏳ 대기 | 상품 생성 후 진행 |
| 프론트 결제 UI | ✅ 완료 | Pricing.jsx 구현됨 |

---

## 2. PayPal 토큰 갱신 방법

### 방법 A: MCP 설정 파일 업데이트
```
위치: C:\Users\user\AppData\Roaming\Code\User\globalStorage\...opencode.json
또는: C:\Users\user\.config\opencode\config.json

항목 수정:
  "PAYPAL_CLIENT_ID": "실제_클라이언트_ID"
  "PAYPAL_CLIENT_SECRET": "실제_시크릿_키"
  "PAYPAL_ENVIRONMENT": "sandbox"  ← 테스트 환경
```

### 방법 B: PayPal Developer Console에서 확인
1. https://developer.paypal.com/dashboard/ 접속
2. **My Apps & Credentials** → 앱 선택
3. **Client ID** 와 **Secret Key** 복사
4. MCP 설정 파일에 업데이트

---

## 3. 토큰 갱신 후 실행할 PayPal MCP 순서

### Step 1: 상품 생성
```
도구: mcp_paypal-mcp-server_create_product
입력:
  name: "Fitness Edu Game Premium"
  type: "SERVICE"
  category: "SOFTWARE"
  description: "피트니스 교육 게임 프리미엄 구독 — 무제한 퀴즈/AI 루틴/프리미엄 미션"
```

### Step 2: 월간 구독 플랜 생성
```
도구: mcp_paypal-mcp-server_create_subscription_plan
입력:
  product_id: [Step 1에서 받은 ID]
  name: "피트니스 게임 프리미엄 (월간)"
  billing_cycles:
    - frequency: { interval_unit: MONTH, interval_count: 1 }
      tenure_type: REGULAR
      sequence: 1
      total_cycles: 0  (무기한)
      pricing_scheme:
        fixed_price: { currency_code: USD, value: "7.62" }  ← 9,900원 ≈ $7.62
```

### Step 3: 연간 구독 플랜 생성
```
동일 방식, value: "68.46"  ← 89,000원 ≈ $68.46
interval_unit: YEAR, interval_count: 1
```

---

## 4. 프론트엔드 통합 방법 (Pricing.jsx)

### PayPal JS SDK 추가 (index.html)
```html
<script src="https://www.paypal.com/sdk/js?client-id=YOUR_CLIENT_ID&vault=true&intent=subscription"></script>
```

### 구독 버튼 코드 (handleSubscribe 교체)
```javascript
// Pricing.jsx의 handleSubscribe 함수를 아래로 교체
const handleSubscribe = () => {
  window.paypal.Buttons({
    style: { shape: 'pill', color: 'gold', layout: 'vertical', label: 'subscribe' },
    createSubscription: function(data, actions) {
      return actions.subscription.create({
        plan_id: 'YOUR_PLAN_ID'  // Step 2에서 생성한 플랜 ID
      });
    },
    onApprove: function(data, actions) {
      // 구독 성공 → Firebase Firestore 업데이트
      console.log('구독 ID:', data.subscriptionID);
      setUser(u => ({ ...u, isPro: true }));
      setUpgraded(true);
      // TODO: Firebase Function으로 Firestore 구독 상태 업데이트
    }
  }).render('#paypal-button-container');
}
```

---

## 5. Firebase ↔ PayPal Webhook 연동 (배포 후 설정)

```
PayPal Webhook 이벤트:
  - BILLING.SUBSCRIPTION.ACTIVATED → Firestore user 구독 상태 → premium
  - BILLING.SUBSCRIPTION.CANCELLED → Firestore user 구독 상태 → free
  - PAYMENT.SALE.COMPLETED → subscriptions 컬렉션 기록

Firebase Cloud Functions (구현 예정):
  functions/src/paypalWebhook.js
```

---

## 6. 테스트 계정 (Sandbox)

- 구매자 테스트 계정: PayPal Developer > Sandbox Accounts 에서 생성
- 테스트 카드: 4111 1111 1111 1111 (VISA 테스트)

---

**작성일**: 2026-02-22 | **담당**: AI 자가치유 자동 생성
