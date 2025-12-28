# TutorHelper - Online Testing Platform

A comprehensive online testing and learning platform supporting multiple domains including driving theory, life skills, and technical interviews.

## Features

### Core Functionality
- Multiple test categories (Driving Theory, Life in UK, JavaScript, React, TypeScript, System Design)
- Flexible question types (MCQ, text input, speech-to-text)
- User profile customization
- Real-time and end-of-test results
- Test configuration (question count, difficulty, mixing)

### User Management
- Email verification & Gmail OAuth authentication
- User roles: System Admin, Category Admin, Author, Reviewer, User
- Profile customization with interest areas
- Rating system based on activity

### Content Management
- User-generated tests with AI review
- Admin approval workflow
- Tagging and categorization
- Community reviews and ratings

### Analytics
- User behavior tracking
- Test performance analytics
- Learning progress insights

## Tech Stack

- **Frontend**: Next.js 14+ with TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Next.js API Routes / Express.js
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js (JWT)
- **Hosting**: Vercel
- **Analytics**: PostHog
- **AI**: OpenAI API

## Development Phases

### Phase 1 (Month 1): Foundation + MVP
- Project setup, database schema, auth system
- Basic UI with 2 sections (Driving Theory, Life in UK)
- MCQ engine with feedback
- User profiles and test history

### Phase 2 (Month 2): Core Features
- 4 tech sections (JS, React, TS, System Design)
- User-generated content
- Leaderboards and ratings
- AI review system

### Phase 3 (Month 3): Polish + Advanced
- Speech-to-text integration
- Certificates generation
- B2B features
- Performance optimization

## Getting Started

```bash
# Install dependencies
npm install

# Setup database
npx prisma generate
npx prisma db push

# Run development server
npm run dev
```

## Roadmap

- [ ] B2B features (team management, custom branding)
- [ ] Mobile app
- [ ] Advanced analytics dashboard
- [ ] Multi-language support
- [ ] Gamification features

## License

MIT
