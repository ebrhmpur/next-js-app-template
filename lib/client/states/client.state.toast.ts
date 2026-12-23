import type { TStateToastMessage } from "@/lib/types/type.global.states";
import { create } from "zustand";

const useToast = create<TStateToastMessage>((set, get) => ({
  toasts: [],
  removeToast: (id) => {
    set((state) => ({
      toasts: state.toasts.filter((toast) => toast.id !== id),
    }));
  },
  showToast: (message, type = "error") => {
    const id = Date.now() + Math.random();

    set((state) => ({ toasts: [...state.toasts, { id, message, type }] }));

    setTimeout(() => {
      get().removeToast(id);
    }, 3000);
  },
}));

export { useToast };
