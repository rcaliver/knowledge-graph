# Dynamic Knowledge Base System

A RESTful API for managing interconnected topics and resources with version control, user roles, and permissions. Built with Node.js, TypeScript, and Express.

## 🚀 Features

### Core Functionality
- **Topic Management**: Complete CRUD operations with hierarchical structure support
- **Version Control**: Full versioning system for topics with history preservation
- **Resource Management**: External links and documents associated with topics
- **User Management**: Role-based access control (Admin, Editor, Viewer)
- **Authentication**: JWT-based authentication system

### Advanced Features
- **Recursive Topic Retrieval**: Get topic trees with complete hierarchical structure
- **Shortest Path Algorithm**: Custom BFS implementation to find paths between topics
- **Permission System**: Strategy pattern implementation for role-based permissions
- **Composite Pattern**: Tree structure representation for hierarchical topics

## 🏗️ Architecture

The project follows **Clean Architecture** principles with a well-defined domain-driven design:

```
src/
├── core/                   # Abstract base classes
├── domain/                 # Business logic and entities
│   ├── topics/            # Topic domain
│   ├── resources/         # Resource domain
│   ├── users/            # User domain
│   └── shared/           # Shared domain logic
├── infrastructure/        # External concerns
│   ├── persistence/      # Data persistence layer
│   ├── permissions/      # Permission strategies
│   └── logging/         # Logging infrastructure
├── interfaces/           # External interfaces
│   └── http/            # HTTP layer (controllers, routes, middleware)
└── types/               # TypeScript type definitions
```

### Design Patterns Implemented

1. **Factory Pattern**: `TopicVersionFactory` and `PermissionStrategyFactory`
2. **Strategy Pattern**: Permission system with role-based strategies
3. **Composite Pattern**: `TopicTreeNode` for hierarchical structures
4. **Repository Pattern**: Abstract repository with concrete implementations
5. **Abstract Factory**: Base classes for services and repositories

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## ⚡ Quick Start

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd project-mark-take-home-test

# Install dependencies
npm install
```

### Running the Application

```bash
# Development mode
npm run dev

# Production build and start
npm run build
npm start
```

The server will start on `http://localhost:3000` by default.

**Note**: Make sure to run `npm run build` before `npm start` to compile TypeScript files to JavaScript.

### Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3000
JWT_SECRET=your-secret-key-here
```

## 🧪 Testing

The project includes comprehensive unit and integration tests:

```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage

# Run specific test files
npm test -- tests/unit/TopicService.spec.ts
```

### Test Coverage
- **Unit Tests**: Services, permissions, and business logic
- **Integration Tests**: Complete API workflows and authentication
- **Test Categories**: 25+ tests covering all major functionality

## 🔐 Authentication

The API uses JWT-based authentication. To access protected endpoints:

1. **Login**: `POST /auth/login`
   ```json
   {
     "email": "user@example.com"
   }
   ```

2. **Use Bearer Token**: Include in headers
   ```
   Authorization: Bearer <your-jwt-token>
   ```

### Default Users

The system comes with predefined users for testing:

- **Admin**: `admin@example.com`
- **Editor**: `editor@example.com`
- **Viewer**: `viewer@example.com`

## 🛠️ API Endpoints

### Authentication
- `POST /auth/login` - User login

### Topics
- `GET /topics` - List all topics
- `POST /topics` - Create new topic
- `GET /topics/:id` - Get topic by ID
- `PUT /topics/:id` - Update topic (creates new version)
- `DELETE /topics/:id` - Delete topic
- `GET /topics/:id/tree` - Get topic tree structure
- `GET /topics/:id/versions` - Get topic version history
- `GET /topics/path?from=:fromId&to=:toId` - Find shortest path between topics

### Resources
- `GET /resources` - List all resources
- `POST /resources` - Create new resource
- `GET /resources/:id` - Get resource by ID
- `PUT /resources/:id` - Update resource
- `DELETE /resources/:id` - Delete resource
- `GET /topics/:id/resources` - Get resources for a topic

### Users
- `GET /users` - List all users
- `POST /users` - Create new user
- `GET /users/:id` - Get user by ID

## 📊 Data Models

### Topic
```typescript
interface ITopic {
  id: string
  version: number
  parentTopicId: string | null
  name: string
  content: string
  createdAt: Date
  updatedAt: Date
}
```

### Resource
```typescript
interface IResource {
  id: string
  topicId: string
  url: string
  description: string
  type: 'video' | 'article' | 'pdf'
  createdAt: Date
  updatedAt: Date
}
```

### User
```typescript
interface IUser {
  id: string
  name: string
  email: string
  role: 'admin' | 'editor' | 'viewer'
  createdAt: Date
}
```

## 🔍 Key Algorithms

### 1. Topic Version Control
Each topic update creates a new version while preserving history:
- Automatic version increment on updates
- Complete version history retrieval
- Factory pattern for version creation

### 2. Recursive Topic Tree Building
Custom algorithm for building hierarchical topic structures:
- Recursive traversal of parent-child relationships
- Composite pattern implementation
- Efficient tree structure representation

### 3. Shortest Path Algorithm
Custom BFS implementation for finding paths between topics:
- Breadth-first search without external libraries
- Bidirectional graph traversal (parent-child relationships)
- Path reconstruction with backtracking

## 🛡️ Permissions System

Role-based access control with strategy pattern:

| Role   | Read | Create | Update | Delete |
|--------|------|--------|--------|--------|
| Admin  | ✓    | ✓      | ✓      | ✓      |
| Editor | ✓    | ✓      | ✓      | ✗      |
| Viewer | ✓    | ✗      | ✗      | ✗      |

## 🗂️ Database

The application uses **LowDB** (JSON file-based database) for simplicity:
- In-memory operations with file persistence
- No external database dependencies
- Easy setup and testing

Data is stored in `db.json` with collections for:
- `topics`: Topic entities and versions
- `topicVersions`: Historical topic versions
- `resources`: Resource entities
- `users`: User entities

## 🔧 Development

### Code Quality Tools
- **ESLint**: Code linting with TypeScript support
- **Prettier**: Code formatting
- **TypeScript**: Type safety and modern JavaScript features

### Available Scripts
```bash
npm run dev       # Development server with hot reload
npm run build     # Production build
npm start         # Start production server
npm test          # Run tests
npm test:coverage # Run tests coverage
npm run lint      # Lint code
npm run lint:fix  # Fix linting issues
```

## 🏆 Implementation Highlights

### SOLID Principles
- **Single Responsibility**: Each class has one clear purpose
- **Open/Closed**: Extensible through interfaces and abstract classes
- **Liskov Substitution**: Proper inheritance hierarchies
- **Interface Segregation**: Focused, cohesive interfaces
- **Dependency Inversion**: Depends on abstractions, not concretions

### Advanced OOP Concepts
- Abstract base classes for common functionality
- Interface-based design for loose coupling
- Dependency injection for testability
- Immutable entities with factory methods

### Error Handling
- Comprehensive error handling with custom error types
- Structured error responses with error codes
- Request ID tracking for debugging
- Validation using Zod schemas

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License.

## 📞 Support

For questions or support, please contact the development team or create an issue in the repository.

---

**Built with ❤️ using TypeScript, Express, and modern development practices.**
