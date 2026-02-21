import requests
import json
import base64

CLIENT_ID = "AaOnGk4TnA2Bm36Wf_j4NE5A0-FwWuJ7tSKxHqq9oi9dWkBKHae8jW4IsAk6GRsVfNGmMJM0u4bIRmts"
SECRET    = "EAaKm87QMZqbvxjCJeAGuw2I3_bvZ8KYNpSNmcEAXILJA3FBfHsT5HqmJtVTzwbEiuUQ31DKzrh9xxhc"
BASE      = "https://api-m.sandbox.paypal.com"

# 1. OAuth 토큰 발급
creds = base64.b64encode(f"{CLIENT_ID}:{SECRET}".encode()).decode()
r = requests.post(f"{BASE}/v1/oauth2/token",
    headers={"Authorization": f"Basic {creds}", "Content-Type": "application/x-www-form-urlencoded"},
    data="grant_type=client_credentials")
token = r.json().get("access_token")
print("Token:", token[:20] + "..." if token else "FAILED", r.status_code)

H = {"Authorization": f"Bearer {token}", "Content-Type": "application/json"}

# 2. 상품 생성
r2 = requests.post(f"{BASE}/v1/catalogs/products", headers=H, json={
    "name": "Fitness Edu Game Premium",
    "type": "SERVICE",
    "category": "SOFTWARE",
    "description": "Global fitness education game - unlimited quiz, AI routine, premium missions"
})
product = r2.json()
product_id = product.get("id")
print("Product:", product_id, r2.status_code)

# 3. 월간 플랜 생성 ($7.99/month)
r3 = requests.post(f"{BASE}/v1/billing/plans", headers=H, json={
    "product_id": product_id,
    "name": "Fitness Game Premium - Monthly",
    "description": "Monthly premium subscription for Fitness Edu Game",
    "status": "ACTIVE",
    "billing_cycles": [{
        "frequency": {"interval_unit": "MONTH", "interval_count": 1},
        "tenure_type": "REGULAR",
        "sequence": 1,
        "total_cycles": 0,
        "pricing_scheme": {"fixed_price": {"value": "7.99", "currency_code": "USD"}}
    }],
    "payment_preferences": {
        "auto_bill_outstanding": True,
        "payment_failure_threshold": 3
    }
})
plan = r3.json()
plan_id = plan.get("id")
print("Plan ID:", plan_id, r3.status_code)
print(json.dumps(plan, indent=2))
