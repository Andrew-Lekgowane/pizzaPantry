# 🍕 Pizza Pantry - Inventory Management System

A modern, full-featured inventory management web application built for pizza shops. Track ingredients, monitor stock levels, manage quantities, and maintain a complete audit trail of all inventory changes.

## ✨ Features

### Core Functionality
- **User Authentication**: Secure sign-up/login with Clerk
- **Inventory Management**: Full CRUD operations for inventory items
- **Quantity Adjustments**: Add or remove stock with audit trail
- **Search & Filter**: Real-time search with category filtering
- **Sorting**: Sort by name, quantity, category, or date
- **Pagination**: Efficient pagination (6 items per page) for large inventories
- **Audit Trail**: Complete history of all inventory changes
- **Low Stock Alerts**: Visual indicators for items below reorder threshold
- **Stock Statistics**: Dashboard with total items, low stock, out of stock, and total value

### User Experience
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Dark Mode Support**: Automatic dark mode based on system preferences
- **Loading States**: Skeleton screens and loading indicators
- **Empty States**: Helpful messages when no data exists
- **Error Handling**: User-friendly error messages with retry options
- **Confirmation Dialogs**: Prevent accidental deletions

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Authentication**: Clerk
- **Database**: MongoDB with Mongoose ODM
- **Validation**: Zod (server-side and client-side)
- **Styling**: Tailwind CSS
- **Data Fetching**: SWR for client-side caching
- **UI Components**: Custom reusable components

## 📋 Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- MongoDB database (local or cloud)
- Clerk account for authentication

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Andrew-Lekgowane/pizzaPantry.git
cd pizzaPantry/pizza-pantry
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 3. Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# MongoDB
MONGODB_URI=mongodb://localhost:27017/pizza-pantry
# or for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/pizza-pantry

# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
```

#### Getting Clerk Keys

1. Sign up at [clerk.com](https://clerk.com)
2. Create a new application
3. Copy the publishable key and secret key from the API Keys section
4. Configure sign-in/sign-up URLs:
   - Sign-in URL: `/sign-in`
   - Sign-up URL: `/sign-up`
   - After sign-in URL: `/inventory`
   - After sign-up URL: `/inventory`

### 4. Run the Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### 5. Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
pizza-pantry/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── items/              # Item CRUD endpoints
│   │   │   │   ├── [id]/
│   │   │   │   │   ├── adjust/    # Quantity adjustment
│   │   │   │   │   ├── audit/     # Audit log retrieval
│   │   │   │   │   └── route.ts   # GET, PATCH, DELETE
│   │   │   │   └── route.ts        # GET (list), POST (create)
│   │   │   └── categories/         # Category list endpoint
│   │   ├── inventory/
│   │   │   ├── components/         # Inventory-specific components
│   │   │   │   ├── ItemCard.tsx
│   │   │   │   ├── ItemForm.tsx
│   │   │   │   ├── QuantityAdjustModal.tsx
│   │   │   │   ├── AuditLogModal.tsx
│   │   │   │   └── DeleteConfirmModal.tsx
│   │   │   ├── InventoryClient.tsx # Main inventory page
│   │   │   └── page.tsx
│   │   ├── sign-in/[[...sign-in]]/ # Clerk sign-in
│   │   ├── sign-up/[[...sign-up]]/ # Clerk sign-up
│   │   ├── layout.tsx
│   │   └── page.tsx                # Landing page
│   ├── components/
│   │   └── ui/                     # Reusable UI components
│   │       ├── Button.tsx
│   │       ├── Input.tsx
│   │       └── Modal.tsx
│   ├── lib/
│   │   └── mangodb.ts              # MongoDB connection
│   ├── models/
│   │   ├── Item.ts                 # Item schema
│   │   └── AuditLog.ts             # Audit log schema
│   ├── schemas/
│   │   └── item.ts                 # Zod validation schemas
│   └── middleware.ts               # Clerk middleware
├── .env.local                      # Environment variables
├── package.json
└── README.md
```

## 🗄️ Data Models

### Item Schema

```typescript
{
  name: string              // Item name (required)
  category: string          // Category (default: "Uncategorized")
  unit: string              // Unit of measurement (default: "pcs")
  quantity: number          // Current quantity (default: 0)
  reorderThreshold: number  // Low stock threshold (default: 0)
  costPrice: number         // Cost per unit (default: 0)
  createdBy: string         // User ID who created the item
  updatedBy: string         // User ID who last updated
  createdAt: Date           // Auto-generated
  updatedAt: Date           // Auto-generated
}
```

### Audit Log Schema

