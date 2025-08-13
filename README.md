# Vivid Dream - 목표 달성을 위한 꿈의 시작

Vivid Dream은 개인의 목표 설정과 달성을 도와주는 웹 애플리케이션입니다. D-day 카운터, 단계별 To-do 리스트, 완료된 목표 보관함 기능을 제공합니다.

## 🌟 주요 기능

### 1. 목표 설정 및 D-day 표시
- 목표 이름과 달성 날짜 설정
- 실시간 D-day 카운터 표시
- 가장 가까운 목표를 메인 화면에 표시

### 2. 단계별 To-do 리스트 관리
- **하루 목표**: 일일 단위의 세부 목표
- **일주일 목표**: 주간 단위의 중간 목표  
- **한달 목표**: 월간 단위의 큰 목표
- 체크박스로 완료 상태 관리

### 3. 완료된 목표 보관함
- 모든 To-do가 완료된 목표는 자동으로 보관함으로 이동
- 달성률과 완료일 표시
- 과거 성취 기록 보관

### 4. 사용자 친화적 인터페이스
- 반응형 디자인으로 모바일/데스크톱 지원
- 직관적인 네비게이션
- 부드러운 애니메이션 효과

## 🚀 시작하기

### 요구사항
- 웹 브라우저 (Chrome, Firefox, Safari, Edge 등)
- 인터넷 연결 (폰트 및 아이콘 로딩용)

### 설치 및 실행
1. 프로젝트 파일을 다운로드하거나 클론합니다
2. `index.html` 파일을 웹 브라우저에서 엽니다
3. 바로 사용할 수 있습니다!

### 파일 구조
```
vivid-dream/
├── index.html          # 메인 HTML 파일
├── styles.css          # 스타일시트
├── script.js           # JavaScript 기능
└── README.md           # 프로젝트 설명서
```

## 📱 사용법

### 목표 설정하기
1. 메인 화면에서 "목표 설정하기" 버튼 클릭
2. 목표 이름과 달성 날짜 입력
3. "목표 저장" 버튼으로 저장

### To-do 리스트 관리
1. 목표 카드를 클릭하여 상세 화면으로 이동
2. 하루/일주일/한달 목표 섹션에서 "+" 버튼 클릭
3. To-do 이름 입력 후 추가
4. 체크박스로 완료 상태 변경

### 보관함 확인
1. 상단 네비게이션의 "보관함" 버튼 클릭
2. 완료된 목표들과 달성률 확인

## 💾 데이터 저장

- 모든 데이터는 브라우저의 LocalStorage에 저장됩니다
- 브라우저를 닫아도 데이터가 유지됩니다
- 다른 기기에서는 데이터가 공유되지 않습니다

## 🎨 디자인 특징

- **그라데이션 배경**: 보라색 계열의 아름다운 그라데이션
- **카드 기반 레이아웃**: 깔끔하고 모던한 카드 디자인
- **부드러운 애니메이션**: 사용자 경험을 향상시키는 전환 효과
- **반응형 디자인**: 모든 화면 크기에서 최적화된 표시

## 🔧 기술 스택

- **HTML5**: 시맨틱 마크업
- **CSS3**: Flexbox, Grid, 애니메이션, 반응형 디자인
- **JavaScript (ES6+)**: 모듈화된 코드, LocalStorage API
- **Font Awesome**: 아이콘 라이브러리
- **Google Fonts**: Noto Sans KR 폰트

## 🌐 인터넷 배포하기

### GitHub Pages를 통한 무료 배포 (추천)

1. **GitHub 계정 생성**
   - [GitHub.com](https://github.com)에서 계정을 만듭니다

2. **새 저장소 생성**
   - GitHub에서 새 저장소를 만듭니다 (예: `vivid-dream`)
   - 저장소 이름을 `username.github.io`로 설정하면 더 간단합니다

3. **파일 업로드**
   ```bash
   # 현재 폴더에서 Git 초기화
   git init
   git add .
   git commit -m "Initial commit"
   
   # GitHub 저장소에 연결
   git remote add origin https://github.com/username/vivid-dream.git
   git branch -M main
   git push -u origin main
   ```

4. **GitHub Pages 활성화**
   - 저장소 설정 → Pages → Source를 "Deploy from a branch"로 설정
   - Branch를 "main"으로 선택
   - Save 클릭

5. **배포 완료**
   - 몇 분 후 `https://username.github.io/vivid-dream`에서 접속 가능

### 다른 무료 호스팅 서비스들

#### Netlify
1. [Netlify.com](https://netlify.com)에서 계정 생성
2. "New site from Git" 클릭
3. GitHub 저장소 연결
4. 자동 배포 완료

#### Vercel
1. [Vercel.com](https://vercel.com)에서 계정 생성
2. "New Project" 클릭
3. GitHub 저장소 import
4. 자동 배포 완료

#### Firebase Hosting
1. [Firebase.google.com](https://firebase.google.com)에서 프로젝트 생성
2. Firebase CLI 설치 및 로그인
3. `firebase init hosting` 실행
4. `firebase deploy` 실행

## 🚀 향후 개선 계획

- [ ] 목표 카테고리 분류 기능
- [ ] 목표 공유 기능
- [ ] 진행률 차트 및 통계
- [ ] 알림 기능
- [ ] 다크 모드 지원
- [ ] 데이터 백업/복원 기능

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다.

## 🤝 기여하기

버그 리포트, 기능 제안, 코드 기여를 환영합니다!

---

**Vivid Dream**으로 당신의 꿈을 현실로 만들어보세요! ✨
