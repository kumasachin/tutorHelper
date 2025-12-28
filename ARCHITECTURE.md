# TutorHelper - System Architecture

## Overview
A scalable, modern testing platform with a Google-inspired minimalist UI, built for B2C with B2B expansion capability.

---

## Tech Stack

### Frontend
- **Framework**: Next.js 14+ (App Router)
  - React 18+ with Server Components
  - TypeScript for type safety
  - Turbopack for fast development
- **Styling**: 
  - Tailwind CSS 3.x
  - shadcn/ui components
  - CSS Modules for custom components
- **State Management**:
  - React Server Components (default)
  - Zustand (client-side complex state)
  - React Query / TanStack Query (server state)
- **Form Handling**: React Hook Form + Zod validation
- **Speech-to-Text**: Web Speech API (browser) / Whisper API (server)

### Backend
- **API**: Next.js API Routes (App Router)
  - RESTful endpoints
  - Server Actions for mutations
- **Runtime**: Node.js 20+
- **ORM**: Prisma 5.x
  - Type-safe database client
  - Migration management
  - Seeding support

### Database
- **Primary DB**: PostgreSQL 15+
  - Hosted on Supabase (free tier: 500MB) or Neon (free tier: 0.5GB)
  - Full-text search capability
  - JSONB for flexible metadata
- **Caching**: Redis (optional, future)
  - Upstash (free tier: 10k requests/day)

### Authentication & Authorization
- **Auth**: NextAuth.js v5
  - Email/Password with verification
  - OAuth 2.0 (Google)
  - JWT tokens
  - Session management
- **Security**:
  - bcrypt for password hashing
  - CSRF protection
  - Rate limiting (next-rate-limit)

### AI & ML
- **Content Review**: OpenAI API
  - GPT-3.5-turbo (cost-effective)
  - GPT-4 (admin approval)
- **Use Cases**:
  - Test question validation
  - Grammar/spelling check
  - Duplicate detection
  - Difficulty assessment

### File Storage
- **Assets**: Cloudinary
  - Images, PDFs, media files
  - Free tier: 25GB storage, 25GB bandwidth/month
  - Automatic optimization

### Analytics & Monitoring
- **Analytics**: PostHog
  - User behavior tracking
  - Feature flags
  - Session replay
  - Free tier: 1M events/month
- **Error Tracking**: Sentry (optional)
  - Free tier: 5K errors/month
- **Logging**: Pino (structured logging)

### Hosting & Deployment
- **Frontend + API**: Vercel
  - Free tier: 100GB bandwidth
  - Automatic preview deployments
  - Edge functions
- **Database**: Supabase or Neon
- **CI/CD**: GitHub Actions
  - Automated testing
  - Linting, type checking
  - Deployment pipelines

### Development Tools
- **Package Manager**: npm or pnpm
- **Code Quality**:
  - ESLint (Next.js config)
  - Prettier
  - Husky (git hooks)
  - lint-staged
- **Testing**:
  - Jest (unit tests)
  - React Testing Library
  - Playwright (E2E - future)

---

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                             │
├─────────────────────────────────────────────────────────────────┤
│  Next.js App (React Server Components + Client Components)      │
│  - Pages (App Router)                                            │
│  - UI Components (shadcn/ui)                                     │
│  - Client State (Zustand)                                        │
│  - Server State (TanStack Query)                                 │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         │ HTTPS / API Routes
                         │
┌────────────────────────▼────────────────────────────────────────┐
│                      APPLICATION LAYER                           │
├─────────────────────────────────────────────────────────────────┤
│  Next.js API Routes & Server Actions                            │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │
│  │   Auth API   │  │   Test API   │  │   User API   │         │
│  │  - Login     │  │  - Questions │  │  - Profile   │         │
│  │  - Register  │  │  - Results   │  │  - Settings  │         │
│  │  - OAuth     │  │  - Submit    │  │  - History   │         │
│  └──────────────┘  └──────────────┘  └──────────────┘         │
│                                                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │
│  │  Admin API   │  │ Content API  │  │Analytics API │         │
│  │  - Approval  │  │  - Create    │  │  - Track     │         │
│  │  - Roles     │  │  - Review    │  │  - Report    │         │
│  │  - Moderation│  │  - Publish   │  │  - Insights  │         │
│  └──────────────┘  └──────────────┘  └──────────────┘         │
└────────────────────────┬────────────────────────────────────────┘
                         │
        ┌────────────────┼────────────────┐
        │                │                │
┌───────▼──────┐  ┌──────▼──────┐  ┌─────▼─────┐
│   Prisma     │  │   OpenAI    │  │ Cloudinary│
│   (ORM)      │  │     API     │  │   (CDN)   │
└───────┬──────┘  └─────────────┘  └───────────┘
        │
