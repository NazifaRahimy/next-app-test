// "use client";

/**
 * Create Post Form (Plain React)
 * ------------------------------
 * This form is built WITHOUT any form library.
 * All state is managed manually using useState.
 * Features:
 *  - Fields: userId, title, body
 *  - Manual onChange handlers for each input
 *  - Form submission using fetch API
 *  - Basic alert messages on success/error
 *
 * Note:
 *  - Simple vanilla React form
 *  - No validation library is used
 */

// import { useState, ChangeEvent, FormEvent } from "react";
// import { useRouter } from "next/navigation";

// const CreateAd = () => {
//     const router = useRouter();
//     const [post, setPost] = useState({userId: "", title: "", body: "",});

//     const handleChange = ( e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//         const { name, value } = e.target;
//         setPost((prev) => ({
//             ...prev,
//             [name]: value,
//         }));
//     };

//     const handleSubmit = async (e: FormEvent) => {
//         e.preventDefault();

//         try {
//             const res = await fetch("/api/post", {
//             method: "POST",
//             headers: {
//               "Content-Type": "application/json",
//             },
//             body: JSON.stringify({
//                 ...post,
//                 userId: Number(post.userId),
//             }),

//             });

//             if (res.ok) {
//                 alert("successful post");
//                 setPost({ userId: "", title: "", body: "",});
//                 router.push("/post");
//             } else {
//                 alert("do not sent post");
//             }
//             } catch (error) {
//                 console.log("POST ERROR:", error);
//             }
//         };

//         return (
//             <div className="w-full h-auto mt-14">
//                 <h1 className="px-10 mt-10 text-xl font-medium text-center">Create a New Post</h1>
//                 <div className="w-full flex flex-col items-center justify-center gap-4 mt-10">
//                     <form onSubmit={handleSubmit} className=" w-full md:w-[500px]">
//                     <input
//                       type="text"
//                       name="userId"
//                       value={post.userId}
//                       onChange={handleChange}
//                       placeholder="userId"
//                       className="w-full border-2 my-2 rounded-md p-2"
//                     />

//                     <input
//                       type="text"
//                       name="title"
//                       value={post.title}
//                       onChange={handleChange}
//                       placeholder="title"
//                       className="w-full border-2 rounded-md p-2"
//                     />

//                     <textarea
//                       rows={5}
//                       name="body"
//                       value={post.body}
//                       onChange={handleChange}
//                       placeholder="body"
//                       className="w-full border-2 rounded-md mt-2 p-2"
//                     ></textarea>
//                     <button type="submit" className="bg-slate-500 text-slate-50 p-2 w-full rounded-md"> submit </button>
//                 </form>
//             </div>
//         </div>
//     );
// };

// export default CreateAd;



"use client";
/**
 * Create Post Form (React Hook Form)
 * ----------------------------------
 * This form is built using react-hook-form library.
 * Features:
 *  - Fields: userId, title, body
 *  - Validation rules using register()
 *  - Shows error messages under inputs
 *  - Async submission with fetch API
 *  - Success & error messages displayed
 *  - Form auto-reset after successful submission
 *
 * Note:
 *  - Uses useForm hook from react-hook-form
 *  - Declarative validation instead of manual state
 */
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface TypeCreate {
  userId: number,
  title: string, 
  body: string,
}

const CreateAd = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);      // 🔹 حالت loading
  const [success, setSuccess] = useState("");         // 🔹 پیام موفقیت
  const [error, setError] = useState("");             // 🔹 پیام خطا

  const { register, handleSubmit, reset,  formState: { errors },} = useForm<TypeCreate>();

  const onSubmit = async (data: TypeCreate) => {
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const res = await fetch("/api/post", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, userId: Number(data.userId) }),
      });

      if (res.ok) {
        setSuccess("Post created successfully!");  // پیام موفقیت
        reset();                                  // خالی کردن فرم
        setTimeout(() => router.push("/post"), 1000); // ریدایرکت بعد از ۱ ثانیه
      } else {
        setError("Error creating post");         // پیام خطا
      }
    } catch (err) {
      setError("Network or server error");       // پیام خطا
    } finally {
      setLoading(false);                          // خاموش کردن حالت loading
    }
  };

  return (
    <div className="w-full h-auto mt-14">
      <h1 className="px-10 mt-10 text-xl font-medium text-center">
        Create a New Post
      </h1>

      <div className="w-full flex flex-col items-center justify-center gap-4 mt-10">
        <form className="w-[500px]" onSubmit={handleSubmit(onSubmit)}>
          {error && <p className="text-red-600 mb-2">{error}</p>}
          {success && <p className="text-green-600 mb-2">{success}</p>}

          {/* userId */}
          <input
            {...register("userId", { required: "userId is required" })}
            type="text"
            placeholder="userId"
            className="w-full border-2 my-2 rounded-md p-2 dark:bg-black"
          />
          {errors.userId && <p className="text-red-600">{errors.userId.message}</p>}

          {/* title */}
          <input
            {...register("title", {
              required: "title is required",
              minLength: { value: 4, message: "عنوان حداقل سه حرف باشد" },
            })}
            type="text"
            placeholder="Title"
            className="w-full border-2 my-2 rounded-md p-2 dark:bg-black"
          />
          {errors.title && <p className="text-red-600">{errors.title.message}</p>}

          {/* body */}
          <textarea
            {...register("body", {
              required: "body is required",
              minLength: { value: 10, message: "پیام حداقل ده کارکتر باشد" },
            })}
            rows={5}
            placeholder="body"
            className="w-full border-2 rounded-md mt-2 p-2 dark:bg-black"
          />
          {errors.body && <p className="text-red-500">{errors.body.message}</p>}

          <button
            type="submit"
            disabled={loading} // 🔹 دکمه غیرفعال هنگام loading
            className={`bg-slate-500 text-slate-50 p-2 dark:bg-slate-900 w-full rounded-md ${
              loading ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {loading ? "Sending..." : "Submit"} {/* 🔹 نمایش وضعیت loading */}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateAd;