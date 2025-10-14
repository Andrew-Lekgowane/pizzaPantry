# Technical Overview - Pizza Pantry

## Architecture & Tech Choices

### Framework & Language
**Next.js 15 (App Router) + TypeScript**
- **Why**: App Router provides better performance with React Server Components, improved routing, and built-in API routes
- **TypeScript**: Ensures type safety across the entire codebase, catching errors at compile time
- **Trade-off**: Learning curve for App Router vs Pages Router, but worth it for long-term maintainability

### Authentication
**Clerk**
- **Why**: Production-ready auth with minimal setup, handles sessions, JWTs, and user management
- **Security**: Middleware-based protection ensures all protected routes require authentication
- **Implementation**: 
  - Middleware at `/src/middleware.ts` protects `/inventory` and `/api/items` routes
  - Server-side auth checks in all API routes using `auth()` from Clerk
  - UserButton component provides sign-out functionality

### Database
**MongoDB + Mongoose**
- **Why**: Flexible schema for inventory data, excellent for rapid development
- **Connection**: Singleton pattern in `/src/lib/mangodb.ts` prevents connection exhaustion
- **Models**:
  - `Item`: Core inventory items with quantity tracking
  - `AuditLog`: Complete audit trail of all changes
- **Indexes**: Added on `name`, `category`, and `createdBy` for query performance

### Validation
**Zod**
- **Why**: Type-safe validation with TypeScript integration
- **Server-side**: All API routes validate input using `safeParse()`
- **Client-side**: Forms use same schemas for immediate feedback
- **Schemas**:
  - `ItemSchema`: Full validation for creating items
  - `ItemUpdateSchema`: Partial schema for updates
  - `QuantityAdjustmentSchema`: Validates quantity changes

### Data Fetching
**SWR (Stale-While-Revalidate)**
- **Why**: Automatic caching, revalidation, and optimistic updates
- **Benefits**:
  - Reduces unnecessary API calls
  - Provides loading and error states
  - Automatic refetch on window focus
  - Optimistic UI updates with `mutate()`

### Styling
**Tailwind CSS**
- **Why**: Utility-first CSS for rapid development and consistent design
- **Dark Mode**: Automatic based on system preferences
- **Responsive**: Mobile-first approach with breakpoints

## Security Implementation

### 1. Authentication & Authorization
```typescript
// Middleware protects routes
export default clerkMiddleware(async (auth, req) => {
  if (isProtectedRoute(req)) {
    await auth.protect()
  }
})

// API routes verify auth
const { userId } = await auth()
if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
```

### 2. Input Validation
```typescript
// Server-side validation on every request
const parsed = ItemSchema.safeParse(body)
if (!parsed.success) {
  return NextResponse.json({ error: parsed.error.issues }, { status: 400 })
}
```

### 3. SQL Injection Prevention
- Mongoose uses parameterized queries automatically
- No raw query strings exposed

### 4. XSS Prevention
- React escapes all output by default
- No `dangerouslySetInnerHTML` used

### 5. Environment Variables
- All secrets in `.env.local` (not committed)
- `.env.example` provided for setup

## API Design

### RESTful Endpoints
- **GET /api/items**: List with pagination, search, filter, sort
- **POST /api/items**: Create new item
- **GET /api/items/[id]**: Get single item
- **PATCH /api/items/[id]**: Update item
- **DELETE /api/items/[id]**: Delete item
- **POST /api/items/[id]/adjust**: Adjust quantity
- **GET /api/items/[id]/audit**: Get audit logs

### Response Format
```typescript
// List endpoint returns pagination metadata
{
  items: Item[],
  pagination: {
    page: number,
    limit: number,
    total: number,
    totalPages: number
  }
}
```

### Error Handling
- Consistent error responses with status codes
- User-friendly error messages
- Retry mechanisms in UI

## Performance Optimizations

### 1. Server Components
- Landing page uses RSC for faster initial load
- User data fetched server-side

### 2. Client-Side Caching
- SWR caches API responses
- Reduces redundant network requests

### 3. Pagination
- 6 items per page reduces payload size
- MongoDB skip/limit for efficient queries

### 4. Optimistic Updates
- UI updates immediately before API confirmation
- Reverts on error

### 5. Code Splitting
- Next.js automatically splits code by route
- Lazy loading of modals and components

## Accessibility

### Semantic HTML
- Proper heading hierarchy (h1, h2, h3)
- Form labels associated with inputs
- Button elements for interactive elements

### Keyboard Navigation
- All interactive elements keyboard accessible
- Tab order follows logical flow
- Enter/Space triggers buttons

### ARIA Attributes
- Modal dialogs use proper ARIA roles
- Loading states announced to screen readers
- Error messages associated with form fields

### Visual Feedback
- Focus indicators on all interactive elements
- Color not sole indicator (icons + text)
- Sufficient color contrast ratios

## Data Flow

### Create/Update Flow
1. User fills form (client-side validation)
2. Submit triggers API call
3. Server validates with Zod
4. Database operation (Mongoose)
5. Audit log created
6. Response sent to client
7. SWR updates cache
8. UI reflects changes

### Quantity Adjustment Flow
1. User opens adjustment modal
2. Selects delta (+/- buttons or custom input)
3. Preview shows new quantity
4. Submit calls `/api/items/[id]/adjust`
5. Server validates delta ≠ 0
6. Updates quantity atomically
7. Creates audit log with delta
8. Returns updated item
9. UI updates with new quantity

## Known Limitations

1. **No Real-time Sync**: Multiple users may see stale data until refresh
2. **Single Organization**: No multi-tenancy support
3. **Basic Categories**: Free-text, no category management
4. **No File Uploads**: Items don't support images
5. **Limited Analytics**: No charts or trend analysis

## Future Improvements

### Short-term
- Add unit tests (Jest + React Testing Library)
- Implement E2E tests (Playwright)
- Add CSV export functionality
- Improve error boundaries

### Medium-term
- Real-time updates with WebSockets
- Advanced analytics dashboard
- Multi-organization support
- Role-based access control

### Long-term
- Mobile app (React Native)
- Barcode scanning
- Recipe management
- Supplier integration

## Development Workflow

### Local Development
```bash
npm run dev          # Start dev server
npm run build        # Production build
npm run lint         # Run ESLint
```

### Git Workflow
- Feature branches from `master`
- Descriptive commit messages
- Pull requests for review
- Squash merge to keep history clean

### Deployment
- Vercel for hosting (recommended)
- Environment variables configured in dashboard
- Automatic deployments on push to main
- Preview deployments for PRs

## Testing Strategy

### Current
- TypeScript type checking
- Zod runtime validation
- Manual testing

### Recommended
```bash
# Unit tests
npm test

# E2E tests
npm run test:e2e

# Coverage
npm run test:coverage
```

## Monitoring & Observability

### Recommended Tools
- **Sentry**: Error tracking
- **Vercel Analytics**: Performance monitoring
- **MongoDB Atlas**: Database monitoring
- **Clerk Dashboard**: Auth analytics

## Conclusion

This project demonstrates a production-ready inventory management system with:
- ✅ Secure authentication and authorization
- ✅ Comprehensive input validation
- ✅ RESTful API design
- ✅ Efficient data fetching and caching
- ✅ Accessible and responsive UI
- ✅ Complete audit trail
- ✅ Pagination for scalability

The architecture is designed for maintainability, security, and performance while remaining simple enough to understand and extend.
