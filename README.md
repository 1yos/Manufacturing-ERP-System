# Smart Manufacturing ERP System

A production-grade Smart Manufacturing ERP Web Application designed for small and medium factories. This system simulates how real enterprise ERP platforms like SAP, Oracle, and Odoo manage business operations.

## 🏭 Overview

This ERP system provides a modular, scalable solution for managing:
- **Dashboard**: Analytics and KPIs
- **Inventory Management**: Track materials and stock levels
- **Production Management**: Monitor production orders and workflows
- **Supplier Management**: Manage procurement and suppliers
- **Sales Management**: Handle customer orders and invoices
- **Employee Management**: Role-based access control
- **Reports & Analytics**: Business intelligence and reporting

## 🧱 Technology Stack

### Frontend
- **Next.js 16** (App Router) - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **Zustand** - State management
- **React Query** - Data fetching and caching
- **Recharts** - Data visualization

### Backend (Mock)
- **Node.js** - Runtime environment
- **Prisma** - ORM (schema defined, ready for database integration)
- **PostgreSQL** - Database (connection configured)

### Development Tools
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Husky** - Git hooks

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Dashboard page
│   ├── inventory/         # Inventory management
│   ├── production/        # Production management
│   └── ...
├── features/              # Feature-based modules
│   ├── dashboard/         # Dashboard components
│   ├── inventory/         # Inventory management
│   ├── production/        # Production management
│   └── ...
├── components/            # Reusable UI components
│   ├── ui/               # Base UI components (Button, Card, etc.)
│   └── layout/           # Layout components (Sidebar, Header)
├── hooks/                # Custom React hooks
├── services/             # API services
├── store/                # Zustand stores
├── types/                # TypeScript type definitions
└── utils/                # Utility functions
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- PostgreSQL (for production database)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd smart-manufacturing-erp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your database connection and other settings
   ```

4. **Set up the database** (optional - mock data works without DB)
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗 Architecture Principles

### Feature-Based Architecture
- Each business domain (inventory, production, sales) is organized as a feature
- Features contain their own components, hooks, and logic
- Promotes scalability and maintainability

### Component Design
- Reusable UI components in `components/ui/`
- Consistent design system using Tailwind CSS
- Accessible components following best practices

### State Management
- **Zustand** for global app state (auth, UI state)
- **React Query** for server state (API data)
- Clear separation of concerns

### API Layer
- Centralized API service in `services/api.ts`
- React Query hooks for data fetching
- Mock data for development and demos

## 📊 Core Modules

### 1. Dashboard
- KPI metrics (Revenue, Orders, Inventory Value, Production Output)
- Interactive charts (Revenue trends, Production performance)
- Real-time alerts and notifications

### 2. Inventory Management
- Material tracking with SKU, category, stock levels
- Low stock alerts and warehouse management
- Stock movement history

### 3. Production Management
- Production order creation and tracking
- Progress monitoring with visual indicators
- Resource allocation and scheduling

### 4. Supplier Management
- Supplier database with performance metrics
- Purchase order management
- Delivery tracking and quality control

### 5. Sales Management
- Customer relationship management
- Order processing and fulfillment
- Invoice generation and payment tracking

### 6. Employee Management
- Role-based access control (Admin, Manager, Worker)
- User permissions and security
- Department and team management

## 🔐 Security & Permissions

The system implements role-based access control:

- **Admin**: Full system access
- **Factory Manager**: Production and inventory management
- **Warehouse Manager**: Inventory-only access
- **Sales Manager**: Sales orders and customer management
- **Worker**: Production tasks only

## 📈 Performance Optimization

- **Code Splitting**: Dynamic imports for heavy components
- **Lazy Loading**: Components loaded on demand
- **Memoization**: React.memo, useMemo, useCallback
- **Bundle Analysis**: Optimized build output

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage

# Run E2E tests
npm run test:e2e
```

## 📦 Build & Deployment

```bash
# Build for production
npm run build

# Start production server
npm start

# Preview production build
npm run preview
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with modern React and Next.js best practices
- Inspired by enterprise ERP systems
- Designed for real-world manufacturing operations

## 📞 Support

For support, email support@company.com or join our Slack channel.

---

**Note**: This is a demonstration project showcasing advanced frontend engineering. For production use, integrate with a real database and implement proper authentication and security measures.
