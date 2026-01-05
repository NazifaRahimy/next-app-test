"use client";
/**
 * RegisterPage Component
 * ----------------------
 * Sign-up form with state management via Zustand store
 * Store location: /store/sign-in.ts
 * All API logic handled inside registerUser() in the store
 */
import Link from "next/link";
import { useRegisterStore } from "@/store/sign-in";
export default function RegisterPage() {
  // اتصال به store
  const {
    firstName,
    lastName,
    email,
    password,
    confirmPassword,
    error,
    success,
    setField,
    registerUser,
    reset,
  } = useRegisterStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    registerUser(); // ← تمام منطق API داخل store است
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    reset(); // ← بازگشت به حالت اولیه فرم
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border dark:border-black rounded-lg shadow">
      <h1 className="text-2xl font-bold mb-4 text-center">Create Account</h1>

      {error && <p className="text-red-600 mb-3">{error}</p>}

      {success ? (
        <div className="text-center">
          <p className="text-green-600 mb-4">Account created successfully!</p>
          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-4 py-2 rounded"
          >
            Logout
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="firstName"
            placeholder="First Name"
            value={firstName}
            onChange={(e) => setField("firstName", e.target.value)}
            className="w-full border p-2 rounded dark:bg-[#101010] dark:border-[#282828]"
          />

          <input
            type="text"
            name="lastName"
            placeholder="Last Name"
            value={lastName}
            onChange={(e) => setField("lastName", e.target.value)}
            className="w-full border p-2 rounded dark:bg-[#101010] dark:border-[#282828]"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setField("email", e.target.value)}
            className="w-full border p-2 rounded dark:bg-[#101010] dark:border-[#282828]"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setField("password", e.target.value)}
            className="w-full border p-2 rounded dark:bg-[#101010] dark:border-[#282828]"
          />

          <input
            type="text"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setField("confirmPassword", e.target.value)}
            className="w-full border p-2 rounded dark:bg-[#101010] dark:border-[#282828]"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
          >
            Register
          </button>

          <p className="mt-5 text-center">
            Already registered?{" "}
            <Link href="/login" className="text-blue-500">
              Login
            </Link>
          </p>
        </form>
      )}
    </div>
  );
}


// "use client";

// import Link from "next/link";
// import { useRegisterStore } from "@/store/sign-in";
// export default function RegisterPage() {
//   // اتصال به store
//   const {
//     firstName,
//     lastName,
//     email,
//     password,
//     confirmPassword,
//     error,
//     success,
//     setFirstName,
//     setEmail,
//     setLastName,
//     setPassword,
//     setError,
//     setSuccess, 
//     setToken,
//     setConfirmPassword
//   } = useRegisterStore();

//   const handleSubmit =  async(e: React.FormEvent) => {
//         e.preventDefault();
//     setError("");
//     setSuccess(false);

//     const res = await fetch("/api/register", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({
//         firstName,lastName,  email, password, confirmPassword
//       }),
//     });

//     const data = await res.json();

//     if (!res.ok) {
//       return setError(data.error);
//     }

//     // اگر توکن برگشت → ذخیره کن
//     if (data.token) {
//       localStorage.setItem("token", data.token);
//     }

//     setSuccess(true); // ← ثبت‌نام موفق شد
  
//   };

//   const handleLogout = () => {
//      localStorage.removeItem("token");
//     setSuccess(false);
//   };

//   return (
//     <div className="max-w-md mx-auto mt-10 p-6 border rounded-lg shadow">
//       <h1 className="text-2xl font-bold mb-4 text-center">Create Account</h1>

//       {error && <p className="text-red-600 mb-3">{error}</p>}

//       {success ? (
//         <div className="text-center">
//           <p className="text-green-600 mb-4">Account created successfully!</p>
//           <button
//             onClick={handleLogout}
//             className="bg-red-600 text-white px-4 py-2 rounded"
//           >
//             Logout
//           </button>
//         </div>
//       ) : (
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <input
//             type="text"
//             name="firstName"
//             placeholder="First Name"
//             value={firstName}
//             onChange={(e) => setFirstName(e.target.value)}
//             className="w-full border p-2 rounded"
//           />

//           <input
//             type="text"
//             name="lastName"
//             placeholder="Last Name"
//             value={lastName}
//             onChange={(e) => setLastName( e.target.value)}
//             className="w-full border p-2 rounded"
//           />

//           <input
//             type="email"
//             name="email"
//             placeholder="Email"
//             value={email}
//             onChange={(e) => setEmail( e.target.value)}
//             className="w-full border p-2 rounded"
//           />

//           <input
//             type="text"
//             name="password"
//             placeholder="Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             className="w-full border p-2 rounded"
//           />

//           <input
//             type="text"
//             name="confirmPassword"
//             placeholder="Confirm Password"
//             value={confirmPassword}
//             onChange={(e) => setConfirmPassword(e.target.value)}
//             className="w-full border p-2 rounded"
//           />

//           <button
//             type="submit"
//             className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
//           >
//             Register
//           </button>

//           <p className="mt-5 text-center">
//             Already registered?{" "}
//             <Link href="/login" className="text-blue-500">
//               Login
//             </Link>
//           </p>
//         </form>
//       )}
//     </div>
//   );
// }