# ⚔️ Fantasy Quest Board - Todo App

판타지 테마의 Todo 애플리케이션 (Spring Boot + React)

## 🎯 프로젝트 개요

React + Spring Boot + SQL Server Express로 구현한 학습용 Todo 앱

**핵심 기능:**
- ✅ CRUD 작업 (Create, Read, Update, Delete)
- 🎖️ 우선순위 관리 (URGENT, HIGH, NORMAL, LOW)
- 📊 상태별 필터링 (TODO, IN_PROGRESS, COMPLETED)
- 🎨 판타지 테마 UI
- 🔄 React Hooks 사용 (useState, useEffect)
- 🌐 RESTful API 연동

## 📁 프로젝트 구조

```
spring_project_practice_1/
├── backend/                 # Spring Boot
│   ├── src/main/java/com/fantasy/todo/
│   │   ├── TodoApplication.java
│   │   ├── model/Todo.java
│   │   ├── repository/TodoRepository.java
│   │   ├── service/TodoService.java
│   │   └── controller/TodoController.java
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml
│
└── frontend/                # React
    ├── src/
    │   ├── components/
    │   │   ├── TodoForm.jsx
    │   │   ├── TodoItem.jsx
    │   │   └── TodoList.jsx
    │   ├── hooks/
    │   │   └── useTodos.js
    │   ├── api/
    │   │   └── todoApi.js
    │   ├── styles/
    │   │   └── fantasy.css
    │   ├── App.jsx
    │   └── main.jsx
    └── package.json
```

## 🚀 실행 방법

### 1️⃣ 데이터베이스 설정

SQL Server Express에서 데이터베이스 생성:

```sql
CREATE DATABASE FantasyTodoDB;
```

`backend/src/main/resources/application.properties`에서 DB 연결 정보 수정:

```properties
spring.datasource.username=sa
spring.datasource.password=YourPassword123  # 실제 비밀번호로 변경
```

### 2️⃣ 백엔드 실행

```bash
cd backend
mvn spring-boot:run
```

서버 실행: `http://localhost:8080`

### 3️⃣ 프론트엔드 실행

```bash
cd frontend
npm install
npm run dev
```

앱 실행: `http://localhost:3000`

## 📚 학습 포인트

### Spring Boot
- **Entity**: JPA `@Entity`, `@Table`, `@Enumerated`
- **Repository**: `JpaRepository` 상속, 커스텀 쿼리 메서드
- **Service**: 비즈니스 로직 분리, `@Service`
- **Controller**: RESTful API, `@RestController`, `@RequestMapping`
- **CORS**: `@CrossOrigin` 설정

### React
- **Hooks**: `useState`, `useEffect` (데이터 fetching)
- **Custom Hook**: `useTodos` (로직 재사용)
- **Component**: 기능별 컴포넌트 분리
- **API 통신**: axios 사용
- **State 관리**: 로컬 state로 데이터 관리

## 🎮 API 엔드포인트

| Method | Endpoint | 설명 |
|--------|----------|------|
| GET | `/api/todos` | 전체 조회 |
| GET | `/api/todos/status/{status}` | 상태별 조회 |
| POST | `/api/todos` | 생성 |
| PUT | `/api/todos/{id}` | 수정 |
| DELETE | `/api/todos/{id}` | 삭제 |

## 🎨 주요 기능

### 우선순위 시스템
- 🔥 URGENT - 긴급
- ⚡ HIGH - 높음
- ⭐ NORMAL - 보통
- 🌙 LOW - 낮음

### 상태 관리
- 📋 TODO - 대기중
- ⚔️ IN_PROGRESS - 진행중
- ✅ COMPLETED - 완료

## 🛠️ 기술 스택

**Backend:**
- Spring Boot 3.2.0
- JPA/Hibernate
- SQL Server Express
- Lombok

**Frontend:**
- React 18
- Vite
- Axios
- CSS3 (판타지 테마)

## 💡 다음 단계 학습

1. **인증/권한**: Spring Security + JWT
2. **배포**: Docker 컨테이너화
3. **테스트**: JUnit (Backend), Jest (Frontend)
4. **고급 기능**: 검색, 정렬, 페이징
5. **상태 관리**: Redux/Zustand
6. **라우팅**: React Router (다중 페이지)
