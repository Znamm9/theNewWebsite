# Web Platform Implementation Plan for IT Specializations Training

## 📋 Table of Contents
1. [Project Overview](#project-overview)
2. [System Architecture](#system-architecture)
3. [Technology Stack](#technology-stack)
4. [Database Structure](#database-structure)
5. [API Endpoints](#api-endpoints)
6. [Project Structure](#project-structure)
7. [Functional Requirements](#functional-requirements)
8. [Development Stages](#development-stages)
9. [Integrations](#integrations)
10. [Monetization System](#monetization-system)
11. [Security and Authentication](#security-and-authentication)
12. [Internationalization](#internationalization)
13. [Testing](#testing)
14. [Deployment and DevOps](#deployment-and-devops)
15. [Roadmap](#roadmap)

---

## 🎯 Project Overview

### Project Goal
Creating a web platform for training IT specializations (QA, Fullstack Developer, and others) with an innovative monetization model and mentorship system.

### Key Features
- Modular learning system (modules can be completed in any order)
- Mentorship system (student → mentor → student)
- Diverse content (video, text, audio, tests, practical projects)
- Payment model: 20% of income for 2 years after course completion
- Integration with GitHub and Google Meet
- Bilingual support (Ukrainian, English)
- Points system and progress analytics

---

## 🏗 System Architecture

### General Architecture

```
┌─────────────────┐
│  React Frontend │
│  (AWS Amplify)  │
└────────┬────────┘
         │ HTTPS/REST API
         │
┌────────▼────────┐
│  NestJS Backend │
│  (AWS Lambda/   │
│   EC2/ECS)      │
└────────┬────────┘
         │
    ┌────┴─────┐
    │          │
┌───▼───┐  ┌──▼────┐
│  RDS  │  │ S3    │
│(PostgreSQL)│ (Media) │
└───────┘  └───────┘
```

### Microservices Architecture (optional for future)

- **Auth Service** - authentication and authorization
- **Content Service** - course content management
- **Learning Service** - learning process, progress, tests
- **Mentor Service** - mentorship system
- **Payment Service** - monetization and payments
- **Analytics Service** - analytics and statistics
- **Notification Service** - notifications

---

## 💻 Technology Stack

### Frontend
- **React 19+** - UI framework
- **TypeScript** (recommended for future expansion)
- **React Router** - routing
- **Axios** / **React Query** - HTTP client and caching
- **i18next** / **react-i18next** - internationalization
- **React Hook Form** - form management
- **Zustand** / **Redux Toolkit** - state management
- **Material-UI** / **Ant Design** / **Chakra UI** - UI components
- **React Player** - video player
- **Chart.js** / **Recharts** - charts for analytics
- **AWS Amplify UI** - components for AWS integration

### Backend
- **NestJS** - Node.js framework
- **TypeScript** - type safety
- **PostgreSQL** - main database
- **TypeORM** / **Prisma** - ORM
- **JWT** - authentication
- **Passport** - authentication strategies
- **Multer** - file uploads
- **AWS SDK** - integration with AWS services
- **Socket.io** - real-time communication (for chat)
- **Swagger** - API documentation
- **Jest** - unit testing
- **Bull** / **BullMQ** - queues for asynchronous tasks

### Infrastructure & DevOps
- **AWS Amplify** - frontend hosting
- **AWS Lambda** / **ECS** / **EC2** - backend hosting
- **AWS RDS** - PostgreSQL database
- **AWS S3** - media storage (video, audio, images)
- **AWS CloudFront** - CDN for media content
- **AWS SES** / **SNS** - email and push notifications
- **AWS Cognito** (optional) - user management
- **Docker** - containerization
- **GitHub Actions** - CI/CD
- **AWS CloudWatch** - monitoring and logs

### Additional Tools
- **GitHub API** - GitHub integration
- **Google Meet API** - webinars
- **Stripe** / **PayPal** / **AWS Payment Service** - payments
- **SendGrid** / **Mailgun** - email service
- **Sentry** - error tracking

---

## 🗄 Database Structure

### Main Entities

#### Users
```sql
- id: UUID (PRIMARY KEY)
- email: VARCHAR (UNIQUE, NOT NULL)
- password_hash: VARCHAR (NOT NULL)
- first_name: VARCHAR
- last_name: VARCHAR
- role: ENUM ('student', 'mentor', 'admin', 'super_admin')
- language: ENUM ('ua', 'en') DEFAULT 'ua'
- avatar_url: VARCHAR
- is_active: BOOLEAN DEFAULT true
- created_at: TIMESTAMP
- updated_at: TIMESTAMP
```

#### Students
```sql
- id: UUID (PRIMARY KEY)
- user_id: UUID (FOREIGN KEY -> Users.id)
- mentor_id: UUID (FOREIGN KEY -> Users.id, NULLABLE)
- speciality_id: UUID (FOREIGN KEY -> Specialities.id)
- current_salary: DECIMAL (nullable) -- for payment calculation
- total_paid: DECIMAL DEFAULT 0
- contract_start_date: DATE
- contract_end_date: DATE
- status: ENUM ('active', 'completed', 'paused')
- created_at: TIMESTAMP
- updated_at: TIMESTAMP
```

#### Mentors
```sql
- id: UUID (PRIMARY KEY)
- user_id: UUID (FOREIGN KEY -> Users.id)
- bio: TEXT
- expertise_areas: JSONB
- max_students: INTEGER DEFAULT 5
- current_students_count: INTEGER DEFAULT 0
- rating: DECIMAL DEFAULT 0
- total_reviews: INTEGER DEFAULT 0
- is_available: BOOLEAN DEFAULT true
- created_at: TIMESTAMP
- updated_at: TIMESTAMP
```

#### Specialities
```sql
- id: UUID (PRIMARY KEY)
- name_ua: VARCHAR
- name_en: VARCHAR
- description_ua: TEXT
- description_en: TEXT
- icon_url: VARCHAR
- is_active: BOOLEAN DEFAULT true
- created_at: TIMESTAMP
```

#### Courses
```sql
- id: UUID (PRIMARY KEY)
- speciality_id: UUID (FOREIGN KEY -> Specialities.id)
- title_ua: VARCHAR
- title_en: VARCHAR
- description_ua: TEXT
- description_en: TEXT
- thumbnail_url: VARCHAR
- estimated_duration: INTEGER -- in hours
- difficulty_level: ENUM ('beginner', 'intermediate', 'advanced')
- is_published: BOOLEAN DEFAULT false
- created_by: UUID (FOREIGN KEY -> Users.id)
- created_at: TIMESTAMP
- updated_at: TIMESTAMP
```

#### Modules
```sql
- id: UUID (PRIMARY KEY)
- course_id: UUID (FOREIGN KEY -> Courses.id)
- title_ua: VARCHAR
- title_en: VARCHAR
- description_ua: TEXT
- description_en: TEXT
- order_index: INTEGER
- is_required: BOOLEAN DEFAULT true
- created_at: TIMESTAMP
```

#### Lessons
```sql
- id: UUID (PRIMARY KEY)
- module_id: UUID (FOREIGN KEY -> Modules.id)
- title_ua: VARCHAR
- title_en: VARCHAR
- content_type: ENUM ('video', 'text', 'audio', 'test', 'project')
- video_url: VARCHAR (nullable)
- audio_url: VARCHAR (nullable)
- text_content_ua: TEXT (nullable)
- text_content_en: TEXT (nullable)
- duration: INTEGER -- in minutes
- order_index: INTEGER
- is_premium: BOOLEAN DEFAULT false
- created_at: TIMESTAMP
```

#### Tests
```sql
- id: UUID (PRIMARY KEY)
- lesson_id: UUID (FOREIGN KEY -> Lessons.id)
- title_ua: VARCHAR
- title_en: VARCHAR
- questions: JSONB -- array of questions
- passing_score: INTEGER DEFAULT 70
- time_limit: INTEGER -- in minutes
- created_at: TIMESTAMP
```

#### Student_Progress
```sql
- id: UUID (PRIMARY KEY)
- student_id: UUID (FOREIGN KEY -> Students.id)
- lesson_id: UUID (FOREIGN KEY -> Lessons.id)
- status: ENUM ('not_started', 'in_progress', 'completed', 'reviewed')
- completion_percentage: INTEGER DEFAULT 0
- time_spent: INTEGER -- in minutes
- score: INTEGER (nullable) -- for tests
- completed_at: TIMESTAMP (nullable)
- created_at: TIMESTAMP
- updated_at: TIMESTAMP
```

#### Assignments
```sql
- id: UUID (PRIMARY KEY)
- lesson_id: UUID (FOREIGN KEY -> Lessons.id)
- student_id: UUID (FOREIGN KEY -> Students.id)
- title: VARCHAR
- description: TEXT
- github_repo_url: VARCHAR (nullable)
- status: ENUM ('pending', 'submitted', 'reviewing', 'approved', 'needs_revision')
- submitted_at: TIMESTAMP (nullable)
- reviewed_at: TIMESTAMP (nullable)
- reviewed_by: UUID (FOREIGN KEY -> Users.id, nullable)
- feedback: TEXT (nullable)
- score: INTEGER (nullable)
- created_at: TIMESTAMP
```

#### Webinars
```sql
- id: UUID (PRIMARY KEY)
- course_id: UUID (FOREIGN KEY -> Courses.id)
- title_ua: VARCHAR
- title_en: VARCHAR
- description_ua: TEXT
- description_en: TEXT
- scheduled_at: TIMESTAMP
- duration: INTEGER -- in minutes
- google_meet_link: VARCHAR
- mentor_id: UUID (FOREIGN KEY -> Users.id)
- max_participants: INTEGER
- current_participants: INTEGER DEFAULT 0
- status: ENUM ('scheduled', 'live', 'completed', 'cancelled')
- recording_url: VARCHAR (nullable)
- created_at: TIMESTAMP
```

#### Payments
```sql
- id: UUID (PRIMARY KEY)
- student_id: UUID (FOREIGN KEY -> Students.id)
- amount: DECIMAL (NOT NULL)
- payment_type: ENUM ('income_percentage', 'additional_material', 'subscription')
- status: ENUM ('pending', 'completed', 'failed', 'refunded')
- payment_date: DATE
- month: INTEGER
- year: INTEGER
- income_amount: DECIMAL (nullable) -- for income_percentage
- percentage: DECIMAL (nullable) -- for income_percentage
- metadata: JSONB
- created_at: TIMESTAMP
```

#### Referrals
```sql
- id: UUID (PRIMARY KEY)
- referrer_id: UUID (FOREIGN KEY -> Users.id)
- referred_id: UUID (FOREIGN KEY -> Users.id)
- discount_percentage: DECIMAL DEFAULT 10
- status: ENUM ('pending', 'active', 'used')
- activated_at: TIMESTAMP (nullable)
- created_at: TIMESTAMP
```

#### Billing
```sql
- id: UUID (PRIMARY KEY)
- student_id: UUID (FOREIGN KEY -> Students.id)
- total_income: DECIMAL DEFAULT 0
- total_owed: DECIMAL
- total_paid: DECIMAL DEFAULT 0
- remaining_balance: DECIMAL
- contract_start_date: DATE
- contract_end_date: DATE
- monthly_reports: JSONB
- created_at: TIMESTAMP
- updated_at: TIMESTAMP
```

#### Notifications
```sql
- id: UUID (PRIMARY KEY)
- user_id: UUID (FOREIGN KEY -> Users.id)
- type: ENUM ('assignment_review', 'webinar_reminder', 'payment_due', 'mentor_message', 'system')
- title_ua: VARCHAR
- title_en: VARCHAR
- message_ua: TEXT
- message_en: TEXT
- is_read: BOOLEAN DEFAULT false
- related_entity_type: VARCHAR (nullable)
- related_entity_id: UUID (nullable)
- created_at: TIMESTAMP
```

---

## 🔌 API Endpoints

### Authentication
```
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/logout
POST   /api/auth/refresh-token
POST   /api/auth/forgot-password
POST   /api/auth/reset-password
GET    /api/auth/me
PUT    /api/auth/profile
```

### Users
```
GET    /api/users
GET    /api/users/:id
PUT    /api/users/:id
DELETE /api/users/:id
GET    /api/users/:id/students (if mentor)
GET    /api/users/:id/mentor (if student)
```

### Courses
```
GET    /api/courses
GET    /api/courses/:id
POST   /api/courses (admin/mentor)
PUT    /api/courses/:id (admin/mentor)
DELETE /api/courses/:id (admin)
GET    /api/courses/:id/modules
GET    /api/courses/:id/progress
```

### Modules
```
GET    /api/modules
GET    /api/modules/:id
POST   /api/modules (admin/mentor)
PUT    /api/modules/:id (admin/mentor)
DELETE /api/modules/:id (admin)
GET    /api/modules/:id/lessons
```

### Lessons
```
GET    /api/lessons
GET    /api/lessons/:id
POST   /api/lessons (admin/mentor)
PUT    /api/lessons/:id (admin/mentor)
DELETE /api/lessons/:id (admin)
GET    /api/lessons/:id/content
```

### Tests
```
GET    /api/tests/:id
POST   /api/tests/:id/submit
GET    /api/tests/:id/results
```

### Assignments
```
GET    /api/assignments
GET    /api/assignments/:id
POST   /api/assignments
PUT    /api/assignments/:id/submit
PUT    /api/assignments/:id/review (mentor/admin)
GET    /api/assignments/student/:studentId
GET    /api/assignments/mentor/:mentorId
```

### Progress
```
GET    /api/progress/student/:studentId
GET    /api/progress/course/:courseId
GET    /api/progress/module/:moduleId
POST   /api/progress/lesson/:lessonId/complete
PUT    /api/progress/lesson/:lessonId/update
```

### Webinars
```
GET    /api/webinars
GET    /api/webinars/:id
POST   /api/webinars (mentor/admin)
PUT    /api/webinars/:id
DELETE /api/webinars/:id
POST   /api/webinars/:id/register
DELETE /api/webinars/:id/unregister
GET    /api/webinars/scheduled
GET    /api/webinars/live
```

### Payments
```
GET    /api/payments/student/:studentId
GET    /api/payments/:id
POST   /api/payments/income-report
POST   /api/payments/purchase-material
GET    /api/payments/billing/:studentId
PUT    /api/payments/billing/:studentId/update-income
```

### Mentors
```
GET    /api/mentors
GET    /api/mentors/:id
POST   /api/mentors/:id/assign-student
DELETE /api/mentors/:id/remove-student/:studentId
GET    /api/mentors/:id/students
```

### Analytics
```
GET    /api/analytics/student/:studentId
GET    /api/analytics/course/:courseId
GET    /api/analytics/admin/dashboard
GET    /api/analytics/mentor/:mentorId
```

### Referrals
```
POST   /api/referrals/generate-code
POST   /api/referrals/apply-code
GET    /api/referrals/:userId
```

### Notifications
```
GET    /api/notifications
GET    /api/notifications/:id
PUT    /api/notifications/:id/read
PUT    /api/notifications/read-all
DELETE /api/notifications/:id
```

### GitHub Integration
```
POST   /api/github/connect
GET    /api/github/repos
POST   /api/github/assignment-sync
```

---

## 📁 Project Structure

### Frontend Structure (React)
```
src/
├── assets/
│   ├── images/
│   ├── icons/
│   └── fonts/
├── components/
│   ├── common/
│   │   ├── Button/
│   │   ├── Input/
│   │   ├── Modal/
│   │   ├── Loading/
│   │   └── ...
│   ├── layout/
│   │   ├── Header/
│   │   ├── Footer/
│   │   ├── Sidebar/
│   │   └── Navigation/
│   ├── course/
│   │   ├── CourseCard/
│   │   ├── ModuleCard/
│   │   ├── LessonPlayer/
│   │   └── ...
│   ├── learning/
│   │   ├── ProgressTracker/
│   │   ├── TestComponent/
│   │   ├── AssignmentForm/
│   │   └── ...
│   ├── mentor/
│   │   ├── MentorDashboard/
│   │   ├── StudentList/
│   │   ├── AssignmentReview/
│   │   └── ...
│   └── student/
│       ├── StudentDashboard/
│       ├── MyCourses/
│       ├── MyProgress/
│       └── ...
├── pages/
│   ├── Home/
│   ├── Login/
│   ├── Register/
│   ├── Courses/
│   ├── CourseDetail/
│   ├── StudentDashboard/
│   ├── MentorDashboard/
│   ├── AdminDashboard/
│   ├── Webinars/
│   ├── Billing/
│   └── ...
├── hooks/
│   ├── useAuth.ts
│   ├── useProgress.ts
│   ├── useCourses.ts
│   └── ...
├── services/
│   ├── api/
│   │   ├── auth.ts
│   │   ├── courses.ts
│   │   ├── assignments.ts
│   │   └── ...
│   ├── storage/
│   └── notifications/
├── store/
│   ├── authSlice.ts
│   ├── courseSlice.ts
│   └── ...
├── utils/
│   ├── validation.ts
│   ├── formatting.ts
│   ├── constants.ts
│   └── ...
├── i18n/
│   ├── ua.json
│   ├── en.json
│   └── index.ts
├── types/
│   ├── user.ts
│   ├── course.ts
│   └── ...
├── App.tsx
├── main.tsx
└── routes.tsx
```

### Backend Structure (NestJS)
```
src/
├── auth/
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   ├── auth.module.ts
│   ├── strategies/
│   │   ├── jwt.strategy.ts
│   │   └── local.strategy.ts
│   └── guards/
│       ├── jwt-auth.guard.ts
│       └── roles.guard.ts
├── users/
│   ├── users.controller.ts
│   ├── users.service.ts
│   ├── users.module.ts
│   └── entities/
│       └── user.entity.ts
├── courses/
│   ├── courses.controller.ts
│   ├── courses.service.ts
│   ├── courses.module.ts
│   └── entities/
│       ├── course.entity.ts
│       ├── module.entity.ts
│       └── lesson.entity.ts
├── learning/
│   ├── learning.controller.ts
│   ├── learning.service.ts
│   ├── learning.module.ts
│   ├── progress/
│   │   ├── progress.controller.ts
│   │   └── progress.service.ts
│   ├── tests/
│   │   ├── tests.controller.ts
│   │   └── tests.service.ts
│   └── assignments/
│       ├── assignments.controller.ts
│       └── assignments.service.ts
├── mentors/
│   ├── mentors.controller.ts
│   ├── mentors.service.ts
│   └── mentors.module.ts
├── payments/
│   ├── payments.controller.ts
│   ├── payments.service.ts
│   ├── payments.module.ts
│   └── billing/
│       ├── billing.controller.ts
│       └── billing.service.ts
├── webinars/
│   ├── webinars.controller.ts
│   ├── webinars.service.ts
│   └── webinars.module.ts
├── analytics/
│   ├── analytics.controller.ts
│   ├── analytics.service.ts
│   └── analytics.module.ts
├── integrations/
│   ├── github/
│   │   ├── github.service.ts
│   │   └── github.controller.ts
│   └── google-meet/
│       ├── google-meet.service.ts
│       └── google-meet.controller.ts
├── notifications/
│   ├── notifications.controller.ts
│   ├── notifications.service.ts
│   └── notifications.module.ts
├── common/
│   ├── decorators/
│   ├── filters/
│   ├── interceptors/
│   ├── pipes/
│   └── dto/
├── config/
│   ├── database.config.ts
│   ├── aws.config.ts
│   └── ...
├── main.ts
└── app.module.ts
```

---

## 📝 Functional Requirements

### MVP (Minimum Viable Product)

#### 1. Authentication and Authorization
- [ ] User registration
- [ ] Login/logout
- [ ] Password recovery
- [ ] User profile
- [ ] Interface language change (UA/EN)

#### 2. Course Management (for administrators/mentors)
- [ ] Course creation
- [ ] Module creation
- [ ] Lesson creation (video, text, audio)
- [ ] Media file uploads
- [ ] Content publish/unpublish

#### 3. Learning Process (for students)
- [ ] Course list viewing
- [ ] Module and lesson viewing
- [ ] Learning progress tracking
- [ ] Taking tests
- [ ] Viewing test results

#### 4. Student Page
- [ ] Dashboard with progress
- [ ] My courses
- [ ] Current progress
- [ ] Learning statistics

#### 5. Mentor Page
- [ ] Mentor dashboard
- [ ] Student list
- [ ] Student progress viewing
- [ ] Basic analytics

#### 6. Home Page
- [ ] Platform information
- [ ] Available specializations list
- [ ] Registration/login

### Phase 2 (After MVP)

#### 7. Mentorship System
- [ ] Mentor assignment to student
- [ ] Mentor profile viewing
- [ ] Student limit per mentor
- [ ] Switching between student/mentor roles

#### 8. Assignments
- [ ] Creating assignments for lessons
- [ ] Student submission of assignments
- [ ] Mentor review of assignments
- [ ] Grading system
- [ ] Feedback

#### 9. Practical Projects
- [ ] Creating projects for modules
- [ ] Project submission
- [ ] Project review

#### 10. Webinars
- [ ] Webinar creation by mentor/admin
- [ ] Webinar registration
- [ ] Google Meet integration
- [ ] Webinar recording

#### 11. Analytics
- [ ] Student progress analytics
- [ ] Mentor analytics
- [ ] Administrator analytics
- [ ] Points system

### Phase 3 (Extended Functionality)

#### 12. Monetization System
- [ ] Student income tracking
- [ ] Payment calculation (20% of income)
- [ ] Additional material payment system
- [ ] Payment tracking
- [ ] Payment history
- [ ] Contract system (2 years)

#### 13. Referral System
- [ ] Referral code generation
- [ ] Discount application
- [ ] Referral tracking

#### 14. GitHub Integration
- [ ] GitHub account connection
- [ ] Repository synchronization
- [ ] Automatic assignment checking

#### 15. Content Editor
- [ ] Rich text editor
- [ ] Media upload and management
- [ ] Content preview

#### 16. Chat between Student and Mentor
- [ ] Real-time communication
- [ ] File sharing
- [ ] Message history

---

## 🚀 Development Stages

### Stage 1: Preparation and Setup (1-2 weeks)
1. Repository setup (frontend/backend)
2. Creating basic project structure
3. CI/CD setup
4. Database creation (schema)
5. AWS infrastructure setup
6. Internationalization setup

### Stage 2: Backend - Core Infrastructure (2-3 weeks)
1. NestJS project setup
2. PostgreSQL connection
3. Database migrations
4. Authentication implementation (JWT)
5. Role and permission system
6. Basic CRUD operations for Users, Courses, Modules, Lessons

### Stage 3: Backend - Learning Functionality (2-3 weeks)
1. API for courses and modules
2. API for lessons and content
3. Progress system
4. API for tests
5. Media file upload and storage (S3)

### Stage 4: Frontend - Basics (2-3 weeks)
1. React project setup
2. Creating component structure
3. Routing setup
4. i18n integration
5. State management
6. API integration

### Stage 5: Frontend - MVP Functionality (3-4 weeks)
1. Authentication pages
2. Home page
3. Student page (dashboard, courses, progress)
4. Mentor page (dashboard, students)
5. Admin panel (basic)
6. Course and lesson viewing
7. Video player
8. Test system

### Stage 6: Mentorship System and Assignments (2-3 weeks)
1. Mentor assignment
2. Assignment system
3. Assignment review
4. Practical projects

### Stage 7: Webinars (1-2 weeks)
1. Webinar creation
2. Google Meet integration
3. Webinar registration
4. Webinar management

### Stage 8: Analytics and Billing (2-3 weeks)
1. Progress analytics
2. Points system
3. Dashboard with statistics
4. Charts and visualization

### Stage 9: Monetization (2-3 weeks)
1. Income tracking system
2. Payment calculation
3. Payment system integration
4. Payment tracking
5. Referral system

### Stage 10: Integrations and Improvements (2-3 weeks)
1. GitHub integration
2. Content editor (if needed)
3. Chat (if needed)
4. UX/UI improvements
5. Performance optimization

### Stage 11: Testing and Deployment (2-3 weeks)
1. Unit tests
2. Integration tests
3. E2E tests
4. Security testing
5. Production environment setup
6. Deployment
7. Monitoring and logging

**Total Duration: 20-30 weeks (~5-7 months)**

---

## 🔗 Integrations

### GitHub Integration
**Goal:** Synchronization of practical assignments with GitHub repositories

**Functionality:**
- GitHub account connection via OAuth
- Student repository synchronization
- Automatic commit checking for assignments
- GitHub activity display
- Integration with assignment system

**API Endpoints:**
```
POST   /api/github/connect
GET    /api/github/repos
GET    /api/github/repos/:repoId/commits
POST   /api/github/assignment-sync/:assignmentId
DELETE /api/github/disconnect
```

**Technical Details:**
- Using GitHub OAuth App
- GitHub REST API v3
- Webhooks for automatic synchronization
- Rate limiting handling

### Google Meet Integration
**Goal:** Conducting webinars and online classes

**Functionality:**
- Meeting creation via Google Calendar API
- Webinar link generation
- Automatic calendar addition
- Webinar recording (if available)
- Webinar reminders

**API Endpoints:**
```
POST   /api/webinars/create-meet
GET    /api/webinars/:id/meet-link
POST   /api/webinars/:id/record
```

**Technical Details:**
- Google Calendar API
- Google Meet API (if available)
- OAuth 2.0 for Google services

---

## 💰 Monetization System

### Payment Model: 20% of Income for 2 Years

**How it Works:**
1. After completing the course, the student starts working
2. The student enters their monthly income in their profile
3. The system automatically calculates 20% of income
4. The student pays the amount monthly
5. The system tracks payments for 2 years from the start of work

**Payment Calculation:**
```
Monthly Payment = Income * 0.20
Total Amount for 2 Years = Σ(Monthly Income * 0.20) for 24 months
```

**Functionality:**
- Student income entry and updates
- Automatic payment calculation
- Payment tracking
- Balance display
- Payment history
- Payment reminders
- Contract period tracking (2 years)

**UI Components:**
- Dashboard with current payment information
- Payment chart
- Income update form
- Payment history

**Additional Materials:**
- Purchase of individual lessons/materials
- One-time payments
- Stripe/PayPal integration

**Referral System:**
- Unique referral code generation
- Discount application when registering with referral code
- Referral tracking

---

## 🔒 Security and Authentication

### Authentication
- JWT tokens (access + refresh)
- Password hashing (bcrypt)
- Rate limiting on authentication endpoints
- Protection against brute force attacks
- Email verification (optional)

### Authorization
- Role-based access control (RBAC)
- Guards for route protection
- Decorators for role checking
- Resource access permission checking

### API Security
- CORS configuration
- Helmet for HTTP header protection
- Input validation (class-validator)
- Input sanitization
- Rate limiting

### Data Security
- Sensitive data encryption
- Secure password storage
- HTTPS mandatory
- SQL injection protection (ORM)
- XSS attack protection

### File Security
- File type validation
- File size limits
- Virus scanning (optional)
- Secure storage in S3

---

## 🌍 Internationalization

### Supported Languages
- Ukrainian (ua) - primary
- English (en)

### Implementation
- i18next for React
- Translation storage in JSON files
- Dynamic language change
- Saving language preference in user profile

### Translation Structure
```
i18n/
├── ua/
│   ├── common.json
│   ├── auth.json
│   ├── courses.json
│   ├── dashboard.json
│   └── ...
└── en/
    ├── common.json
    ├── auth.json
    ├── courses.json
    ├── dashboard.json
    └── ...
```

### Content
- Multilingual content in DB (fields with _ua, _en suffixes)
- Content language selection based on user interface language

---

## 🧪 Testing

### Backend Testing
- Unit tests (Jest)
- Integration tests
- E2E tests
- API endpoint testing
- Security testing

### Frontend Testing
- Unit tests (React Testing Library)
- Component tests
- Integration tests
- E2E tests (Playwright/Cypress)
- Accessibility tests

### Performance Testing
- Load testing
- Stress testing
- Performance monitoring

### Test Coverage
- Minimum 70% for critical functionality
- 100% for security and payment functions

---

## 🚢 Deployment and DevOps

### AWS Amplify (Frontend)
- Automatic deployment from GitHub
- Preview environments for PR
- CDN for static files
- HTTPS automatic
- Custom domains

### Backend Deployment
**Options:**
1. **AWS Lambda** (Serverless) - for API
2. **AWS ECS/Fargate** (Container) - for NestJS
3. **AWS EC2** - traditional hosting

**Recommendation:** ECS/Fargate to start, transition to Lambda for scaling

### Database
- AWS RDS PostgreSQL
- Automatic backups
- Multi-AZ for production
- Connection pooling

### Media Storage
- AWS S3 for files
- AWS CloudFront for CDN
- Lifecycle policies for optimization

### CI/CD Pipeline
```
GitHub → GitHub Actions → 
  - Tests → 
  - Build → 
  - Deploy to Staging → 
  - E2E Tests → 
  - Deploy to Production
```

### Monitoring
- AWS CloudWatch for logs
- Sentry for errors
- Custom analytics
- Performance monitoring

### Environment Variables
- Development
- Staging
- Production

---

## 🗺 Roadmap

### Q1 - MVP
- ✅ Project preparation
- ✅ Backend infrastructure
- ✅ Authentication
- ✅ Basic course functionality
- ✅ Student and mentor pages
- ✅ Home page

### Q2 - Core Features
- ✅ Mentorship system
- ✅ Assignments
- ✅ Webinars
- ✅ Analytics and billing
- ✅ GitHub integration

### Q3 - Monetization
- ✅ Monetization system
- ✅ Payments and billing
- ✅ Referral system
- ✅ Additional materials

### Q4 - Enhancement
- ✅ Content editor
- ✅ Chat system
- ✅ UX/UI improvements
- ✅ Optimization
- ✅ Scaling

---

## 📊 Success Metrics

### Technical Metrics
- Page load time < 2 sec
- API response time < 200ms
- Uptime > 99.9%
- Error rate < 0.1%

### Business Metrics
- Number of active students
- Number of completed courses
- Average learning progress
- Number of mentors
- Average student income
- Conversion rate (registration → payment)

---

## 🎯 Next Steps

1. **Plan Review** - discussion and agreement
2. **Technical Specification Creation** - requirement detailing
3. **Design System** - creating UI design system
4. **Creating Mockups** - prototypes of key pages
5. **Infrastructure Setup** - AWS setup
6. **Repository Creation** - GitHub organization
7. **Development Start** - stage 1

---

## 📝 Notes

- The plan is a living document and may change during development
- Priorities may change depending on business needs
- Regular plan review and updates are recommended
- It's important to maintain balance between functionality and development speed

---

**Version:** 1.0  
**Creation Date:** 2024  
**Last Update:** 2024