┌───────▼──────────────────────────────────────────┐
│              DATA LAYER                           │
├───────────────────────────────────────────────────┤
│  PostgreSQL Database (Supabase/Neon)             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐       │
│  │  Users   │  │  Tests   │  │Questions │       │
│  │  Roles   │  │Categories│  │ Answers  │       │
│  │  Auth    │  │  Tags    │  │ Results  │       │
│  └──────────┘  └──────────┘  └──────────┘       │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐       │
│  │ Ratings  │  │Analytics │  │  Reviews │       │
│  │ Activity │  │  Logs    │  │Comments  │       │
│  └──────────┘  └──────────┘  └──────────┘       │
└───────────────────────────────────────────────────┘
```

---

## Database Schema (High-Level)

### Core Entities

**Users**
- id, email, password, name, avatar
- role (USER, AUTHOR, REVIEWER, CATEGORY_ADMIN, ADMIN, SYSTEM_ADMIN)
- profile (interests, profession, level)
- emailVerified, oauthProvider
- rating, reputation
- createdAt, updatedAt

**Categories**
- id, name, slug, description
- icon, color
- adminId (category admin)
- isActive, order

**Tests**
- id, title, description, categoryId
- authorId, status (DRAFT, PENDING, APPROVED, REJECTED, PUBLISHED)
- difficulty (BEGINNER, INTERMEDIATE, ADVANCED)
- duration, questionCount
- tags[], metadata (JSONB)
- rating, viewCount, attemptCount
- createdAt, updatedAt, publishedAt

**Questions**
- id, testId, type (MCQ, TEXT, SPEECH)
- question, explanation
- options (JSONB for MCQ)
- correctAnswer, points
- order, difficulty

**TestAttempts**
- id, userId, testId
- startedAt, completedAt, duration
- score, percentage, passed
- answers (JSONB)
- configUsed (JSONB)

**Reviews**
- id, testId, userId, reviewerId
- rating, comment, status
- aiReview (JSONB)
- createdAt

**UserActivity**
- id, userId, activityType, entityId
- metadata (JSONB)
- timestamp

---

## API Structure

```
/api
├── auth
│   ├── register
│   ├── login
│   ├── verify-email
│   ├── forgot-password
│   └── [...nextauth]
├── tests
│   ├── [id]
│   ├── start
│   ├── submit
│   ├── categories
│   └── search
├── questions
│   ├── [id]
│   └── bulk
├── users
│   ├── profile
│   ├── history
│   ├── stats
│   └── settings
├── admin
│   ├── approve
│   ├── reject
│   ├── users
│   └── analytics
└── content
    ├── create
    ├── review
    └── publish
```

---

## Frontend Structure

```
src/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Auth group
│   │   ├── login/
│   │   ├── register/
│   │   └── verify/
│   ├── (dashboard)/       # Protected routes
│   │   ├── profile/
│   │   ├── history/
│   │   └── settings/
│   ├── (admin)/           # Admin routes
│   │   ├── approve/
│   │   ├── users/
│   │   └── analytics/
│   ├── tests/
│   │   ├── [category]/
│   │   └── [id]/
│   ├── page.tsx           # Homepage (Google-style)
│   ├── layout.tsx
│   └── api/               # API routes
├── components/
│   ├── ui/                # shadcn/ui components
│   ├── layout/            # Header, Footer, Nav
│   ├── test/              # Test-related components
│   ├── search/            # Search components
│   └── common/            # Shared components
├── lib/
│   ├── prisma.ts          # Prisma client
│   ├── auth.ts            # Auth helpers
│   ├── utils.ts           # Utilities
│   └── validations.ts     # Zod schemas
├── hooks/                 # Custom React hooks
├── store/                 # Zustand stores
├── types/                 # TypeScript types
└── styles/
    └── globals.css        # Global styles
