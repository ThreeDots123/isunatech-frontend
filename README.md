# Product Management Dashboard

A modern, responsive web application built with Next.js and React for managing products. Features a clean UI with full CRUD operations, real-time search, pagination, and URL-based state persistence.

## 📋 Table of Contents

- [Setup Steps](#setup-steps)
- [Features](#features)
- [Project Structure](#project-structure)
- [Key Components](#key-components)
- [Usage Guide](#usage-guide)
- [Screenshots](#screenshots)

## 🚀 Setup Steps

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** or **yarn** or **pnpm**

### Installation

1. **Navigate to the client directory**:

   ```bash
   cd client
   ```

2. **Install dependencies**:

   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**:
   Create a `.env.local` file in the root directory:

   ```env
   NEXT_PUBLIC_BASE_URL=http://localhost:3000
   ```

   > **Note**: Update `NEXT_PUBLIC_BASE_URL` to match your backend server URL.

4. **Start the development server**:

   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open your browser**:
   Navigate to [http://localhost:3001](http://localhost:3001) (or the port shown in your terminal)

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build the application for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## ✨ Features

### Core Functionality

- ✅ **Product Management**: Full CRUD operations (Create, Read, Update, Delete)
- ✅ **Product Listing**: Paginated table with sorting and filtering
- ✅ **Search Functionality**: Real-time search with apply button
- ✅ **URL Persistence**: Pagination and search state saved in URL (survives page reload)
- ✅ **Product Details**: Detailed view with stock status indicators
- ✅ **Form Validation**: Client-side validation with error messages
- ✅ **Soft Delete**: Products are soft-deleted with confirmation dialog
- ✅ **Responsive Design**: Works seamlessly on desktop and mobile devices

### User Experience

- **Loading States**: Visual feedback during API calls
- **Error Handling**: User-friendly error messages
- **Confirmation Dialogs**: Prevents accidental deletions
- **Stock Status**: Color-coded badges (High/Medium/Low stock)

## 📁 Project Structure

```
client/
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx            # Home page
│   │   └── globals.css         # Global styles
│   ├── api/                    # API client
│   │   ├── interface.ts       # API client with all methods
│   │   └── types.ts            # TypeScript interfaces
│   ├── components/
│   │   ├── pages/
│   │   │   └── home/           # Home page components
│   │   │       ├── index.tsx                    # Main home component
│   │   │       ├── product-datatable/           # Data table components
│   │   │       │   ├── index.tsx                # Main datatable
│   │   │       │   ├── columns.tsx              # Column definitions
│   │   │       │   ├── filter.tsx                # Search filter
│   │   │       │   └── pagination-controls.tsx   # Pagination UI
│   │   │       ├── product-form-dialog.tsx      # Create/Edit form
│   │   │       ├── product-detail-dialog.tsx     # Product details view
│   │   │       └── delete-confirmation-dialog.tsx # Delete confirmation
│   │   └── ui/                 # Reusable UI components (shadcn/ui)
│   │       ├── button.tsx
│   │       ├── dialog.tsx
│   │       ├── input.tsx
│   │       ├── table.tsx
│   │       └── ...
│   ├── hooks/                  # Custom React hooks
│   │   └── use-product-pagination.ts  # URL-based pagination hook
│   └── lib/
│       └── utils.ts            # Utility functions
└── public/                      # Static assets
```

## 🧩 Key Components

### Product Datatable

The main data table component that displays products in a sortable, filterable table.

**Features**:

- Server-side pagination with URL persistence
- Search functionality with apply button
- Action buttons (View, Edit, Delete) for each product
- Stock status badges with color coding
- Loading states

**Location**: `src/components/pages/home/product-datatable/index.tsx`

### Product Form Dialog

Modal dialog for creating and editing products.

**Features**:

- Form validation with real-time error messages
- Required field indicators
- Number input validation (price, stock)
- Success/error handling

**Location**: `src/components/pages/home/product-form-dialog.tsx`

### Product Detail Dialog

Comprehensive view of a single product with all details.

**Features**:

- Product information display
- Stock status with color coding (High/Medium/Low)
- Low stock alerts
- Quick actions (Edit, Delete)
- Delete confirmation within dialog

**Location**: `src/components/pages/home/product-detail-dialog.tsx`

### Delete Confirmation Dialog

Confirmation modal before deleting a product.

**Features**:

- Product name display
- Warning message
- Cancel and Delete buttons
- Loading state during deletion

**Location**: `src/components/pages/home/delete-confirmation-dialog.tsx`

### Custom Hooks

#### `useProductPagination`

Custom hook that manages product pagination with URL persistence.

**Features**:

- Reads pagination state from URL query parameters
- Updates URL when pagination/search changes
- Automatically fetches data when URL changes
- Persists state across page reloads

**Location**: `src/hooks/use-product-pagination.ts`

## 📖 Usage Guide

### Viewing Products

1. The product list is displayed in a table format
2. Use the search box to filter products by title or description
3. Click "Apply" or press Enter to execute the search
4. Use Previous/Next buttons to navigate between pages
5. The current page and search term are saved in the URL

### Creating a Product

1. Click the "Add Product" button in the header
2. Fill in the required fields:
   - **Title**: Product name (min 3 characters)
   - **Description**: Product description (min 3 characters)
   - **Price**: Product price (0 to 999,999.99, max 2 decimal places)
   - **Stock**: Stock quantity (whole number, ≥ 0)
3. Click "Create" to save the product
4. The form validates inputs and shows error messages if needed

### Editing a Product

1. Click the "Edit" icon (pencil) on any product row
2. Or click "Edit Product" in the product detail dialog
3. Modify the fields you want to update
4. Click "Update" to save changes

### Viewing Product Details

1. Click the "View" icon (eye) on any product row
2. The detail dialog shows:
   - Product ID
   - Full description
   - Price and stock information
   - Stock status indicator
   - Low stock warning (if applicable)
   - Creation date
   - Quick action buttons

### Deleting a Product

1. Click the "Delete" icon (trash) on any product row
2. Or click "Delete" in the product detail dialog
3. Confirm the deletion in the confirmation dialog
4. The product will be soft-deleted (not permanently removed)

### Search and Filter

1. Type your search term in the search box
2. Click "Apply" or press Enter to search
3. The search filters products by title or description
4. The search term is saved in the URL
5. Clear the search box and click "Apply" to reset

### Pagination

1. Use "Previous" and "Next" buttons to navigate pages
2. The current page number is displayed
3. Page state is saved in the URL
4. Refreshing the page maintains your current page

## 📸 Screenshots

### Product List View

![Product List](screenshots/product-list.png)
_Main product listing page with search, pagination, and action buttons_

### Create Product Dialog

![Create Product](screenshots/create-product.png)
_Form dialog for creating a new product with validation_

### Edit Product Dialog

![Edit Product](screenshots/edit-product.png)
_Form dialog for editing an existing product_

### Product Detail View

![Product Details](screenshots/product-details.png)
_Detailed product view with stock status, low stock alerts, and quick actions_

### Delete Confirmation

![Delete Confirmation](screenshots/delete-confirmation.png)
_Confirmation dialog before deleting a product_

### Search Functionality

![Search](screenshots/search.png)
_Search interface with apply button for filtering products_

### Pagination

![Pagination](screenshots/pagination.png)
_Pagination controls showing current page and navigation buttons_

---

## 🛠️ Technology Stack

- **Framework**: Next.js 16 (App Router)
- **UI Library**: React 19
- **Styling**: Tailwind CSS 4
- **UI Components**: Radix UI + shadcn/ui
- **Data Table**: TanStack Table (React Table)
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **Language**: TypeScript

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### API Integration

The application connects to the backend API defined in `src/api/interface.ts`. Ensure the backend server is running and accessible at the URL specified in `NEXT_PUBLIC_BASE_URL`.

## 📝 Notes

- **URL Persistence**: Page number and search terms are stored in the URL, allowing you to bookmark or share specific views
- **Soft Delete**: Deleted products are not permanently removed but marked as deleted (soft delete)
- **Form Validation**: All forms include client-side validation with helpful error messages
- **Responsive Design**: The application is fully responsive and works on all screen sizes
- **Dark Mode**: The UI supports dark mode (if enabled in your system preferences)
