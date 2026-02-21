# 피트니스 교육 게임 — Firebase Firestore 컬렉션 설계

## 컬렉션 구조

### `users/{userId}`
```json
{
  "email": "string",
  "nickname": "string",
  "level": 1,
  "xp": 0,
  "subscription_status": "free | premium",
  "paypal_subscription_id": "string | null",
  "streak_days": 0,
  "total_quiz_count": 0,
  "created_at": "timestamp",
  "updated_at": "timestamp"
}
```

### `quiz_questions/{questionId}`
```json
{
  "category": "근육 해부학 | 영양학 | 운동 과학",
  "difficulty": "초급 | 중급 | 고급",
  "question": "string",
  "choices": ["string", "string", "string", "string"],
  "answer_index": 0,
  "xp_reward": 50
}
```

### `user_progress/{progressId}`
```json
{
  "user_id": "string",
  "quiz_id": "string",
  "score": 100,
  "combo": 3,
  "completed_at": "timestamp"
}
```

### `missions/{missionId}`
```json
{
  "title": "string",
  "category": "상체 | 코어 | 하체 | 전신",
  "xp_reward": 50,
  "due_date": "timestamp",
  "is_active": true
}
```

### `user_missions/{userMissionId}`
```json
{
  "user_id": "string",
  "mission_id": "string",
  "status": "pending | completed",
  "completed_at": "timestamp | null"
}
```

### `subscriptions/{subscriptionId}`
```json
{
  "user_id": "string",
  "plan_type": "monthly | yearly",
  "amount": 9900,
  "currency": "KRW",
  "paypal_subscription_id": "string",
  "start_date": "timestamp",
  "end_date": "timestamp",
  "status": "active | cancelled | expired"
}
```

## Firestore 보안 규칙 (초안)
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    match /quiz_questions/{questionId} {
      allow read: if request.auth != null;
      allow write: if false; // 관리자만 수정
    }
    match /user_progress/{progressId} {
      allow read, write: if request.auth != null && resource.data.user_id == request.auth.uid;
    }
    match /missions/{missionId} {
      allow read: if request.auth != null;
    }
    match /user_missions/{userMissionId} {
      allow read, write: if request.auth != null && resource.data.user_id == request.auth.uid;
    }
    match /subscriptions/{subscriptionId} {
      allow read: if request.auth != null && resource.data.user_id == request.auth.uid;
      allow write: if false; // 서버 측 Webhook만 수정
    }
  }
}
```
