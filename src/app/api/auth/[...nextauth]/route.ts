
/**
 * NextAuth.js configuration
 * -------------------------
 * Auth options:
 *  - CredentialsProvider: email/password login with Prisma
 *  - GoogleProvider: OAuth login with Google
 *  - GitHubProvider: OAuth login with GitHub
 * 
 * Session:
 *  - Stored in database
 *  - `session.user.id` populated in session callback
 * 
 * Security:
 *  - Passwords hashed with bcrypt
 *  - No plaintext password storage
 *
 * Exports:
 *  - GET and POST handler for Next.js Route Handler
 */

import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import GitHubProvider from "next-auth/providers/github";
import CredentialsProvider from "next-auth/providers/credentials";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { prisma } from "@/lib/db";
import bcrypt from "bcryptjs";
import type { NextAuthOptions } from "next-auth";

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
CredentialsProvider({
  name: "Credentials",
  credentials: {
    email: { label: "Email", type: "text" },
    password: { label: "Password", type: "password" },
  },

  async authorize(credentials) {
    console.log("👉 AUTHORIZE CALLED");
    console.log("👉 CREDENTIALS:", credentials);

    if (!credentials?.email || !credentials.password) {
      console.log("❌ Missing credentials");
      return null;
    }

    const user = await prisma.user.findUnique({
      where: { email: credentials.email },
    });

    console.log("👉 USER FROM DB:", user);

    if (!user || !user.password) {
      console.log("❌ User not found or no password");
      return null;
    }

    const isValid = await bcrypt.compare(
      credentials.password,
      user.password
    );

    console.log("👉 PASSWORD VALID:", isValid);

    if (!isValid) return null;

    return {
      id: user.id,
      email: user.email,
      name: user.name,
    };
  },
}),


    GoogleProvider({
      clientId: process.env.GOOGLE_ID!,
      clientSecret: process.env.GOOGLE_SECRET!,
    }),

    GitHubProvider({
      clientId: process.env.GITHUB_ID!,
      clientSecret: process.env.GITHUB_SECRET!,
    }),
  ],
  //   callbacks: {
  //   async jwt({token, user}){
  //       if(user){
  //           token.id = user.id
  //       }
  //       return token
  //    },
  //   async session({session, token}){
  //       session.user.id = token.id
  //       return session
  //    }
  // }
session: {
  strategy: "database",
},

callbacks: {
  async session({ session, user }) {
    if (session.user && user) {
      session.user.id = user.id
    }
    return session
  }
}

};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
