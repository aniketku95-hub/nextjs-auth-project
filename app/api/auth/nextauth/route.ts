import NextAuth from "next-auth";
import GithubProvider from "next-auth/providers/github";
import CredentialsProvider from "next-auth/providers/credentials";

// Mock Database for demonstration purposes
const mockUsers = [
  { id: "1", name: "Admin User", email: "admin@example.com", password: "password123", role: "admin" },
  { id: "2", name: "Standard User", email: "user@example.com", password: "password123", role: "user" }
];

export const authOptions = {
  providers: [
    // 1. OAUTH PROVIDER (GitHub)
    GithubProvider({
      clientId: process.env.GITHUB_ID || "mock_client_id",
      clientSecret: process.env.GITHUB_SECRET || "mock_client_secret",
      profile(profile) {
        return {
          id: profile.id.toString(),
          name: profile.name || profile.login,
          email: profile.email,
          image: profile.avatar_url,
          role: "user", // Default role for OAuth users
        }
      }
    }),
    
    // 2. CREDENTIALS PROVIDER (Email/Password)
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "admin@example.com" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        // In a real app, you would fetch from DB and use bcrypt.compare()
        const user = mockUsers.find(u => u.email === credentials?.email && u.password === credentials?.password);
        
        if (user) {
          return { id: user.id, name: user.name, email: user.email, role: user.role };
        }
        return null;
      }
    })
  ],
  callbacks: {
    // Inject the role into the JWT
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
      }
      return token;
    },
    // Make the role available on the client-side session object
    async session({ session, token }) {
      if (session.user) {
        session.user.role = token.role;
      }
      return session;
    }
  },
  pages: {
    signIn: '/login', // Custom login page
  },
  session: {
    strategy: "jwt", // Using JSON Web Tokens instead of database sessions
    maxAge: 30 * 24 * 60 * 60, // 30 days session expiration
  },
  secret: process.env.NEXTAUTH_SECRET || "fallback_super_secret_string",
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
