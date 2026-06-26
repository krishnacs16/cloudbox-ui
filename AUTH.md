# CloudBox Authentication Guide

## Overview

CloudBox uses a mock authentication system for local development. This document outlines the current implementation and provides guidance for implementing real authentication in the future.

## Current Implementation (Mock Auth)

### Architecture

The current authentication system is **client-side only** and uses `localStorage` to store user session data. This is suitable for local development but **NOT secure for production**.

### File Structure

```
client/app/
├── login/
│   └── page.tsx          # Login page with mock authentication
├── console/
│   ├── page.tsx          # Main console with auth check
│   └── profile/
│       └── page.tsx      # User profile management
└── layout.tsx            # Root layout
```

### Mock Credentials

| Username   | Password   | Role       | Access Level |
|------------|------------|------------|--------------|
| admin      | admin123   | admin      | Full access  |
| developer  | dev123     | developer  | Read/Write   |
| viewer     | view123    | viewer     | Read-only    |

### How It Works

1. **Login Flow**
   ```typescript
   // 1. User enters credentials
   // 2. Validate against mockUsers object
   // 3. Store user data in localStorage
   localStorage.setItem("cloudbox_user", JSON.stringify(user));
   // 4. Redirect to /console
   ```

2. **Protected Routes**
   ```typescript
   // Check for user in localStorage on mount
   const userData = localStorage.getItem("cloudbox_user");
   if (!userData) {
     router.push("/login");
   }
   ```

3. **User Profile**
   - View/edit profile information
   - Change email (mock)
   - Sign out (clears localStorage)

## Production Authentication Implementation

### Recommended Approach: JWT + HTTP-only Cookies

#### 1. Backend Requirements

Create an authentication API endpoint:

```typescript
// /api/auth/login (POST)
interface LoginRequest {
  username: string;
  password: string;
}

interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: {
    id: string;
    username: string;
    email: string;
    role: "admin" | "developer" | "viewer";
  };
}

// /api/auth/logout (POST)
// Invalidates tokens

// /api/auth/refresh (POST)
// Refreshes access token using refresh token

// /api/auth/me (GET)
// Returns current user data
```

#### 2. Token Structure

```typescript
// JWT Payload Example
{
  sub: "user-123",
  username: "john.doe",
  email: "john@example.com",
  role: "developer",
  iat: 1625097600,
  exp: 1625101200,
  iss: "cloudbox-auth"
}
```

#### 3. Frontend Implementation

**A. Install Dependencies**
```bash
npm install jose jwt-decode
npm install --save-dev @types/jwt-decode
```

**B. Create Auth Context**
```typescript
// contexts/AuthContext.tsx
"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface User {
  id: string;
  username: string;
  email: string;
  role: "admin" | "developer" | "viewer";
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Fetch current user on mount
    fetch("/api/auth/me")
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => setUser(data.user))
      .catch(() => setUser(null))
      .finally(() => setIsLoading(false));
  }, []);

  const login = async (username: string, password: string) => {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.message);
    }

    const data = await res.json();
    setUser(data.user);
    router.push("/console");
  };

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    router.push("/login");
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
```

**C. Update Layout**
```typescript
// app/layout.tsx
import { AuthProvider } from "@/contexts/AuthContext";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
```

**D. Protected Route HOC**
```typescript
// components/ProtectedRoute.tsx
"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login");
    }
  }, [user, isLoading, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return children;
}
```

**E. Role-Based Access Control**
```typescript
// hooks/useRole.ts
import { useAuth } from "@/contexts/AuthContext";

type Role = "admin" | "developer" | "viewer";

const roleHierarchy: Record<Role, number> = {
  viewer: 1,
  developer: 2,
  admin: 3,
};

export function useRole(requiredRole: Role) {
  const { user } = useAuth();

  if (!user) {
    return { hasAccess: false };
  }

  const userRoleLevel = roleHierarchy[user.role];
  const requiredRoleLevel = roleHierarchy[requiredRole];

  return {
    hasAccess: userRoleLevel >= requiredRoleLevel,
    userRole: user.role,
  };
}

// Usage in components
function AdminOnlyComponent() {
  const { hasAccess } = useRole("admin");
  
  if (!hasAccess) {
    return <div>Access Denied</div>;
  }
  
  return <div>Admin Content</div>;
}
```

#### 4. Environment Variables

Create `.env.local`:
```bash
# Authentication
AUTH_SECRET=your-secret-key-here-generate-with-openssl
AUTH_JWT_EXPIRES_IN=1h
AUTH_REFRESH_TOKEN_EXPIRES_IN=7d

# API
API_BASE_URL=http://localhost:8080

# Session
SESSION_COOKIE_NAME=cloudbox_session
SESSION_COOKIE_SECURE=true
SESSION_COOKIE_HTTP_ONLY=true
SESSION_COOKIE_SAME_SITE=lax
```

Generate secret:
```bash
openssl rand -base64 32
```

#### 5. Security Best Practices

1. **Never store tokens in localStorage** (use HTTP-only cookies)
2. **Implement CSRF protection**
3. **Use HTTPS in production**
4. **Implement rate limiting on login endpoints**
5. **Add account lockout after failed attempts**
6. **Use bcrypt/argon2 for password hashing**
7. **Implement proper session invalidation on logout**
8. **Add token refresh mechanism**
9. **Validate token on every protected request**
10. **Use short-lived access tokens (15-60 min)**

## Migration Path

### Phase 1: Prepare Frontend
- [ ] Create AuthContext
- [ ] Wrap app with AuthProvider
- [ ] Update login page to use context
- [ ] Add ProtectedRoute wrapper
- [ ] Implement role-based access control

### Phase 2: Build Backend
- [ ] Create authentication API endpoints
- [ ] Implement JWT token generation
- [ ] Add token refresh logic
- [ ] Set up database for users
- [ ] Implement password hashing

### Phase 3: Integration
- [ ] Connect frontend to backend API
- [ ] Test login/logout flows
- [ ] Test protected routes
- [ ] Test role-based access
- [ ] Add error handling

### Phase 4: Security Hardening
- [ ] Add rate limiting
- [ ] Implement CSRF protection
- [ ] Add security headers
- [ ] Enable HTTPS
- [ ] Security audit

## OAuth2 Integration (Future)

For production, consider adding OAuth2 providers:

```typescript
// providers
├── Google
├── GitHub
├── AWS Cognito
└── SAML (Enterprise)
```

## Testing

### Unit Tests
```typescript
// __tests__/AuthContext.test.tsx
import { render, screen, fireEvent } from "@testing-library/react";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";

test("login updates user state", async () => {
  // Test implementation
});
```

### E2E Tests
```typescript
// e2e/auth.spec.ts
import { test, expect } from "@playwright/test";

test("login flow", async ({ page }) => {
  await page.goto("/login");
  await page.fill("#username", "admin");
  await page.fill("#password", "admin123");
  await page.click('button[type="submit"]');
  await expect(page).toHaveURL("/console");
});
```

## Troubleshooting

### Common Issues

1. **Redirect loop**
   - Check if AuthProvider is wrapping the app
   - Verify isLoading state is properly managed

2. **Token expiration**
   - Implement token refresh before expiration
   - Handle 401 responses gracefully

3. **Role checks not working**
   - Verify role hierarchy is correct
   - Check user role in token payload

## Resources

- [Next.js Authentication Guide](https://nextjs.org/docs/authentication)
- [JWT Best Practices](https://auth0.com/docs/secure/tokens/json-web-tokens/jwt-best-practices)
- [OWASP Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)