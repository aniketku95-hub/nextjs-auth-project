# Next.js Authentication & Authorization Guide

## 1. Auth.js Concepts Overview
Auth.js (formerly NextAuth.js) is a complete open-source authentication solution for Next.js applications. It abstracts away the massive complexities of OAuth flows, session management, and JWT signing into a few simple configurations. It supports over 50+ OAuth providers (Google, GitHub, Apple), Email/Password (Credentials) flows, and magic links.

## 2. Why Authentication Matters
Authentication verifies **who** a user is, while Authorization verifies **what** they are allowed to do. In modern web development, failing to implement secure authentication leads to catastrophic data breaches. Proper authentication protects sensitive user data, ensures accountability, and provides personalized user experiences.

## 3. JWT vs Database Sessions
Auth.js supports two session strategies:
*   **JSON Web Tokens (JWT):** The session data (like user ID and role) is cryptographically signed and stored in a cookie on the client's browser. The server does not need to look up a database to verify the user. 
    *   *When to use:* High-traffic applications where database lookups for every request would be a bottleneck.
*   **Database Sessions:** A random session token is stored in the browser cookie, and the actual session data is stored in the database.
    *   *When to use:* When you need the ability to instantly revoke a user's session from the server-side, or when storing highly sensitive data that shouldn't be in a browser cookie.

## 4. Next.js Security Overview
*   **Secure Environment Variables:** Secrets (like `NEXTAUTH_SECRET` and Database URIs) must never be prefixed with `NEXT_PUBLIC_` to prevent them from leaking to the browser.
*   **Password Hashing:** Passwords must never be stored in plain text. Libraries like `bcrypt` use a mathematical algorithm and a "salt" to securely hash passwords.
*   **CSRF Awareness:** Auth.js automatically handles Cross-Site Request Forgery (CSRF) protection by validating tokens on state-changing requests.

## 5. Authorization Case Studies
This repository implements **Role-Based Access Control (RBAC)**.
*   **Case 1: "Only admins can manage users"**: The `/admin` route is strictly protected. Even if a standard user logs in, the `middleware.ts` will intercept their request, inspect their JWT for `role === 'admin'`, and kick them back to the homepage if they fail the check.
*   **Case 2: "Authors can edit only their own posts"**: While not explicitly built into this UI demo, this is solved via Server Action checks: `if (post.authorId !== session.user.id) throw new Error("Unauthorized")`.

## 6. Implementation Architecture
*   **Credentials Flow:** See `app/api/auth/[...nextauth]/route.ts`. We validate the email/password against a mock database and return the user object.
*   **OAuth Setup:** We have configured the `GithubProvider`. To use it, you must supply `GITHUB_ID` and `GITHUB_SECRET` in your `.env` file.
*   **Middleware Protection:** See `middleware.ts`. It acts as a firewall, completely blocking unauthenticated access to `/dashboard` and `/admin`.
