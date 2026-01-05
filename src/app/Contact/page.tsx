// "use client";

/**
 * Contact Form (Plain React)
 * -------------------------
 * This form is built WITHOUT any form library.
 * All input state is managed manually using React useState.
 * Features:
 *  - Fields: firstName, lastName, email, phone, message
 *  - Manual onChange handlers for each input
 *  - Form submission using fetch API
 *  - Basic alert messages on success/error
 *
 * Note:
 *  - Simple, vanilla React form
 *  - No validation library is used
 */

// import { useRouter } from "next/navigation";
// import { useState, ChangeEvent, FormEvent } from "react";
// import { FiPhone, FiMail } from "react-icons/fi";
// import { GrLocation } from "react-icons/gr";
// import { useForm } from "react-hook-form";
// const Contact = () => {
//   const router = useRouter()
//   const [form, setForm] = useState({  firstName: "",  lastName: "",  email: "",   phone: "", message: "",});
//   const handleChange = ( e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement> ) => {
//         const { name, value } = e.target;
//         setForm((prev) => ({
//           ...prev,
//           [name]: value,
//         }));
//     };

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//    try{
//         const res = await fetch("/api/contact", {
//             method: "POST",
//             headers: {
//             "Content-Type": "application/json",
//             },
//             body: JSON.stringify(form),
//         });

//         if (res.ok) {
//             alert("Message sent ✔");
//             setForm({firstName: "", lastName: "", email: "", message: "", phone: ""});
//             router.push("/Dashboard")
//         }else{
//             alert("do not send")
//         }
//         }catch(error:  unknown) {
//     console.log("Network error:", error);
//     alert("Please check your network");
// }
//     }
//     return (
//         <div className="w-full flex justify-center md:h-screen items-center py-10 bg-gray-100">
//             <div className="w-[90%] max-w-5xl bg-white rounded-xl shadow-md grid grid-cols-1 md:grid-cols-2 overflow-hidden">  
//                 <div className="p-8">
//                     <h2 className="text-2xl font-bold text-center mb-6">Send Message</h2>
//                     <form onSubmit={handleSubmit} className="space-y-4">
//                         <div className="grid grid-cols-2 gap-3">
//                             <input type="text" name="firstName" value={form.firstName} onChange={handleChange} placeholder="First Name" className="border p-2 rounded-md w-full" />
//                             <input type="text"  name="lastName"  value={form.lastName}  onChange={handleChange} placeholder="Last Name"  className="border p-2 rounded-md w-full"/>
//                         </div>
//                         <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="eg.example@email.com" className="border p-2 rounded-md w-full" />
//                         <input type="text" name="phone" value={form.phone} onChange={handleChange} placeholder="+93770000000" className="border p-2 rounded-md w-full" />
//                         <textarea name="message" rows={5} value={form.message} onChange={handleChange} placeholder="Write your message here..." className="border p-2 rounded-md w-full" ></textarea>
//                         <button type="submit" className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition"> Send Message</button>
//                     </form>
//                 </div>
//                 <div className="bg-black bg-opacity-80 text-black flex flex-col justify-center items-start px-10 py-10 bg-cover bg-center"
//                 style={{ backgroundImage: "url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=60')",   }} >
//                     <h2 className="text-xl font-bold mb-6 flex items-center gap-3"><GrLocation size={20}/> Address</h2>
//                     <p className=" mb-6 ml-4">  Kabul City, Pol-e-Khoshk, Shahid Abdul Rahim Alizadah Street, East 1</p>
//                     <h3 className="text-lg font-semibold mt-2 flex items-center gap-3"> <FiPhone size={20} /> Phone </h3>
//                     <p className="text-green-500 mb-4 ml-5">+93770000000</p>
//                     <h3 className="text-lg font-semibold flex items-center gap-3"> <FiMail size={20} /> Email</h3>
//                     <p className="text-green-500 ml-5">contact@example.com</p>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Contact;



"use client";

/**
 * Contact Form (React Hook Form)
 * -------------------------------
 * This form is built using the React Hook Form library.
 * Features:
 *  - Fields: firstName, lastName, email, phone, message
 *  - Validation rules using react-hook-form
 *  - Error messages displayed below inputs
 *  - Handles async submit with fetch API
 *  - Success and error messages shown
 *  - Auto reset form on successful submission
 *
 * Note:
 *  - Uses useForm hook from react-hook-form
 *  - Validation is done declaratively inside register()
 */

