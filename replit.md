# LinkRift - Personal Link Management Platform

## Project Overview
LinkRift is a full-stack web application that allows users to store, categorize, and visually organize their favorite links with images. Each user has their own private dashboard and admin panel to manage links securely.

**Created:** October 25, 2025
**Status:** In Development - Phase 1 (Frontend) Complete

## Recent Changes
- **2025-10-25**: Initial project setup with complete schema and frontend implementation
  - Configured Jet (#24221B), Silver (#E4DFD8), and Mustard (#F2D04E) color palette
  - Created all React components with beautiful UI and smooth interactions
  - Implemented responsive card grid layout for link display
  - Built authentication pages (login/register) with form validation
  - Created dashboard with search and category filtering
  - Implemented admin panel for link management (add/edit/delete)
  - Added dark mode support with theme toggle

## Tech Stack

### Frontend
- **Framework**: React with TypeScript
- **Routing**: Wouter
- **Styling**: Tailwind CSS with custom Jet/Silver/Mustard palette
- **UI Components**: Shadcn UI
- **Forms**: React Hook Form with Zod validation
- **State Management**: TanStack Query (React Query)
- **Icons**: Lucide React

### Backend
- **Runtime**: Node.js with Express
- **Database**: MongoDB Atlas
- **Authentication**: JWT with bcrypt password hashing
- **Validation**: Zod schemas

## Project Architecture

### Data Models

#### User
```typescript
{
  _id: string;
  username: string;
  email: string;
  password: string; // bcrypt hashed
}
```

#### Link
```typescript
{
  _id: string;
  userId: string;
  title: string;
  url: string;
  description?: string;
  category: string;
  imageUrl: string;
  createdAt: string;
}
```

### Categories
- AI
- Converter
- Design
- Tools
- Development
- Productivity
- Social
- Entertainment
- Education
- Other

## Key Features

### Authentication
- User registration with email, username, and password
- Login/logout with JWT tokens
- Protected routes for authenticated users
- Automatic redirect based on auth state

### Dashboard
- Visual card grid displaying all user's saved links
- Each card shows:
  - Thumbnail image (with fallback)
  - Title
  - Description
  - Category badge
  - "Open Link" button
- Responsive layout (1-4 columns based on screen size)
- Empty state with call-to-action

### Search & Filter
- Live search filtering by title, description, or category
- Category filter with pill-based selection
- Combined search and filter functionality
- Smooth transitions and interactions

### Admin Panel
- Add new links with form validation
- Edit existing links (modal dialog)
- Delete links (confirmation dialog)
- Image URL support (paste link to image)
- All CRUD operations with optimistic updates

### Design System
- **Colors**: Jet, Silver, Mustard palette with dark mode support
- **Typography**: Inter font family
- **Spacing**: Consistent 6-unit spacing scale
- **Components**: Shadcn UI with custom theming
- **Interactions**: Hover elevations, smooth transitions, focus states
- **Responsive**: Mobile-first design with breakpoints

## User Preferences
- Clean, minimal aesthetic with card-based layout
- Modern color palette (Jet, Silver, Mustard)
- Smooth animations and hover effects
- Dark mode support
- Professional and polished UI

## API Endpoints (To be implemented in Phase 2)
- `POST /api/auth/register` - Create new user account
- `POST /api/auth/login` - Authenticate user
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Log out user
- `GET /api/links` - Get all links for authenticated user
- `POST /api/links` - Create new link
- `PUT /api/links/:id` - Update existing link
- `DELETE /api/links/:id` - Delete link

## Environment Variables
- `MONGODB_URI` - MongoDB Atlas connection string
- `JWT_SECRET` - Secret key for JWT token signing

## File Structure
```
client/
  src/
    components/
      link-card.tsx - Link display card component
      navbar.tsx - Top navigation with auth
      search-filter-bar.tsx - Search and category filter
      ui/ - Shadcn UI components
    hooks/
      use-auth.tsx - Authentication context
      use-theme.tsx - Theme (dark/light) context
    pages/
      landing.tsx - Homepage with features
      login.tsx - Login page
      register.tsx - Registration page
      dashboard.tsx - User's link collection
      admin.tsx - Link management panel
    lib/
      queryClient.ts - TanStack Query setup
    index.css - Global styles and theme colors
    App.tsx - Main app with routing

server/
  routes.ts - API route handlers
  storage.ts - MongoDB integration

shared/
  schema.ts - Type definitions and Zod schemas
```

## Development Notes
- Follow design_guidelines.md for all UI implementations
- Use Shadcn components instead of custom implementations
- Maintain consistent spacing and typography
- All interactive elements have proper hover/focus states
- Forms use React Hook Form with Zod validation
- API calls use TanStack Query for caching and state management
- Auth token stored in localStorage and included in all API requests
