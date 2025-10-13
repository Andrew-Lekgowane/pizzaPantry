# 🚀 Quick Start Guide

Get Pizza Pantry running in 5 minutes!

## Prerequisites Checklist

- [ ] Node.js 18+ installed
- [ ] MongoDB running (local or Atlas)
- [ ] Clerk account created

## Step-by-Step Setup

### 1. Install Dependencies (1 min)

```bash
npm install
```

### 2. Set Up Environment Variables (2 min)

Create `.env.local` in the root directory:

```env
MONGODB_URI=your_mongodb_connection_string
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
```

**Quick MongoDB Setup:**
- Local: `mongodb://localhost:27017/pizza-pantry`
- Atlas: Sign up at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas), create cluster, get connection string

**Quick Clerk Setup:**
1. Go to [clerk.com](https://clerk.com) → Sign up
2. Create new application
3. Copy API keys from dashboard
4. Configure URLs in Clerk dashboard:
   - Sign-in: `/sign-in`
   - Sign-up: `/sign-up`
   - After auth: `/inventory`

### 3. Run Development Server (1 min)

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 4. Test the App (1 min)

1. Click "Sign Up" on homepage
2. Create account with email
3. You'll be redirected to `/inventory`
4. Click "+ Add Item" to create your first inventory item
5. Try adjusting quantity, viewing audit log, editing, and deleting

## Common Issues

### MongoDB Connection Error
- **Local MongoDB**: Make sure MongoDB is running (`mongod`)
- **Atlas**: Check IP whitelist (allow 0.0.0.0/0 for development)
- **Connection String**: Ensure username/password are URL-encoded

### Clerk Authentication Error
- Verify both keys are in `.env.local`
- Check keys don't have extra spaces
- Restart dev server after adding env variables

### TypeScript Errors
- Run `npm install` again
- Delete `.next` folder and restart: `rm -rf .next && npm run dev`

## Next Steps

- Read the full [README.md](./README.md) for detailed documentation
- Explore the API endpoints at `/api/items`
- Customize categories and units in the ItemForm component
- Add your pizza shop's inventory items

## Quick Feature Tour

### Dashboard Stats
View total items, low stock alerts, out of stock items, and total inventory value

### Search & Filter
- Search by item name
- Filter by category
- Sort by name, quantity, category, or date

### Inventory Actions
- **Add Item**: Create new inventory items with all details
- **Edit Item**: Update item information
- **Adjust Quantity**: Add or remove stock with notes
- **View Audit Log**: See complete history of changes
- **Delete Item**: Remove items with confirmation

### Audit Trail
Every action is logged with:
- Who made the change
- What changed
- When it happened
- Optional notes for quantity adjustments

## Development Tips

- Hot reload is enabled - changes appear instantly
- Check browser console for errors
- API routes are at `/api/*`
- MongoDB data persists between restarts

## Need Help?

- Check [README.md](./README.md) for detailed docs
- Review code comments in source files
- Open an issue on GitHub

Happy inventory managing! 🍕
