# YGR Function Hall Website

## Overview

YGR Function Hall is a premium full-stack web application showcasing Coimbatore's most prestigious event venue. The platform represents five-star luxury hospitality with authentic venue photography, sophisticated booking functionality, and comprehensive event management. The application combines React with premium UI components and Express.js backend to deliver a world-class digital experience that rivals five-star hotel websites. The platform showcases over 50 authentic venue photos from real weddings, engagements, cultural celebrations, and corporate events held at YGR Function Hall.

## User Preferences

Preferred communication style: Simple, everyday language.
Design preference: Five-star hotel luxury aesthetic with premium sophistication.
Content approach: Use ALL authentic venue photos to showcase real events and celebrations.
Theme evolution: Champagne gold and deep navy color scheme for premium hotel experience.

## Recent Changes

### Deployment Fix Applied (August 20, 2025)
- **RESOLVED**: Fixed deployment error "Build creates files in dist/public/ but static deployment expects index.html in dist/"
- **SOLUTION**: Applied autoscale deployment configuration since this is a full-stack Express application
- **BUILD SUCCESS**: Successfully built both client and server components with `node deploy-autoscale.js`
- **FILE STRUCTURE**: Correct structure now in place with server bundle at `dist/index.js` and client files in `dist/public/`
- **DEPLOYMENT READY**: Application prepared for autoscale deployment on Replit with proper file organization
- **GUIDE CREATED**: Comprehensive `DEPLOYMENT_GUIDE.md` with step-by-step instructions for both static and autoscale options
- **FINAL BUILD VERIFIED**: Latest autoscale build completed successfully with optimized bundle sizes and all assets included

### Previous Deployment Configuration
- **Created deployment scripts** (`deploy-static.js`, `deploy-autoscale.js`) to handle file structure requirements
- **Added static-optimized Vite config** (`vite.static.config.ts`) for better static hosting compatibility  
- **Implemented automatic file restructuring** to move builds from `dist/public/` to `dist/` for static deployment
- **Added SPA routing support** with `_redirects` file for proper client-side routing

## System Architecture

### Frontend Architecture
The client-side is built with React 18 and TypeScript, using a modern component-based architecture. The application leverages shadcn/ui components built on top of Radix UI primitives for a consistent and accessible design system. Styling is handled through Tailwind CSS with custom CSS variables for theming, supporting both light and dark modes. The frontend uses Wouter for lightweight client-side routing and TanStack Query for server state management and API interactions.

### Backend Architecture
The server-side follows a simple Express.js REST API pattern with TypeScript. The application uses a layered architecture with clear separation between routes, storage, and business logic. Currently implements an in-memory storage system with plans for PostgreSQL integration via Drizzle ORM. The server handles booking inquiry creation and retrieval through well-defined API endpoints with Zod schema validation.

### Database Design
The schema defines two main entities: booking inquiries and users. Booking inquiries capture comprehensive event details including personal information, event specifics, and guest counts. The database is configured for PostgreSQL with Drizzle ORM providing type-safe database interactions and automatic schema generation. Migration files are managed in a dedicated migrations directory.

### State Management
Client-side state is managed through TanStack Query for server state and React's built-in state management for local component state. Form state is handled via React Hook Form with Zod resolver for validation. The application maintains a clean separation between server and client state, with optimistic updates and proper error handling.

### UI/UX Framework
The design system is built on shadcn/ui components, providing a cohesive set of accessible UI primitives. The application uses custom fonts (Playfair Display for headings, Poppins for body text) and a gold/black color scheme to convey elegance and luxury. Responsive design ensures optimal viewing across all device sizes with mobile-first approach.

### Build and Development Tools
The project uses Vite for fast development and optimized production builds. TypeScript provides type safety across the entire stack with shared types between client and server. ESBuild handles server-side bundling for production deployments. The development environment includes hot module replacement and error overlays for improved developer experience.

### Deployment Architecture
The application supports dual deployment modes: static deployment for frontend-only hosting and autoscale deployment for full-stack functionality. Custom deployment scripts handle the file structure requirements automatically. The static deployment optimizes for SPA routing with redirect rules and proper asset organization. Build outputs are automatically restructured to meet platform requirements.

## External Dependencies

### UI and Styling
- **Radix UI**: Comprehensive set of accessible UI primitives including dialogs, forms, navigation, and data display components
- **Tailwind CSS**: Utility-first CSS framework for responsive design and consistent styling
- **Lucide React**: Icon library providing consistent iconography throughout the application
- **Class Variance Authority**: Utility for creating type-safe component variants

### Data Management
- **TanStack React Query**: Server state management with caching, synchronization, and background updates
- **React Hook Form**: Performant form library with built-in validation and error handling
- **Zod**: TypeScript-first schema validation for API endpoints and form data

### Database and ORM
- **Drizzle ORM**: Type-safe database toolkit for PostgreSQL interactions
- **Drizzle Kit**: Migration and introspection tools for database schema management
- **Neon Database**: Serverless PostgreSQL database (configured but not yet implemented)

### Development Tools
- **Vite**: Fast build tool with HMR for development and optimized production builds
- **TypeScript**: Static type checking for enhanced developer experience and code reliability
- **ESBuild**: Fast JavaScript bundler for server-side code compilation

### Utility Libraries
- **date-fns**: Modern date utility library for date formatting and manipulation
- **clsx**: Utility for constructing conditional className strings
- **nanoid**: Secure URL-friendly unique string ID generator