```

---

## Key Features Implementation

### 1. Homepage (Google-style)
- Centered search bar
- Category shortcuts below search
- Recent searches/suggestions
- Minimal header (About, Store links)
- Footer with legal/help links

### 2. Search Functionality
- Full-text search (PostgreSQL)
- Filters: category, difficulty, rating
- Auto-complete suggestions
- Recent searches stored per user

### 3. Test Flow
- Start test → Configure (question count, difficulty)
- Question display (progress indicator)
- Answer submission
- Real-time or end-of-test results
- Detailed explanations

### 4. User-Generated Content
- WYSIWYG editor for questions
- Tag selection, category assignment
- Auto-save drafts
- Submit for AI review
- Admin approval workflow

### 5. Rating System
- Test ratings (1-5 stars)
- User reputation points:
  - Creating tests: +10
  - Approved tests: +50
  - Taking tests: +1
  - Reviewing tests: +5
  - High-rated content: +20

---

## Security Measures

1. **Authentication**: JWT with httpOnly cookies
2. **Authorization**: Role-based access control (RBAC)
3. **Input Validation**: Zod schemas on all inputs
4. **SQL Injection**: Prevented by Prisma ORM
5. **XSS Protection**: Next.js automatic escaping
6. **CSRF**: Next.js built-in protection
7. **Rate Limiting**: 
   - API routes: 100 req/min per IP
   - Auth: 5 attempts/15min
8. **Data Encryption**: bcrypt (10 rounds)
9. **Environment Variables**: Never exposed to client

---

## Performance Optimization

1. **Server Components**: Default rendering strategy
2. **Image Optimization**: Next.js Image component
3. **Code Splitting**: Automatic by Next.js
4. **Lazy Loading**: React.lazy for heavy components
5. **Database Indexes**: On frequently queried fields
6. **Caching**:
   - Static pages (ISR)
   - API responses (short TTL)
   - Database queries (Prisma)
7. **CDN**: Vercel Edge Network

---

## Deployment Strategy

### Environments
1. **Development**: Local (localhost:3000)
2. **Staging**: Vercel preview (auto-deploy on PR)
3. **Production**: Vercel main branch

### CI/CD Pipeline
```yaml
On Push to develop:
  → Run ESLint
  → Run TypeScript check
  → Run tests
  → Deploy preview to Vercel

On PR to main:
  → All above checks
  → Manual approval required

On Merge to main:
  → All checks
  → Deploy to production
  → Run database migrations
  → Notify team
```

---

## Cost Estimation

### Free Tier (Months 1-3)
- **Vercel**: Free (100GB bandwidth)
- **Supabase/Neon**: Free (500MB DB)
- **Cloudinary**: Free (25GB storage)
- **PostHog**: Free (1M events/month)
- **OpenAI**: Pay-as-you-go (~$5-20/month)
- **Total**: $5-20/month

### Growth Phase (After launch)
- **Vercel Pro**: $20/month (if needed)
- **Database**: $10-25/month (scale up)
- **OpenAI**: $50-100/month
- **Total**: $80-145/month

---

## Scalability Plan

### Phase 1 (0-1K users)
- Current architecture sufficient
- Single database instance
- No caching layer needed

### Phase 2 (1K-10K users)
- Add Redis caching (Upstash)
- Database connection pooling (PgBouncer)
- CDN for static assets

### Phase 3 (10K-100K users)
- Database read replicas
- Microservices for heavy operations
- Message queue (BullMQ/Redis)
- Separate analytics DB

### Phase 4 (100K+ users)
- Multi-region deployment
- Database sharding
- Dedicated AI service
- Kubernetes orchestration

---

## Monitoring & Analytics

### User Analytics (PostHog)
- Page views, sessions
- Test completions
- User journeys
- Feature usage
- A/B testing

### Performance Metrics
- Core Web Vitals (Vercel)
- API response times
- Database query performance
- Error rates

### Business Metrics
- Daily/Monthly Active Users (DAU/MAU)
- Test completion rates
- User retention
- Content creation velocity
- B2B conversion funnel

---

## Development Timeline

### Week 1-2: Foundation
- ✅ Project setup (DONE)
- Next.js initialization
- Database schema design
- Authentication setup

### Week 3-4: Core UI
- Homepage (Google-style)
- Search functionality
- Category pages
- Test display

### Week 5-6: Test Engine
- Question rendering (MCQ, text)
- Answer submission
- Results display
- User history

### Week 7-8: User Management
- Profile pages
- Settings
- User-generated content
- Draft management

### Week 9-10: AI & Admin
- AI review integration
- Admin approval workflow
- Role management
- Moderation tools

### Week 11-12: Polish & Launch
- Speech-to-text
- Certificates
- Analytics dashboard
- Testing & bug fixes
- Production deployment

---

## Future Enhancements

### Q2 2026
- Mobile apps (React Native)
- Advanced analytics
- Gamification (badges, streaks)
- Social features (forums, discussions)

### Q3 2026
- B2B features:
  - Team management
  - Custom branding
  - SSO integration
  - Usage reports
- API for third-party integrations
- Marketplace for premium tests

### Q4 2026
- AI-powered study plans
- Adaptive testing
- Video content support
- Live proctoring (for B2B)
- Multi-language support

---

## Risk Mitigation

### Technical Risks
- **Database limits**: Monitor usage, plan scaling
- **API costs**: Set usage caps, optimize prompts
- **Performance**: Regular load testing

### Business Risks
- **Content quality**: AI review + human moderation
- **User safety**: Content policy, reporting system
- **Competition**: Focus on niche (multi-domain + UGC)

### Legal Risks
- **GDPR compliance**: Data export, right to deletion
- **Copyright**: Clear licensing for user content
- **Terms of Service**: Comprehensive legal docs

---

**Last Updated**: December 28, 2025  
**Version**: 1.0  
**Maintained By**: Development Team
