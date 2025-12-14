# Sweet Shop Management System

A full-stack TDD-driven application for managing a sweet shop with user authentication, inventory management, and purchase functionality. Built following Test-Driven Development principles with comprehensive test coverage.

## 🍭 Features

### User Authentication
- User registration and login
- JWT-based authentication
- Role-based access control (User/Admin)
- Protected routes and API endpoints

### Sweet Shop Management
- Browse available sweets with search and filtering
- Purchase sweets with quantity selection
- Real-time inventory updates
- Category-based organization

### Admin Panel
- Add, edit, and delete sweets
- Inventory management and restocking
- Admin-only protected routes
- Comprehensive sweet management interface

## 🛠 Technology Stack

**Backend:**
- Node.js with TypeScript
- Express.js framework
- In-memory data storage (easily replaceable with database)
- JWT authentication
- Jest for testing with 59 passing tests
- Express-validator for input validation
- bcryptjs for password hashing

**Frontend:**
- React 19 with TypeScript
- Vite for build tooling
- Tailwind CSS for styling
- React Query for API state management
- React Router for navigation
- React Hook Form for form handling
- React Hot Toast for notifications

## 📁 Project Structure

```
sweet-shop-management/
├── backend/                    # Express.js API server
│   ├── src/
│   │   ├── __tests__/         # Test files (59 tests)
│   │   ├── controllers/       # Route controllers
│   │   ├── middleware/        # Auth middleware
│   │   ├── models/           # Data models
│   │   ├── routes/           # API routes
│   │   ├── services/         # Business logic
│   │   ├── types/            # TypeScript types
│   │   └── utils/            # Utility functions
│   ├── package.json
│   └── tsconfig.json
├── sweet-shop-frontend/        # React application
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   ├── hooks/           # Custom hooks
│   │   ├── pages/           # Page components
│   │   ├── services/        # API services
│   │   ├── types/           # TypeScript types
│   │   └── utils/           # Utility functions
│   ├── package.json
│   └── tailwind.config.js
└── README.md
```

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   # Edit .env with your preferred settings
   ```

4. Run tests to ensure everything works:
   ```bash
   npm test
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```
   The API will be available at `http://localhost:8080`

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd sweet-shop-frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5174`

## 📋 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile (Protected)

### Sweets Management (Protected)
- `GET /api/sweets` - Get all sweets
- `GET /api/sweets/search` - Search sweets by name, category, price range
- `GET /api/sweets/:id` - Get sweet by ID
- `POST /api/sweets/:id/purchase` - Purchase a sweet

### Admin Only (Protected)
- `POST /api/sweets` - Add a new sweet
- `PUT /api/sweets/:id` - Update sweet details
- `DELETE /api/sweets/:id` - Delete sweet
- `POST /api/sweets/:id/restock` - Restock a sweet

## 🧪 Testing

### Backend Tests (59 passing tests)
```bash
cd backend
npm test                    # Run all tests
npm run test:coverage      # Run tests with coverage report
```

**Test Coverage:**
- ✅ User Model (9 tests)
- ✅ Sweet Model (21 tests)
- ✅ Auth Service (10 tests)
- ✅ Auth Middleware (8 tests)
- ✅ Integration Tests (11 tests)

### Test Categories:
- **Unit Tests**: Models, Services, Utilities
- **Integration Tests**: API endpoints with full request/response cycle
- **Middleware Tests**: Authentication and authorization
- **TDD Approach**: All features developed using Red-Green-Refactor cycle

## 🎨 User Interface

### Customer Features
- **Dashboard**: Browse and search sweets with filters
- **Sweet Cards**: Visual representation with purchase functionality
- **Search & Filter**: By name, category, and price range
- **Responsive Design**: Works on desktop and mobile devices

### Admin Features
- **Admin Panel**: Complete inventory management
- **Add/Edit Sweets**: Form-based sweet management
- **Restock Functionality**: Easy inventory updates
- **Delete Confirmation**: Safe deletion with confirmation

## 🔐 Authentication & Security

- **JWT Tokens**: Secure authentication with expiration
- **Password Hashing**: bcryptjs for secure password storage
- **Role-based Access**: User and Admin role separation
- **Protected Routes**: Both frontend and backend route protection
- **Input Validation**: Comprehensive validation using express-validator

## 🏗 TDD Implementation

This project was built following strict Test-Driven Development principles:

### Red-Green-Refactor Cycle
1. **Red**: Write failing tests first
2. **Green**: Write minimal code to make tests pass
3. **Refactor**: Improve code while keeping tests green

### Test Structure
- **Models**: Comprehensive unit tests for data operations
- **Services**: Business logic testing with mocked dependencies
- **Controllers**: Integration tests with full HTTP request/response
- **Middleware**: Authentication and authorization testing

## 🚀 My AI Usage

### AI Tools Used
- **Kiro AI Assistant**: Primary development partner for this project
- **Usage Pattern**: Interactive development with AI guidance

### How AI Was Used
1. **Project Architecture**: AI helped design the overall structure and technology choices
2. **TDD Implementation**: AI guided the test-first development approach
3. **Code Generation**: AI assisted in generating boilerplate code and test cases
4. **Problem Solving**: AI helped debug issues and suggest improvements
5. **Best Practices**: AI ensured adherence to coding standards and patterns

### AI Impact on Workflow
- **Accelerated Development**: Significantly faster initial setup and scaffolding
- **Quality Assurance**: AI helped maintain consistent code quality and testing standards
- **Learning Enhancement**: AI explanations improved understanding of TDD principles
- **Error Prevention**: AI caught potential issues early in development
- **Documentation**: AI assisted in creating comprehensive documentation

### Reflection
Working with AI transformed the development experience by:
- Providing instant feedback on code quality and structure
- Suggesting optimal testing strategies and patterns
- Helping maintain focus on TDD principles throughout development
- Enabling rapid iteration and refinement of features
- Creating a collaborative development environment

The AI partnership was particularly valuable for maintaining the discipline of TDD, as it consistently reminded me to write tests first and helped generate comprehensive test cases that I might have overlooked.

## 📊 Test Report

```
Test Suites: 5 passed, 5 total
Tests:       59 passed, 59 total
Snapshots:   0 total
Time:        9.818s

✅ All tests passing
✅ 100% test success rate
✅ Comprehensive coverage across all layers
✅ Integration tests validate full API functionality
```

## 🌟 Key Achievements

- **Complete TDD Implementation**: Every feature developed test-first
- **59 Passing Tests**: Comprehensive test coverage across all layers
- **Full-Stack Application**: Working frontend and backend integration
- **Role-Based Security**: Proper authentication and authorization
- **Responsive Design**: Modern, mobile-friendly interface
- **Real-Time Updates**: Immediate inventory updates after purchases
- **Production Ready**: Proper error handling, validation, and user feedback

## 🔄 Future Enhancements

- Database integration (PostgreSQL/MongoDB)
- User order history
- Payment processing integration
- Email notifications
- Advanced analytics dashboard
- Deployment to cloud platforms (Vercel, Heroku, AWS)

## 📝 Getting Started

1. Clone the repository
2. Follow the setup instructions above
3. Register as an admin user to access the admin panel
4. Add some sweets to the inventory
5. Switch to a regular user account to test purchasing
6. Explore the search and filter functionality

The application demonstrates a complete TDD workflow with a modern tech stack, comprehensive testing, and a polished user interface.