```typescript
{
  itemId: ObjectId          // Reference to Item
  itemName: string          // Item name (for history)
  action: string            // created, updated, quantity_added, quantity_removed, deleted
  userId: string            // User who performed action
  userName: string          // User's display name
  previousQuantity: number  // Quantity before change
  newQuantity: number       // Quantity after change
  delta: number             // Change amount
  changes: object           // Detailed changes for updates
  notes: string             // Optional notes
  createdAt: Date           // Timestamp
}
```

## 🔌 API Endpoints

### Items

- `GET /api/items` - List items with search, filter, sort, and pagination
  - Query params: `search`, `category`, `sortBy`, `sortOrder`, `page`, `limit`
  - Returns: `{ items: [], pagination: { page, limit, total, totalPages } }`
- `POST /api/items` - Create new item
- `GET /api/items/[id]` - Get single item
- `PATCH /api/items/[id]` - Update item
- `DELETE /api/items/[id]` - Delete item
- `POST /api/items/[id]/adjust` - Adjust quantity
- `GET /api/items/[id]/audit` - Get audit logs

### Categories

- `GET /api/categories` - Get all unique categories

## 🎨 Design Decisions

### Architecture

- **App Router**: Using Next.js 15 App Router for better performance and developer experience
- **Server Components**: Landing page and layouts use server components for optimal performance
- **Client Components**: Inventory management uses client components for interactivity
- **API Routes**: RESTful API design with proper HTTP methods and status codes

### State Management

- **SWR**: Client-side data fetching with automatic revalidation and caching
- **Local State**: React useState for form inputs and UI state
- **No Global State**: Avoided Redux/Zustand as SWR handles data synchronization

### Authentication

- **Clerk Middleware**: Protects all routes except public pages
- **Server-side Auth**: API routes verify authentication on every request
- **User Context**: Clerk provides user info without additional API calls

### Database

- **Mongoose**: Chosen for schema validation and middleware support
- **Connection Pooling**: Singleton pattern prevents connection exhaustion
- **Indexes**: Added indexes on frequently queried fields (name, category, createdBy)

### Validation

- **Zod**: Single source of truth for validation schemas
- **Server-side**: All API routes validate input
- **Client-side**: Forms provide immediate feedback
- **Type Safety**: Zod schemas generate TypeScript types

### UI/UX

- **Accessibility**: Semantic HTML, ARIA labels, keyboard navigation
- **Responsive**: Mobile-first design with Tailwind breakpoints
- **Dark Mode**: Respects system preferences automatically
- **Loading States**: Prevents layout shift and provides feedback
- **Error Boundaries**: Graceful error handling with retry options

## 🔒 Security

- **Authentication Required**: All inventory operations require valid session
- **Input Validation**: Server-side validation prevents malicious input
- **SQL Injection Prevention**: Mongoose parameterized queries
- **XSS Prevention**: React automatically escapes output
- **CSRF Protection**: Next.js built-in protection
- **Environment Variables**: Secrets stored in .env.local (not committed)

## 🚧 Trade-offs & Future Improvements

### Current Trade-offs

1. **No Image Upload**: Items don't have images. Future: Add Cloudinary/S3 integration
2. **Simple Categories**: Free-text categories. Future: Predefined category management
3. **No Multi-tenancy**: Single organization. Future: Add organization/team support
4. **No Exports**: No CSV/PDF export. Future: Add report generation
5. **No Notifications**: No email/SMS alerts. Future: Add notification system

### Potential Enhancements

- **Analytics Dashboard**: Charts and trends over time
- **Barcode Scanning**: Mobile barcode scanner for quick updates
- **Recipe Management**: Track ingredient usage in recipes
- **Order Management**: Link inventory to orders
- **Supplier Management**: Track suppliers and purchase orders
- **Multi-location**: Support multiple store locations
- **Role-based Access**: Admin, manager, staff roles
- **Batch Operations**: Bulk update/delete items
- **Advanced Search**: Full-text search with MongoDB Atlas
- **Real-time Updates**: WebSocket for live inventory changes

## 🧪 Testing

Currently, the project focuses on TypeScript type safety and Zod validation. Future improvements:

- **Unit Tests**: Jest + React Testing Library
- **Integration Tests**: API route testing
- **E2E Tests**: Playwright for user flows
- **Accessibility Tests**: axe-core integration

## 📝 Code Quality

- **TypeScript**: Strict mode enabled for type safety
- **ESLint**: Next.js recommended rules
- **Prettier**: Code formatting (recommended to add)
- **Git Hooks**: Pre-commit linting (recommended to add with Husky)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

Andrew Lekgowane
- GitHub: [@Andrew-Lekgowane](https://github.com/Andrew-Lekgowane)

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Clerk for seamless authentication
- Vercel for hosting and deployment
- MongoDB for the database solution
