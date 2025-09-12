# Matrix Portfolio Web Application

## Overview

This is a Matrix-themed personal portfolio web application built with a full-stack architecture. The application features a unique Matrix movie-inspired interface with glitch effects, animated text, pill choice interactions, and terminal-style windows to showcase professional information and projects. The frontend uses React with TypeScript and shadcn/ui components, while the backend is built with Express.js and supports PostgreSQL database integration through Drizzle ORM.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for build tooling
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom Matrix-themed color scheme (green terminal aesthetics)
- **State Management**: TanStack React Query for server state management
- **Routing**: Wouter for client-side routing
- **Component Structure**: 
  - Custom Matrix-themed components (MatrixRain, GlitchText, TerminalWindow, etc.)
  - Comprehensive shadcn/ui component library
  - Responsive design with mobile-first approach

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Session Management**: Built-in session handling with connect-pg-simple
- **API Design**: RESTful API structure with `/api` prefix
- **Storage Layer**: Abstracted storage interface supporting both memory and database implementations
- **Development Setup**: Hot reload with tsx and comprehensive error handling

### Database Schema
- **Users Table**: Basic user management with id, username, and password fields
- **Schema Management**: Drizzle migrations in `./migrations` directory
- **Type Safety**: Zod integration for runtime validation and TypeScript inference

### Development Environment
- **Build System**: Vite for frontend bundling, esbuild for backend compilation
- **Type Checking**: Comprehensive TypeScript configuration with strict mode
- **Code Quality**: Path aliases for clean imports, ESM module system
- **Replit Integration**: Custom plugins for development environment enhancement

### Styling System
- **Design System**: Custom Matrix-themed color palette with CSS custom properties
- **Component Variants**: Class-variance-authority for consistent component styling
- **Typography**: Multiple Google Fonts including Architects Daughter, DM Sans, Fira Code, and Geist Mono
- **Responsive Design**: Mobile-first approach with Tailwind responsive utilities

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Query for state management
- **Backend**: Express.js, Node.js with TypeScript support
- **Database**: Neon Database serverless PostgreSQL, Drizzle ORM, connect-pg-simple for sessions

### UI and Styling
- **Component Library**: Complete shadcn/ui component suite built on Radix UI
- **Styling**: Tailwind CSS with PostCSS, Autoprefixer
- **Icons**: Lucide React for consistent iconography
- **Animations**: Embla Carousel, custom CSS animations for Matrix effects

### Development Tools
- **Build Tools**: Vite, esbuild, tsx for development server
- **Type Safety**: TypeScript, Zod for runtime validation, Drizzle-Zod integration
- **Utilities**: clsx, tailwind-merge for conditional styling, date-fns for date handling
- **Replit Specific**: Custom Vite plugins for Replit environment integration

### Database and Validation
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Validation**: Zod schemas with Drizzle integration
- **Database Driver**: Neon serverless for PostgreSQL connections
- **Migration Management**: Drizzle Kit for schema migrations and database management