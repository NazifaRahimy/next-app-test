
"use client";

/**
 * LoginPage Component
 * ------------------
 * This login form is fully integrated with NextAuth.js
 * Features:
 *  - Social login via Google, GitHub,
 *  - Credentials login (email + password) with server-side validation
 *  - Session management handled automatically by NextAuth
 *  - Redirects after login based on provider
 *  - Shows user info and logout button if already logged in
 *
 * Notes:
 *  - NextAuth configuration is in `/app/api/auth/[...nextauth]/route.ts`
 *  - Credentials provider uses Prisma + bcrypt for password validation
 *  - Social login uses clientId/clientSecret stored in environment variables
 */

import Link from "next/link";
import { FormEvent, useState } from "react";
import { CiLinkedin } from "react-icons/ci";
import { useSession, signIn, signOut } from "next-auth/react";
import { FaFacebookF, FaGithub, FaGooglePlusG } from "react-icons/fa";
import { useRouter } from "next/navigation";
export default function LoginPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleCredentialsLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (res?.error) {
      setError("Email or password is incorrect");
    } else {
       router.push("/Dashboard");
      // window.location.href = "/Dashboard"; // بعد از لاگین، به صفحه اصلی برو
    }
  };

  return (
    <div className="w-full h-screen flex items-center justify-center px-3">
      <div className="w-[400px] bg-white dark:bg-[#202020] rounded-2xl shadow-lg p-6 relative">
        <h2 className="text-2xl font-semibold text-center mb-10">Login</h2>

        {session ? (
          <div className="flex flex-col items-center gap-4 dark:bg-[#202020] dark:text-white">
            <p className="text-gray-700 dark:text-white">Hi, {session.user?.email}</p>
            <button
              onClick={() => signOut()}
              className="px-4 py-2 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors"
            >
              Logout
            </button>
          </div>
        ) : (
          <>
            {/* Social Login Buttons */}
            <div className="flex flex-col items-center gap-4">
              <p className="text-gray-500 mb-2 dark:text-white">Sign in with</p>
              <div className="flex justify-center gap-4">
                <button
                  onClick={() => signIn("facebook", { callbackUrl: "/" })}
                  className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center hover:scale-105 transition-transform"
                >
                  <FaFacebookF size={18} />
                </button>

                <button
                  onClick={() =>
                    signIn("linkedin", { callbackUrl: "/privacy" })
                  }
                  className="w-10 h-10 rounded-full bg-sky-400 text-white flex items-center justify-center hover:scale-105 transition-transform"
                >
                  <CiLinkedin size={28} />
                </button>

                <button
                  onClick={() =>
                    signIn("google", { callbackUrl: "/post" })
                  }
                  className="w-10 h-10 rounded-full bg-red-600 text-white flex items-center justify-center hover:scale-105 transition-transform"
                >
                  <FaGooglePlusG size={20} />
                </button>

                <button
                  onClick={() => signIn("github", { callbackUrl: "/Create-Ad" })}
                  className="w-10 h-10 rounded-full bg-gray-800 text-white flex items-center justify-center hover:scale-105 transition-transform"
                >
                  <FaGithub size={28} />
                </button>
              </div>
            </div>

            {/* Divider */}
            <div className="flex items-center gap-2 my-4">
              <hr className="flex-1 border-gray-300 dark:border-white" />
              <span className="text-gray-400 text-sm dark:text-white">or</span>
              <hr className="flex-1 border-gray-300 dark:border-white" />
            </div>

            {/* Credentials Login Form */}
            <form onSubmit={handleCredentialsLogin} className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border border-gray-300 dark:bg-black rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border border-gray-300 dark:bg-black rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              {error && (
                <p className="text-red-500 text-sm text-center">{error}</p>
              )}

              <button
                type="submit"
                className="bg-blue-600 text-white py-2 rounded-full hover:bg-blue-700 transition-colors mt-2"
              >
                Login
              </button>
            </form>
            <p className="mt-5">are you dot not  already Register <Link href="/register" className="text-blue-500">Register</Link></p>
          </>
        )}
      </div>
    </div>
  );
}
