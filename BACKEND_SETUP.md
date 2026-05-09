# Backend Setup Guide - PostgreSQL + Next.js Authentication

## 1. PROJECT STRUCTURE

```
next-app/
├── app/
│   ├── api/
│   │   ├── register/
│   │   │   └── route.ts          # Registration endpoint
│   │   ├── login/
│   │   │   └── route.ts          # Login endpoint
│   │   ├── auth/
│   │   │   ├── profile/
│   │   │   │   └── route.ts      # Get user profile
│   │   │   ├── logout/
│   │   │   │   └── route.ts      # Logout endpoint
│   │   │   └── verify/
│   │   │       └── route.ts      # Verify token
│   │   └── users/
│   │       ├── route.ts          # Get all users (admin)
│   │       └── [id]/
│   │           └── route.ts      # Get/Update specific user
│   ├── lib/
│   │   └── db.ts                 # Database connection
│   └── middleware.ts              # Auth middleware
├── lib/
│   ├── db.ts                      # Database utilities
│   ├── auth.ts                    # Auth logic (JWT, hashing)
│   └── validators.ts              # Input validation
└── .env.local                     # Environment variables
```

## 2. REQUIRED PACKAGES

```bash
npm install pg                      # PostgreSQL client
npm install bcryptjs               # Password hashing
npm install jsonwebtoken           # JWT tokens
npm install dotenv                 # Environment variables
npm install zod                    # Schema validation
npm install @types/pg --save-dev   # TypeScript types
```

## 3. DATABASE SETUP - POSTGRESQL

### Option A: Local PostgreSQL (Recommended for Development)

#### Windows Installation:
1. Download from: https://www.postgresql.org/download/windows/
2. Run installer
3. Set password for `postgres` user (remember it!)
4. Keep default port: `5432`
5. Add PostgreSQL to PATH

#### Verify Installation:
```bash
psql --version
```

#### Create Database:
```bash
# Open PostgreSQL CLI
psql -U postgres

# Create database
CREATE DATABASE next_app_db;

# Connect to database
\c next_app_db

# Create tables (see below)
```

### Option B: Docker (Alternative)

```bash
# Pull and run PostgreSQL container
docker run --name postgres-db \
  -e POSTGRES_PASSWORD=your_password \
  -e POSTGRES_DB=next_app_db \
  -p 5432:5432 \
  -d postgres:15

# Access PostgreSQL inside container
docker exec -it postgres-db psql -U postgres -d next_app_db
```

## 4. DATABASE SCHEMA

Create tables with this SQL:

```sql
-- Create users table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  company VARCHAR(150),
  role VARCHAR(50) DEFAULT 'user',
  is_verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create sessions table (optional, for session management)
CREATE TABLE sessions (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token VARCHAR(500) NOT NULL UNIQUE,
  expires_at TIMESTAMP NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indices for performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_sessions_user_id ON sessions(user_id);
CREATE INDEX idx_sessions_token ON sessions(token);
```

## 5. ENVIRONMENT VARIABLES

Create `.env.local`:

```env
# Database
DATABASE_URL=postgresql://postgres:your_password@localhost:5432/next_app_db

# JWT
JWT_SECRET=your_super_secret_key_min_32_characters_long
JWT_EXPIRY=7d

# Server
NODE_ENV=development
```

## 6. DATABASE CONNECTION FILE

Create `lib/db.ts`:

```typescript
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

pool.on('error', (err) => {
  console.error('Unexpected error on idle client', err);
});

export async function query(text: string, params?: any[]) {
  const start = Date.now();
  try {
    const result = await pool.query(text, params);
    const duration = Date.now() - start;
    console.log('Executed query', { text, duration, rows: result.rowCount });
    return result;
  } catch (error) {
    console.error('Database error:', error);
    throw error;
  }
}

export async function getUser(email: string) {
  const result = await query(
    'SELECT * FROM users WHERE email = $1',
    [email]
  );
  return result.rows[0];
}

export async function createUser(userData: {
  firstName: string;
  lastName: string;
  email: string;
  passwordHash: string;
  phone: string;
  company: string;
  role: string;
}) {
  const result = await query(
    `INSERT INTO users (first_name, last_name, email, password_hash, phone, company, role) 
     VALUES ($1, $2, $3, $4, $5, $6, $7) 
     RETURNING id, email, first_name, last_name, company`,
    [
      userData.firstName,
      userData.lastName,
      userData.email,
      userData.passwordHash,
      userData.phone,
      userData.company,
      userData.role,
    ]
  );
  return result.rows[0];
}

export async function updateUser(userId: number, updates: Record<string, any>) {
  const keys = Object.keys(updates);
  const values = Object.values(updates);
  const setClause = keys.map((key, i) => `${key} = $${i + 1}`).join(', ');
  
  const result = await query(
    `UPDATE users SET ${setClause}, updated_at = CURRENT_TIMESTAMP 
     WHERE id = $${keys.length + 1} 
     RETURNING *`,
    [...values, userId]
  );
  return result.rows[0];
}
```

## 7. AUTHENTICATION UTILITIES

Create `lib/auth.ts`:

```typescript
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}

export async function comparePassword(
  password: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export function generateToken(userId: number, email: string): string {
  return jwt.sign(
    { userId, email },
    process.env.JWT_SECRET!,
    { expiresIn: process.env.JWT_EXPIRY || '7d' }
  );
}

export function verifyToken(token: string): { userId: number; email: string } | null {
  try {
    return jwt.verify(token, process.env.JWT_SECRET!) as any;
  } catch (error) {
    return null;
  }
}
```

## 8. INPUT VALIDATION

Create `lib/validators.ts`:

```typescript
import { z } from 'zod';

export const RegisterSchema = z.object({
  firstName: z.string().min(2, 'First name required'),
  lastName: z.string().min(2, 'Last name required'),
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
  phone: z.string().min(10, 'Valid phone required'),
  company: z.string().min(2, 'Company name required'),
  role: z.string().default('user'),
  agree: z.boolean().refine(val => val === true, 'Must agree to terms'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export const LoginSchema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Invalid password'),
});

export type RegisterInput = z.infer<typeof RegisterSchema>;
export type LoginInput = z.infer<typeof LoginSchema>;
```

## 9. QUICK SETUP CHECKLIST

- [ ] Install PostgreSQL or use Docker
- [ ] Create database and tables
- [ ] Install npm packages: `npm install pg bcryptjs jsonwebtoken dotenv zod`
- [ ] Create `.env.local` with DATABASE_URL and JWT_SECRET
- [ ] Create `lib/db.ts`
- [ ] Create `lib/auth.ts`
- [ ] Create `lib/validators.ts`
- [ ] Update API endpoints with database logic

## 10. TESTING DATABASE CONNECTION

Create test file `lib/db.test.ts`:

```typescript
import { query } from './db';

export async function testConnection() {
  try {
    const result = await query('SELECT NOW()');
    console.log('✅ Database connected:', result.rows[0]);
  } catch (error) {
    console.error('❌ Database connection failed:', error);
  }
}

// Run: testConnection()
```

---

**Next Steps:** Once you have PostgreSQL running, I'll update your API endpoints to:
1. Store user registrations in database
2. Verify credentials on login
3. Generate JWT tokens
4. Create protected routes with middleware
