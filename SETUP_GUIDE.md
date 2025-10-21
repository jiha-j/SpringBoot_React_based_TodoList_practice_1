# 🔧 상세 설정 가이드

## 📋 사전 요구사항

### 필수 설치 항목
- ✅ Java 17 이상
- ✅ Maven 3.6+
- ✅ Node.js 18+
- ✅ SQL Server Express

### 설치 확인

```bash
java -version
mvn -version
node -version
npm -version
```

## 🗄️ SQL Server 설정

### 1. SQL Server Express 접속

SQL Server Management Studio (SSMS) 또는 명령줄로 접속

### 2. 데이터베이스 생성

```sql
CREATE DATABASE FantasyTodoDB;
GO

USE FantasyTodoDB;
GO
```

### 3. 연결 테스트

```bash
# Windows에서 SQL Server 상태 확인
services.msc
# "SQL Server (SQLEXPRESS)" 서비스가 실행중인지 확인
```

### 4. 인증 설정

**혼합 모드 인증** 활성화 필요 (SQL Server + Windows 인증)

SSMS → 서버 속성 → 보안 → "SQL Server 및 Windows 인증 모드" 선택

### 5. sa 계정 활성화

```sql
ALTER LOGIN sa ENABLE;
ALTER LOGIN sa WITH PASSWORD = 'YourPassword123';
```

## 🔧 Backend 설정 상세

### application.properties 수정

```properties
# DB 연결 (로컬 환경)
spring.datasource.url=jdbc:sqlserver://localhost:1433;databaseName=FantasyTodoDB;trustServerCertificate=true

# DB 계정 정보 (실제 환경에 맞게 수정)
spring.datasource.username=sa
spring.datasource.password=YourPassword123

# JPA 자동 테이블 생성 (개발: update, 운영: validate)
spring.jpa.hibernate.ddl-auto=update

# SQL 로그 출력 (학습용)
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
```

### Maven 빌드

```bash
cd backend

# 의존성 다운로드
mvn clean install

# 테스트 없이 빌드
mvn clean install -DskipTests

# 실행
mvn spring-boot:run
```

### 실행 확인

```bash
# API 테스트
curl http://localhost:8080/api/todos
```

## ⚛️ Frontend 설정 상세

### 패키지 설치

```bash
cd frontend

# 패키지 설치
npm install

# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build
```

### Vite 프록시 설정

`vite.config.js`에서 API 프록시 확인:

```js
proxy: {
  '/api': 'http://localhost:8080'
}
```

이 설정으로 `/api/*` 요청이 백엔드로 전달됩니다.

## 🐛 문제 해결

### Backend 문제

**❌ SQL Server 연결 실패**
```
Solution:
1. SQL Server 서비스 실행 확인
2. 포트 1433 방화벽 허용
3. TCP/IP 프로토콜 활성화 (SQL Server Configuration Manager)
4. trustServerCertificate=true 추가
```

**❌ Port 8080 이미 사용 중**
```
Solution:
application.properties에 추가:
server.port=8081
```

**❌ Lombok 작동 안함**
```
Solution:
IDE에 Lombok 플러그인 설치 필요
- IntelliJ: Settings → Plugins → "Lombok" 검색
- Eclipse: lombok.jar 다운로드 → 실행
```

### Frontend 문제

**❌ CORS 에러**
```
Solution:
Controller에 @CrossOrigin 있는지 확인:
@CrossOrigin(origins = "http://localhost:3000")
```

**❌ API 호출 404**
```
Solution:
1. Backend 서버 실행 확인 (localhost:8080)
2. Vite proxy 설정 확인
3. API endpoint URL 확인
```

**❌ npm install 실패**
```
Solution:
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

## 🔍 개발 팁

### Backend 개발

**Hot Reload 활성화:**
```xml
<!-- pom.xml에 추가 -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-devtools</artifactId>
    <scope>runtime</scope>
</dependency>
```

**H2 Console (개발용 DB):**
```properties
# 테스트용으로 H2 사용시
spring.h2.console.enabled=true
spring.datasource.url=jdbc:h2:mem:testdb
```

### Frontend 개발

**React DevTools 설치:**
- Chrome Extension: React Developer Tools

**API 응답 확인:**
```js
// Network 탭에서 확인하거나
console.log('API Response:', response.data);
```

## 🚀 배포 준비

### Backend JAR 생성

```bash
cd backend
mvn clean package
java -jar target/todo-backend-1.0.0.jar
```

### Frontend 빌드

```bash
cd frontend
npm run build
# dist/ 폴더에 빌드 결과 생성
```

## 📊 데이터베이스 테이블 구조

자동 생성되는 테이블:

```sql
CREATE TABLE todos (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    title NVARCHAR(255) NOT NULL,
    description NVARCHAR(1000),
    status NVARCHAR(50) NOT NULL,
    priority NVARCHAR(50) NOT NULL,
    created_at DATETIME2 NOT NULL,
    completed_at DATETIME2
);
```

## ✅ 체크리스트

설정 완료 확인:

- [ ] Java 17+ 설치됨
- [ ] Maven 설치됨
- [ ] Node.js 18+ 설치됨
- [ ] SQL Server Express 실행중
- [ ] FantasyTodoDB 생성됨
- [ ] Backend 실행 성공 (8080)
- [ ] Frontend 실행 성공 (3000)
- [ ] API 호출 정상 작동
- [ ] UI에서 Todo 생성/조회 가능
