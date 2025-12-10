# Clean Architecture - User Management App

A clean architecture Node.js application for managing users, built with Express.js, Prisma ORM, and SQLite.

## 🏗️ Architecture

This project follows the **Clean Architecture** pattern:

- **Controllers** - Handle HTTP requests/responses
- **Services** - Business logic layer
- **Repositories** - Data access layer
- **Prisma** - ORM for database operations

## 📋 Project Structure

```
clean-app/
├── app.js                    # Express app setup
├── package.json              # Dependencies
├── bin/www.js               # Server entry point
├── controllers/             # Request handlers
├── routes/                  # Route definitions
├── services/                # Business logic
├── repositories/            # Database access
├── prisma/                  # Database config
├── views/                   # EJS templates
└── public/                  # Static files
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14+)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repo-url>
cd clean-app
```

2. Install dependencies
```bash
npm install
```

3. Setup environment variables
```bash
cp .env.example .env
```

4. Setup database
```bash
npx prisma migrate dev --name init
```

5. Start the application
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The application will run at `http://localhost:3000/`

## 📚 API Endpoints

### Users
- `GET /users` - List all users
- `GET /users/create` - Show create user form
- `POST /users/create` - Create a new user

### Home
- `GET /` - Home page

## 📦 Dependencies

- **express** - Web framework
- **ejs** - Template engine
- **prisma** - ORM
- **@prisma/client** - Prisma client
- **morgan** - HTTP request logger
- **cookie-parser** - Cookie middleware
- **http-errors** - HTTP error utilities

## 🗄️ Database Schema

The application uses SQLite with the following models:

```prisma
model User {
  id        String  @id @default(uuid())
  name      String
  email     String  @unique
  phone     String?
  posts     Post[]  @relation("UserPosts")
  comments  Comment[] @relation("UserComments")
}

model Post {
  id        String  @id @default(uuid())
  title     String
  content   String
  authorId  String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  author    User    @relation("UserPosts", fields: [authorId], references: [id])
  comments  Comment[] @relation("PostComments")
}

model Comment {
  id        String  @id @default(uuid())
  content   String
  authorId  String
  postId    String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  author    User    @relation("UserComments", fields: [authorId], references: [id])
  post      Post    @relation("PostComments", fields: [postId], references: [id])
}
```

## 🔧 Available Scripts

- `npm start` - Start the production server
- `npm run dev` - Start the development server with nodemon
- `npx prisma studio` - Open Prisma Studio for database management

## 💡 Features

✅ User management (create, read, list)
✅ Clean architecture pattern
✅ Prisma ORM for database operations
✅ Error handling and validation
✅ EJS template rendering
✅ Development environment with nodemon

## 📝 License

MIT