import { useRouter } from "next/navigation";
import { useState } from "react";
import { FiPhone, FiMail } from "react-icons/fi";
import { GrLocation } from "react-icons/gr";
import { useForm } from "react-hook-form";
  
     interface  TypeContact {
    firstName: string,
    lastName: string,
    email: string,
    message: string,
    phone: string,
  }

const Contact = () => {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors }, reset } = useForm<TypeContact>();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  

  const onSubmit = async (data: TypeContact) => {
    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setSuccess("Sent message successfully!");
        reset();
        setTimeout(() => router.push("/Dashboard"), 1000);
      } else {
        setError("Failed to send message");
      }
    } catch {
      setError("Network or server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full flex dark:bg-[#181818] justify-center md:h-screen items-center py-10 bg-gray-100">
      <div className="w-[90%] max-w-5xl bg-white dark:bg-[#282828] rounded-xl shadow-md grid grid-cols-1 md:grid-cols-2 overflow-hidden">
        
        {/* Form */}
        <div className="p-8">
          <h2 className="text-2xl font-bold text-center mb-6">Send Message</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {error && <p className="text-red-600 mb-2">{error}</p>}
            {success && <p className="text-green-600 mb-2">{success}</p>}

            <div className="grid grid-cols-2 gap-3">
              <div>
                <input
                  type="text"
                  {...register("firstName", { required: "Required", minLength: { value: 2, message: "At least 2 characters" } })}
                  placeholder="First Name"
                  className="border p-2 rounded-md w-full dark:bg-black"
                />
                {errors.firstName && <p className="text-red-700 mt-1">{errors.firstName.message}</p>}
              </div>
              <div>
                <input
                  type="text"
                  {...register("lastName", { required: "Required", minLength: { value: 2, message: "At least 2 characters" } })}
                  placeholder="Last Name"
                  className="border p-2 rounded-md w-full dark:bg-black"
                />
                {errors.lastName && <p className="text-red-700 mt-1">{errors.lastName.message}</p>}
              </div>
            </div>

            <input
              type="email"
              {...register("email", { required: "Required", pattern: { value: /^[\w.-]+@gmail\.com$/, message: "Invalid email" } })}
              placeholder="eg.example@gmail.com"
              className="border p-2 rounded-md w-full dark:bg-black"
            />
            {errors.email && <p className="text-red-700">{errors.email.message}</p>}

            <input
              type="text"
              {...register("phone", { required: "Required", pattern: { value: /^07\d{8}$/, message: "Phone must be like 0700000000" } })}
              placeholder="0700000000"
              className="border p-2 rounded-md w-full dark:bg-black"
            />
            {errors.phone && <p className="text-red-700">{errors.phone.message}</p>}

            <textarea
              {...register("message", { required: "Required", minLength: { value: 10, message: "At least 10 characters" }, maxLength: { value: 100, message: "Max 100 characters" } })}
              rows={5}
              placeholder="Write your message here..."
              className="border p-2 rounded-md w-full dark:bg-black"
            />
            {errors.message && <p className="text-red-700">{errors.message.message}</p>}

            <button
              type="submit"
              disabled={loading}
              className={`w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>

        {/* Image & Contact Info */}
        <div
          className="bg-black bg-opacity-80 text-black flex flex-col justify-center items-start px-10 py-10 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=60')" }}
        >
          <h2 className="text-xl font-bold mb-6 flex items-center gap-3">
            <GrLocation size={20} /> Address
          </h2>
          <p className="mb-6 ml-4">Kabul City, Pol-e-Khoshk, Shahid Abdul Rahim Alizadah Street, East 1</p>

          <h3 className="text-lg font-semibold mt-2 flex items-center gap-3">
            <FiPhone size={20} /> Phone
          </h3>
          <p className="text-green-500 mb-4 ml-5">+93770000000</p>

          <h3 className="text-lg font-semibold flex items-center gap-3">
            <FiMail size={20} /> Email
          </h3>
          <p className="text-green-500 ml-5">contact@example.com</p>
        </div>

      </div>
    </div>
  );
};

export default Contact;
