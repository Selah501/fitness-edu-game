# 피트니스 교육 게임 기획 명세서

## 서비스 개요
사용자가 게임 형식으로 피트니스 지식을 배우고 운동 루틴을 구성할 수 있는 교육용 웹 기반 게임 서비스.

**NotebookLM 노트북 ID**: `1cecde21-b6b4-497b-8e59-e5a363bf4fa7`

## 핵심 기능 3가지
1. **운동 퀴즈 챌린지**: 피트니스 지식(영양, 운동 자세, 해부학)을 다루는 Q&A 게임. 레벨업 시스템.
2. **맞춤 루틴 빌더**: 체력 수준(초급/중급/고급)과 목표(다이어트/근성장/유연성)를 입력하면 AI가 운동 루틴 생성.
3. **피트니스 RPG 미션**: 매일 실제 운동 미션을 완료하면 캐릭터 성장. 소셜 랭킹 시스템 포함.

## 수익 모델
- 프리미엄 구독: 월 9,900원 / 연 89,000원
- 단건 결제: 19,900원 (전문 코스)

## DB 스키마
- `users`: id, email, name, level, subscription_status
- `quiz_questions`: id, category, difficulty, question, correct_answer
- `user_progress`: id, user_id, quiz_id, score
- `workout_routines`: id, user_id, goal, level, routine_json
- `missions`: id, title, xp_reward, due_date
- `subscriptions`: id, user_id, plan_type, paypal_subscription_id

## 결제 플로우
1. 요금제 선택 → PayPal 결제 클릭
2. PayPal 승인 후 Webhook → Firebase Firestore 구독 상태 업데이트
3. 프리미엄 콘텐츠 활성화

## 주요 화면 (Stitch 디자인 대상)
1. **메인 대시보드**: 오늘의 미션, 랭킹, 퀴즈 버튼
2. **요금제 선택 페이지**: 무료 vs 프리미엄, PayPal 결제 버튼
3. **퀴즈 게임 화면**: 4지선다, 타이머, 점수
4. **루틴 빌더**: 대화형 UI, 루틴 카드
5. **RPG 캐릭터 화면**: 레벨, 미션 이력, 랭킹
