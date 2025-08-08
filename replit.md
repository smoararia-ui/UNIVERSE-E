# Overview

This is an AI-powered educational platform focused on teaching the NCERT Class 9 History chapter "Nazism and the Rise of Hitler". The application combines a React frontend with an Express backend to create an interactive learning experience featuring AI voice narration, progress tracking, and educational content structured into digestible sections.

The platform presents historical content through multiple interactive components including chapter navigation, timeline visualization, vocabulary sections, and AI-powered speech synthesis for audio learning. Users can navigate through different sections of the chapter, track their progress, and engage with the content through both visual and auditory learning methods.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript, using Vite as the build tool and development server
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: React Query (TanStack Query) for server state management and data fetching
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom educational color schemes and responsive design
- **Speech Synthesis**: Custom React hook (`useSpeechSynthesis`) for AI voice narration using Web Speech API

## Backend Architecture
- **Framework**: Express.js with TypeScript running on Node.js
- **Data Layer**: PostgreSQL database with Drizzle ORM implementation
- **Database**: Neon PostgreSQL serverless database with automatic schema management
- **Build System**: ESBuild for production bundling, tsx for development

## Data Storage Solutions
- **Current**: PostgreSQL database with Drizzle ORM and Neon serverless connection
- **User Management**: Database-backed user accounts with progress tracking
- **Schema Management**: Centralized schema definitions in shared directory using Zod for validation
- **Content Structure**: Structured educational content with sections, timeline events, and vocabulary terms
- **Deployment Ready**: Configured for Render deployment with automatic database migrations

## Authentication and Authorization
- **Current State**: User schema implemented with PostgreSQL backend
- **Database Storage**: Full user management with database persistence
- **Session Management**: Express session configuration with PostgreSQL session store
- **Progress Tracking**: User progress stored in database for persistence across sessions

## External Service Integrations
- **Database**: Neon PostgreSQL serverless database (active and deployed)
- **Font Services**: Google Fonts integration for Inter typography
- **Icon Library**: Font Awesome and Lucide React for comprehensive iconography
- **Speech API**: Browser's built-in Web Speech API for text-to-speech functionality
- **Deployment**: Render web services with automatic deployments from Git

## Key Architectural Decisions

### Monorepo Structure
The application uses a shared TypeScript configuration across client, server, and shared directories, enabling type safety and code reuse. The shared schema definitions ensure consistency between frontend and backend data structures.

### Component-Based UI Architecture
Built on shadcn/ui components that provide accessibility, theming, and consistent design patterns. The educational platform uses custom color schemes optimized for learning environments.

### Progressive Enhancement
The application gracefully handles browser feature detection, particularly for speech synthesis capabilities, ensuring functionality across different browser environments.

### Development Experience
Vite configuration includes hot module replacement, runtime error overlays, and Replit-specific tooling for seamless development experience. The build process generates optimized bundles for production deployment.

### Educational Content Structure
Content is organized into logical sections with progress tracking, duration estimates, and structured learning materials including timelines and vocabulary terms. The data structure supports future expansion and internationalization.

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL database for production data persistence (active)
- **Drizzle ORM**: Type-safe database ORM with automatic schema management
- **connect-pg-simple**: PostgreSQL session store for Express sessions

## UI and Styling Libraries
- **Radix UI**: Accessible component primitives for complex UI interactions
- **Tailwind CSS**: Utility-first CSS framework with custom educational theme
- **shadcn/ui**: Pre-built accessible components with consistent design system
- **Lucide React**: Icon library providing educational and interface icons

## Development and Build Tools
- **Vite**: Fast build tool with hot module replacement for development
- **ESBuild**: Fast JavaScript bundler for production builds
- **TypeScript**: Static type checking across the entire application stack
- **Replit Integration**: Development environment plugins and runtime error handling

## Frontend Libraries
- **React Query**: Server state management with caching and synchronization
- **React Hook Form**: Form management with validation support
- **Embla Carousel**: Touch-friendly carousel component for content navigation
- **date-fns**: Date utility library for timeline and progress features

## Development Dependencies
- **tsx**: TypeScript execution environment for development server
- **Wouter**: Lightweight routing library for single-page application navigation
- **clsx**: Conditional CSS class composition utility

## Deployment Infrastructure
- **Render**: Web service hosting platform with automatic deployments
- **Docker**: Containerized deployment with multi-stage builds
- **Environment Variables**: Secure configuration management for production secrets