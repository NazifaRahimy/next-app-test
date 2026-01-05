import { create } from "zustand";

interface RegisterStore {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  token: string | null;
  error: string;
  success: boolean;

  setField: (field: string, value: string) => void;
  registerUser: () => Promise<void>;
  reset: () => void;
}

export const useRegisterStore = create<RegisterStore>((set, get) => ({
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  confirmPassword: "",
  token: null,
  error: "",
  success: false,

  setField: (field, value) => set({ [field]: value } as any),

  registerUser: async () => {
    set({ error: "", success: false });
    const { firstName, lastName, email, password, confirmPassword } = get();

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstName, lastName, email, password, confirmPassword }),
      });

      const data = await res.json();

      if (!res.ok) {
        return set({ error: data.error });
      }

      if (data.token) {
        localStorage.setItem("token", data.token);
        set({ token: data.token });
      }

      set({ success: true });
    } catch (err) {
      set({ error: "Something went wrong" });
    }
  },

  reset: () => set({ firstName: "", lastName: "", email: "", password: "", confirmPassword: "", token: null, error: "", success: false }),
}));




// mport { create } from "zustand";

// interface RegisterStore {
//   firstName: string;
//   lastName: string;
//   email: string;
//   password: string;
//   confirmPassword: string;
//   token: string | null;
//   error: string;
//   success: boolean;

//   setFirstName: (firstName: string) => void;
//   setLastName: (lastName: string) => void;
//   setEmail: (email: string) => void;
//   setPassword: (password: string) => void;
//   setConfirmPassword: (confirmPassword: string) => void;
//   setToken: (token: string | null) => void;
//   setError: (error: string) => void;
//   setSuccess: (success: boolean) => void;
// }

// export  const useRegisterStore = create<RegisterStore>((set) => ({
//   firstName: "",
//   lastName: "",
//   email: "",
//   password: "",
//   confirmPassword: "",
//   token: null,
//   error: "",
//   success: false,

//   setFirstName: (firstName: string) => set({ firstName }),
//   setLastName: (lastName: string) => set({ lastName }),
//   setEmail: (email: string) => set({ email }),
//   setPassword: (password: string) => set({ password }),
//   setConfirmPassword: (confirmPassword: string) => set({ confirmPassword }),
//   setToken: (token: string | null) => set({ token }),
//   setError: (error: string) => set({ error }),
//   setSuccess: (success: boolean) => set({ success }),
// }));
